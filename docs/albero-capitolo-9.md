# Capitolo 9: Il Pettine

Mappa dell'albero delle scelte. File generato da `tools/gen-tree.js`, non modificare a mano: i contenuti stanno in `src/chapters/ch9/`.

## Regole del sistema

- Ogni scena ha **4 scelte visibili** (A-D) e **2 esiti nascosti** decisi da un d10 dopo la scelta: **10** = successo critico, **1** = fallimento critico (10% ciascuno). Gli esiti critici hanno una destinazione e un valore di Acid Rain propri.
- **Acid Rain** parte da 0%. La scelta A di ogni scena è la **serie ideale** (valore 0). Allontanarsi dall'ideale aggiunge **+5%**. Tornarci toglie un valore che dipende dalla scena (-5, -10, -15, -20). Un fallimento critico aggiunge +10. Il valore resta tra 0 e 100.
- A **100%** scatta il tifone su Night City: game over.
- Le scelte "di attesa" tornano sulla stessa scena con +5%: rappresentano il tempo che passa verso l'asta delle 05:30.
- Dopo ogni scelta il gioco mostra un riquadro **Esito** con la scelta fatta, il d10 e il testo di raccordo (`ch[i][3]` nei dati) prima della scena successiva.

## Prologo: come è finito il capitolo precedente

| Finale precedente | Prologo | Acid Rain di partenza |
|---|---|---|
| Mira nella rete | `i1` Tre settimane dopo → `c1` | 0% |
| Una voce nella testa | `i2` La voce nel socket → `c1` | 10% |
| Il prezzo di Mira | `i3` Soldi e silenzio → `c1` | 10% |
| La candela | `i4` Un'eco → `c1` | 15% |

## Serie ideale

`c1` Il Pettine sta passando → `c2` Il piano → `m1` Il mercato delle voci → `c3` La Corporate Zone → `c4` Il vano ascensori → `m2` La galleria dei ritratti → `c5` La sala controllo → `c6` Il cuore del Pettine → `m3` La stanza dei ritratti vivi → `c7` L'eliporto → `c8` La scelta di Ravel → `m4` La scala antincendio → `c9` Il tetto → `m5` Il lungomare → `c10` La scelta del Coro → `e1` Il Coro libero

## Diagramma

