#!/usr/bin/env python3
"""Montaggio del video "Come funziona", seconda versione (4/12): ritmo lento, inquadrature larghe,
sotto ogni inquadratura il titolo di scena, una riga che spiega cosa succede e dove siamo.
Uso: python3 monta2.py [--solo N,N...]
I ritagli sono in punti CSS della pagina ripresa (il girato ha 2 punti veri per punto CSS)."""
import hashlib, json, os, subprocess, sys

FF, FP = '/opt/homebrew/bin/ffmpeg', '/opt/homebrew/bin/ffprobe'
QUI = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(QUI, '..', 'riprese'); M = os.path.join(QUI, '..', 'montaggio'); SITO = os.path.join(QUI, '..', '..', 'sito-web-rifacimento')
FONDO = '0x141a3d'; K = 2; W, H = 1920, 1080; REG = (80, 48, 1760, 790)
T = {1: 'Arriva la mail.', 2: 'Un clic.', 3: 'Nessun termine dimenticato.', 4: 'Il lavoro entra nel riepilogo.',
     5: 'Il fascicolo si ordina.', 6: 'La pratica va avanti.', 7: 'Il lavoro prende valore.'}
O, OD_, D = 'Outlook', 'OneDrive', 'Dashboard INNOVALEX'

OUTA = (30, 95, 800, 450)      # Outlook: lista e riquadro di lettura vuoto
OUTB = (40, 110, 1120, 630)    # Outlook: lista e mail aperta
PT = (356, 60, 1030, 520)      # Outlook: mail intera e parte alta del pannello
PT2 = (356, 22, 1030, 456)     # pannello scorso: Assegna a, fino alla riga di Avv. Sara Lombrici (sotto ci sono i collaboratori di prova)
PB = (356, 278, 1030, 505)     # Outlook: mail e parte bassa del pannello (sotto la riga con l'indirizzo)
SF = (1070, 253, 322, 26)      # riga con l'indirizzo del mittente nel pannello (da coprire)
OD = (286, 52, 1090, 613)      # OneDrive: elenco della cartella
MAIN = (256, 50, 1136, 639)    # demo: pagina senza il menu laterale
AR = (286, 140, 1090, 613)     # demo: archivio email, prime righe
CRON = (276, 150, 660, 371)    # demo: cronologia della pratica (colonna sinistra)
RC = (925, 150, 455, 256)      # demo: colonna destra della pratica (a sinistra c'è "Archivio non disponibile")
PIENO = (0, 0, 1392, 783)
ASS = (276, 240, 800, 450)     # demo: ultime assegnazioni
DLG1 = (346, 30, 700, 394)     # demo: avviso al cliente, parte alta
DLG2 = (346, 360, 700, 394)    # demo: avviso al cliente, parte bassa con Invia
DLG3 = (346, 180, 700, 394)    # demo: conferma dell'invio

def S(scena, src, a, b, sp, rit, sub, dove, sfoca=None):
    return dict(scena=scena, src=src, a=a, b=b, sp=sp, rit=rit, sub=sub, dove=dove, sfoca=sfoca)

