# Capitolo 10: La Prima Voce

Mappa dell'albero delle scelte. File generato da `tools/gen-tree.js`, non modificare a mano: i contenuti stanno in `src/chapters/ch10/`.

## Regole del sistema

- Ogni scena ha **4 scelte visibili** (A-D) e **2 esiti nascosti** decisi da un d10 dopo la scelta: **10** = successo critico, **1** = fallimento critico (10% ciascuno). Gli esiti critici hanno una destinazione e un valore di Acid Rain propri.
- **Acid Rain** parte da 0%. La scelta A di ogni scena è la **serie ideale** (valore 0). Allontanarsi dall'ideale aggiunge **+5%**. Tornarci toglie un valore che dipende dalla scena (-5, -10, -15, -20). Un fallimento critico aggiunge +10. Il valore resta tra 0 e 100.
- A **100%** scatta il tifone su Night City: game over.
- Le scelte "di attesa" tornano sulla stessa scena con +5%: rappresentano il tempo che passa verso l'asta delle 05:30.
- Dopo ogni scelta il gioco mostra un riquadro **Esito** con la scelta fatta, il d10 e il testo di raccordo (`ch[i][3]` nei dati) prima della scena successiva.

## Prologo: come è finito il capitolo precedente

| Finale precedente | Prologo | Acid Rain di partenza |
|---|---|---|
| Il Coro libero | `i1` La domanda del Coro → `c1` | 0% |
| Una voce al sicuro | `i2` Il Coro chiuso → `c1` | 10% |
| Il patto con Ravel | `i3` Il messaggio di Ravel → `c1` | 10% |
| Il silenzio di Mira | `i4` L'ultima voce → `c1` | 15% |

## Serie ideale

`c1` Il messaggio senza mittente → `c2` Il piano → `m1` Il molo dei pescatori → `c3` Il lungomare → `c4` L'atrio → `m2` L'ala ovest → `c5` L'ala est → `c6` La sala della Matrice → `m3` L'archivio delle nenie → `c7` Il corridoio di servizio → `c8` L'ufficio di Voss → `m4` La biblioteca → `c9` La scogliera → `m5` Il sentiero sulla scogliera → `c10` La scelta della Prima Voce → `e1` Il Coro e la città

## Diagramma

```mermaid
flowchart TD
  c1["c1: Il messaggio senza mittente"]
  d1["d1: Il rooftop bar"]
  d2["d2: La strada costiera"]
  c2["c2: Il piano"]
  d3["d3: Il posto di blocco"]
  c3["c3: Il lungomare"]
  d4["d4: Il cancello dell'Istituto"]
  c4["c4: L'atrio"]
  d5["d5: Il giardino interno"]
  c5["c5: L'ala est"]
  d6["d6: Dentro la Matrice"]
  c6["c6: La sala della Matrice"]
  d7["d7: Il piano inferiore"]
  c7["c7: Il corridoio di servizio"]
  c8["c8: L'ufficio di Voss"]
  d8["d8: Il tetto dell'Istituto"]
  c9["c9: La scogliera"]
  c10["c10: La scelta della Prima Voce"]
  m1["m1: Il molo dei pescatori"]
  m2["m2: L'ala ovest"]
  m3["m3: L'archivio delle nenie"]
  m4["m4: La biblioteca"]
  m5["m5: Il sentiero sulla scogliera"]
  e1(["e1: Il Coro e la città"])
  e2(["e2: La custode"])
  e3(["e3: Il contratto di Voigt"])
  e4(["e4: La pace di Marta"])
  e5(["e5: Flatline sulla scogliera"])
  c1 ==>|"A 0"| c2
  c1 -->|"B +5"| d1
  c1 -->|"D +5"| c1
  d1 ==>|"A 0"| c2
  d1 -->|"C +5"| d2
  d1 -->|"D +5"| d1
  d2 ==>|"A 0"| m1
  d2 -->|"C +10"| d3
  d2 -->|"D 0"| c2
  c2 ==>|"A 0"| m1
  c2 -->|"C +5"| d3
  c2 -->|"D +5"| c2
  d3 ==>|"A 0"| c4
  d3 -->|"C +5"| d4
  d3 -->|"D 0"| m1
  c3 ==>|"A 0"| c4
  c3 -->|"C +5"| d4
  c3 -->|"D +5"| c3
  d4 ==>|"A 0"| m2
  d4 -->|"C +5"| d5
  d4 -->|"D 0"| c4
  c4 ==>|"A 0"| m2
  c4 -->|"C +5"| d5
  c4 -->|"D +5"| c4
  d5 ==>|"A 0"| c6
  d5 -->|"C +5"| d6
  d5 -->|"D +5"| d5
  c5 ==>|"A 0"| c6
  c5 -->|"C +10"| d6
  c5 -->|"D +5"| c5
  d6 ==>|"A 0"| m3
  d6 -->|"C +10"| d7
  d6 -->|"D +5"| c6
  c6 ==>|"A 0"| m3
  c6 -->|"C +10"| d7
  c6 -->|"D +5"| c6
  d7 ==>|"A 0"| c8
  d7 -->|"C +5"| d8
  d7 -->|"D 0"| m3
  c7 ==>|"A 0"| c8
  c7 -->|"C +10"| d8
  c7 -->|"D +5"| c7
  c8 ==>|"A 0"| m4
  c8 -->|"C +10"| d8
  c8 -->|"D +5"| c8
  d8 ==>|"A 0"| m4
  d8 -->|"C +10"| d8
  d8 -->|"D 0"| c8
  c9 ==>|"A 0"| m5
  c9 -->|"C +10"| d8
  c9 -->|"D +5"| c9
  c10 ==>|"A 0"| e1
  c10 -->|"B 0"| e2
  c10 -->|"C 0"| e3
  c10 -->|"D 0"| e4
  m1 ==>|"A 0"| c3
  m1 -->|"C +5"| d3
  m1 -->|"D +5"| m1
  m2 ==>|"A 0"| c5
  m2 -->|"C +5"| d5
  m2 -->|"D +5"| m2
  m3 ==>|"A 0"| c7
  m3 -->|"C +5"| d7
  m3 -->|"D +5"| m3
  m4 ==>|"A 0"| c9
  m4 -->|"C +5"| d8
  m4 -->|"D +5"| m4
  m5 ==>|"A 0"| c10
  m5 -->|"C +5"| d8
  m5 -->|"D +5"| m5
```

