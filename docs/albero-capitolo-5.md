# Capitolo 5: Soggetto Zero

Mappa dell'albero delle scelte. File generato da `tools/gen-tree.js`, non modificare a mano: i contenuti stanno in `src/chapters/ch5/`.

## Regole del sistema

- Ogni scena ha **4 scelte visibili** (A-D) e **2 esiti nascosti** decisi da un d10 dopo la scelta: **10** = successo critico, **1** = fallimento critico (10% ciascuno). Gli esiti critici hanno una destinazione e un valore di Acid Rain propri.
- **Acid Rain** parte da 0%. La scelta A di ogni scena è la **serie ideale** (valore 0). Allontanarsi dall'ideale aggiunge **+5%**. Tornarci toglie un valore che dipende dalla scena (-5, -10, -15, -20). Un fallimento critico aggiunge +10. Il valore resta tra 0 e 100.
- A **100%** scatta il tifone su Night City: game over.
- Le scelte "di attesa" tornano sulla stessa scena con +5%: rappresentano il tempo che passa verso l'asta delle 05:30.
- Dopo ogni scelta il gioco mostra un riquadro **Esito** con la scelta fatta, il d10 e il testo di raccordo (`ch[i][3]` nei dati) prima della scena successiva.

## Prologo: come è finito il capitolo precedente

| Finale precedente | Prologo | Acid Rain di partenza |
|---|---|---|
| La luce su Pacifica | `i1` Sette anni → `c1` | 0% |
| Dalla libera, Lete intatto | `i2` Il vecchio conto → `c1` | 10% |
| Il contatto della valigetta | `i3` Un pegno di Mako → `c1` | 10% |
| Sonno senza sogni | `i4` Il biglietto di Dalla → `c1` | 15% |

## Serie ideale

`c1` Una riga sul disco → `c2` Il campo di Santo Domingo → `c3` Il furgone di Ines → `c4` La recinzione di Aurora → `c5` L'hangar bianco → `c6` Il corridoio dei ricordi → `c7` Il caveau → `c8` Autodistruzione → `c9` La corsa nel deserto → `c10` Alba nei Badlands → `e1` Mira

## Diagramma

```mermaid
flowchart TD
  c1["c1: Una riga sul disco"]
  d1["d1: La linea intercettata"]
  c2["c2: Il campo di Santo Domingo"]
  d2["d2: I Raffers al campo"]
  c3["c3: Il furgone di Ines"]
  d3["d3: La tempesta di polvere"]
  c4["c4: La recinzione di Aurora"]
  d4["d4: Fuoco incrociato"]
  c5["c5: L'hangar bianco"]
  d5["d5: L'allarme del progetto"]
  c6["c6: Il corridoio dei ricordi"]
  d6["d6: Il labirinto di Mira"]
  c7["c7: Il caveau"]
  d7["d7: L'uomo sul ballatoio"]
  c8["c8: Autodistruzione"]
  d8["d8: Il tunnel che crolla"]
  c9["c9: La corsa nel deserto"]
  c10["c10: Alba nei Badlands"]
  e1(["e1: Mira"])
  e2(["e2: Il fuoco nel bidone"])
  e3(["e3: Il prezzo del passato"])
  e4(["e4: Metà di Mira"])
  e5(["e5: Flatline sulla duna"])
  c1 ==>|"A 0"| c2
  c1 -->|"B +5"| d1
  c1 -->|"D +5"| c1
  d1 ==>|"A 0"| c2
  d1 -->|"C +5"| d2
  d1 -->|"D +5"| d1
  c2 ==>|"A 0"| c3
  c2 -->|"C +5"| d2
  c2 -->|"D +5"| c2
  d2 ==>|"A +5"| c3
  d2 -->|"C 0"| c2
  d2 -->|"D +10"| d2
  c3 ==>|"A 0"| c4
  c3 -->|"C +5"| d3
  c3 -->|"D +5"| c3
  d3 ==>|"A 0"| c4
  d3 -->|"C +10"| d3
  d3 -->|"D 0"| c2
  c4 ==>|"A 0"| c5
  c4 -->|"C +5"| d4
  c4 -->|"D +5"| c4
  d4 ==>|"A 0"| c5
  d4 -->|"C +10"| d4
  d4 -->|"D 0"| c4
  c5 ==>|"A 0"| c6
  c5 -->|"C +5"| d5
  d5 ==>|"A 0"| c6
  d5 -->|"C +5"| d5
  d5 -->|"D 0"| c4
  c6 ==>|"A 0"| c7
  c6 -->|"C +5"| d6
  c6 -->|"D 0"| c5
  d6 ==>|"A 0"| c7
  d6 -->|"C +5"| d6
  d6 -->|"D +5"| c6
  c7 ==>|"A 0"| c8
  c7 -->|"C +5"| d7
  d7 ==>|"A -5"| c8
  d7 -->|"C +10"| d8
  d7 -->|"D +5"| c7
  c8 ==>|"A 0"| c9
  c8 -->|"C +10"| d8
  c8 -->|"D +5"| c8
  d8 ==>|"A 0"| c10
  d8 -->|"C +5"| d8
  d8 -->|"D 0"| c8
  c9 ==>|"A 0"| c10
  c9 -->|"C +5"| d8
  c10 ==>|"A 0"| e1
  c10 -->|"B 0"| e2
  c10 -->|"C 0"| e3
  c10 -->|"D 0"| e4
```

