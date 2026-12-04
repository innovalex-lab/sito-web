#!/usr/bin/env python3
"""Reel verticale (1080×1920) del video "Come funziona", terza versione: stessi tagli, stessi tempi e stesse frasi
di monta3.py, così l'audio del video orizzontale resta a tempo. Luogo e frase sopra l'inquadratura, inquadratura 10:9.
Si parte dalla schermata intera (in formato largo dentro l'inquadratura) e si stringe sul punto del clic.
Uso: python3 monta-reel.py [--prova] [--solo N,N...] [--audio file.mp4]
I riquadri sono in punti CSS della pagina ripresa: V(x, y, larghezza), alti 9/10 della larghezza."""
import hashlib, importlib.util, json, os, subprocess, sys

QUI = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('monta3', os.path.join(QUI, 'monta3.py')); m3 = importlib.util.module_from_spec(spec); spec.loader.exec_module(m3)
FF, FP, R, M, FONDO, K, DZ, SF = m3.FF, m3.FP, m3.R, m3.M, m3.FONDO, m3.K, m3.DZ, m3.SF
W, H = 1080, 1920; CARD = (40, 600, 1000, 900)
SW, SH = 1392 * K, 783 * K; PH = round(SW * 0.9 / 2) * 2; PT_ = (PH - SH) // 2   # girato portato a 10:9 con fasce sopra e sotto

def V(x, y, w): return (x, y, w, w * 0.9)
INTERO = V(0, -PT_ / K, 1392)          # tutta la schermata, in formato largo dentro l'inquadratura
# Riquadri verticali per ogni inquadratura di monta3.LISTA: indice -> (partenza, [(istante, riquadro), ...]).
# Scelti sui fotogrammi con la griglia: testo leggibile sul telefono, indirizzo del mittente fuori o coperto,
# collaboratori di prova (da y 483 in giù nell'elenco Persone) e altre mail sempre fuori.
LISTA_V = V(60, 95, 410); MAIL_V = V(385, 125, 540)
PAN_A = V(760, 50, 632)        # barra di Outlook con il pulsante INNOVALEX e il pannello che si apre
PAN_T = V(1012, 150, 380)      # pannello: oggetto, cliente, pratica
PAN_B = V(1036, 462, 356)      # pannello in basso: scadenze, Assegna a, riepilogo, tariffa, ore
PAN_ASS = V(1036, 154, 356)    # elenco Persone fino ad Avv. Sara Lombrici (fondo a y 474)
PAN_C = V(1036, 450, 356)      # Conferma finale e messaggio "Registrato"
OD = V(296, 58, 524)
ARCH = V(425, 322, 512)        # archivio: mittente e oggetto, cliente, pratica
TEAM = V(305, 279, 560)
PIPE_V = V(572, 288, 550)      # colonne Diffida inviata e Ricorso depositato
DLG_A = V(420, 40, 550); DLG_B = V(420, 288, 550); DLG_C = V(420, 150, 550)
RIEP = V(294, 296, 540); PROF = V(828, 296, 540)
SOLL = V(306, 343, 488)
DLG_P = V(415, 150, 560)
RIQ = {
    2: (INTERO, [(16.9, LISTA_V)]),
    3: (LISTA_V, [(21.3, MAIL_V)]),      # il clic sulla mail è a 21,0: si stringe sul testo quando si apre
    5: (INTERO, [(2.6, PAN_A)]),
    6: (PAN_A, []),
    7: (PAN_A, [(7.5, PAN_T)]),
    9: (PAN_T, [(16.7, PAN_B)]),
    10: (PAN_B, []),
    12: (PAN_B, []),
    13: (PAN_ASS, []),
    15: (PAN_B, []), 16: (PAN_B, []), 17: (PAN_B, []),
    18: (PAN_C, []),
    20: (INTERO, [(2.5, OD)]),
    21: (OD, []), 22: (OD, []), 23: (OD, []),
    24: (INTERO, [(10.2, ARCH)]),
    26: (INTERO, [(2.8, TEAM)]),
    27: (TEAM, []),
    29: (INTERO, [(5.5, PIPE_V)]),
    30: (PIPE_V, [(11.5, DLG_A)]),
    31: (V(285, 150, 600), [(4.6, DLG_B)]),
    32: (DLG_B, []),
    33: (DLG_B, [(18.7, DLG_C)]),
    35: (INTERO, [(3.4, V(600, 205, 560))]),
    36: (RIEP, []),
    37: (RIEP, [(16.2, PROF)]),
    38: (PROF, [(24.2, V(300, 200, 560))]),
    40: (V(330, 279, 560), [(6.2, V(826, 279, 560))]),
    41: (SOLL, []),
    42: (SOLL, []),
    43: (V(832, 120, 560), [(59.9, DLG_P)]),
    44: (DLG_P, [(63.4, V(832, 279, 560))]),
}
if os.path.exists(os.path.join(QUI, 'reel-riquadri.py')): exec(open(os.path.join(QUI, 'reel-riquadri.py')).read())

