import json
import sys
from pathlib import Path
from PIL import Image


def main() -> int:
    if len(sys.argv) != 3:
        print(
            "Usage: python make-news-og.py <cover_web_path> <slug>",
            file=sys.stderr,
        )
        return 1

    cover_web_path = sys.argv[1].strip().lstrip("/")
    slug = sys.argv[2].strip()
    if not cover_web_path or not slug:
        print("Error: cover_web_path and slug are required.", file=sys.stderr)
        return 1

    site_dir = Path(__file__).resolve().parent.parent
    src_path = site_dir / "public" / cover_web_path
    if not src_path.is_file():
        print(f"Error: cover image not found: {src_path}", file=sys.stderr)
        return 1

    out_path = site_dir / "public" / "images" / "og" / f"news-{slug}.jpg"
    out_path.parent.mkdir(parents=True, exist_ok=True)

    target_w, target_h = 1200, 630
    target_ratio = target_w / target_h

    with Image.open(src_path) as raw:
        img = raw.convert("RGB")
        w, h = img.size
        src_ratio = w / h
        if src_ratio > target_ratio:
            new_w = round(h * target_ratio)
            left = (w - new_w) // 2
            img = img.crop((left, 0, left + new_w, h))
        elif src_ratio < target_ratio:
            new_h = round(w / target_ratio)
            top = (h - new_h) // 2
            img = img.crop((0, top, w, top + new_h))
        img = img.resize((target_w, target_h), Image.Resampling.LANCZOS)
        img.save(out_path, format="JPEG", quality=86, optimize=True)

    print(
        json.dumps(
            {
                "out": str(out_path),
                "width": target_w,
                "height": target_h,
                "bytes": out_path.stat().st_size,
            },
            ensure_ascii=False,
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
