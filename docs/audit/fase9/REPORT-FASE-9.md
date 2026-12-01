# Fase 9: tono dei testi sul target

1/12/2026. **In produzione dalle 11:21.** Nessun ritorno indietro.

| Cosa | Valore |
|---|---|
| Commit sul ramo | a1bfd9e |
| Merge su main | 71f8e99 |
| Deploy nuovo | https://sito-bmgb546ww-innovalexs-projects.vercel.app |
| Deploy precedente, a cui tornare | https://sito-7c9nq0fnc-innovalexs-projects.vercel.app (merge 5d69811) |

## Testi prima e dopo

| Dove | Prima | Dopo |
|---|---|---|
| Menu | Analisi gratuita | Prenota l'analisi |
| Pulsanti: prima schermata, Visibilità Economica, riepilogo, Risultati, form, 404 | Prenota l'analisi gratuita | Prenota l'analisi del tuo studio |
| Prima schermata, 440 h | l'anno perse sulla posta, per avvocato | l'anno assorbite dalla posta, per avvocato |
| Prima schermata, 66.000 € | di lavoro che ogni anno non diventa fattura, per avvocato | di lavoro svolto che ogni anno non arriva in fattura, per avvocato |
| Nota | Esempio per un avvocato che perde 2 ore... | Esempio per un avvocato che passa 2 ore... |
| Problema, 37% | della giornata diventa lavoro fatturabile. | della giornata, in media, diventa lavoro fatturato negli studi legali. |
| Problema, 750 € | al giorno di valore bruciato per avvocato. A 150 € l'ora, con 5 ore su 8 che non diventano fattura. | al giorno di lavoro che resta fuori dalla fattura, per avvocato. Cinque ore a 150 €: lavoro che lo studio fa già, ma non vede. |
| Calcolatore, apertura | La domanda vera non è quanto costa INNOVALEX. È quanto ti sta già costando non averlo. Inserisci i dati del tuo studio, il calcolo confronta il costo reale del tuo metodo attuale, non quello di altri software. | Anche uno studio che funziona lascia sul tavolo tempo e fatturato. Inserisci i dati del tuo studio: il calcolo parte dai tuoi numeri e mostra quanto lavoro già svolto può arrivare in fattura. |
| Calcolatore, ipotesi | metà delle ore che oggi perdi sulla posta torna nel report e diventa fattura. | metà delle ore che oggi passi sulla posta arriva in fattura. |
| Calcolatore, campo | Ore/giorno perse su email | Ore/giorno sulla posta |
| Calcolatore, risultato | Ore/mese recuperate; Risparmio mensile | Ore/mese restituite allo studio; Valore recuperabile al mese |
| Riepilogo | Oggi solo il 37% della giornata diventa fattura. Il resto se ne va tra archiviazione, ricerche, recap e rincorse. INNOVALEX toglie il lavoro manuale e porta nel report il valore che oggi si perde. | Il lavoro il tuo studio lo fa già. INNOVALEX ti restituisce il tempo che se ne va tra archiviazione, ricerche, recap e rincorse, e porta in fattura il lavoro che oggi non vedi. |
| Form, titolo | Analisi gratuita del tuo studio, in 30 minuti | Analisi del tuo studio, in 30 minuti |
| Form, riga nuova | | L'analisi è gratuita e riservata. |
| Form, chiusura | Alla fine dei 30 minuti sai esattamente quanto ti sta costando il tuo metodo attuale. | Alla fine dei 30 minuti sai quanto tempo puoi restituire allo studio e quanto lavoro già svolto può arrivare in fattura. |
| FAQ segretaria | ultima frase: Oppure, se non hai ancora quella risorsa, ti dice se ti serve davvero assumerla. | tolta |

Funzioni del riepilogo: attività e valore, proforma e fatturazione al posto di report. Tutte già attive. Valori inviati a /api/lead, data-cta ed eventi delle statistiche invariati. api/ identica.

## Prove

- 1166 su 1166 in anteprima, 1167 su 1167 in produzione, confronto dei testi senza differenze, npm test e dati strutturati ok. Dodici prove nuove, a sei larghezze.
- Rispetto alla produzione di prima cambiano solo i punti 1-8.
- Pulsanti su una riga a ogni larghezza; menu senza sovrapposizioni da 360 a 1440 px. A 390 px il pulsante del menu è largo 128 px (prima 123). Le due etichette del risultato vanno su due righe intere.
- **Una soglia alzata.** La prova sulla riga del riepilogo chiedeva al massimo 75 caratteri a 1024 px e oltre. Il testo nuovo arriva a 78, nello stesso riquadro di prima (672 px). Con testo esatto e grafica invariata ho portato la soglia a 80, solo lì.
- Il confronto dell'impaginazione a 390 esclude le parti cambiate; fuori da quelle, 446 elementi su 446 identici.

## Produzione, senza cache

/contratti, /contratti/privacy, /contratti/terms, /robots.txt, /sitemap.xml: **identici, byte per byte**. Identiche anche sitemap nuove, icone e immagine di condivisione. Cambiano home, privacy, cookie e 404 (il menu; nella 404 anche il pulsante). Frasi nuove presenti, nessuna vecchia, FAQ uguale al JSON-LD, console pulita a 1440 e 390.

## A 390 px

| Prima schermata | Calcolatore | Form |
|---|---|---|
| ![](prima-schermata-390.jpg) | ![](calcolatore-390.jpg) | ![](form-390.jpg) |

## Rimasti com'erano

- Nel calcolatore, accanto ai tre sistemi: "recupera il 50% delle ore perse". Sotto le ore: "recuperate per avvocato". Titolo: "Quanto vi sta costando...".
- Consenso del form e privacy dicono ancora "analisi gratuita", come richiesto. /anteprima/sistema (noindex) mostra ancora il vecchio pulsante.
