#!/usr/bin/env python3
"""Regenerate the table QR codes in assets/img/qr/ (one SVG per table, 1-10).

    pip install segno
    python3 tools/make-qr.py

The site address is the only thing to change here when the site moves.
"""
from pathlib import Path

import segno

SITE = "https://forsha7class.github.io/crystal-bar/"
TABLES = range(1, 11)
OUT = Path(__file__).resolve().parent.parent / "assets" / "img" / "qr"


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for n in TABLES:
        url = f"{SITE}?meja={n}"
        qr = segno.make(url, error="q")
        qr.save(
            OUT / f"meja-{n}.svg",
            scale=10,
            dark="#2a1018",
            light=None,
            border=2,
            svgclass="qr-svg",
            lineclass="qr-line",
            title=f"Crystal Bar, meja {n}",
        )
        print(f"{OUT / f'meja-{n}.svg'}  {url}")


if __name__ == "__main__":
    main()
