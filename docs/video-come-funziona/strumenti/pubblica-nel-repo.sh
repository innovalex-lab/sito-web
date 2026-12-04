#!/bin/zsh
# Copia nel repo del sito (docs/video-come-funziona) i documenti, gli strumenti e i dati di prova del video.
# Restano fuori: profilo di Chrome, node_modules, riprese grezze, schermate (mostrano la casella di posta), testi letti dalla demo.
set -e
QUI="${0:A:h}/.."
DEST="$QUI/../sito-web-rifacimento/docs/video-come-funziona"
mkdir -p "$DEST/strumenti" "$DEST/dati-prova" "$DEST/archivio"
cp "$QUI/STORYBOARD.md" "$DEST/"
cp "$QUI/fase2/APPUNTI-FASE-2.md" "$DEST/"
cp "$QUI"/archivio/*.md "$DEST/archivio/"
rsync -a --delete --exclude node_modules --exclude __pycache__ --exclude '.DS_Store' "$QUI/strumenti/" "$DEST/strumenti/"
rsync -a --delete --exclude '.DS_Store' "$QUI/dati-prova/" "$DEST/dati-prova/"
[ -f "$QUI/REPORT-FASE-2.md" ] && cp "$QUI/REPORT-FASE-2.md" "$DEST/" || true
[ -d "$QUI/finale" ] && rsync -a --exclude '.DS_Store' "$QUI/finale/" "$DEST/finale/" || true
echo "Copiato in $DEST"