def run(a):
    r = subprocess.run(a, capture_output=True, text=True)
    if r.returncode: sys.exit('ERRORE ffmpeg:\n' + ' '.join(a)[:3000] + '\n' + r.stderr[-1500:])
def pari(v): return int(round(v / 2)) * 2

def sfoca(s):
    if s['sfoca'] is None: return ''
    bx, by, bw, bh = [pari(v * K) for v in SF]; t = max(0.0, s['sfoca'] - s['a'])
    return f"split[m][b];[b]crop={bw}:{bh}:{bx}:{by},scale=12:2:flags=area,scale={bw}:{bh}:flags=bilinear,gblur=sigma=6[bb];[m][bb]overlay={bx}:{by}:enable='gte(t,{t:.2f})',"

def quadro(s, rit, zoom):
    """Filtro che porta il girato all'inquadratura 10:9: fasce sopra e sotto, poi ritaglio fisso oppure zoom nel tempo."""
    fasce = f"pad={SW}:{PH}:0:{PT_}:color={FONDO}"
    def px(r): return (r[0] * K, r[1] * K + PT_, r[2] * K)
    if not zoom:
        x, y, w = px(rit); return f"{fasce},crop={pari(w)}:{pari(w * 0.9)}:{pari(x)}:{pari(y)},scale={CARD[2]}:{CARD[3]}:flags=lanczos,setpts=PTS/{s['sp']},fps=30"
    ex = {}
    for c, nome in ((0, 'x'), (1, 'y'), (2, 'w')):
        e = f"{px(rit)[c]:.1f}"; prec = rit
        for t, r in zoom:
            T0 = (t - s['a']) / s['sp']; p = f"clip((on/30-{T0:.3f})/{DZ},0,1)"
            e += f"+({px(r)[c] - px(prec)[c]:.1f})*({p}*{p}*(3-2*{p}))"; prec = r
        ex[nome] = e
    return f"{fasce},setpts=PTS/{s['sp']},fps=30,zoompan=z='iw/({ex['w']})':x='{ex['x']}':y='{ex['y']}':d=1:s={CARD[2]}x{CARD[3]}:fps=30"