LISTA = [
    dict(scena=0, tipo='foto', d=3.0),
    S(1, 'A2-arrivo', 15.2, 19.2, 1.0, OUTA, 'Il cliente scrive allo studio.', O),
    S(1, 'A2-arrivo', 19.6, 25.0, 1.0, OUTB, 'Approva la bozza del ricorso e ricorda un termine.', O),
    S(2, 'B2-pannello', 2.4, 4.4, 1.0, PT, 'Apri INNOVALEX dentro Outlook.', O, sfoca=4.0),
    S(2, 'B2-pannello', 5.0, 16.4, 1.4, PT, 'Il cliente è già riconosciuto. Scegli la pratica.', O, sfoca=0),
    S(3, 'B2-pannello', 18.0, 24.0, 1.3, PB, 'La scadenza è letta dal testo della mail.', O),
    S(3, 'B2-pannello', 26.0, 30.4, 1.0, PB, 'La confermi tu, con un clic.', O),
    S(2, 'B2c-pannello', 16.4, 19.4, 1.0, PB, 'Assegni la mail a una collaboratrice.', O),
    S(2, 'B2c-pannello', 20.4, 24.9, 1.0, PT2, 'Assegni la mail a una collaboratrice.', O),
    S(4, 'B2c-pannello', 26.0, 29.6, 1.0, PB, 'Includi la mail nel riepilogo attività.', O),
    S(4, 'B2c-pannello', 30.4, 33.6, 1.0, PB, 'Scegli la tariffa.', O),
    S(4, 'B2c-pannello', 36.0, 40.2, 1.3, PB, 'Controlli le ore stimate.', O),
    S(4, 'B2c-pannello', 41.0, 47.0, 1.3, PB, 'Conferma. Da qui fa tutto INNOVALEX.', O),
    S(5, 'C2-studio', 1.8, 4.4, 1.0, OD, 'Nella cartella della collaboratrice a cui hai assegnato la mail.', OD_),
    S(5, 'C2-studio', 12.6, 16.2, 1.0, OD, 'La cartella della pratica: mail, allegati, recap.', OD_),
    S(5, 'C2-studio', 22.4, 27.0, 1.0, OD, 'La mail di oggi è già archiviata.', OD_),
    S(5, 'C2-studio', 36.4, 39.6, 1.0, OD, 'Gli allegati sono al loro posto.', OD_),
    S(5, 'E1-archivio', 9.6, 14.6, 1.0, AR, 'In archivio, collegata a cliente e pratica, con la scadenza confermata.', D),
    S(5, 'E2-team-pratica', 7.8, 12.7, 1.0, ASS, "L'assegnazione compare tra i carichi dello studio.", D),
    S(5, 'E2-team-pratica', 14.0, 19.4, 1.0, MAIN, 'Dentro la pratica: fase, team, valore.', D),
    S(5, 'E2-team-pratica', 24.2, 27.4, 1.0, MAIN, 'La checklist, le ore, le scadenze.', D),
    S(5, 'E2-team-pratica', 30.6, 36.6, 1.0, CRON, 'Ogni azione fatta dal pannello resta in cronologia.', D),
    S(5, 'E2-team-pratica', 46.4, 49.8, 1.0, RC, 'La scadenza confermata, con chi la segue.', D),
    S(5, 'E2-team-pratica', 57.0, 60.4, 1.0, RC, 'La collaboratrice ha la sua cartella di lavoro.', D),
    S(5, 'E3-crm', 7.6, 11.0, 1.0, MAIN, 'Nella scheda del cliente, la mail tra le email recenti.', D),
    S(6, 'E5-pipeline', 5.4, 9.2, 1.0, MAIN, 'Sposti la pratica alla fase successiva.', D),
    S(6, 'E5-pipeline', 12.6, 16.6, 1.0, DLG1, "Il cliente riceve l'aggiornamento.", D),
    S(6, 'E5-pipeline', 18.0, 19.9, 1.0, DLG2, "Il cliente riceve l'aggiornamento.", D),
    S(6, 'E5-pipeline', 20.3, 23.2, 1.0, DLG3, "Il cliente riceve l'aggiornamento.", D),
    S(7, 'E4-attivita', 6.0, 11.4, 1.2, MAIN, 'Le ore della mail sono tra le attività, con il loro valore.', D),
    S(7, 'E6-riepilogo', 3.0, 6.8, 1.0, MAIN, 'Chiedi il riepilogo per il cliente.', D),
    S(7, 'E6-riepilogo', 11.0, 13.2, 1.0, MAIN, 'Confermi le ore stimate.', D),
    S(7, 'E6-riepilogo', 15.0, 20.4, 1.0, MAIN, 'Riepilogo attività e proforma sono pronti.', D),
    S(7, 'E6-riepilogo', 24.0, 27.4, 1.0, MAIN, 'Li invii al cliente con un clic.', D),
    S(7, 'E6-riepilogo', 37.0, 41.2, 1.0, MAIN, 'Segni la fattura inviata.', D),
    S(7, 'E6-riepilogo', 46.2, 50.6, 1.0, MAIN, "Fino all'incasso.", D),
    dict(scena=8, tipo='fine', d=5.0),
]

def run(a):
    r = subprocess.run(a, capture_output=True, text=True)
    if r.returncode: sys.exit('ERRORE ffmpeg:\n' + ' '.join(a)[:1500] + '\n' + r.stderr[-1500:])
