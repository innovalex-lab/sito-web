#!/usr/bin/env python3
"""Montaggio del video "Come funziona", terza versione (4/12 pomeriggio).
Scritta INNOVALEX che cresce, cartello con il titolo prima di ogni scena, schermata intera con zoom veloce sul clic,
una sola frase grande sotto l'inquadratura. Uso: python3 monta3.py [--solo N,N...]
I riquadri sono in punti CSS della pagina ripresa (16:9; il girato ha 2 punti veri per punto CSS)."""
import hashlib, json, os, subprocess, sys

FF, FP = '/opt/homebrew/bin/ffmpeg', '/opt/homebrew/bin/ffprobe'
QUI = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(QUI, '..', 'riprese'); M = os.path.join(QUI, '..', 'montaggio')
FONDO = '0x141a3d'; K = 2; W, H = 1920, 1080; CARD = (208, 36, 1504, 846); DZ = 0.5
O, OD_, D = 'Outlook', 'OneDrive', 'Dashboard INNOVALEX'

def Q(x, y, w): return (x, y, w, round(w * 9 / 16))
PIENO = (0, 0, 1392, 783)
LISTA_O = Q(30, 95, 800)       # Outlook: lista delle mail
MAIL_O = Q(250, 95, 1142)      # Outlook: mail aperta
PT = Q(592, 60, 800)           # Outlook: mail e parte alta del pannello
PB = Q(592, 333, 800)          # Outlook: mail e parte bassa del pannello
PT2 = (581, 22, 811, 456)      # pannello scorso: Assegna a, fino alla riga di Avv. Sara Lombrici (sotto: collaboratori di prova)
PBW = (466, 262, 926, 521)     # pannello in fondo: riepilogo, tariffa, ore, Conferma (sopra: collaboratori di prova)
SF = (1070, 253, 322, 26)      # riga con l'indirizzo del mittente nel pannello (da coprire)
OD = Q(286, 40, 1106)          # OneDrive: elenco
AR = Q(286, 170, 1090)         # demo: archivio email
ASS = Q(286, 250, 948)         # demo: ultime assegnazioni
PIPE = Q(276, 150, 1116)       # demo: pipeline
DLG_A = Q(346, 40, 700)        # demo: finestra, parte alta
DLG_B = Q(346, 389, 700)       # demo: finestra, parte bassa
DLG_C = Q(346, 190, 700)       # demo: finestra di conferma
ECO = Q(276, 155, 1116)        # demo: pagine economiche, senza menu

def S(src, a, b, testo, dove, rit=PIENO, zoom=None, sp=1.0, sfoca=None):
    return dict(src=src, a=a, b=b, sp=sp, rit=rit, zoom=zoom or [], testo=testo, dove=dove, sfoca=sfoca)
def T(testo): return dict(tipo='titolo', testo=testo, d=1.75)