Linea doppia = serie ideale. I rami critici sono nelle tabelle sotto.

## Scene

### `c1` Il messaggio senza mittente

Deviazione. 03:20, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prepara il deck e parti subito per Pacifica | `c2` Il piano | 0% |
| B | Avvisa Teo e Rina e partite insieme | `d1` Il rooftop bar | +5% |
| C | Controlla chi ha scritto il messaggio | `c2` Il piano | -5% |
| D | Aspetta un secondo segnale | `c1` Il messaggio senza mittente | +5% |
| 10 | *Successo critico* | `m1` Il molo dei pescatori | -15% |
| 1 | *Fallimento critico* | `d1` Il rooftop bar | +10% |

### `d1` Il rooftop bar

Deviazione. 03:50, Rooftop bar, Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Chiedi a Teo cosa ricorda della voce | `c2` Il piano | 0% |
| B | Prepara il furgone e parti | `c2` Il piano | -5% |
| C | Analizza la fotografia con il deck | `d2` La strada costiera | +5% |
| D | Resta a guardare la pioggia | `d1` Il rooftop bar | +5% |
| 10 | *Successo critico* | `m1` Il molo dei pescatori | -15% |
| 1 | *Fallimento critico* | `d2` La strada costiera | +10% |

### `d2` La strada costiera

Deviazione. 04:20, Strada costiera, verso Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendi una strada secondaria | `m1` Il molo dei pescatori | 0% |
| B | Sabota le auto con il deck | `m1` Il molo dei pescatori | -10% |
| C | Accosta e affrontali | `d3` Il posto di blocco | +10% |
| D | Rallenta e lascia che ti superino | `c2` Il piano | 0% |
| 10 | *Successo critico* | `m1` Il molo dei pescatori | -20% |
| 1 | *Fallimento critico* | `d3` Il posto di blocco | +10% |

### `c2` Il piano

Deviazione. 04:40, Rifugio di Teo, Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Dividete i compiti: Teo fuori, Rina alla guida, tu dentro | `m1` Il molo dei pescatori | 0% |
| B | Entra da sola e lascia Teo e Rina al furgone | `m1` Il molo dei pescatori | +5% |
| C | Studia i varchi dell'Istituto con il deck | `d3` Il posto di blocco | +5% |
| D | Discuti ancora il piano | `c2` Il piano | +5% |
| 10 | *Successo critico* | `c4` L'atrio | -20% |
| 1 | *Fallimento critico* | `d3` Il posto di blocco | +10% |

