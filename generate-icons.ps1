# Script para convertir SVG a PNG (requiere ImageMagick)
# Instalar ImageMagick: https://imagemagick.org/script/download.php#windows

# Convertir el SVG a diferentes tamaños PNG
magick convert public/icons/icon.svg -resize 72x72 public/icons/icon-72x72.png
magick convert public/icons/icon.svg -resize 96x96 public/icons/icon-96x96.png
magick convert public/icons/icon.svg -resize 128x128 public/icons/icon-128x128.png
magick convert public/icons/icon.svg -resize 144x144 public/icons/icon-144x144.png
magick convert public/icons/icon.svg -resize 152x152 public/icons/icon-152x152.png
magick convert public/icons/icon.svg -resize 192x192 public/icons/icon-192x192.png
magick convert public/icons/icon.svg -resize 384x384 public/icons/icon-384x384.png
magick convert public/icons/icon.svg -resize 512x512 public/icons/icon-512x512.png

Write-Host "Iconos PNG generados exitosamente"