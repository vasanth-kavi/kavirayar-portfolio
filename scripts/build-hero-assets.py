#!/usr/bin/env python3
"""
build-hero-assets.py

Processes the raw intro video (intro.mp4) and optional portrait photo into:
  - public/hero/hero.mp4   (H.264 yuv420p, CRF 24, -preset slow, AAC 96k, +faststart)
  - public/hero/hero.webm  (VP9, CRF 36, Opus 80k)
  - public/portrait-bust.webp (480x600 head-to-shirt portrait)
  - public/og.jpg          (1200x630 Open Graph preview image)

Usage:
  python scripts/build-hero-assets.py [--input intro.mp4] [--portrait Kavirayar.jpg.jpeg]
                                      [--crop W:H:X:Y] [--duration 10.0] [--fade 0.5]
"""

import argparse
import json
import os
import shutil
import subprocess
import tempfile
import wave
from pathlib import Path

import numpy as np


def run(cmd: list[str]) -> str:
    proc = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if proc.returncode != 0:
        raise RuntimeError(f"Command failed ({' '.join(cmd)}):\n{proc.stderr}")
    return proc.stdout


def probe_video(input_path: Path) -> dict:
    out = run([
        "ffprobe",
        "-v", "error",
        "-show_entries", "stream=codec_type,width,height,r_frame_rate,duration,sample_rate,channels",
        "-show_entries", "format=duration",
        "-of", "json",
        str(input_path),
    ])
    return json.loads(out)


def crossfade_audio_numpy(wav_in: Path, wav_out: Path, clip_duration: float, fade_sec: float) -> None:
    """
    Sample-accurately crossfades the last `fade_sec` of audio into the first `fade_sec`
    using numpy, avoiding ffmpeg acrossfade's tendency to drop or click on short loops.
    Output duration is `clip_duration - fade_sec` to match the xfade video duration.
    """
    with wave.open(str(wav_in), "rb") as wf:
        n_channels = wf.getnchannels()
        sampwidth = wf.getsampwidth()
        framerate = wf.getframerate()
        raw = wf.readframes(wf.getnframes())

    if sampwidth != 2:
        raise ValueError(f"Expected 16-bit PCM WAV, got {sampwidth * 8}-bit")

    samples = np.frombuffer(raw, dtype=np.int16).reshape(-1, n_channels).astype(np.float32)
    total_samples = int(round(clip_duration * framerate))
    fade_samples = int(round(fade_sec * framerate))

    if len(samples) < total_samples:
        total_samples = len(samples)

    out_len = total_samples - fade_samples
    if out_len <= fade_samples:
        raise ValueError("Clip is too short for the requested crossfade duration.")

    # Base body: [fade_samples : total_samples - fade_samples] + head/tail overlap
    # Specifically, xfade(offset=clip_duration - fade_sec, duration=fade_sec) keeps
    # frames [0 .. out_len] where the first `fade_samples` blend tail into head, OR
    # [fade_samples .. total_samples] where tail blends into head at the end.
    # For a seamless loop, blending the last `fade_sec` into the first `fade_sec`
    # at the loop seam (start of the exported loop):
    head = samples[:fade_samples]
    body = samples[fade_samples:out_len]
    tail = samples[out_len:total_samples]

    t = np.linspace(0.0, 1.0, fade_samples, endpoint=False)[:, None]
    # Equal-power / smooth raised-cosine crossfade
    fade_in = np.sin(t * (np.pi / 2.0))
    fade_out = np.cos(t * (np.pi / 2.0))

    seam = head * fade_in + tail * fade_out
    mixed = np.vstack([seam, body])
    mixed = np.clip(mixed, -32768.0, 32767.0).astype(np.int16)

    with wave.open(str(wav_out), "wb") as wf:
        wf.setnchannels(n_channels)
        wf.setsampwidth(sampwidth)
        wf.setframerate(framerate)
        wf.writeframes(mixed.tobytes())