### `d3` Il posto di blocco

Deviazione. 05:10, Posto di blocco, Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Presenta un'identità falsa da tecnico | `c4` L'atrio | 0% |
| B | Spegni le telecamere con il deck | `c4` L'atrio | -10% |
| C | Aggira il blocco a piedi | `d4` Il cancello dell'Istituto | +5% |
| D | Fai marcia indietro | `m1` Il molo dei pescatori | 0% |
| 10 | *Successo critico* | `m2` L'ala ovest | -20% |
| 1 | *Fallimento critico* | `d4` Il cancello dell'Istituto | +10% |

### `c3` Il lungomare

Deviazione. 05:40, Lungomare, Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Percorri il lungomare con passo tranquillo | `c4` L'atrio | 0% |
| B | Passa dal giardino sul retro | `c4` L'atrio | -5% |
| C | Osserva l'Istituto con il deck | `d4` Il cancello dell'Istituto | +5% |
| D | Aspetta l'alba su una panchina | `c3` Il lungomare | +5% |
| 10 | *Successo critico* | `m2` L'ala ovest | -20% |
| 1 | *Fallimento critico* | `d4` Il cancello dell'Istituto | +10% |

### `d4` Il cancello dell'Istituto

Deviazione. 06:10, Istituto Aster.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Entra dal cancello con passo sicuro | `m2` L'ala ovest | 0% |
| B | Spegni le auto con il deck | `m2` L'ala ovest | -10% |
| C | Aspetta Teo e Rina prima di entrare | `d5` Il giardino interno | +5% |
| D | Torna al furgone | `c4` L'atrio | 0% |
| 10 | *Successo critico* | `m2` L'ala ovest | -25% |
| 1 | *Fallimento critico* | `d5` Il giardino interno | +10% |

### `c4` L'atrio

Deviazione. 06:30, Istituto Aster, atrio.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Segui la luce azzurra sotto l'acqua | `m2` L'ala ovest | 0% |
| B | Leggi la targa e cerca altre firme | `m2` L'ala ovest | -5% |
| C | Cerca guardie con il deck | `d5` Il giardino interno | +5% |
| D | Resta in silenzio nell'atrio | `c4` L'atrio | +5% |
| 10 | *Successo critico* | `c6` La sala della Matrice | -20% |
| 1 | *Fallimento critico* | `d5` Il giardino interno | +10% |

### `d5` Il giardino interno

Deviazione. 07:00, Istituto Aster, giardino interno.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Siediti accanto a lui e ascolta | `c6` La sala della Matrice | 0% |
| B | Chiedigli perché ha lasciato che Orbital la prendesse | `c6` La sala della Matrice | -5% |
| C | Chiedigli subito dov'è la Matrice | `d6` Dentro la Matrice | +5% |
| D | Resta in silenzio tra i limoni | `d5` Il giardino interno | +5% |
| 10 | *Successo critico* | `c6` La sala della Matrice | -25% |
| 1 | *Fallimento critico* | `d6` Dentro la Matrice | +10% |

### `c5` L'ala est

Deviazione. 07:30, Istituto Aster, ala est.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Avvicinati alla porta con la chiave | `c6` La sala della Matrice | 0% |
| B | Ascolta le voci dietro le porte | `c6` La sala della Matrice | -5% |
| C | Forza la porta con il deck | `d6` Dentro la Matrice | +10% |
| D | Resta nel corridoio e aspetta | `c5` L'ala est | +5% |
| 10 | *Successo critico* | `m3` L'archivio delle nenie | -20% |
| 1 | *Fallimento critico* | `d6` Dentro la Matrice | +10% |

### `d6` Dentro la Matrice

Deviazione. 08:00, NET, architettura Aster.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascolta Marta senza interromperla | `m3` L'archivio delle nenie | 0% |
| B | Chiedile come fermare Memoria | `m3` L'archivio delle nenie | -5% |
| C | Attraversa la porta buia | `d7` Il piano inferiore | +10% |
| D | Esci subito dal NET | `c6` La sala della Matrice | +5% |
| 10 | *Successo critico* | `m3` L'archivio delle nenie | -25% |
| 1 | *Fallimento critico* | `d7` Il piano inferiore | +10% |

### `c6` La sala della Matrice

