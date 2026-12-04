#!/usr/bin/env python3
"""Montaggio del video "Come funziona" con ffmpeg.
Uso: python3 monta.py <completo|breve|quadrato> [--solo N,N...]
Ogni inquadratura è un ritaglio del girato messo in una cornice su fondo blu notte, con il testo di scena sotto.
I ritagli sono in punti CSS della pagina ripresa; K è il numero di punti veri del girato per punto CSS.
"""
import json, os, subprocess, sys

FF, FP = '/opt/homebrew/bin/ffmpeg', '/opt/homebrew/bin/ffprobe'
QUI = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(QUI, '..', 'riprese')
M = os.path.join(QUI, '..', 'montaggio')
SITO = os.path.join(QUI, '..', '..', 'sito-web-rifacimento')
FONDO = '0x141a3d'
TESTI = {1: 'Arriva la mail.', 2: 'Un clic.', 3: 'Il fascicolo si ordina.', 4: 'Nessun termine dimenticato.',
         5: 'La pratica va avanti.', 6: 'Il lavoro prende valore.'}
K = {'AB-outlook': 2, 'C-studio': 2, 'D3-archivio': 2, 'D4-scadenze': 2, 'K-calendario': 2,
     'D5a-pratica': 1920 / 1360, 'D5b-pipeline': 1920 / 1600, 'D6a-riepilogo': 1920 / 1500, 'D6b-incasso': 1920 / 1200}

# Ritagli (x, y, larghezza, altezza) in punti CSS. w = versione 16:9, q = versione quadrata.
OUT_W = (44, 76, 1256, 707)          # Outlook: lista e mail
OUT_Q = (44, 100, 860, 654)
PAN_W = (528, 44, 864, 486)          # Outlook: barra, mail e parte alta del pannello (sopra la nota dell'oggetto)
PAN_Q = (752, 44, 640, 486)
SFOCA = (1070, 233, 322, 24)         # riga con l'indirizzo del mittente nel pannello
PERS = (1072, 216, 320, 256)         # pannello: scadenze, Assegna a, prime due persone
CONF = (1072, 606, 320, 136)         # pannello: mittente riconosciuto e Conferma
SCAD = (1072, 218, 320, 202)         # pannello: scadenza rilevata
OD_W = (286, 52, 1090, 613)          # OneDrive: elenco della cartella
OD_Q = (286, 52, 820, 623)
PIENO = None

def S(scena, src, a, b, sp=1.0, w=PIENO, q=None, sfoca=None, su=1.7):
    return dict(scena=scena, src=src, a=a, b=b, sp=sp, w=w, q=q if q is not None else w, sfoca=sfoca, su=su)