def main() -> None:
    parser = argparse.ArgumentParser(description="Build hero video and portrait assets.")
    parser.add_argument("--input", default="intro.mp4", help="Source intro video")
    parser.add_argument("--portrait", default="Kavirayar.jpg.jpeg", help="Optional portrait photo")
    parser.add_argument("--crop", default=None, help="FFmpeg crop W:H:X:Y (auto-centered if omitted)")
    parser.add_argument("--duration", type=float, default=10.0, help="Target source segment duration (s)")
    parser.add_argument("--fade", type=float, default=0.5, help="Crossfade duration (s)")
    args = parser.parse_args()

    root = Path(__file__).resolve().parent.parent
    src_video = (root / args.input).resolve()
    out_hero_dir = root / "public" / "hero"
    out_hero_dir.mkdir(parents=True, exist_ok=True)

    info = probe_video(src_video)
    v_stream = next(s for s in info["streams"] if s["codec_type"] == "video")
    a_stream = next((s for s in info["streams"] if s["codec_type"] == "audio"), None)

    w = int(v_stream["width"])
    h = int(v_stream["height"])
    src_dur = float(v_stream.get("duration") or info["format"]["duration"])
    clip_dur = min(args.duration, src_dur)
    fade = min(args.fade, clip_dur * 0.25)

    # Default centered 4:5 (768:960) crop around the standing person
    if args.crop:
        crop_filter = f"crop={args.crop}"
    else:
        crop_h = h
        crop_w = min(w, int(round(crop_h * 768 / 960)))
        if crop_w % 2 != 0:
            crop_w -= 1
        crop_x = (w - crop_w) // 2
        crop_filter = f"crop={crop_w}:{crop_h}:{crop_x}:0"

    vf_base = (
        f"{crop_filter},"
        "scale=768:960:flags=lanczos,"
        "colorlevels=rimax=0.98:gimax=0.98:bimax=0.98"
    )

    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        trimmed_vid = tmp_dir / "trimmed.mp4"
        loop_vid = tmp_dir / "loop_video.mp4"
        raw_wav = tmp_dir / "audio_raw.wav"
        loop_wav = tmp_dir / "audio_loop.wav"

        # 1. Trim, crop, scale, and whiten background
        run([
            "ffmpeg", "-y",
            "-i", str(src_video),
            "-t", f"{clip_dur:.3f}",
            "-vf", vf_base,
            "-c:v", "libx264", "-crf", "14", "-preset", "fast",
            "-an",
            str(trimmed_vid),
        ])

        # 2. Seamless video loop via xfade (last `fade`s into first `fade`s)
        offset = clip_dur - fade
        run([
            "ffmpeg", "-y",
            "-i", str(trimmed_vid),
            "-filter_complex",
            (
                f"[0:v]trim=start={fade:.3f}:end={clip_dur:.3f},setpts=PTS-STARTPTS[main];"
                f"[0:v]trim=start=0:end={fade:.3f},setpts=PTS-STARTPTS[head];"
                f"[main][head]xfade=transition=fade:duration={fade:.3f}:offset={offset - fade:.3f},format=yuv420p[v]"
            ),
            "-map", "[v]",
            "-c:v", "libx264", "-crf", "14", "-preset", "fast",
            str(loop_vid),
        ])

        # 3. Sample-accurate audio crossfade in numpy (if audio exists)
        audio_args_mp4 = ["-an"]
        audio_args_webm = ["-an"]
        input_args = ["-i", str(loop_vid)]

        if a_stream is not None:
            run([
                "ffmpeg", "-y",
                "-i", str(src_video),
                "-t", f"{clip_dur:.3f}",
                "-vn", "-acodec", "pcm_s16le", "-ar", "48000", "-ac", "2",
                str(raw_wav),
            ])
            crossfade_audio_numpy(raw_wav, loop_wav, clip_dur, fade)
            input_args = ["-i", str(loop_vid), "-i", str(loop_wav), "-map", "0:v:0", "-map", "1:a:0"]
            audio_args_mp4 = ["-c:a", "aac", "-b:a", "96k"]
            audio_args_webm = ["-c:a", "libopus", "-b:a", "80k"]

        # 4. Export hero.mp4 and hero.webm
        run([
            "ffmpeg", "-y", *input_args,
            "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "24", "-preset", "slow",
            *audio_args_mp4,
            "-movflags", "+faststart",
            str(out_hero_dir / "hero.mp4"),
        ])

        run([
            "ffmpeg", "-y", *input_args,
            "-c:v", "libvpx-vp9", "-crf", "36", "-b:v", "0",
            *audio_args_webm,
            str(out_hero_dir / "hero.webm"),
        ])

    # 5. Export portrait-bust.webp (480x600) and og.jpg (1200x630)
    portrait_src = (root / args.portrait).resolve()
    if portrait_src.exists():
        run([
            "ffmpeg", "-y", "-i", str(portrait_src),
            "-vf", "scale=480:600:force_original_aspect_ratio=increase,crop=480:600",
            "-c:v", "libwebp", "-quality", "88",
            str(root / "public" / "portrait-bust.webp"),
        ])
        run([
            "ffmpeg", "-y", "-i", str(portrait_src),
            "-vf", "scale=630:630:force_original_aspect_ratio=decrease,pad=1200:630:(ow-iw)/2:(oh-ih)/2:color=#f4f2ee",
            "-q:v", "2",
            str(root / "public" / "og.jpg"),
        ])
    else:
        run([
            "ffmpeg", "-y", "-ss", "1.0", "-i", str(out_hero_dir / "hero.mp4"),
            "-frames:v", "1",
            "-vf", "scale=480:600:force_original_aspect_ratio=increase,crop=480:600",
            "-c:v", "libwebp", "-quality", "88",
            str(root / "public" / "portrait-bust.webp"),
        ])
        run([
            "ffmpeg", "-y", "-ss", "1.0", "-i", str(out_hero_dir / "hero.mp4"),
            "-frames:v", "1",
            "-vf", "scale=630:630:force_original_aspect_ratio=decrease,pad=1200:630:(ow-iw)/2:(oh-ih)/2:color=#f4f2ee",
            "-q:v", "2",
            str(root / "public" / "og.jpg"),
        ])

    print("Hero assets built successfully in public/.")


if __name__ == "__main__":
    main()
