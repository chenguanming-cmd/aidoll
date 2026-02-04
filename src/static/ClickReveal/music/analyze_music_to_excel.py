# -*- coding: utf-8 -*-
"""
读取音频(默认: 0913TEST02.mp3) → 估计 BPM 与节拍 → 生成/覆盖 Excel
默认写入新结构：
  tracks(id,name,file,start_s,end_s,bpm,length_s,title,artist)
  hits(track_id,t_s,label,strength)
兼容旧结构：
  track(key,value)
  beats(time_ms,label,strength)

依赖: librosa, soundfile, numpy, openpyxl
安装:
    pip install librosa soundfile numpy openpyxl
"""
import os
import argparse
import numpy as np
import librosa
import soundfile as sf  # noqa: F401
from openpyxl import Workbook, load_workbook
from openpyxl.utils import get_column_letter

DEFAULT_AUDIO = r"E:\00.点击互动\0901点击互动\0901点击互动\撤除遮罩项目文件\music\0913TEST02.mp3"

def _auto_width(ws, widths):
    for i, w in enumerate(widths, start=1):
        ws.column_dimensions[get_column_letter(i)].width = w

def robust_minmax(x: np.ndarray, lo_q=5, hi_q=95):
    if x.size == 0:
        return x, 0.0, 1.0
    lo = np.percentile(x, lo_q)
    hi = np.percentile(x, hi_q)
    if hi <= lo:
        hi = lo + 1e-9
    y = (x - lo) / (hi - lo)
    y = np.clip(y, 0.0, 1.0)
    return y, lo, hi

# ---------- 写 Excel（两种结构） ----------
def write_excel_new(out_path, track_row: dict, hits_rows):
    """
    track_row keys: id,name,file,start_s,end_s,bpm,length_s,title,artist
    hits_rows: [(track_id, t_s, label, strength), ...]
    """
    wb = load_workbook(out_path) if os.path.isfile(out_path) else Workbook()

    if "tracks" in wb.sheetnames:
        wb.remove(wb["tracks"])
    ws1 = wb.create_sheet("tracks", 0)
    ws1.append(["id", "name", "file", "start_s", "end_s", "bpm", "length_s", "title", "artist"])
    ws1.append([
        track_row.get("id", 1),
        track_row.get("name", ""),
        track_row.get("file", ""),
        float(track_row.get("start_s", 0.0)),
        float(track_row.get("end_s", -1)),
        float(track_row.get("bpm", 0.0)),
        "" if track_row.get("length_s", "") == "" else float(track_row.get("length_s", "")),
        track_row.get("title", ""),
        track_row.get("artist", ""),
    ])
    _auto_width(ws1, (6, 18, 80, 10, 10, 8, 10, 18, 18))

    if "hits" in wb.sheetnames:
        wb.remove(wb["hits"])
    ws2 = wb.create_sheet("hits")
    ws2.append(["track_id", "t_s", "label", "strength"])
    for tid, t_s, lab, st in hits_rows:
        ws2.append([int(tid), float(t_s), str(lab), float(st)])
    _auto_width(ws2, (10, 12, 12, 12))

    wb.save(out_path)

def write_excel_legacy(out_path, track_info: dict, beats_rows):
    """
    旧结构：
      track：(key,value)
      beats：(time_ms,label,strength)
    """
    wb = load_workbook(out_path) if os.path.isfile(out_path) else Workbook()

    if "track" in wb.sheetnames:
        wb.remove(wb["track"])
    ws1 = wb.create_sheet("track", 0)
    ws1.append(["key", "value"])
    for k, v in track_info.items():
        ws1.append([k, v])
    _auto_width(ws1, (18, 80))

    if "beats" in wb.sheetnames:
        wb.remove(wb["beats"])
    ws2 = wb.create_sheet("beats")
    ws2.append(["time_ms", "label", "strength"])
    for t_ms, lab, st in beats_rows:
        ws2.append([int(round(t_ms)), str(lab), float(st)])
    _auto_width(ws2, (14, 12, 12))

    wb.save(out_path)