Linea doppia = serie ideale. I rami critici sono nelle tabelle sotto.

## Scene

### `c1` Una riga sul disco

Deviazione. 21:00, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascolta Teo e poi decidi | `c2` Il campo di Santo Domingo | 0% |
| B | Riaggancia e parti da sola | `d1` La linea intercettata | +5% |
| C | Traccia la chiamata di Teo | `c2` Il campo di Santo Domingo | -5% |
| D | Aspetta e rifletti ancora una notte | `c1` Una riga sul disco | +5% |
| 10 | *Successo critico* | `c3` Il furgone di Ines | -15% |
| 1 | *Fallimento critico* | `d1` La linea intercettata | +10% |

### `d1` La linea intercettata

Deviazione. 21:30, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Stacca l'Agent e distruggilo | `c2` Il campo di Santo Domingo | 0% |
| B | Rispondi con un falso indirizzo e un virus | `c2` Il campo di Santo Domingo | -10% |
| C | Chiama Mako e chiedi chi ti sta spiando | `d2` I Raffers al campo | +5% |
| D | Ignora l'intrusione e parti | `d1` La linea intercettata | +5% |
| 10 | *Successo critico* | `c2` Il campo di Santo Domingo | -15% |
| 1 | *Fallimento critico* | `d2` I Raffers al campo | +10% |

### `c2` Il campo di Santo Domingo

Deviazione. 23:00, Santo Domingo, Night City.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Spiega a Ines il motivo del viaggio con sincerità | `c3` Il furgone di Ines | 0% |
| B | Offri mille eddies per il viaggio | `c3` Il furgone di Ines | -5% |
| C | Mostrale la riga sul disco | `d2` I Raffers al campo | +5% |
| D | Aspetta fino a domani per parlarle | `c2` Il campo di Santo Domingo | +5% |
| 10 | *Successo critico* | `c4` La recinzione di Aurora | -15% |
| 1 | *Fallimento critico* | `d2` I Raffers al campo | +10% |

### `d2` I Raffers al campo

Deviazione. 00:00, Santo Domingo, Night City.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Esci allo scoperto e affrontali da sola | `c3` Il furgone di Ines | +5% |
| B | Disattiva le moto dei Raffers con il deck | `c3` Il furgone di Ines | -10% |
| C | Nasconditi dentro un camper | `c2` Il campo di Santo Domingo | 0% |
| D | Spara al capo e sfonda i loro piani | `d2` I Raffers al campo | +10% |
| 10 | *Successo critico* | `c4` La recinzione di Aurora | -20% |
| 1 | *Fallimento critico* | `c3` Il furgone di Ines | +10% |

### `c3` Il furgone di Ines

Deviazione. 03:00, Strada nei Badlands.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Dormi un po' e lascia guidare Ines | `c4` La recinzione di Aurora | 0% |
| B | Aiutala monitorando il meteo con il deck | `c4` La recinzione di Aurora | -5% |
| C | Parla con Ines di Teo | `d3` La tempesta di polvere | +5% |
| D | Fermati a riposare per un'ora | `c3` Il furgone di Ines | +5% |
| 10 | *Successo critico* | `c5` L'hangar bianco | -20% |
| 1 | *Fallimento critico* | `d3` La tempesta di polvere | +10% |

### `d3` La tempesta di polvere