Deviazione. 08:20, Istituto Aster, sottosuolo.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascolta cosa ha da offrirti Voigt | `m3` L'archivio delle nenie | 0% |
| B | Chiedi a Voss di parlare per primo | `m3` L'archivio delle nenie | -5% |
| C | Collega il deck alla sfera | `d7` Il piano inferiore | +10% |
| D | Resta in silenzio e osserva | `c6` La sala della Matrice | +5% |
| 10 | *Successo critico* | `c8` L'ufficio di Voss | -25% |
| 1 | *Fallimento critico* | `d7` Il piano inferiore | +10% |

### `d7` Il piano inferiore

Deviazione. 08:50, Istituto Aster, piano inferiore.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Segui la pianta fino al giardino | `c8` L'ufficio di Voss | 0% |
| B | Spegni le luci d'emergenza con il deck | `c8` L'ufficio di Voss | -5% |
| C | Cerca altre cartelle nell'acqua | `d8` Il tetto dell'Istituto | +5% |
| D | Torna alla scala principale | `m3` L'archivio delle nenie | 0% |
| 10 | *Successo critico* | `c8` L'ufficio di Voss | -20% |
| 1 | *Fallimento critico* | `d8` Il tetto dell'Istituto | +10% |

### `c7` Il corridoio di servizio

Deviazione. 09:10, Istituto Aster, corridoio di servizio.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Chiedile cosa succede a chi non può pagare | `c8` L'ufficio di Voss | 0% |
| B | Chiedile di liberare gli altri fantasmi in cambio di Marta | `c8` L'ufficio di Voss | -5% |
| C | Prova a metterla fuori gioco con il deck | `d8` Il tetto dell'Istituto | +10% |
| D | Fai finta di non capire e prendi tempo | `c7` Il corridoio di servizio | +5% |
| 10 | *Successo critico* | `m4` La biblioteca | -20% |
| 1 | *Fallimento critico* | `d8` Il tetto dell'Istituto | +10% |

### `c8` L'ufficio di Voss

Deviazione. 09:40, Istituto Aster, ufficio di Voss.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Promettigli di trovare una soluzione | `m4` La biblioteca | 0% |
| B | Chiedi a Voss di unirsi a voi | `m4` La biblioteca | -5% |
| C | Prendi l'interruttore e minaccialo | `d8` Il tetto dell'Istituto | +10% |
| D | Rileggi i quaderni sullo scaffale | `c8` L'ufficio di Voss | +5% |
| 10 | *Successo critico* | `m5` Il sentiero sulla scogliera | -20% |
| 1 | *Fallimento critico* | `d8` Il tetto dell'Istituto | +10% |

### `d8` Il tetto dell'Istituto

Deviazione. 10:10, Tetto, Istituto Aster.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Parla con lui e convincilo ad abbassare l'arma | `m4` La biblioteca | 0% |
| B | Spegni il suo auricolare con il deck | `m4` La biblioteca | -5% |
| C | Corri verso il bordo del tetto | `d8` Il tetto dell'Istituto | +10% |
| D | Scendi per la scala di servizio | `c8` L'ufficio di Voss | 0% |
| 10 | *Successo critico* | `m4` La biblioteca | -25% |
| 1 | *Fallimento critico* | `d8` Il tetto dell'Istituto | +10% |

### `c9` La scogliera

Deviazione. 10:50, Scogliera, Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Resta accanto a Voss e Marta | `m5` Il sentiero sulla scogliera | 0% |
| B | Mostra le prove che Ravel ha raccolto | `m5` Il sentiero sulla scogliera | -5% |
| C | Consegna la Prima Voce a Voigt | `d8` Il tetto dell'Istituto | +10% |
| D | Aspetta e cerca un'altra via | `c9` La scogliera | +5% |
| 10 | *Successo critico* | `m5` Il sentiero sulla scogliera | -25% |
| 1 | *Fallimento critico* | `d8` Il tetto dell'Istituto | +10% |

### `c10` La scelta della Prima Voce

Deviazione. 11:30, Pacifica, all'alba.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Libera Marta e tutte le voci nel NET aperto | `e1` Il Coro e la città | 0% |
| B | Nascondi Marta e custodiscila con Voss | `e2` La custode | 0% |
| C | Consegna la Matrice a Voigt in cambio dei tuoi amici | `e3` Il contratto di Voigt | 0% |
| D | Lascia che Marta si spenga con Voss | `e4` La pace di Marta | 0% |
| 10 | *Successo critico* | `e1` Il Coro e la città | -25% |
| 1 | *Fallimento critico* | `e5` Flatline sulla scogliera | +10% |

