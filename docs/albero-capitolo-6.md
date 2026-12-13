# Capitolo 6: Il debito di Mira

Mappa dell'albero delle scelte. File generato da `tools/gen-tree.js`, non modificare a mano: i contenuti stanno in `src/chapters/ch6/`.

## Regole del sistema

- Ogni scena ha **4 scelte visibili** (A-D) e **2 esiti nascosti** decisi da un d10 dopo la scelta: **10** = successo critico, **1** = fallimento critico (10% ciascuno). Gli esiti critici hanno una destinazione e un valore di Acid Rain propri.
- **Acid Rain** parte da 0%. La scelta A di ogni scena è la **serie ideale** (valore 0). Allontanarsi dall'ideale aggiunge **+5%**. Tornarci toglie un valore che dipende dalla scena (-5, -10, -15, -20). Un fallimento critico aggiunge +10. Il valore resta tra 0 e 100.
- A **100%** scatta il tifone su Night City: game over.
- Le scelte "di attesa" tornano sulla stessa scena con +5%: rappresentano il tempo che passa verso l'asta delle 05:30.
- Dopo ogni scelta il gioco mostra un riquadro **Esito** con la scelta fatta, il d10 e il testo di raccordo (`ch[i][3]` nei dati) prima della scena successiva.

## Prologo: come è finito il capitolo precedente

| Finale precedente | Prologo | Acid Rain di partenza |
|---|---|---|
| Mira | `i1` Un indirizzo a Night City → `c1` | 0% |
| Il fuoco nel bidone | `i2` Un nome sussurrato → `c1` | 10% |
| Il prezzo del passato | `i3` Il favore di Mako → `c1` | 10% |
| Metà di Mira | `i4` Un frammento → `c1` | 15% |

## Serie ideale

`c1` Un nome e un invito → `c2` L'abito e il nome → `m1` Il guardaroba → `c3` Il salone del gala → `c4` I corridoi privati → `m2` La cucina di servizio → `c5` L'ascensore privato → `c6` L'ufficio di Kessler → `m3` La galleria dei ritratti → `c7` La cassaforte di Kessler → `c8` Kessler → `m4` La scala di servizio → `c9` Il lockdown → `m5` Il montacarichi → `c10` L'eliporto → `e1` La verità di Kessler

## Diagramma