Deviazione. 04:00, Badlands.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Aspetta con Ines che la tempesta passi | `c4` La recinzione di Aurora | 0% |
| B | Guida con il GPS del deck | `c4` La recinzione di Aurora | -10% |
| C | Esci a piedi per cercare un riparo | `d3` La tempesta di polvere | +10% |
| D | Torna indietro al campo | `c2` Il campo di Santo Domingo | 0% |
| 10 | *Successo critico* | `c5` L'hangar bianco | -20% |
| 1 | *Fallimento critico* | `c4` La recinzione di Aurora | +10% |

### `c4` La recinzione di Aurora

Deviazione. 05:00, Stazione Aurora, Badlands.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Taglia la recinzione nel punto cieco delle torrette | `c5` L'hangar bianco | 0% |
| B | Hackera le torrette dall'esterno | `c5` L'hangar bianco | -5% |
| C | Passa sotto la recinzione scavando | `d4` Fuoco incrociato | +5% |
| D | Osserva il complesso da lontano | `c4` La recinzione di Aurora | +5% |
| 10 | *Successo critico* | `c6` Il corridoio dei ricordi | -25% |
| 1 | *Fallimento critico* | `d4` Fuoco incrociato | +10% |

### `d4` Fuoco incrociato

Deviazione. 05:20, Stazione Aurora, recinto.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Corri verso il capannone basso | `c5` L'hangar bianco | 0% |
| B | Spegni le torrette dal deck mentre corri | `c5` L'hangar bianco | -10% |
| C | Spara ai droni mentre ti ripari | `d4` Fuoco incrociato | +10% |
| D | Torna indietro oltre la recinzione | `c4` La recinzione di Aurora | 0% |
| 10 | *Successo critico* | `c6` Il corridoio dei ricordi | -20% |
| 1 | *Fallimento critico* | `c5` L'hangar bianco | +10% |

### `c5` L'hangar bianco

Deviazione. 05:40, Stazione Aurora, hangar.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prova il codice trovato sul disco di Lete | `c6` Il corridoio dei ricordi | 0% |
| B | Hackera il lettore con il deck | `c6` Il corridoio dei ricordi | -5% |
| C | Controlla i lettini e le fotografie | `d5` L'allarme del progetto | +5% |
| D | Forza il portellone con una sbarra | `d5` L'allarme del progetto | +10% |
| 10 | *Successo critico* | `c7` Il caveau | -25% |
| 1 | *Fallimento critico* | `d5` L'allarme del progetto | +10% |

### `d5` L'allarme del progetto

Deviazione. 06:00, Stazione Aurora, hangar.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Taglia i cavi dell'allarme con il coltello | `c6` Il corridoio dei ricordi | 0% |
| B | Disattiva l'allarme dal deck | `c6` Il corridoio dei ricordi | -10% |
| C | Scappa e nasconditi sotto un lettino | `d5` L'allarme del progetto | +5% |
| D | Corri verso la porta d'uscita | `c4` La recinzione di Aurora | 0% |
| 10 | *Successo critico* | `c6` Il corridoio dei ricordi | -20% |
| 1 | *Fallimento critico* | `c6` Il corridoio dei ricordi | +10% |

### `c6` Il corridoio dei ricordi

Deviazione. 06:20, Stazione Aurora, sottosuolo.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Attraversa il corridoio senza guardare le immagini | `c7` Il caveau | 0% |
| B | Ascolta il primo ricordo e prosegui | `c7` Il caveau | -5% |
| C | Resta a guardare tutto | `d6` Il labirinto di Mira | +5% |
| D | Torna indietro all'hangar | `c5` L'hangar bianco | 0% |
| 10 | *Successo critico* | `c8` Autodistruzione | -25% |
| 1 | *Fallimento critico* | `d6` Il labirinto di Mira | +10% |

### `d6` Il labirinto di Mira

Deviazione. 06:40, Stazione Aurora, sottosuolo.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Chiudi gli occhi e conta fino a dieci | `c7` Il caveau | 0% |
| B | Stacca il deck dal corridoio | `c7` Il caveau | -10% |
| C | Rispondi alla voce e chiedi chi è Mira | `d6` Il labirinto di Mira | +5% |
| D | Colpisci il proiettore più vicino | `c6` Il corridoio dei ricordi | +5% |
| 10 | *Successo critico* | `c8` Autodistruzione | -25% |
| 1 | *Fallimento critico* | `c7` Il caveau | +10% |

### `c7` Il caveau