### `m1` Il molo dei pescatori

Deviazione. 05:50, Molo vecchio, Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Chiedile di raccontare cosa ha sentito | `c3` Il lungomare | 0% |
| B | Offrile dei soldi per una barca | `c3` Il lungomare | +5% |
| C | Chiedile se ha visto uomini in grigio | `d3` Il posto di blocco | +5% |
| D | Ringraziala e va' avanti | `m1` Il molo dei pescatori | +5% |
| 10 | *Successo critico* | `c3` Il lungomare | -15% |
| 1 | *Fallimento critico* | `d3` Il posto di blocco | +10% |

### `m2` L'ala ovest

Deviazione. 07:10, Istituto Aster, ala ovest.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascolta la registrazione fino in fondo | `c5` L'ala est | 0% |
| B | Spegni il registratore e vai avanti | `c5` L'ala est | -5% |
| C | Cerca altre registrazioni nella stanza | `d5` Il giardino interno | +5% |
| D | Resta nell'ala a guardare i disegni | `m2` L'ala ovest | +5% |
| 10 | *Successo critico* | `c5` L'ala est | -20% |
| 1 | *Fallimento critico* | `d5` Il giardino interno | +10% |

### `m3` L'archivio delle nenie

Deviazione. 08:40, NET, archivio Aster.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascolta la tua voce da bambina | `c7` Il corridoio di servizio | 0% |
| B | Lascia la voce dov'è e va' avanti | `c7` Il corridoio di servizio | -5% |
| C | Apri altri scaffali | `d7` Il piano inferiore | +5% |
| D | Resta nell'archivio ad ascoltare | `m3` L'archivio delle nenie | +5% |
| 10 | *Successo critico* | `c7` Il corridoio di servizio | -15% |
| 1 | *Fallimento critico* | `d7` Il piano inferiore | +10% |

### `m4` La biblioteca

Deviazione. 10:00, Istituto Aster, piano superiore.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Leggi il diario fino in fondo | `c9` La scogliera | 0% |
| B | Fotografa il diario e va' avanti | `c9` La scogliera | -5% |
| C | Cerca un passaggio dietro gli scaffali | `d8` Il tetto dell'Istituto | +5% |
| D | Resta a leggere ancora | `m4` La biblioteca | +5% |
| 10 | *Successo critico* | `c9` La scogliera | -15% |
| 1 | *Fallimento critico* | `d8` Il tetto dell'Istituto | +10% |

### `m5` Il sentiero sulla scogliera

Deviazione. 11:10, Sentiero sulla scogliera, Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Cammina accanto a Voss e Marta | `c10` La scelta della Prima Voce | 0% |
| B | Chiedi a Ravel cosa ne pensa | `c10` La scelta della Prima Voce | +5% |
| C | Fermati a guardare il mare | `d8` Il tetto dell'Istituto | +5% |
| D | Siediti su una pietra e aspetta | `m5` Il sentiero sulla scogliera | +5% |
| 10 | *Successo critico* | `c10` La scelta della Prima Voce | -20% |
| 1 | *Fallimento critico* | `d8` Il tetto dell'Istituto | +10% |

## Finali

| Id | Tipo | Titolo |
|---|---|---|
| `e1` | ideale | Il Coro e la città |
| `e2` | alternativo | La custode |
| `e3` | alternativo | Il contratto di Voigt |
| `e4` | alternativo | La pace di Marta |
| `e5` | tragico | Flatline sulla scogliera |

## Varianti di percorso

Il prologo scelto attiva varianti di testo (destinazioni e Acid Rain restano invariati).

### `miraSpenta`

Attivata da: Il silenzio di Mira.

- `c5` L'ala est: successo critico
- `m3` L'archivio delle nenie: scelte C
- `c7` Il corridoio di servizio: successo critico
- `c10` La scelta della Prima Voce: testo
- `e1` Il Coro e la città: testo


Il finale di tifone (game over) non è una scena: lo genera il motore quando Acid Rain raggiunge 100%.

## Per i capitoli successivi

- I finali `e1`-`e4` sono i punti di ingresso del Capitolo 11. 
- Stato da portare avanti (non ancora implementato): finale raggiunto, Acid Rain finale, eventuali oggetti (badge, busta di Mako, eddies).
