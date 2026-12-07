"""Převod Canon CR2 → JPG (plné rozlišení) s přenesením EXIF (datum, fotoaparát, objektiv, expozice) z CR2.

Výchozí režim vezme plnohodnotný JPEG vložený fotoaparátem (stejné barvy a jas jako náhled
ve Windows / na displeji foťáku). S přepínačem --raw se RAW vyvolá přes rawpy.

Použití:  python tools/cr2-to-jpg.py VSTUP.CR2 [VYSTUP.jpg] [--raw]
Vyžaduje: pip install rawpy pillow
"""
import io
import math
import sys
from pathlib import Path

import rawpy
from PIL import Image, ImageEnhance, ImageOps

EXIF_IFD = 0x8769
IFD0_TAGS = (0x010F, 0x0110, 0x0132)
EXIF_TAGS = (0x829A, 0x829D, 0x8827, 0x9003, 0x9004, 0x9201, 0x9202, 0x9204, 0x9207, 0x9209, 0x920A, 0xA432, 0xA434)


def read_cr2_exif(src: Path) -> Image.Exif:
    """CR2 je TIFF kontejner, Pillow z něj umí přečíst IFD0 i EXIF IFD."""
    out = Image.Exif()
    with Image.open(src) as tif:
        exif = tif.getexif()
        sub = exif.get_ifd(EXIF_IFD)
    for tag in IFD0_TAGS:
        if tag in exif:
            out[tag] = exif[tag]
    out[0x0112] = 1
    out_sub = {}
    for tag in EXIF_TAGS:
        val = sub.get(tag)
        if val is None or isinstance(val, bytes):
            continue
        if isinstance(val, tuple):
            val = tuple(v for v in val if not (isinstance(v, float) and math.isnan(v)))
            if len(val) != 4:
                continue
        out_sub[tag] = val
    out.get_ifd(EXIF_IFD).update(out_sub)
    return out


def embedded_jpeg(raw) -> Image.Image | None:
    try:
        thumb = raw.extract_thumb()
    except (rawpy.LibRawNoThumbnailError, rawpy.LibRawUnsupportedThumbnailError):
        return None
    if thumb.format != rawpy.ThumbFormat.JPEG:
        return None
    img = Image.open(io.BytesIO(thumb.data))
    img.load()
    return ImageOps.exif_transpose(img)


def convert(src: Path, dst: Path, develop: bool = False) -> None:
    with rawpy.imread(str(src)) as raw:
        img = None if develop else embedded_jpeg(raw)
        if img is None:
            rgb = raw.postprocess(use_camera_wb=True, no_auto_bright=False, bright=1.0, output_bps=8)
            img = ImageOps.autocontrast(Image.fromarray(rgb), cutoff=(0.3, 0.3), preserve_tone=True)
            img = ImageEnhance.Color(img).enhance(1.08)
    img.save(dst, "JPEG", quality=92, subsampling=0, exif=read_cr2_exif(src).tobytes())
    print(f"{src.name} -> {dst} {img.size}")


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if a != "--raw"]
    src = Path(args[0])
    dst = Path(args[1]) if len(args) > 1 else src.with_suffix(".jpg")
    convert(src, dst, develop="--raw" in sys.argv)