```mermaid
flowchart TD
  c1["c1: Un nome e un invito"]
  d1["d1: La voce di Teo"]
  d2["d2: Il prezzo di Vesper"]
  c2["c2: L'abito e il nome"]
  d3["d3: Il cancello"]
  c3["c3: Il salone del gala"]
  d4["d4: Lo sguardo di Hex"]
  c4["c4: I corridoi privati"]
  d5["d5: Hex"]
  c5["c5: L'ascensore privato"]
  d6["d6: Il vano dei cavi"]
  c6["c6: L'ufficio di Kessler"]
  d7["d7: La stanza del panico"]
  c7["c7: La cassaforte di Kessler"]
  d8["d8: Il cornicione"]
  c8["c8: Kessler"]
  c9["c9: Il lockdown"]
  c10["c10: L'eliporto"]
  m1["m1: Il guardaroba"]
  m2["m2: La cucina di servizio"]
  m3["m3: La galleria dei ritratti"]
  m4["m4: La scala di servizio"]
  m5["m5: Il montacarichi"]
  e1(["e1: La verità di Kessler"])
  e2(["e2: Il conto saldato"])
  e3(["e3: Il prezzo delle prove"])
  e4(["e4: Il disco gettato"])
  e5(["e5: Flatline sull'eliporto"])
  c1 ==>|"A 0"| c2
  c1 -->|"B +5"| d1
  c1 -->|"D +5"| c1
  d1 ==>|"A 0"| c2
  d1 -->|"C +5"| d2
  d1 -->|"D +5"| d1
  d2 ==>|"A 0"| c2
  d2 -->|"C +10"| d3
  d2 -->|"D 0"| d1
  c2 ==>|"A 0"| m1
  c2 -->|"C +5"| d3
  c2 -->|"D +5"| c2
  d3 ==>|"A -5"| c4
  d3 -->|"C +10"| d4
  d3 -->|"D +5"| m1
  c3 ==>|"A 0"| c4
  c3 -->|"C +5"| d4
  c3 -->|"D +5"| c3
  d4 ==>|"A 0"| m2
  d4 -->|"D +5"| d4
  c4 ==>|"A 0"| m2
  c4 -->|"C +5"| d5
  c4 -->|"D +5"| c4
  d5 ==>|"A +5"| c6
  d5 -->|"C +5"| d5
  d5 -->|"D 0"| m1
  c5 ==>|"A 0"| c6
  c5 -->|"C +5"| d6
  c5 -->|"D 0"| c4
  d6 ==>|"A 0"| c6
  d6 -->|"C +5"| d6
  d6 -->|"D 0"| c4
  c6 ==>|"A 0"| m3
  c6 -->|"C +5"| d7
  c6 -->|"D +5"| c6
  d7 ==>|"A 0"| m3
  d7 -->|"C +10"| d8
  d7 -->|"D +5"| d7
  c7 ==>|"A 0"| c8
  c7 -->|"C +10"| d8
  c7 -->|"D +5"| c7
  d8 ==>|"A 0"| m4
  d8 -->|"C +10"| d8
  d8 -->|"D 0"| m3
  c8 ==>|"A 0"| m4
  c8 -->|"C +10"| d8
  c8 -->|"D +5"| c8
  c9 ==>|"A 0"| m5
  c9 -->|"C +5"| d8
  c9 -->|"D +5"| c9
  c10 ==>|"A 0"| e1
  c10 -->|"B 0"| e2
  c10 -->|"C 0"| e3
  c10 -->|"D 0"| e4
  m1 ==>|"A 0"| c3
  m1 -->|"C +5"| d4
  m1 -->|"D +5"| m1
  m2 ==>|"A 0"| c5
  m2 -->|"C +5"| d5
  m2 -->|"D +5"| m2
  m3 ==>|"A 0"| c7
  m3 -->|"C +10"| d7
  m3 -->|"D +5"| m3
  m4 ==>|"A 0"| c9
  m4 -->|"C +5"| d8
  m4 -->|"D 0"| c8
  m5 ==>|"A 0"| c10
  m5 -->|"C +5"| d8
  m5 -->|"D +5"| m5
```

Linea doppia = serie ideale. I rami critici sono nelle tabelle sotto.

## Scene

### `c1` Un nome e un invito

Deviazione. 19:00, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Cerca la lista degli invitati e scegli un'identità | `c2` L'abito e il nome | 0% |
| B | Chiama Teo e digli dove stai andando | `d1` La voce di Teo | +5% |
| C | Hackera il server del gala e cancella i controlli | `c2` L'abito e il nome | -5% |
| D | Aspetta ancora un po' per essere sicura | `c1` Un nome e un invito | +5% |
| 10 | *Successo critico* | `m1` Il guardaroba | -15% |
| 1 | *Fallimento critico* | `d1` La voce di Teo | +10% |

### `d1` La voce di Teo

Deviazione. 19:20, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascoltalo e ti fai spiegare cosa sa di Kessler | `c2` L'abito e il nome | 0% |
| B | Digli che andrai comunque e riaggancia | `c2` L'abito e il nome | -5% |
| C | Chiedigli di venire con te | `d2` Il prezzo di Vesper | +5% |
| D | Tienilo in linea e prendi tempo | `d1` La voce di Teo | +5% |
| 10 | *Successo critico* | `m1` Il guardaroba | -15% |
| 1 | *Fallimento critico* | `d2` Il prezzo di Vesper | +10% |

### `d2` Il prezzo di Vesper

Deviazione. 20:00, Rooftop bar, Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Paga il prezzo pieno per la busta migliore | `c2` L'abito e il nome | 0% |
| B | Contratta e prendi la busta media | `c2` L'abito e il nome | +5% |
| C | Ruba una busta mentre lei guarda altrove | `d3` Il cancello | +10% |
| D | Torna a casa e pensa a un altro piano | `d1` La voce di Teo | 0% |
| 10 | *Successo critico* | `m1` Il guardaroba | -20% |
| 1 | *Fallimento critico* | `d3` Il cancello | +10% |

### `c2` L'abito e il nome

Deviazione. 21:00, Boutique, Corporate Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Indossa l'abito e controlla l'identità con il deck | `m1` Il guardaroba | 0% |
| B | Chiedi al sarto di nascondere una lama e un mini-deck | `m1` Il guardaroba | -5% |
| C | Rifiuta l'abito e vai con i tuoi vestiti | `d3` Il cancello | +5% |
| D | Aspetta che il sarto finisca altri lavori | `c2` L'abito e il nome | +5% |
| 10 | *Successo critico* | `c4` I corridoi privati | -20% |
| 1 | *Fallimento critico* | `d3` Il cancello | +10% |

