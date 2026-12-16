"""Immagini della pagina /audit dal mockup di Federico (public/audit-mockup.jpeg, 1152 x 864: la guida stampata
"L'Audit delle 18:30" sulla scrivania in noce). Si rilancia a mano se cambia il mockup.
uso: python3 scripts/immagini-audit.py

  public/hero/audit-mockup-{768,1152}.{avif,webp,jpg}  prima schermata della pagina /audit, come hero-1830
  public/og-audit.jpg                                  1200 x 630, anteprima del link (LinkedIn, og:image e twitter:image):
                                                       la guida intera, tagliata solo sopra e sotto sul legno
"""
from pathlib import Path
from PIL import Image

RADICE = Path(__file__).resolve().parents[1]
PUBBLICO = RADICE / "public"
sorgente = Image.open(PUBBLICO / "audit-mockup.jpeg").convert("RGB")

for larghezza in (768, 1152):
    altezza = round(sorgente.height * larghezza / sorgente.width)
    img = sorgente if larghezza == sorgente.width else sorgente.resize((larghezza, altezza), Image.Resampling.LANCZOS)
    nome = PUBBLICO / "hero" / f"audit-mockup-{larghezza}"
    img.save(f"{nome}.avif", "AVIF", quality=62, speed=6)
    img.save(f"{nome}.webp", "WEBP", quality=80, method=6)
    img.save(f"{nome}.jpg", "JPEG", quality=82, optimize=True, progressive=True)

# Anteprima del link: 1152 x 605 dal centro della guida (y 140-745: restano il titolo in alto e la riga in basso), poi 1200 x 630
alto = 140
og = sorgente.crop((0, alto, 1152, alto + 605)).resize((1200, 630), Image.Resampling.LANCZOS)
og.save(PUBBLICO / "og-audit.jpg", "JPEG", quality=84, optimize=True, progressive=True)

for f in sorted((PUBBLICO / "hero").glob("audit-mockup-*")) + [PUBBLICO / "og-audit.jpg"]:
    print(f"{f.relative_to(RADICE)}: {f.stat().st_size / 1024:.1f} KB")