# ---------- 主流程 ----------
def analyze_to_excel(audio_path: str, out_xlsx: str,
                     offset_ms: float = 0.0,
                     label: str = "beat",
                     bpm_hint: float = 0.0,
                     hop_length: int = 512,
                     min_beat_sec: float = 0.0,
                     schema: str = "new",
                     verbose: bool = False):
    if not os.path.isfile(audio_path):
        raise FileNotFoundError(f"音频不存在: {audio_path}")

    # 读音频（保持原采样率）
    y, sr = librosa.load(audio_path, sr=None, mono=True)
    dur_sec = float(len(y)) / float(sr)

    # Onset 强度包络
    hop = int(hop_length)
    onset_env = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)

    # 估计 BPM & 节拍帧
    if bpm_hint > 0:
        tempo, beat_frames = librosa.beat.beat_track(
            onset_envelope=onset_env, sr=sr, hop_length=hop, start_bpm=bpm_hint, trim=True
        )
    else:
        tempo, beat_frames = librosa.beat.beat_track(
            onset_envelope=onset_env, sr=sr, hop_length=hop, trim=True
        )

    beat_times = librosa.frames_to_time(beat_frames, sr=sr, hop_length=hop)  # 秒

    # 强度取 onset_env 对应帧；可能空则回退
    strengths = []
    for f in beat_frames:
        strengths.append(onset_env[int(f)] if 0 <= int(f) < len(onset_env) else 0.0)
    strengths = np.asarray(strengths, dtype=float)
    strengths_norm, lo, hi = robust_minmax(strengths, lo_q=5, hi_q=95)

    if len(beat_times) == 0:
        if verbose:
            print("[WARN] 未检测到节拍，改用 onset_detect 回退模式")
        onset_frames = librosa.onset.onset_detect(onset_envelope=onset_env, sr=sr, hop_length=hop)
        beat_times = librosa.frames_to_time(onset_frames, sr=sr, hop_length=hop)
        strengths_norm = np.ones_like(beat_times, dtype=float)

    if verbose:
        print(f"[INFO] tempo={float(tempo):.2f} BPM, beats={len(beat_times)}, "
              f"strength_norm by [{lo:.3f}, {hi:.3f}] percentiles")

    # 组装
    if schema.lower() == "legacy":
        # 旧：毫秒
        rows = []
        for t in beat_times:
            if t < float(min_beat_sec):
                continue
            t_ms = t * 1000.0 + float(offset_ms)
            if t_ms < 0:
                continue
            rows.append((t_ms, label, 1.0))  # 旧表只写强度即可；也可写 strengths_norm 对应值
        track_info = {
            "track_path": os.path.abspath(audio_path),
            "bpm": float(tempo),
            "offset_ms": float(offset_ms),
            "title": "",
            "artist": "",
            "length_ms": int(round(dur_sec * 1000.0)),
        }
        os.makedirs(os.path.dirname(os.path.abspath(out_xlsx)), exist_ok=True)
        write_excel_legacy(out_xlsx, track_info, rows)
    else:
        # 新：秒
        hits_rows = []
        start_s = float(offset_ms) / 1000.0
        for t, s in zip(
            beat_times,
            strengths_norm if len(strengths_norm) == len(beat_times) else np.ones_like(beat_times)
        ):
            if t < float(min_beat_sec):
                continue
            t_s = t + start_s
            if t_s < 0:
                continue
            hits_rows.append((1, float(t_s), label, float(s)))

        track_row = {
            "id": 1,
            "name": os.path.splitext(os.path.basename(audio_path))[0],
            "file": os.path.abspath(audio_path),
            "start_s": start_s,          # 对应 offset
            "end_s": -1,                 # -1 表示整首
            "bpm": float(tempo),
            "length_s": dur_sec,
            "title": "",
            "artist": "",
        }
        os.makedirs(os.path.dirname(os.path.abspath(out_xlsx)), exist_ok=True)
        write_excel_new(out_xlsx, track_row, hits_rows)

    # 摘要
    print("========== 分析完成 ==========")
    print(f"Audio      : {audio_path}")
    print(f"SR / Len   : {sr} Hz / {dur_sec:.2f} s")
    print(f"Beats      : {len(beat_times)} (有效写入可能有偏移/丢弃)")
    print(f"Tempo (BPM): {float(tempo):.2f}")
    print(f"Excel Out  : {out_xlsx}")
    print(f"Schema     : {schema}")

def main():
    default_audio = DEFAULT_AUDIO
    default_out = os.path.join(os.path.dirname(default_audio), "musicKK.xlsx")

    ap = argparse.ArgumentParser(description="分析音频并导出 Excel（默认 tracks/hits 结构）")
    ap.add_argument("--audio", default=default_audio, help="音频路径（默认内置 0913TEST02.mp3）")
    ap.add_argument("--out",   default=default_out,  help="输出 Excel 路径（默认与音频同目录 musicKK.xlsx）")
    ap.add_argument("--offset-ms", type=float, default=0.0, help="整体时间偏移（毫秒，可正可负）")
    ap.add_argument("--bpm", type=float, default=0.0, help="BPM 提示(>0 时作为起始估计)")
    ap.add_argument("--label", default="beat", help="写入标签(默认 beat)")
    ap.add_argument("--hop-length", type=int, default=512, help="STFT 步长(默认 512)")
    ap.add_argument("--min-beat-sec", type=float, default=0.0, help="丢弃早于该秒数的节拍")
    ap.add_argument("--schema", choices=["new", "legacy"], default="new",
                    help="输出表结构：new=tracks/hits(默认)，legacy=track/beats")
    ap.add_argument("--verbose", action="store_true", help="打印详细信息")
    args = ap.parse_args()

    analyze_to_excel(
        audio_path=args.audio,
        out_xlsx=args.out,
        offset_ms=args.offset_ms,
        label=args.label,
        bpm_hint=args.bpm,
        hop_length=args.hop_length,
        min_beat_sec=args.min_beat_sec,
        schema=args.schema,
        verbose=args.verbose
    )

if __name__ == "__main__":
    main()
