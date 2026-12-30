#!/usr/bin/env bash
# Se ejecuta EN LA NUBE, solo en máquinas Linux: pone las fuentes de Windows que usan los kits.
# - Arial, Arial Black, Georgia, Impact, Comic Sans MS, Courier New, Times New Roman: las originales (ttf-mscorefonts-installer).
# - Bahnschrift, Consolas, Segoe Print/Script/UI, Ink Free: no se pueden instalar en Linux -> sustitutas libres de Google Fonts
#   con el mismo nombre para el navegador (alias de fontconfig). Cambiar aquí la sustituta si alguna no encaja.
set -euo pipefail
echo "ttf-mscorefonts-installer msttcorefonts/accepted-mscorefonts-eula select true" | sudo debconf-set-selections
sudo DEBIAN_FRONTEND=noninteractive apt-get update -qq
sudo DEBIAN_FRONTEND=noninteractive apt-get install -y -qq ttf-mscorefonts-installer fonts-liberation-sans-narrow fonts-noto-color-emoji fontconfig >/dev/null

D=~/.local/share/fonts/sustitutas; mkdir -p "$D"
G=https://raw.githubusercontent.com/google/fonts/main/ofl
for p in Regular Medium SemiBold Bold ExtraBold Black; do curl --retry 6 --retry-all-errors --retry-delay 5 -fsSL -o "$D/Barlow-$p.ttf" "$G/barlow/Barlow-$p.ttf"; done
curl --retry 6 --retry-all-errors --retry-delay 5 -fsSL -o "$D/Inconsolata.ttf" "$G/inconsolata/Inconsolata%5Bwdth,wght%5D.ttf"
for p in Regular Bold; do curl --retry 6 --retry-all-errors --retry-delay 5 -fsSL -o "$D/Kalam-$p.ttf" "$G/kalam/Kalam-$p.ttf"; done
curl --retry 6 --retry-all-errors --retry-delay 5 -fsSL -o "$D/DancingScript.ttf" "$G/dancingscript/DancingScript%5Bwght%5D.ttf"
curl --retry 6 --retry-all-errors --retry-delay 5 -fsSL -o "$D/IndieFlower.ttf" "$G/indieflower/IndieFlower-Regular.ttf"
curl --retry 6 --retry-all-errors --retry-delay 5 -fsSL -o "$D/OpenSans.ttf" "$G/opensans/OpenSans%5Bwdth,wght%5D.ttf"

curl --retry 6 --retry-all-errors --retry-delay 5 -fsSL -o "$D/Rokkitt.ttf" "$G/rokkitt/Rokkitt%5Bwght%5D.ttf"

mkdir -p ~/.config/fontconfig
al() { echo "  <alias binding=\"same\"><family>$1</family><prefer><family>$2</family></prefer></alias>"; }
{
  echo '<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig>'
  al "Arial Narrow" "Liberation Sans Narrow" # mismas medidas; sin ella los rótulos se salían (Gus, 2026-12-29)
  al "Bahnschrift" "Barlow"
  al "Consolas" "Inconsolata"
  al "Segoe Print" "Kalam"
  al "Segoe Script" "Dancing Script"
  al "Segoe Script Bold" "Dancing Script"
  al "Ink Free" "Indie Flower"
  al "Segoe UI" "Open Sans"
  al "Rockwell" "Rokkitt"
  al "Rockwell Extra Bold" "Rokkitt"
  al "Segoe UI Black" "Open Sans"
  al "Segoe UI Emoji" "Noto Color Emoji"
  echo '</fontconfig>'
} > ~/.config/fontconfig/fonts.conf
fc-cache -f >/dev/null
for f in Arial "Arial Narrow" "Arial Black" Georgia Impact "Comic Sans MS" "Courier New" "Times New Roman" Bahnschrift Consolas "Segoe Print" "Segoe Script" "Ink Free" "Segoe UI" Rockwell; do
  printf '%-16s -> %s\n' "$f" "$(fc-match "$f" family)"
done
# sin la letra estrecha los rótulos se salen de su cartel: mejor parar aquí que renderizar mal
fc-match "Arial Narrow" family | grep -q "Liberation Sans Narrow" || { echo "FALTA Arial Narrow"; exit 1; }