### `d3` Il cancello

Deviazione. 21:40, Cancello della torre Redwood.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Mostra l'invito con un sorriso sicuro | `c4` I corridoi privati | -5% |
| B | Falsifica il lettore con il deck | `c4` I corridoi privati | -10% |
| C | Spingi oltre la guardia con un'aria annoiata | `d4` Lo sguardo di Hex | +10% |
| D | Torna indietro e prova con un altro ingresso | `m1` Il guardaroba | +5% |
| 10 | *Successo critico* | `m2` La cucina di servizio | -20% |
| 1 | *Fallimento critico* | `d4` Lo sguardo di Hex | +10% |

### `c3` Il salone del gala

Deviazione. 22:10, Attico Kessler, torre Redwood.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendi un calice e muoviti tra gli ospiti con naturalezza | `c4` I corridoi privati | 0% |
| B | Presentati a Kessler e dona un grosso assegno | `c4` I corridoi privati | +5% |
| C | Scansiona la stanza con il deck alla ricerca di sensori | `d4` Lo sguardo di Hex | +5% |
| D | Osserva la sala da un angolo | `c3` Il salone del gala | +5% |
| 10 | *Successo critico* | `m2` La cucina di servizio | -20% |
| 1 | *Fallimento critico* | `d4` Lo sguardo di Hex | +10% |

### `d4` Lo sguardo di Hex

Deviazione. 22:35, Attico Kessler, torre Redwood.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Vai incontro a Hex e fingi un saluto cortese | `m2` La cucina di servizio | 0% |
| B | Allontanati verso la terrazza per perderlo | `m2` La cucina di servizio | -5% |
| C | Confondi il suo impianto con un disturbo del deck | `m2` La cucina di servizio | -10% |
| D | Resta immobile e spera che passi oltre | `d4` Lo sguardo di Hex | +5% |
| 10 | *Successo critico* | `c6` L'ufficio di Kessler | -20% |
| 1 | *Fallimento critico* | `d5` Hex | +10% |

### `c4` I corridoi privati

Deviazione. 22:50, Attico Kessler, ala privata.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Usa la spilla del sarto per chiamare l'ascensore | `m2` La cucina di servizio | 0% |
| B | Hackera il lettore e fingi un guasto | `m2` La cucina di servizio | -5% |
| C | Distrai la guardia con una finta emergenza | `d5` Hex | +5% |
| D | Aspetta nell'ombra che la guardia cambi | `c4` I corridoi privati | +5% |
| 10 | *Successo critico* | `c6` L'ufficio di Kessler | -20% |
| 1 | *Fallimento critico* | `d5` Hex | +10% |

### `d5` Hex

Deviazione. 23:10, Attico Kessler, ala privata.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Affrontalo con la pistola silenziata | `c6` L'ufficio di Kessler | +5% |
| B | Accecalo con un impulso del deck | `c6` L'ufficio di Kessler | -10% |
| C | Parla e prova a convincerlo | `d5` Hex | +5% |
| D | Fuggi nella sala del gala | `m1` Il guardaroba | 0% |
| 10 | *Successo critico* | `c6` L'ufficio di Kessler | -25% |
| 1 | *Fallimento critico* | `d6` Il vano dei cavi | +10% |

### `c5` L'ascensore privato

Deviazione. 23:20, Torre Redwood.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Inserisci il codice che Teo ti ha dato | `c6` L'ufficio di Kessler | 0% |
| B | Forza l'autenticazione con il deck | `c6` L'ufficio di Kessler | -5% |
| C | Spegni l'ascensore e sali dal vano | `d6` Il vano dei cavi | +5% |
| D | Torna al piano di sotto | `c4` I corridoi privati | 0% |
| 10 | *Successo critico* | `m3` La galleria dei ritratti | -25% |
| 1 | *Fallimento critico* | `d6` Il vano dei cavi | +10% |

### `d6` Il vano dei cavi

