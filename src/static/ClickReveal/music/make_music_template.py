# -*- coding: utf-8 -*-
import argparse
from openpyxl import Workbook
from openpyxl.utils import get_column_letter

def _auto_width(ws, widths):
    for i, w in enumerate(widths, start=1):
        ws.column_dimensions[get_column_letter(i)].width = w

def make_template(path: str, schema: str = "new"):
    """
    schema:
      - 'new'    -> tracks(id,name,file,start_s,end_s,...) + hits(track_id,t_s,label,strength)
      - 'legacy' -> track(key,value) + beats(time_ms,label,strength)
    """
    schema = (schema or "new").lower().strip()
    wb = Workbook()

    if schema == "legacy":
        # Sheet: track (key/value)
        ws1 = wb.active
        ws1.title = "track"
        ws1.append(["key", "value"])
        rows = [
            ("track_path", r"E:\00.点击互动\0901点击互动\0901点击互动\撤除遮罩项目文件\music\demo.wav"),
            ("bpm", 0),
            ("offset_ms", 0),
            ("title", "Demo"),
            ("artist", "Unknown"),
            ("length_ms", ""),
        ]
        for r in rows:
            ws1.append(list(r))
        _auto_width(ws1, (18, 80))

        # Sheet: beats (ms)
        ws2 = wb.create_sheet("beats")
        ws2.append(["time_ms", "label", "strength"])
        demo_beats = [
            (0, "beat", 0.5),
            (500, "beat", 0.78),
            (1000, "beat", 0.66),
        ]
        for r in demo_beats:
            ws2.append(list(r))
        _auto_width(ws2, (14, 12, 12))
    else:
        # Sheet: tracks（推荐）
        ws1 = wb.active
        ws1.title = "tracks"
        ws1.append(["id", "name", "file", "start_s", "end_s", "bpm", "length_s", "title", "artist"])
        ws1.append([
            1,
            "Demo",
            r"E:\00.点击互动\0901点击互动\0901点击互动\撤除遮罩项目文件\music\demo.wav",
            0.000,     # start_s（可理解为 offset 秒）
            -1,        # end_s = -1 表示整首
            0.0,       # bpm（可留 0，后续分析脚本会写入）
            "",        # length_s
            "Demo",
            "Unknown",
        ])
        _auto_width(ws1, (6, 18, 80, 10, 10, 8, 10, 18, 18))

        # Sheet: hits（秒）
        ws2 = wb.create_sheet("hits")
        ws2.append(["track_id", "t_s", "label", "strength"])
        demo_hits = [
            (1, 0.000, "beat", 0.50),
            (1, 0.500, "beat", 0.78),
            (1, 1.000, "beat", 0.66),
        ]
        for r in demo_hits:
            ws2.append(list(r))
        _auto_width(ws2, (10, 12, 12, 12))

    wb.save(path)
    print(f"[OK] 模板已写出: {path}  (schema={schema})")

if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="创建 musicKK.xlsx 模板")
    ap.add_argument("--out", default="musicKK.xlsx", help="输出 Excel 路径（默认 ./musicKK.xlsx）")
    ap.add_argument("--schema", choices=["new", "legacy"], default="new", help="表结构：new(默认)/legacy")
    args = ap.parse_args()
    make_template(args.out, args.schema)
