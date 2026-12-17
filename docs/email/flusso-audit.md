# Flusso email dell'Audit delle 18:30 (bozza del 17/12/2026, da approvare)

Mittente `INNOVALEX <federico@mail.innovalexai.it>`, risposte a `info@innovalexai.it`. Testi sempre al plurale.

- **Mail 1, subito:** parte dal sito (`api/_email.js`, `mailAudit`) quando il contatto entra nella lista 3.
- **Mail 2-5:** automazione su Brevo.
  - Ingresso: contatto aggiunto alla lista 3 «Audit 18:30».
  - Condizione subito dopo l'ingresso: attributo CONSENSO_EMAIL = sì. Il sito lo scrive solo per chi spunta la casella facoltativa «Acconsento a ricevere analisi personalizzate, casi studio e consigli via email». Chi non la spunta riceve solo la mail 1 (l'Audit).
  - Uscita: il contatto è nella lista 4 «Diagnosi», cioè ha compilato il form della Diagnosi.
  - Ogni mail ha il link di disiscrizione di Brevo.
- **Variabili:**
  - `{{ contact.NOME }}` è l'attributo NOME, normalizzato dal sito («mario» diventa «Mario»).
  - I link alla Diagnosi portano al form di /video (`#contatti`), così chi prenota entra nella lista 4 ed esce dal flusso.

Fonti dei fatti: il PDF (`public/audit/innovalex-audit-18-30.pdf`) e il sito. Non c'è nessun dato inventato. L'esempio del conto è segnato come esempio.

---

## Mail 2, giorno 2

**Oggetto:** {{ contact.NOME }}, hai fatto il conto?
**Anteprima:** Il punteggio su 14 e il costo in euro, letti in un minuto.

Buongiorno {{ contact.NOME }},

due giorni fa ti abbiamo inviato L'Audit delle 18:30. Se l'hai compilato, hai due numeri: un punteggio su 14 e un costo in euro l'anno.

Il punteggio:
- **0-4, struttura leggera:** hai già buone regole. Intervieni solo dove hai segnato 2.
- **5-9, emorragia silenziosa:** lo studio regge grazie al tuo sforzo, e lo paghi con le tue sere.
- **10-14, collo di bottiglia critico:** aggiungere ore alla giornata non risolve, rimanda.

Il conto è a pagina 6. Un esempio: 5 ore a settimana × 46 settimane × 100 € l'ora = 23.000 € l'anno. Sono solo le tue ore, senza i collaboratori e senza le parcelle mai incassate.

Non l'hai ancora fatto? Bastano 10 minuti.
**[Riapri L'Audit (PDF)]**

Se sei a 5 punti o più, nella Diagnosi di 20 minuti guardiamo insieme dove va quel tempo nel tuo studio, partendo dalla tua casella email.
**[Prenota la Diagnosi di 20 minuti]** → https://www.innovalexai.it/video#contatti

Il team di INNOVALEX

---

## Mail 3, giorno 4

**Oggetto:** 9 avvocati, 5.850 email al mese: cosa è cambiato a Roma
**Anteprima:** Allegati, documenti dei clienti, proforme e solleciti.

Buongiorno {{ contact.NOME }},

INNOVALEX è nato dentro uno studio legale vero: SCLN Legal Network, a Roma. Oggi lo usano ogni giorno 9 avvocati, su 5.850 email al mese.

Tre cose che nell'Audit hai letto come problemi, e come le gestisce oggi quello studio:

- **Allegati:** ogni allegato viene rinominato e archiviato con uno standard unico. Finora sono 7.211, e chiunque li trova in pochi secondi.
- **Documenti dei clienti:** il cliente riceve un link e li carica direttamente nella pratica. Niente più foto sparse su WhatsApp.
- **Proforme e solleciti:** la proforma nasce dal riepilogo delle attività, e i solleciti cortesi partono da soli. Quando la fattura è pagata, si fermano.

In 2 minuti puoi vedere una giornata di lavoro, dalla prima mail del mattino all'uscita alle 18:30.
**[Guarda il video]** → https://www.innovalexai.it/video

Vuoi capire cosa cambierebbe nel tuo studio?
**[Prenota la Diagnosi di 20 minuti]** → https://www.innovalexai.it/video#contatti

Il team di INNOVALEX

---

## Mail 4, giorno 7

**Oggetto:** Le 3 domande che ci fanno tutti gli avvocati
**Anteprima:** Dati dei clienti, errori dell'AI, abitudini da cambiare.

Buongiorno {{ contact.NOME }},

quando un avvocato vede INNOVALEX per la prima volta, le domande sono quasi sempre queste tre.

**1. Dove finiscono i dati dei miei clienti?**
Su server in Europa, nel rispetto del GDPR. L'AI non viene mai addestrata sui dati del tuo studio.

**2. E se l'AI sbaglia?**
L'AI propone, tu confermi. Niente viene archiviato, inviato o messo in scadenza senza un tuo clic.

**3. Devo cambiare programmi e abitudini?**
No. INNOVALEX parte dalla casella email che usi già ogni giorno, Outlook o un altro provider IMAP. Niente migrazioni, niente abitudini nuove.

Se hai una quarta domanda, rispondi a questa mail: le risposte le legge Federico Garau, il fondatore. Se preferisci parlarne a voce, ci bastano 20 minuti.
**[Prenota la Diagnosi di 20 minuti]** → https://www.innovalexai.it/video#contatti

Il team di INNOVALEX

---

## Mail 5, giorno 10

**Oggetto:** Ultima mail sull'Audit
**Anteprima:** Poi non ti scriviamo più su questo.

Buongiorno {{ contact.NOME }},

questa è l'ultima mail della serie sull'Audit delle 18:30.

Se il tuo punteggio era alto e vuoi capire cosa cambierebbe nel tuo studio, la Diagnosi funziona così:
- dura 20 minuti ed è gratuita;
- parli direttamente con Federico Garau, il fondatore;
- partiamo dai flussi reali del tuo studio, non da una demo generica.

**[Prenota la Diagnosi di 20 minuti]** → https://www.innovalexai.it/video#contatti

Se non è il momento, nessun problema: L'Audit resta tuo, e puoi rifare il conto quando vuoi.
**[Riapri L'Audit (PDF)]**

Il team di INNOVALEX