def monta(solo=None, prova=False, audio=None):
    d_seg = os.path.join(M, 'reel'); os.makedirs(d_seg, exist_ok=True); os.makedirs(os.path.join(M, 'grafica'), exist_ok=True)
    grafiche, piano = [], []
    def grafica(g):
        if not any(x['out'] == g['out'] for x in grafiche): grafiche.append(g)
        return g['out']
    G = os.path.join(M, 'grafica')
    for i, s in enumerate(m3.LISTA):
        seg = os.path.join(d_seg, f's{i:02d}.mp4'); tipo = s.get('tipo', 'ripresa')
        if tipo == 'logo': g = grafica(dict(out=os.path.join(G, 'v-logo.png'), W=W * 2, H=H * 2, tipo='logoV'))
        elif tipo == 'fine': g = grafica(dict(out=os.path.join(G, 'v-fine.png'), W=W, H=H, tipo='fineV'))
        elif tipo == 'titolo': g = grafica(dict(out=os.path.join(G, 'v-t-' + hashlib.md5(s['testo'].encode()).hexdigest()[:10] + '.png'), W=W, H=H, tipo='titoloV', testo=s['testo']))
        else: g = grafica(dict(out=os.path.join(G, 'v-c-' + hashlib.md5((s['testo'] + s['dove']).encode()).hexdigest()[:10] + '.png'), W=W, H=H, tipo='corniceV', card=list(CARD), testo=s['testo'], dove=s['dove']))
        piano.append((i, s, seg, g, tipo))
    elenco = os.path.join(G, 'elenco-reel.json'); json.dump(grafiche, open(elenco, 'w'), ensure_ascii=False)
    subprocess.run(['node', os.path.join(QUI, 'grafica.mjs'), elenco], check=True, cwd=QUI)

    if prova:   # un fermo immagine all'inizio e uno alla fine di ogni inquadratura, con il suo riquadro
        d = os.path.join(M, 'reel-prova'); os.makedirs(d, exist_ok=True)
        for i, s, seg, g, tipo in piano:
            if solo and i not in solo: continue
            if tipo != 'ripresa':
                run([FF, '-y', '-loglevel', 'error', '-i', g, '-vf', f'scale={W // 2}:{H // 2}', os.path.join(d, f'p{i:02d}-a.jpg')]); continue
            rit, zoom = RIQ[i]; f = os.path.join(R, s['src'] + '.mp4')
            def in_vigore(t):
                r = rit
                for tz, rz in zoom:
                    if t >= tz + DZ * s['sp']: r = rz
                return r
            for nome, t in (('a', s['a'] + 0.05), ('m', (s['a'] + s['b']) / 2), ('b', s['b'] - 0.1)):
                r = in_vigore(t)
                s2 = dict(s, sp=1.0, a=t); pre = sfoca(dict(s, sfoca=None if s['sfoca'] is None else 0, a=0))
                fc = f"[0:v]{pre}{quadro(s2, r, [])},pad={W}:{H}:{CARD[0]}:{CARD[1]}:color={FONDO}[c];[c][1:v]overlay=0:0,scale={W // 2}:{H // 2}[o]"
                if s['sfoca'] is not None and t < s['sfoca']: fc = fc.replace(pre, '')
                run([FF, '-y', '-loglevel', 'error', '-ss', f'{t:.2f}', '-i', f, '-i', g, '-filter_complex', fc, '-map', '[o]', '-frames:v', '1', os.path.join(d, f'p{i:02d}-{nome}.jpg')])
        print('prova in', d); return

    enc = ['-c:v', 'libx264', '-crf', '14', '-preset', 'fast']
    for i, s, seg, g, tipo in piano:
        if solo and i not in solo and os.path.exists(seg): continue
        if tipo == 'logo':
            n = int(s['d'] * 30); cres = int(1.9 * 30)
            run([FF, '-y', '-loglevel', 'error', '-i', g, '-vf',
                 f"zoompan=z='1+0.42*(1-pow(1-min(on/{cres},1),3))':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s={W}x{H}:fps=30,fade=t=in:st=0:d=0.45:color=0xf8f3ea,format=yuv420p",
                 '-t', str(s['d']), *enc, seg]); continue
        if tipo in ('fine', 'titolo'):
            run([FF, '-y', '-loglevel', 'error', '-loop', '1', '-i', g, '-vf', 'fps=30,format=yuv420p', '-t', str(s['d']), *enc, seg]); continue
        rit, zoom = RIQ[i]; f = os.path.join(R, s['src'] + '.mp4'); d = (s['b'] - s['a']) / s['sp']
        fc = f"[0:v]{sfoca(s)}{quadro(s, rit, zoom)},pad={W}:{H}:{CARD[0]}:{CARD[1]}:color={FONDO}[c];[c][1:v]overlay=0:0,format=yuv420p[o]"
        run([FF, '-y', '-loglevel', 'error', '-ss', str(s['a']), '-t', str(s['b'] - s['a']), '-i', f, '-loop', '1', '-i', g,
             '-filter_complex', fc, '-map', '[o]', '-t', f'{d:.3f}', *enc, seg])
        print(f'  s{i:02d}', flush=True)
    segs = [p[2] for p in piano]; dur = [m3.durata(x) for x in segs]
    ins = []; [ins.extend(['-i', x]) for x in segs]
    fc, prec, t = [], '[0:v]', dur[0]
    for j in range(1, len(segs)):   # stesse dissolvenze di monta3: la durata totale resta la stessa
        a, b = piano[j - 1], piano[j]
        dd = 0.35 if 'ripresa' not in (a[4], b[4]) or a[4] != b[4] else (0.2 if a[1]['testo'] == b[1]['testo'] else 0.3)
        fc.append(f"{prec}[{j}:v]xfade=transition=fade:duration={dd}:offset={t - dd:.3f}[x{j}]"); prec = f'[x{j}]'; t += dur[j] - dd
    muto = os.path.join(M, 'reel-muto.mp4')
    run([FF, '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(fc), '-map', prec, '-an', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', muto])
    print(f'reel muto: {t:.1f} s → {muto}')
    if audio:
        uscita = os.path.join(M, 'reel.mp4')
        run([FF, '-y', '-loglevel', 'error', '-i', muto, '-i', audio, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', uscita])
        print('reel con audio →', uscita)

if __name__ == '__main__':
    solo = None
    if '--solo' in sys.argv: solo = set(int(x) for x in sys.argv[sys.argv.index('--solo') + 1].split(','))
    monta(solo, '--prova' in sys.argv, sys.argv[sys.argv.index('--audio') + 1] if '--audio' in sys.argv else None)