LISTA = [
    dict(tipo='logo', d=2.6),
    T('Arriva la mail.'),
    S('A2-arrivo', 15.6, 19.2, 'Il cliente scrive allo studio.', O, zoom=[(16.9, LISTA_O)]),
    S('A2-arrivo', 19.3, 24.0, 'Nel testo c’è un termine: il 17 dicembre.', O, rit=LISTA_O, zoom=[(20.1, MAIL_O)]),
    T('Un clic.'),
    S('B2-pannello', 2.3, 4.4, 'Apri INNOVALEX dentro Outlook.', O, sfoca=4.0),
    S('B2-pannello', 5.0, 7.2, 'Apri INNOVALEX dentro Outlook.', O, sfoca=0),
    S('B2-pannello', 7.2, 16.3, 'Il cliente è già riconosciuto. Scegli la pratica.', O, zoom=[(7.5, PT)], sp=1.5, sfoca=0),
    T('Nessun termine dimenticato.'),
    S('B2-pannello', 16.5, 24.3, 'La scadenza è letta dal testo della mail.', O, rit=PT, zoom=[(16.7, PB)], sp=1.5, sfoca=0),
    S('B2-pannello', 26.0, 30.0, 'La confermi tu, con un clic.', O, rit=PB),
    T('Assegni con un clic.'),
    S('B2c-pannello', 15.2, 18.2, 'Assegni la mail a una collaboratrice.', O, rit=PB),
    S('B2c-pannello', 20.8, 24.9, 'Assegni la mail a una collaboratrice.', O, rit=PT2),
    T('Il lavoro entra nel riepilogo.'),
    S('B2c-pannello', 26.0, 29.4, 'Includi la mail nel riepilogo attività.', O, rit=PBW),
    S('B2c-pannello', 30.6, 32.9, 'Scegli la tariffa e controlli le ore stimate.', O, rit=PBW),
    S('B2c-pannello', 36.4, 39.7, 'Scegli la tariffa e controlli le ore stimate.', O, rit=PBW, sp=1.3),
    S('B2c-pannello', 41.0, 46.2, 'Conferma. Da qui fa tutto INNOVALEX.', O, rit=PBW, sp=1.3),
    T('Il fascicolo si ordina.'),
    S('C2-studio', 1.9, 4.1, 'Nella cartella della collaboratrice: mail, allegati, recap.', OD_),
    S('C2-studio', 12.7, 15.6, 'Nella cartella della collaboratrice: mail, allegati, recap.', OD_, zoom=[(13.0, OD)]),
    S('C2-studio', 23.0, 26.2, 'Mail e allegati sono già al loro posto.', OD_, rit=OD),
    S('C2-studio', 37.1, 39.5, 'Mail e allegati sono già al loro posto.', OD_, rit=OD),
    S('E1-archivio', 9.8, 14.2, 'In dashboard la mail è collegata a cliente e pratica.', D, zoom=[(10.2, AR)], sp=1.15),
    T('Sai sempre chi fa cosa.'),
    S('E2-team-pratica', 1.6, 6.2, 'Sai sempre cosa sta facendo ogni collaboratore.', D, zoom=[(2.8, PIPE)], sp=1.2),
    S('E2-team-pratica', 8.8, 12.4, 'Sai sempre cosa sta facendo ogni collaboratore.', D, zoom=[(9.2, ASS)], sp=1.2),
    T('La pratica va avanti.'),
    S('E5-pipeline', 4.8, 9.6, 'Sai a che punto è ogni pratica.', D, zoom=[(6.9, PIPE)], sp=1.2),
    S('E5-pipeline', 10.8, 15.8, 'Cambi fase: il cliente riceve l’aggiornamento.', D, zoom=[(11.5, DLG_A)], sp=1.2),
    S('F2-documenti', 3.4, 8.4, 'Chiedi i documenti al cliente.', D, zoom=[(4.6, DLG_B)], sp=1.2),
    S('F2-documenti', 9.4, 14.2, 'Chiedi i documenti al cliente.', D, rit=DLG_B, sp=2.4),
    S('F2-documenti', 17.8, 22.8, 'Li carica da un link: arrivano nella pratica.', D, rit=DLG_B, zoom=[(18.7, DLG_C)], sp=1.2),
    T('Il lavoro prende valore.'),
    S('E6-riepilogo', 2.8, 5.8, 'Le ore della mail hanno già un valore. Le confermi.', D, zoom=[(3.4, ECO)], sp=1.15),
    S('E6-riepilogo', 10.3, 13.2, 'Le ore della mail hanno già un valore. Le confermi.', D, rit=ECO, sp=1.15),
    S('E6-riepilogo', 15.3, 19.6, 'Riepilogo attività e proforma sono pronti.', D, rit=ECO, sp=1.15),
    S('E6-riepilogo', 23.3, 27.4, 'Li invii al cliente con un clic.', D, rit=ECO, sp=1.15),
    T('Nessun pagamento dimenticato.'),
    S('F1-solleciti', 2.4, 8.2, 'Una fattura è scaduta: il sollecito è già pronto.', D, zoom=[(4.4, ECO)], sp=1.4),
    S('F1-solleciti', 14.2, 19.4, 'Una fattura è scaduta: il sollecito è già pronto.', D, rit=ECO, sp=1.5),
    S('F1-solleciti', 20.0, 23.8, 'Lo invii con un clic.', D, rit=ECO),
    S('F1-solleciti', 58.0, 60.6, 'Arriva il pagamento: segni Pagata e i solleciti si fermano.', D, sp=1.1),
    S('F1-solleciti', 62.1, 67.2, 'Arriva il pagamento: segni Pagata e i solleciti si fermano.', D, zoom=[(63.4, ECO)], sp=1.1),
    dict(tipo='fine', d=4.2),
]

def run(a):
    r = subprocess.run(a, capture_output=True, text=True)
    if r.returncode: sys.exit('ERRORE ffmpeg:\n' + ' '.join(a)[:2500] + '\n' + r.stderr[-1500:])