COMPLETO = [
    dict(scena=0, tipo='foto', d=4.0),
    S(1, 'AB-outlook', 1.6, 8.6, 1.1, OUT_W, OUT_Q),
    S(2, 'AB-outlook', 10.5, 13.9, 1.25, PAN_W, PAN_Q, sfoca=11.9),
    S(2, 'AB-outlook', 16.8, 22.4, 1.4, PAN_W, PAN_Q, sfoca=0),
    S(2, 'AB-outlook', 27.2, 30.2, 1.3, PERS),
    S(2, 'AB-outlook', 43.7, 45.3, 1.0, CONF),
    S(3, 'C-studio', 3.2, 6.0, 1.3, OD_W, OD_Q),
    S(3, 'C-studio', 8.4, 12.4, 1.3, OD_W, OD_Q),
    S(3, 'C-studio', 14.0, 15.4, 1.3, OD_W, OD_Q),
    S(3, 'C-studio', 17.8, 21.6, 1.2, OD_W, OD_Q),
    S(3, 'C-studio', 25.6, 31.2, 1.4, OD_W, OD_Q),
    S(3, 'D3-archivio', 9.0, 13.0, 1.2, PIENO, (60, 60, 1010, 723)),
    S(4, 'AB-outlook', 31.8, 34.0, 1.2, SCAD),
    S(4, 'AB-outlook', 35.8, 37.0, 1.0, SCAD),
    S(4, 'AB-outlook', 38.8, 41.8, 1.2, SCAD),
    S(5, 'D5a-pratica', 0.8, 3.6, 1.2, PIENO, (96, 150, 1010, 600)),
    S(5, 'D5b-pipeline', 1.4, 4.2, 1.3, PIENO, (200, 0, 1184, 900)),
    S(5, 'D5b-pipeline', 5.6, 8.2, 1.3, PIENO, (200, 0, 1184, 900)),
    S(5, 'D5b-pipeline', 9.2, 10.6, 1.0, PIENO, (200, 0, 1184, 900)),
    S(5, 'D5b-pipeline', 12.6, 15.2, 1.2, PIENO, (200, 0, 1184, 900)),
    S(6, 'D6a-riepilogo', 1.0, 7.85, 1.5, PIENO, (60, 80, 1020, 640)),
    S(6, 'D6b-incasso', 1.8, 4.4, 1.5, (0, 38, 1200, 454), (290, 38, 720, 454)),
    S(6, 'D6b-incasso', 4.9, 7.4, 1.3, (0, 38, 1200, 454), (290, 38, 720, 454)),
    S(6, 'D6b-incasso', 9.4, 10.9, 1.5, (0, 38, 1200, 454), (290, 38, 720, 454)),
    S(6, 'D6b-incasso', 11.6, 14.8, 1.3, (0, 38, 1200, 454), (290, 38, 720, 454)),
    dict(scena=7, tipo='fine', d=5.0),
]
BREVE = [
    S(1, 'AB-outlook', 2.2, 8.4, 1.6, OUT_W, OUT_Q),
    S(2, 'AB-outlook', 10.9, 13.7, 1.6, PAN_W, PAN_Q, sfoca=11.9),
    S(2, 'AB-outlook', 17.6, 22.2, 1.9, PAN_W, PAN_Q, sfoca=0),
    S(2, 'AB-outlook', 27.6, 30.0, 1.5, PERS),
    S(2, 'AB-outlook', 43.9, 45.3, 1.0, CONF),
    S(3, 'C-studio', 8.8, 11.6, 1.5, OD_W, OD_Q),
    S(3, 'C-studio', 18.2, 21.4, 1.4, OD_W, OD_Q),
    S(3, 'C-studio', 26.4, 30.2, 1.7, OD_W, OD_Q),
    S(4, 'AB-outlook', 32.2, 33.8, 1.3, SCAD),
    S(4, 'AB-outlook', 39.0, 41.6, 1.3, SCAD),
    S(5, 'D5b-pipeline', 1.8, 4.2, 1.5, PIENO, (200, 0, 1184, 900)),
    S(5, 'D5b-pipeline', 12.8, 15.0, 1.4, PIENO, (200, 0, 1184, 900)),
    S(6, 'D6b-incasso', 5.0, 7.2, 1.3, (0, 38, 1200, 454), (290, 38, 720, 454)),
    S(6, 'D6b-incasso', 11.8, 14.6, 1.3, (0, 38, 1200, 454), (290, 38, 720, 454)),
    dict(scena=7, tipo='fine', d=4.0),
]

def run(a):
    r = subprocess.run(a, capture_output=True, text=True)
    if r.returncode: sys.exit('ERRORE ffmpeg:\n' + ' '.join(a)[:1500] + '\n' + r.stderr[-1500:])