Deviazione. 23:40, Torre Redwood, vano ascensore.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Sali per i cavi con tutte le forze | `c6` L'ufficio di Kessler | 0% |
| B | Blocca il motore con il deck | `c6` L'ufficio di Kessler | -10% |
| C | Aspetta aggrappata a un cavo | `d6` Il vano dei cavi | +5% |
| D | Scendi di un piano e cerca un'altra porta | `c4` I corridoi privati | 0% |
| 10 | *Successo critico* | `m3` La galleria dei ritratti | -25% |
| 1 | *Fallimento critico* | `c6` L'ufficio di Kessler | +10% |

### `c6` L'ufficio di Kessler

Deviazione. 23:50, Torre Redwood, ufficio privato.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Lascia la foto dov'è e passa alla cassaforte | `m3` La galleria dei ritratti | 0% |
| B | Prendi la foto e mettila in tasca | `m3` La galleria dei ritratti | +5% |
| C | Fotografa l'ufficio con l'Agent per le prove | `d7` La stanza del panico | +5% |
| D | Siediti alla scrivania e aspetta che Kessler salga | `c6` L'ufficio di Kessler | +5% |
| 10 | *Successo critico* | `c8` Kessler | -25% |
| 1 | *Fallimento critico* | `d7` La stanza del panico | +10% |

### `d7` La stanza del panico

Deviazione. 00:15, Torre Redwood, ufficio privato.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Trattieni il fiato e forza la porta | `m3` La galleria dei ritratti | 0% |
| B | Disattiva il sistema dal deck | `m3` La galleria dei ritratti | -10% |
| C | Rompi la vetrata e scendi per il cornicione | `d8` Il cornicione | +10% |
| D | Aspetta che il gas si diradi | `d7` La stanza del panico | +5% |
| 10 | *Successo critico* | `c8` Kessler | -25% |
| 1 | *Fallimento critico* | `m3` La galleria dei ritratti | +10% |

### `c7` La cassaforte di Kessler

Deviazione. 00:30, Torre Redwood, ufficio privato.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendi il disco e girati lentamente | `c8` Kessler | 0% |
| B | Copia il disco con il deck e lascia l'originale | `c8` Kessler | -5% |
| C | Spara a Kessler appena entra | `d8` Il cornicione | +10% |
| D | Nasconditi dietro la scrivania | `c7` La cassaforte di Kessler | +5% |
| 10 | *Successo critico* | `m4` La scala di servizio | -25% |
| 1 | *Fallimento critico* | `d7` La stanza del panico | +10% |

### `d8` Il cornicione

Deviazione. 00:50, Torre Redwood, facciata.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Avanza lungo il cornicione fino alla scala antincendio | `m4` La scala di servizio | 0% |
| B | Hackera i droni e mandali via | `m4` La scala di servizio | -10% |
| C | Spara ai droni | `d8` Il cornicione | +10% |
| D | Rientra nella finestra | `m3` La galleria dei ritratti | 0% |
| 10 | *Successo critico* | `m4` La scala di servizio | -25% |
| 1 | *Fallimento critico* | `m4` La scala di servizio | +10% |

### `c8` Kessler

Deviazione. 01:00, Torre Redwood, ufficio privato.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascoltalo e chiedigli chi ha venduto il piano | `m4` La scala di servizio | 0% |
| B | Mostragli la registrazione con la sua voce | `m4` La scala di servizio | +5% |
| C | Puntagli la pistola alla fronte | `d8` Il cornicione | +10% |
| D | Esci dall'ufficio senza rispondere | `c8` Kessler | +5% |
| 10 | *Successo critico* | `m5` Il montacarichi | -25% |
| 1 | *Fallimento critico* | `d8` Il cornicione | +10% |

### `c9` Il lockdown

Deviazione. 01:20, Torre Redwood.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Mescolati agli ospiti verso l'uscita principale | `m5` Il montacarichi | 0% |
| B | Usa la scala di servizio e corri verso il tetto | `m5` Il montacarichi | -5% |
| C | Spegni le luci della torre con il deck | `d8` Il cornicione | +5% |
| D | Resta nascosta in un ripostiglio | `c9` Il lockdown | +5% |
| 10 | *Successo critico* | `m5` Il montacarichi | -25% |
| 1 | *Fallimento critico* | `d8` Il cornicione | +10% |

### `c10` L'eliporto