Deviazione. 07:00, Stazione Aurora, caveau.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Collega i plug al terminale e scendi nell'architettura | `c8` Autodistruzione | 0% |
| B | Copia il modulo con un cavo fisico | `c8` Autodistruzione | -5% |
| C | Cerca un'altra strada prima di toccare qualcosa | `d7` L'uomo sul ballatoio | +5% |
| D | Spacca il vetro e prendi il modulo | `d7` L'uomo sul ballatoio | +10% |
| 10 | *Successo critico* | `c9` La corsa nel deserto | -25% |
| 1 | *Fallimento critico* | `d7` L'uomo sul ballatoio | +10% |

### `d7` L'uomo sul ballatoio

Deviazione. 07:20, Stazione Aurora, caveau.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascoltalo fino in fondo | `c8` Autodistruzione | -5% |
| B | Chiedigli di aiutarti a fermare l'autodistruzione | `c8` Autodistruzione | -10% |
| C | Puntagli contro la pistola | `d8` Il tunnel che crolla | +10% |
| D | Ignoralo e torna al modulo | `c7` Il caveau | +5% |
| 10 | *Successo critico* | `c9` La corsa nel deserto | -25% |
| 1 | *Fallimento critico* | `d8` Il tunnel che crolla | +10% |

### `c8` Autodistruzione

Deviazione. 07:40, Stazione Aurora.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Corri lungo il tunnel con il modulo in mano | `c9` La corsa nel deserto | 0% |
| B | Blocca il protocollo con il deck | `c9` La corsa nel deserto | -5% |
| C | Salva Teo dalle macerie | `d8` Il tunnel che crolla | +10% |
| D | Resta nella sfera e aspetta | `c8` Autodistruzione | +5% |
| 10 | *Successo critico* | `c10` Alba nei Badlands | -25% |
| 1 | *Fallimento critico* | `d8` Il tunnel che crolla | +10% |

### `d8` Il tunnel che crolla

Deviazione. 08:00, Stazione Aurora, tunnel di servizio.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Sali la scala con tutte le forze | `c10` Alba nei Badlands | 0% |
| B | Fai saltare la scala con il deck e usala come rampa | `c10` Alba nei Badlands | -10% |
| C | Cerca un altro passaggio | `d8` Il tunnel che crolla | +5% |
| D | Torna indietro per il modulo | `c8` Autodistruzione | 0% |
| 10 | *Successo critico* | `c10` Alba nei Badlands | -25% |
| 1 | *Fallimento critico* | `c10` Alba nei Badlands | +10% |

### `c9` La corsa nel deserto

Deviazione. 08:20, Badlands.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Corri verso il furgone di Ines | `c10` Alba nei Badlands | 0% |
| B | Accendi il segnale per chiamare Ines | `c10` Alba nei Badlands | -5% |
| C | Nasconditi in un canalone e aspetta | `d8` Il tunnel che crolla | +5% |
| D | Prendi il controllo di un drone | `d8` Il tunnel che crolla | +10% |
| 10 | *Successo critico* | `c10` Alba nei Badlands | -25% |
| 1 | *Fallimento critico* | `d8` Il tunnel che crolla | +10% |

### `c10` Alba nei Badlands

Deviazione. 09:00, Badlands, a nord di Night City.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Collega il modulo e ricorda tutto, con Teo accanto | `e1` Mira | 0% |
| B | Distruggi il modulo e il backup, e vivi senza | `e2` Il fuoco nel bidone | 0% |
| C | Vendi il modulo a Mako in cambio di protezione | `e3` Il prezzo del passato | 0% |
| D | Copia metà dei ricordi e fuggi da sola | `e4` Metà di Mira | 0% |
| 10 | *Successo critico* | `e1` Mira | -25% |
| 1 | *Fallimento critico* | `e5` Flatline sulla duna | +10% |

## Finali

| Id | Tipo | Titolo |
|---|---|---|
| `e1` | ideale | Mira |
| `e2` | alternativo | Il fuoco nel bidone |
| `e3` | alternativo | Il prezzo del passato |
| `e4` | alternativo | Metà di Mira |
| `e5` | tragico | Flatline sulla duna |

Il finale di tifone (game over) non è una scena: lo genera il motore quando Acid Rain raggiunge 100%.

## Per i capitoli successivi

- I finali `e1`-`e4` sono i punti di ingresso del Capitolo 6. 
- Stato da portare avanti (non ancora implementato): finale raggiunto, Acid Rain finale, eventuali oggetti (badge, busta di Mako, eddies).
