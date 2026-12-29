# Fonts

Place HYWenHei-85W font files here for web use.

## Obtaining HYWenHei-85W from Hanyi Fonts

1. Visit the official Hanyi Fonts website: https://www.hanyi.com.cn/
2. Navigate to **字体列表** (Font List) or **购买授权** (Purchase License)
3. For web use: Contact Hanyi for **Webfont** licensing at info@hanyi.com.cn or 010-68285561
4. Supported formats: `.woff2`, `.woff`, or `.ttf`
5. Name the file: `HYWenHei-85W.woff2` (or .woff / .ttf)

## License

Ensure you have proper authorization from Hanyi Fonts (北京汉仪创新科技股份有限公司) before using this font commercially.

## Why the font file is small

`hywenhei-latin.woff2` holds only Latin letters, punctuation and the symbols the
site uses (30 KB instead of 11 MB). Any other character falls back to a system
font. To add characters, subset `assets-originals/zh-cn.ttf` again, for example
with `pyftsubset` from fonttools.