```mermaid
flowchart TD
  c1["c1: Il Pettine sta passando"]
  d1["d1: Il rooftop bar"]
  d2["d2: Il vagone di sicurezza"]
  c2["c2: Il piano"]
  d3["d3: I vicoli di Japantown"]
  c3["c3: La Corporate Zone"]
  d4["d4: La lobby"]
  c4["c4: Il vano ascensori"]
  d5["d5: Il piano trenta"]
  c5["c5: La sala controllo"]
  d6["d6: Dentro il Pettine"]
  c6["c6: Il cuore del Pettine"]
  d7["d7: L'ufficio di Ravel"]
  c7["c7: L'eliporto"]
  c8["c8: La scelta di Ravel"]
  d8["d8: La facciata"]
  c9["c9: Il tetto"]
  c10["c10: La scelta del Coro"]
  m1["m1: Il mercato delle voci"]
  m2["m2: La galleria dei ritratti"]
  m3["m3: La stanza dei ritratti vivi"]
  m4["m4: La scala antincendio"]
  m5["m5: Il lungomare"]
  e1(["e1: Il Coro libero"])
  e2(["e2: Una voce al sicuro"])
  e3(["e3: Il patto con Ravel"])
  e4(["e4: Il silenzio di Mira"])
  e5(["e5: Flatline sul molo"])
  c1 ==>|"A 0"| c2
  c1 -->|"B +5"| d1
  c1 -->|"D +5"| c1
  d1 ==>|"A 0"| c2
  d1 -->|"C +5"| d2
  d1 -->|"D +5"| d1
  d2 ==>|"A 0"| m1
  d2 -->|"C +5"| d3
  d2 -->|"D 0"| c2
  c2 ==>|"A 0"| m1
  c2 -->|"C +5"| d3
  c2 -->|"D +5"| c2
  d3 ==>|"A 0"| c4
  d3 -->|"C +10"| d4
  d3 -->|"D 0"| m1
  c3 ==>|"A 0"| c4
  c3 -->|"C +5"| d4
  c3 -->|"D +5"| c3
  d4 ==>|"A 0"| m2
  d4 -->|"C +10"| d5
  d4 -->|"D 0"| c4
  c4 ==>|"A 0"| m2
  c4 -->|"C +5"| d5
  c4 -->|"D +5"| c4
  d5 ==>|"A 0"| c6
  d5 -->|"C +5"| d6
  d5 -->|"D 0"| m2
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
  m1 -->|"C +5"| d2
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

### `c1` Il Pettine sta passando

Deviazione. 03:10, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Segui il Pettine a ritroso fino alla sua sorgente | `c2` Il piano | 0% |
| B | Avvisa Teo e Rina prima di muoverti | `d1` Il rooftop bar | +5% |
| C | Analizza la struttura del Pettine con calma | `c2` Il piano | -5% |
| D | Aspetta un secondo segnale prima di agire | `c1` Il Pettine sta passando | +5% |
| 10 | *Successo critico* | `m1` Il mercato delle voci | -15% |
| 1 | *Fallimento critico* | `d1` Il rooftop bar | +10% |

### `d1` Il rooftop bar

Deviazione. 03:50, Rooftop bar, Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Accetta il badge e preparate l'ingresso nella Torre | `c2` Il piano | 0% |
| B | Chiedi a Teo cosa sa davvero di Ravel | `c2` Il piano | -5% |
| C | Verifica il badge prima di fidarti | `d2` Il vagone di sicurezza | +5% |
| D | Finisci il caffè e lascia che si calmino | `d1` Il rooftop bar | +5% |
| 10 | *Successo critico* | `m1` Il mercato delle voci | -15% |
| 1 | *Fallimento critico* | `d2` Il vagone di sicurezza | +10% |

### `d2` Il vagone di sicurezza

Deviazione. 04:30, Metro, linea per la Corporate Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Clona un badge pulito dal terminale della stazione | `m1` Il mercato delle voci | 0% |
| B | Scendi una fermata prima e prosegui a piedi | `m1` Il mercato delle voci | -5% |
| C | Resta sul vagone e mescolati ai passeggeri | `d3` I vicoli di Japantown | +5% |
| D | Torna al bar e ripensa al piano | `c2` Il piano | 0% |
| 10 | *Successo critico* | `c4` Il vano ascensori | -20% |
| 1 | *Fallimento critico* | `d3` I vicoli di Japantown | +10% |

### `c2` Il piano

Deviazione. 05:00, Rifugio di Teo, Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Dividete i compiti: Teo fuori, Rina in portineria, tu dentro | `m1` Il mercato delle voci | 0% |
| B | Entra da sola e lascia Teo e Rina alla macchina | `m1` Il mercato delle voci | +5% |
| C | Studia le ronde con il deck | `d3` I vicoli di Japantown | +5% |
| D | Discuti ancora il piano | `c2` Il piano | +5% |
| 10 | *Successo critico* | `c4` Il vano ascensori | -20% |
| 1 | *Fallimento critico* | `d3` I vicoli di Japantown | +10% |

### `d3` I vicoli di Japantown

Deviazione. 05:30, Vicoli di Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Entra in un negozio e esci dal retro | `c4` Il vano ascensori | 0% |
| B | Mimetizzati in una processione di lanterne | `c4` Il vano ascensori | -5% |
| C | Affrontali a viso aperto | `d4` La lobby | +10% |
| D | Torna sui tuoi passi | `m1` Il mercato delle voci | 0% |
| 10 | *Successo critico* | `m2` La galleria dei ritratti | -20% |
| 1 | *Fallimento critico* | `d4` La lobby | +10% |

### `c3` La Corporate Zone

Deviazione. 06:10, Boutique, Corporate Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Attraversa il viale come una cliente qualunque | `c4` Il vano ascensori | 0% |
| B | Entra nella boutique e cambiati con un abito nuovo | `c4` Il vano ascensori | -5% |
| C | Controlla le telecamere con il deck | `d4` La lobby | +5% |
| D | Aspetta in disparte che il viale si svuoti | `c3` La Corporate Zone | +5% |
| 10 | *Successo critico* | `m2` La galleria dei ritratti | -20% |
| 1 | *Fallimento critico* | `d4` La lobby | +10% |

### `d4` La lobby

Deviazione. 06:40, Lobby, Torre Orbital.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Passa dritta verso l'ascensore con passo sicuro | `m2` La galleria dei ritratti | 0% |
| B | Spegni lo schermo con il deck | `m2` La galleria dei ritratti | -10% |
| C | Parla con il guardiano e chiedi di Ravel | `d5` Il piano trenta | +10% |
| D | Esci dalla lobby e riprova più tardi | `c4` Il vano ascensori | 0% |
| 10 | *Successo critico* | `m2` La galleria dei ritratti | -20% |
| 1 | *Fallimento critico* | `d5` Il piano trenta | +10% |

### `c4` Il vano ascensori

Deviazione. 07:10, Torre Orbital, vano ascensore.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Sali fino al piano 50 e prosegui a piedi | `m2` La galleria dei ritratti | 0% |
| B | Usa il badge per entrare in un piano di servizio | `m2` La galleria dei ritratti | +5% |
| C | Ferma l'ascensore tra due piani con il deck | `d5` Il piano trenta | +5% |
| D | Scendi e aspetta che qualcuno ti noti | `c4` Il vano ascensori | +5% |
| 10 | *Successo critico* | `c6` Il cuore del Pettine | -20% |
| 1 | *Fallimento critico* | `d5` Il piano trenta | +10% |

### `d5` Il piano trenta

Deviazione. 07:40, Torre Orbital, piano 30.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Entra con cautela e ascolta cosa ha da dire | `c6` Il cuore del Pettine | 0% |
| B | Mettiti alle sue spalle e stringile un braccio | `c6` Il cuore del Pettine | -5% |
| C | Spegni il terminale con il deck e vai avanti | `d6` Dentro il Pettine | +5% |
| D | Esci dall'ufficio senza rispondere | `m2` La galleria dei ritratti | 0% |
| 10 | *Successo critico* | `c6` Il cuore del Pettine | -25% |
| 1 | *Fallimento critico* | `d6` Dentro il Pettine | +10% |

### `c5` La sala controllo

Deviazione. 08:10, Torre Orbital, sala controllo.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Avvicinati al tavolo con calma | `c6` Il cuore del Pettine | 0% |
| B | Collega il deck al cristallo senza parlare | `c6` Il cuore del Pettine | -5% |
| C | Attacca Ravel alle spalle | `d6` Dentro il Pettine | +10% |
| D | Aspetta e osserva senza muoverti | `c5` La sala controllo | +5% |
| 10 | *Successo critico* | `m3` La stanza dei ritratti vivi | -20% |
| 1 | *Fallimento critico* | `d6` Dentro il Pettine | +10% |

### `d6` Dentro il Pettine

Deviazione. 08:40, NET, architettura Orbital.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Libera un'ombra e chiedile di guidarti | `m3` La stanza dei ritratti vivi | 0% |
| B | Ascolta il Coro prima di agire | `m3` La stanza dei ritratti vivi | -5% |
| C | Distruggi i denti uno per uno | `d7` L'ufficio di Ravel | +10% |
| D | Esci subito dal NET | `c6` Il cuore del Pettine | +5% |
| 10 | *Successo critico* | `m3` La stanza dei ritratti vivi | -25% |
| 1 | *Fallimento critico* | `d7` L'ufficio di Ravel | +10% |

### `c6` Il cuore del Pettine

Deviazione. 09:00, NET, il Pettine.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Chiedi a Ravel perché te lo sta dicendo | `m3` La stanza dei ritratti vivi | 0% |
| B | Tocca la luce azzurra | `m3` La stanza dei ritratti vivi | -5% |
| C | Tocca la luce rossa | `d7` L'ufficio di Ravel | +10% |
| D | Aspetta che sia lui a parlare ancora | `c6` Il cuore del Pettine | +5% |
| 10 | *Successo critico* | `c8` La scelta di Ravel | -20% |
| 1 | *Fallimento critico* | `d7` L'ufficio di Ravel | +10% |

### `d7` L'ufficio di Ravel

Deviazione. 09:30, Torre Orbital, ufficio privato.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Forza il cassetto con il deck | `c8` La scelta di Ravel | 0% |
| B | Fotografa la cornice e rimetti tutto a posto | `c8` La scelta di Ravel | -5% |
| C | Cerca nei documenti sulla scrivania | `d8` La facciata | +5% |
| D | Esci dall'ufficio in silenzio | `m3` La stanza dei ritratti vivi | 0% |
| 10 | *Successo critico* | `c8` La scelta di Ravel | -25% |
| 1 | *Fallimento critico* | `d8` La facciata | +10% |

### `c7` L'eliporto

Deviazione. 09:50, Eliporto, Torre Orbital.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Nasconditi dietro l'antenna e ascolta | `c8` La scelta di Ravel | 0% |
| B | Sabota i rotori di un elicottero con il deck | `c8` La scelta di Ravel | -5% |
| C | Affronta Voigt a viso aperto | `d8` La facciata | +10% |
| D | Torna giù di un piano | `c7` L'eliporto | +5% |
| 10 | *Successo critico* | `m4` La scala antincendio | -20% |
| 1 | *Fallimento critico* | `d8` La facciata | +10% |

### `c8` La scelta di Ravel

Deviazione. 10:20, Torre Orbital, ala privata.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Accetta il patto con Ravel | `m4` La scala antincendio | 0% |
| B | Chiedi a Ravel di aiutarti a salvare Mira | `m4` La scala antincendio | -5% |
| C | Rifiuta e tieni il cristallo per te | `d8` La facciata | +10% |
| D | Chiedi tempo per decidere | `c8` La scelta di Ravel | +5% |
| 10 | *Successo critico* | `m5` Il lungomare | -20% |
| 1 | *Fallimento critico* | `d8` La facciata | +10% |

### `d8` La facciata

Deviazione. 10:50, Torre Orbital, facciata.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Scendi di corsa lungo la facciata | `m4` La scala antincendio | 0% |
| B | Taglia il cavo degli inseguitori | `m4` La scala antincendio | -5% |
| C | Risali verso il tetto per affrontarli | `d8` La facciata | +10% |
| D | Entra in una finestra aperta | `c8` La scelta di Ravel | 0% |
| 10 | *Successo critico* | `m5` Il lungomare | -20% |
| 1 | *Fallimento critico* | `d8` La facciata | +10% |

### `c9` Il tetto

Deviazione. 11:20, Tetto, Torre Orbital.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Corri verso il bordo e salta sul furgone | `m5` Il lungomare | 0% |
| B | Spegni il Pettine con la chiave d'argento | `m5` Il lungomare | -5% |
| C | Consegna il cristallo a Voigt | `d8` La facciata | +10% |
| D | Resta immobile e cerca un'altra via | `c9` Il tetto | +5% |
| 10 | *Successo critico* | `m5` Il lungomare | -25% |
| 1 | *Fallimento critico* | `d8` La facciata | +10% |

### `c10` La scelta del Coro

Deviazione. 12:10, Molo vecchio, Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Libera il Coro e Mira nel NET aperto | `e1` Il Coro libero | 0% |
| B | Nascondi Mira e tienila con te | `e2` Una voce al sicuro | 0% |
| C | Consegna il cristallo a Ravel in cambio di Elia | `e3` Il patto con Ravel | 0% |
| D | Lascia che Mira cancelli il Pettine con la sua firma | `e4` Il silenzio di Mira | 0% |
| 10 | *Successo critico* | `e1` Il Coro libero | -25% |
| 1 | *Fallimento critico* | `e5` Flatline sul molo | +10% |

### `m1` Il mercato delle voci

Deviazione. 05:50, Mercato Notturno, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascolta il nastro fino in fondo | `c3` La Corporate Zone | 0% |
| B | Compra il registratore e va' via | `c3` La Corporate Zone | +5% |
| C | Chiedigli chi gli ha dato il nastro | `d2` Il vagone di sicurezza | +5% |
| D | Gira intorno alle bancarelle e osserva | `m1` Il mercato delle voci | +5% |
| 10 | *Successo critico* | `c3` La Corporate Zone | -15% |
| 1 | *Fallimento critico* | `d3` I vicoli di Japantown | +10% |

### `m2` La galleria dei ritratti

Deviazione. 07:25, Torre Orbital, galleria.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Segui le impronte fino a un ufficio chiuso | `c5` La sala controllo | 0% |
| B | Leggi le targhe e cerca un nome utile | `c5` La sala controllo | -5% |
| C | Scatta una foto della cornice vuota | `d5` Il piano trenta | +5% |
| D | Resta immobile in mezzo alla galleria | `m2` La galleria dei ritratti | +5% |
| 10 | *Successo critico* | `c5` La sala controllo | -20% |
| 1 | *Fallimento critico* | `d5` Il piano trenta | +10% |

### `m3` La stanza dei ritratti vivi

Deviazione. 09:40, NET, archivio Orbital.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendi la voce di Elia e portala con te | `c7` L'eliporto | 0% |
| B | Ascolta la voce senza portarla via | `c7` L'eliporto | -5% |
| C | Cerca altre voci nell'archivio | `d7` L'ufficio di Ravel | +5% |
| D | Chiudi l'archivio e riemergi | `m3` La stanza dei ritratti vivi | +5% |
| 10 | *Successo critico* | `c7` L'eliporto | -15% |
| 1 | *Fallimento critico* | `d7` L'ufficio di Ravel | +10% |

### `m4` La scala antincendio

Deviazione. 11:00, Torre Orbital, scala.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Aiuta il guardiano e prosegui | `c9` Il tetto | 0% |
| B | Passa oltre e sali di corsa | `c9` Il tetto | -5% |
| C | Fermati a leggere il suo badge | `d8` La facciata | +5% |
| D | Torna al piano di sotto | `m4` La scala antincendio | +5% |
| 10 | *Successo critico* | `c9` Il tetto | -15% |
| 1 | *Fallimento critico* | `d8` La facciata | +10% |

### `m5` Il lungomare

Deviazione. 11:50, Pacifica, lungomare.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascolta il Coro e lascialo parlare | `c10` La scelta del Coro | 0% |
| B | Chiedi consiglio a Ravel | `c10` La scelta del Coro | +5% |
| C | Spegni il cristallo per un attimo | `d8` La facciata | +5% |
| D | Fermati sul ciglio della strada | `m5` Il lungomare | +5% |
| 10 | *Successo critico* | `c10` La scelta del Coro | -20% |
| 1 | *Fallimento critico* | `d8` La facciata | +10% |

## Finali

| Id | Tipo | Titolo |
|---|---|---|
| `e1` | ideale | Il Coro libero |
| `e2` | alternativo | Una voce al sicuro |
| `e3` | alternativo | Il patto con Ravel |
| `e4` | alternativo | Il silenzio di Mira |
| `e5` | tragico | Flatline sul molo |

## Varianti di percorso

Il prologo scelto attiva varianti di testo (destinazioni e Acid Rain restano invariati).

### `miraVenduta`

Attivata da: Il prezzo di Mira.

- `c1` Il Pettine sta passando: successo critico
- `c5` La sala controllo: successo critico
- `d6` Dentro il Pettine: successo critico
- `c8` La scelta di Ravel: testo, successo critico
- `m3` La stanza dei ritratti vivi: successo critico


Il finale di tifone (game over) non è una scena: lo genera il motore quando Acid Rain raggiunge 100%.

## Per i capitoli successivi

- I finali `e1`-`e4` sono i punti di ingresso del Capitolo 10. 
- Stato da portare avanti (non ancora implementato): finale raggiunto, Acid Rain finale, eventuali oggetti (badge, busta di Mako, eddies).