def durata(f): return float(subprocess.check_output([FP, '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).decode())
def pari(v): return int(round(v / 2)) * 2

def zoompan(s):
    """Espressioni per zoompan: dal riquadro di partenza ai successivi, ognuno in DZ secondi a partire dal suo istante."""
    ex = {}
    for c, nome in ((0, 'x'), (1, 'y'), (2, 'w')):
        e = f"{s['rit'][c] * K:.1f}"; prec = s['rit']
        for t, r in s['zoom']:
            T0 = (t - s['a']) / s['sp']; p = f"clip((on/30-{T0:.3f})/{DZ},0,1)"
            e += f"+({(r[c] - prec[c]) * K:.1f})*({p}*{p}*(3-2*{p}))"; prec = r
        ex[nome] = e
    return f"zoompan=z='iw/({ex['w']})':x='{ex['x']}':y='{ex['y']}':d=1:s={CARD[2]}x{CARD[3]}:fps=30"

def monta(solo=None):
    d_seg = os.path.join(M, 'completo3'); os.makedirs(d_seg, exist_ok=True); os.makedirs(os.path.join(M, 'grafica'), exist_ok=True)
    grafiche, piano = [], []
    def grafica(g):
        if not any(x['out'] == g['out'] for x in grafiche): grafiche.append(g)
        return g['out']
    for i, s in enumerate(LISTA):
        seg = os.path.join(d_seg, f's{i:02d}.mp4'); tipo = s.get('tipo', 'ripresa')
        if tipo == 'logo': g = grafica(dict(out=os.path.join(M, 'grafica', 'logo3.png'), W=3840, H=2160, tipo='logo'))
        elif tipo == 'fine': g = grafica(dict(out=os.path.join(M, 'grafica', f'fine-{W}.png'), W=W, H=H, tipo='fine'))
        elif tipo == 'titolo': g = grafica(dict(out=os.path.join(M, 'grafica', 't3-' + hashlib.md5(s['testo'].encode()).hexdigest()[:10] + '.png'), W=W, H=H, tipo='titolo', testo=s['testo']))
        else: g = grafica(dict(out=os.path.join(M, 'grafica', 'c3-' + hashlib.md5((s['testo'] + s['dove']).encode()).hexdigest()[:10] + '.png'), W=W, H=H, tipo='cornice3', card=list(CARD), testo=s['testo'], dove=s['dove']))
        piano.append((i, s, seg, g, tipo))
    elenco = os.path.join(M, 'grafica', 'elenco-completo3.json'); json.dump(grafiche, open(elenco, 'w'), ensure_ascii=False)
    subprocess.run(['node', os.path.join(QUI, 'grafica.mjs'), elenco], check=True, cwd=QUI)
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
        f = os.path.join(R, s['src'] + '.mp4'); d = (s['b'] - s['a']) / s['sp']; pre = ''
        if s['sfoca'] is not None:
            bx, by, bw, bh = [pari(v * K) for v in SF]; t = max(0.0, s['sfoca'] - s['a'])
            pre = f"split[m][b];[b]crop={bw}:{bh}:{bx}:{by},scale=12:2:flags=area,scale={bw}:{bh}:flags=bilinear,gblur=sigma=6[bb];[m][bb]overlay={bx}:{by}:enable='gte(t,{t:.2f})',"
        if s['zoom']: quadro = f"setpts=PTS/{s['sp']},fps=30,{zoompan(s)}"
        else:
            cx, cy, cw, ch = [pari(v * K) for v in s['rit']]
            quadro = f"crop={cw}:{ch}:{cx}:{cy},scale={CARD[2]}:{CARD[3]}:flags=lanczos,setpts=PTS/{s['sp']},fps=30"
        fc = (f"[0:v]{pre}{quadro}[v];color=c={FONDO}:s={W}x{H}:r=30[bg];[bg][v]overlay={CARD[0]}:{CARD[1]}:shortest=1[c];[c][1:v]overlay=0:0,format=yuv420p[o]")
        run([FF, '-y', '-loglevel', 'error', '-ss', str(s['a']), '-t', str(s['b'] - s['a']), '-i', f, '-loop', '1', '-i', g,
             '-filter_complex', fc, '-map', '[o]', '-t', f'{d:.3f}', *enc, seg])
    segs = [p[2] for p in piano]; dur = [durata(x) for x in segs]
    ins = []; [ins.extend(['-i', x]) for x in segs]
    fc, prec, t, tempi = [], '[0:v]', dur[0], [dict(i=0, t=0.0, testo='(scritta)')]
    for j in range(1, len(segs)):
        a, b = piano[j - 1], piano[j]
        dd = 0.35 if 'ripresa' not in (a[4], b[4]) or a[4] != b[4] else (0.2 if a[1]['testo'] == b[1]['testo'] else 0.3)
        fc.append(f"{prec}[{j}:v]xfade=transition=fade:duration={dd}:offset={t - dd:.3f}[x{j}]"); prec = f'[x{j}]'
        tempi.append(dict(i=j, t=round(t - dd, 2), tipo=b[4], testo=b[1].get('testo', ''))); t += dur[j] - dd
    uscita = os.path.join(M, 'completo3.mp4')
    run([FF, '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(fc), '-map', prec, '-an', '-c:v', 'libx264', '-crf', '15', '-preset', 'medium', '-pix_fmt', 'yuv420p', uscita])
    json.dump(dict(durata=t, inizi=tempi), open(os.path.join(M, 'completo3-tempi.json'), 'w'), ensure_ascii=False)
    print(f'completo3: {t:.1f} s → {uscita}')

if __name__ == '__main__':
    solo = None
    if '--solo' in sys.argv: solo = set(int(x) for x in sys.argv[sys.argv.index('--solo') + 1].split(','))
    monta(solo)
