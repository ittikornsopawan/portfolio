#!/bin/sh
# Rebuild public/resume.pdf and the preview images from the website data (see resume/build.py).
set -e
cd "$(dirname "$0")/.."
python3 resume/build.py
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu \
  --no-pdf-header-footer --virtual-time-budget=10000 \
  --print-to-pdf=public/resume.pdf "file://$PWD/resume/cv.html"
rm -f public/resume-preview/page-*.webp
tmp=$(mktemp -d)
pdftoppm -r 194 -png public/resume.pdf "$tmp/page"
for f in "$tmp"/page-*.png; do
  n=$(basename "$f" .png | sed 's/^page-0*//')
  cwebp -quiet -q 82 "$f" -o "public/resume-preview/page-$n.webp"
done
rm -r "$tmp"
ls public/resume-preview
# components/Hero.tsx shows a fixed number of preview pages; keep it in step with the PDF
pages=$(ls public/resume-preview/page-*.webp | wc -l | tr -d ' ')
[ "$pages" -eq 4 ] || { echo "CV now has $pages pages: update the page count in components/Hero.tsx and this check" >&2; exit 1; }
