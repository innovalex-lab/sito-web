# Fase 10: ultime pulizie

1/12/2026. **In produzione dalle 12:12.** Nessun ritorno indietro.

| Cosa | Valore |
|---|---|
| Commit sul ramo | 16bb655 |
| Merge su main | 3975e83 |
| Deploy nuovo | https://sito-88wz67snu-innovalexs-projects.vercel.app |
| Deploy precedente, a cui tornare | https://sito-bmgb546ww-innovalexs-projects.vercel.app (merge 71f8e99) |

## Testi prima e dopo

| Dove | Prima | Dopo |
|---|---|---|
| A1 Richiesta del calcolo | Ti inviamo un report personalizzato con il dettaglio del costo nascosto e la configurazione... | Ti inviamo il calcolo personalizzato, con il dettaglio del valore che oggi non vedi e la configurazione... |
| A2 Come funziona | ore nel report, fino alla proforma | ore nel riepilogo della pratica, fino alla proforma |
| A3 Meccanismo | Dall'attività al report, senza timesheet. | Dall'attività alla parcella, senza timesheet. |
| A4 Includi. | includi l'attività nel report, con un click | includi l'attività nel riepilogo del cliente, con un click |
| A5 Stima, se serve. | entra subito nel report. | entra subito nel riepilogo. |
| A6 Conferma. | Prima di generare il report o la proforma rivedi... | Prima del riepilogo o della proforma rivedi... |
| A7 Richiesta di conferma | Prima di generare il report | Prima della proforma |
| A8 Numeri che puoi mostrare | Ogni euro del report... | Ogni euro del riepilogo... |
| A9 Ciclo, titolo | Dal report all'incasso, in automatico. | Dal lavoro svolto all'incasso, in automatico. |
| A10 Ciclo, primo passo | Report | Riepilogo |
| A11 Ciclo, Proforma | appena confermi il report. | appena confermi il riepilogo. |
| A12 Fattura, nota | Dal report di novembre | Dal riepilogo di novembre |
| A13 Fatturato | il valore nascosto entra nel report. / prima del report. | il lavoro che non vedevi arriva in fattura. / prima della proforma. |
| A14 Caso | report economici per pratica e cliente | riepiloghi economici per pratica e cliente |
| A15 FAQ segretaria | costruire report a mano | costruire riepiloghi a mano |
| A16 FAQ aspettative | che tipo di report ricevi | quali numeri ricevi |
| A17 FAQ parcella | Posso preparare la parcella direttamente dal report? / Sì. Prima di generare il report rivedi... | Posso preparare la parcella direttamente da INNOVALEX? / Sì. Prima rivedi... |
| A18 Chi siamo (nascosta) | report che prima non esistevano | numeri che prima non esistevano |
| B Moduli | recupera il 50% / l'8% / il 7% delle ore perse | recupera il 50% / l'8% / il 7% delle ore sulla posta |
| B Sotto le ore | al giorno recuperate per avvocato | al giorno restituite a ogni avvocato |

Funzioni: stesse promesse, tutte attive. Dove la frase ora parla di parcella, proforma o fattura, è collegata a proforma e fatturazione.

## Ricerca delle parole nell'HTML di produzione

- "report": nella home solo la fonte Clio e la grafica del pannello ("Includi nel report", la sua descrizione per i lettori di schermo e il nome interno della classe). Nelle altre pagine mai.
- "ore perse" e "bruciato": mai, in nessuna pagina.
- "Risparmio": mai nella home. **Una volta nella Privacy Policy** ("risparmio mensile", fra i dati inviati dal calcolatore). Lasciato: la privacy non andava toccata, e il campo inviato si chiama ancora così.

## Pagina di lavoro

/anteprima/sistema in produzione risponde 404; resta nelle anteprime. I fogli di stile, prima due, ora sono uno: stesso contenuto, stesso ordine, più la regola qui sotto.

## Una regola di stile in più

A 390 px le quote dei moduli vanno su due righe (prima una), e "posta" restava da sola. Aggiunto text-wrap: balance a quella riga: stesse misure e stessi colori, due righe bilanciate. "1,0 h al giorno restituite a ogni avvocato" sta su tre righe, come il testo di prima.

## Prove

- 1174 su 1174 in anteprima, 1175 su 1175 in produzione (8 nuove); confronto dei testi: nessuna differenza; npm test e dati strutturati ok.
- Rispetto a prima cambiano solo A, B e C, più la regola di stile.
- Adattate: numero di pagine in produzione (4), conteggi dei testi, riferimento dell'impaginazione a 390 senza quote e frase in evidenza (441 elementi identici su 441).
- In produzione, senza cache: /contratti, /contratti/privacy, /contratti/terms, /robots.txt, /sitemap.xml **identici, byte per byte**. Privacy, cookie e 404 cambiano solo nel collegamento al foglio di stile.
- A 1440 e 390: frasi nuove presenti, FAQ uguale al JSON-LD, console pulita.