def durata(f): return float(subprocess.check_output([FP, '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).decode())
def pari(v): return int(round(v / 2)) * 2

def monta(solo=None):
    d_seg = os.path.join(M, 'completo2'); os.makedirs(d_seg, exist_ok=True); os.makedirs(os.path.join(M, 'grafica'), exist_ok=True)
    grafiche, piano = [], []
    for i, s in enumerate(LISTA):
        seg = os.path.join(d_seg, f's{i:02d}.mp4')
        if s.get('tipo') == 'fine':
            g = os.path.join(M, 'grafica', f'fine-{W}.png'); grafiche.append(dict(out=g, W=W, H=H, tipo='fine')); piano.append((i, s, seg, g, None)); continue
        if s.get('tipo') == 'foto': piano.append((i, s, seg, None, None)); continue
        cx, cy, cw, ch = [pari(v * K) for v in s['rit']]
        sc = min(REG[2] / cw, REG[3] / ch); CW, CH = pari(cw * sc), pari(ch * sc)
        X, Y = REG[0] + (REG[2] - CW) // 2, REG[1] + (REG[3] - CH) // 2
        chiave = hashlib.md5(f"{s['scena']}|{s['sub']}|{s['dove']}|{X}|{Y}|{CW}|{CH}".encode()).hexdigest()[:10]
        g = os.path.join(M, 'grafica', f'c2-{chiave}.png')
        if not any(x['out'] == g for x in grafiche): grafiche.append(dict(out=g, W=W, H=H, tipo='cornice', card=[X, Y, CW, CH], testo=T[s['scena']], sub=s['sub'], dove=s['dove']))
        piano.append((i, s, seg, g, (cx, cy, cw, ch, CW, CH, X, Y)))
    elenco = os.path.join(M, 'grafica', 'elenco-completo2.json'); json.dump(grafiche, open(elenco, 'w'), ensure_ascii=False)
    subprocess.run(['node', os.path.join(QUI, 'grafica.mjs'), elenco], check=True, cwd=QUI)
    for i, s, seg, g, geo in piano:
        if solo and i not in solo and os.path.exists(seg): continue
        if s.get('tipo') == 'foto':
            foto = os.path.join(SITO, 'public', 'hero', 'hero-studio.png'); n = int(s['d'] * 30)
            run([FF, '-y', '-loglevel', 'error', '-loop', '1', '-i', foto, '-vf',
                 f"scale=3840:2160:flags=lanczos,zoompan=z='1+0.07*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s=1920x1080:fps=30,fade=t=in:st=0:d=0.5,format=yuv420p",
                 '-t', str(s['d']), '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', seg]); continue
        if s.get('tipo') == 'fine':
            run([FF, '-y', '-loglevel', 'error', '-loop', '1', '-i', g, '-vf', 'fps=30,format=yuv420p', '-t', str(s['d']), '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', seg]); continue
        cx, cy, cw, ch, CW, CH, X, Y = geo
        f = os.path.join(R, s['src'] + '.mp4'); d = (s['b'] - s['a']) / s['sp']; pre = ''
        if s['sfoca'] is not None:
            bx, by, bw, bh = [pari(v * K) for v in SF]; t = max(0.0, s['sfoca'] - s['a'])
            pre = f"split[m][b];[b]crop={bw}:{bh}:{bx}:{by},scale=12:2:flags=area,scale={bw}:{bh}:flags=bilinear,gblur=sigma=6[bb];[m][bb]overlay={bx}:{by}:enable='gte(t,{t:.2f})',"
        fc = (f"[0:v]{pre}crop={cw}:{ch}:{cx}:{cy},scale={CW}:{CH}:flags=lanczos,setpts=PTS/{s['sp']},fps=30[v];"
              f"color=c={FONDO}:s={W}x{H}:r=30[bg];[bg][v]overlay={X}:{Y}:shortest=1[c];[c][1:v]overlay=0:0,format=yuv420p[o]")
        run([FF, '-y', '-loglevel', 'error', '-ss', str(s['a']), '-t', str(s['b'] - s['a']), '-i', f, '-loop', '1', '-i', g,
             '-filter_complex', fc, '-map', '[o]', '-t', f'{d:.3f}', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', seg])
    segs = [p[2] for p in piano]; dur = [durata(x) for x in segs]
    ins = []; [ins.extend(['-i', x]) for x in segs]
    fc, prec, t, tempi = [], '[0:v]', dur[0], [(0, 0.0)]
    for j in range(1, len(segs)):
        dd = 0.45 if piano[j][1]['scena'] != piano[j - 1][1]['scena'] else 0.25
        fc.append(f"{prec}[{j}:v]xfade=transition=fade:duration={dd}:offset={t - dd:.3f}[x{j}]"); prec = f'[x{j}]'
        tempi.append((piano[j][1]['scena'], round(t - dd, 2), piano[j][1].get('sub', ''))); t += dur[j] - dd
    uscita = os.path.join(M, 'completo2.mp4')
    run([FF, '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(fc), '-map', prec, '-an', '-c:v', 'libx264', '-crf', '15', '-preset', 'medium', '-pix_fmt', 'yuv420p', uscita])
    json.dump(dict(durata=t, inizi=tempi), open(os.path.join(M, 'completo2-tempi.json'), 'w'), ensure_ascii=False)
    print(f'completo2: {t:.1f} s → {uscita}')

if __name__ == '__main__':
    solo = None
    if '--solo' in sys.argv: solo = set(int(x) for x in sys.argv[sys.argv.index('--solo') + 1].split(','))
    monta(solo)