Deviazione. 01:50, Tetto, torre Redwood.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Consegna le prove ai media e alle autorità e lascia che Kessler risponda | `e1` La verità di Kessler | 0% |
| B | Spara a Kessler per Mira | `e2` Il conto saldato | 0% |
| C | Vendi le prove al miglior offerente | `e3` Il prezzo delle prove | 0% |
| D | Lascia le prove a Kessler e sparisci | `e4` Il disco gettato | 0% |
| 10 | *Successo critico* | `e1` La verità di Kessler | -25% |
| 1 | *Fallimento critico* | `e5` Flatline sull'eliporto | +10% |

### `m1` Il guardaroba

Deviazione. 22:00, Attico Kessler, ingresso.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Lascia il cappotto e passa sotto l'arco con calma | `c3` Il salone del gala | 0% |
| B | Fai una battuta alla ragazza del guardaroba | `c3` Il salone del gala | +5% |
| C | Disturba l'arco con il deck mentre passi | `d4` Lo sguardo di Hex | +5% |
| D | Aspetta che la fila si accorci | `m1` Il guardaroba | +5% |
| 10 | *Successo critico* | `c3` Il salone del gala | -15% |
| 1 | *Fallimento critico* | `d4` Lo sguardo di Hex | +10% |

### `m2` La cucina di servizio

Deviazione. 23:15, Attico Kessler, cucina.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Chiedi al cuoco di indicarti la scala | `c5` L'ascensore privato | 0% |
| B | Prendi un vassoio e attraversa la cucina fingendoti una cameriera | `c5` L'ascensore privato | +5% |
| C | Intercetta il cuoco e chiedigli cosa sa di Kessler | `d5` Hex | +5% |
| D | Resta nascosta dietro un frigorifero | `m2` La cucina di servizio | +5% |
| 10 | *Successo critico* | `c5` L'ascensore privato | -15% |
| 1 | *Fallimento critico* | `d5` Hex | +10% |

### `m3` La galleria dei ritratti

Deviazione. 00:20, Torre Redwood, galleria.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Studia il ritratto e cerca la porta nascosta | `c7` La cassaforte di Kessler | 0% |
| B | Scansiona la galleria con il deck | `c7` La cassaforte di Kessler | -5% |
| C | Tocca il ritratto con la mano | `d7` La stanza del panico | +10% |
| D | Resta a guardare i volti dei direttori | `m3` La galleria dei ritratti | +5% |
| 10 | *Successo critico* | `c7` La cassaforte di Kessler | -15% |
| 1 | *Fallimento critico* | `d7` La stanza del panico | +10% |

### `m4` La scala di servizio

Deviazione. 01:10, Torre Redwood, scala.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Scendi a due gradini per volta e cerca un'uscita laterale | `c9` Il lockdown | 0% |
| B | Rimani vicina al muro e lasciali passare | `c9` Il lockdown | +5% |
| C | Disattiva le luci d'emergenza e corri | `d8` Il cornicione | +5% |
| D | Torna all'ufficio | `c8` Kessler | 0% |
| 10 | *Successo critico* | `c10` L'eliporto | -20% |
| 1 | *Fallimento critico* | `d8` Il cornicione | +10% |

### `m5` Il montacarichi

Deviazione. 01:40, Torre Redwood, terrazza.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Preparati e controlla il disco | `c10` L'eliporto | 0% |
| B | Manda un messaggio a Teo per avvisarlo | `c10` L'eliporto | +5% |
| C | Ferma il montacarichi tra due piani | `d8` Il cornicione | +5% |
| D | Torna indietro al piano di sotto | `m5` Il montacarichi | +5% |
| 10 | *Successo critico* | `c10` L'eliporto | -20% |
| 1 | *Fallimento critico* | `d8` Il cornicione | +10% |

## Finali

| Id | Tipo | Titolo |
|---|---|---|
| `e1` | ideale | La verità di Kessler |
| `e2` | alternativo | Il conto saldato |
| `e3` | alternativo | Il prezzo delle prove |
| `e4` | alternativo | Il disco gettato |
| `e5` | tragico | Flatline sull'eliporto |

Il finale di tifone (game over) non è una scena: lo genera il motore quando Acid Rain raggiunge 100%.

## Per i capitoli successivi

- I finali `e1`-`e4` sono i punti di ingresso del Capitolo 7. 
- Stato da portare avanti (non ancora implementato): finale raggiunto, Acid Rain finale, eventuali oggetti (badge, busta di Mako, eddies).