def durata(f):
    return float(subprocess.check_output([FP, '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).decode())

def dim(f):
    w, h = subprocess.check_output([FP, '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f]).decode().strip().split(',')
    return int(w), int(h)

def pari(v): return int(round(v / 2)) * 2

def monta(variante, solo=None):
    quadrato = variante == 'quadrato'
    W, H = (1080, 1080) if quadrato else (1920, 1080)
    reg = (40, 40, 1000, 760) if quadrato else (80, 56, 1760, 820)
    lista = COMPLETO if variante == 'completo' else BREVE
    d_seg = os.path.join(M, variante); os.makedirs(d_seg, exist_ok=True); os.makedirs(os.path.join(M, 'grafica'), exist_ok=True)
    grafiche, piano = [], []
    for i, s in enumerate(lista):
        seg = os.path.join(d_seg, f's{i:02d}.mp4')
        if s.get('tipo') == 'fine':
            g = os.path.join(M, 'grafica', f'fine-{W}.png'); grafiche.append(dict(out=g, W=W, H=H, tipo='fine'))
            piano.append((i, s, seg, g, None)); continue
        if s.get('tipo') == 'foto':
            piano.append((i, s, seg, None, None)); continue
        f = os.path.join(R, s['src'] + '.mp4'); k = K[s['src']]; sw, sh = dim(f)
        rit = s['q'] if quadrato else s['w']
        if rit is None: rit = (0, 0, sw / k, sh / k)
        cx, cy, cw, ch = [pari(v * k) for v in rit]
        cw, ch = min(cw, sw - cx), min(ch, sh - cy)
        sc = min(reg[2] / cw, reg[3] / ch, s['su'])
        CW, CH = pari(cw * sc), pari(ch * sc)
        X, Y = reg[0] + (reg[2] - CW) // 2, reg[1] + (reg[3] - CH) // 2
        g = os.path.join(M, 'grafica', f'c-{W}-{s["scena"]}-{X}-{Y}-{CW}-{CH}.png')
        if not any(x['out'] == g for x in grafiche): grafiche.append(dict(out=g, W=W, H=H, tipo='cornice', card=[X, Y, CW, CH], testo=TESTI[s['scena']]))
        piano.append((i, s, seg, g, (cx, cy, cw, ch, CW, CH, X, Y, k, sc)))
    elenco = os.path.join(M, 'grafica', f'elenco-{variante}.json'); json.dump(grafiche, open(elenco, 'w'), ensure_ascii=False)
    subprocess.run(['node', os.path.join(QUI, 'grafica.mjs'), elenco], check=True, cwd=QUI)
    for i, s, seg, g, geo in piano:
        if solo and i not in solo and os.path.exists(seg): continue
        if s.get('tipo') == 'foto':
            foto = os.path.join(SITO, 'public', 'hero', 'hero-studio.png'); n = int(s['d'] * 30)
            taglio = ',crop=1080:1080' if quadrato else ''
            run([FF, '-y', '-loglevel', 'error', '-loop', '1', '-i', foto, '-vf',
                 f"scale=3840:2160:flags=lanczos,zoompan=z='1+0.07*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s=1920x1080:fps=30{taglio},fade=t=in:st=0:d=0.5,format=yuv420p",
                 '-t', str(s['d']), '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', seg]); continue
        if s.get('tipo') == 'fine':
            run([FF, '-y', '-loglevel', 'error', '-loop', '1', '-i', g, '-vf', 'fps=30,format=yuv420p', '-t', str(s['d']), '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', seg]); continue
        cx, cy, cw, ch, CW, CH, X, Y, k, sc = geo
        f = os.path.join(R, s['src'] + '.mp4'); d = (s['b'] - s['a']) / s['sp']
        pre = ''
        if s['sfoca'] is not None:
            bx, by, bw, bh = [pari(v * k) for v in SFOCA]; t = max(0.0, s['sfoca'] - s['a'])
            pre = f"split[m][b];[b]crop={bw}:{bh}:{bx}:{by},scale=12:2:flags=area,scale={bw}:{bh}:flags=bilinear,gblur=sigma=6[bb];[m][bb]overlay={bx}:{by}:enable='gte(t,{t:.2f})',"
        fc = (f"[0:v]{pre}crop={cw}:{ch}:{cx}:{cy},scale={CW}:{CH}:flags=lanczos,setpts=PTS/{s['sp']},fps=30[v];"
              f"color=c={FONDO}:s={W}x{H}:r=30[bg];[bg][v]overlay={X}:{Y}:shortest=1[c];[c][1:v]overlay=0:0,format=yuv420p[o]")
        run([FF, '-y', '-loglevel', 'error', '-ss', str(s['a']), '-t', str(s['b'] - s['a']), '-i', f, '-loop', '1', '-i', g,
             '-filter_complex', fc, '-map', '[o]', '-t', f'{d:.3f}', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', seg])
    # unione con dissolvenze: brevi dentro la scena, più lunghe al cambio di scena
    segs = [p[2] for p in piano]; dur = [durata(x) for x in segs]
    ins = []; [ins.extend(['-i', x]) for x in segs]
    fc, prec, t = [], '[0:v]', dur[0]
    for j in range(1, len(segs)):
        dd = 0.45 if piano[j][1]['scena'] != piano[j - 1][1]['scena'] else 0.2
        fc.append(f"{prec}[{j}:v]xfade=transition=fade:duration={dd}:offset={t - dd:.3f}[x{j}]"); prec = f'[x{j}]'; t += dur[j] - dd
    uscita = os.path.join(M, f'{variante}.mp4')
    run([FF, '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(fc), '-map', prec, '-an', '-c:v', 'libx264', '-crf', '15', '-preset', 'medium', '-pix_fmt', 'yuv420p', uscita])
    print(f'{variante}: {t:.1f} s → {uscita}')
    tempi, tt = [], dur[0]
    for j in range(1, len(segs)):
        dd = 0.45 if piano[j][1]['scena'] != piano[j - 1][1]['scena'] else 0.2
        tempi.append((piano[j][1]['scena'], round(tt - dd, 2))); tt += dur[j] - dd
    json.dump(dict(durata=t, inizi=tempi), open(os.path.join(M, f'{variante}-tempi.json'), 'w'))

if __name__ == '__main__':
    v = sys.argv[1]; solo = None
    if '--solo' in sys.argv: solo = set(int(x) for x in sys.argv[sys.argv.index('--solo') + 1].split(','))
    monta(v, solo)
