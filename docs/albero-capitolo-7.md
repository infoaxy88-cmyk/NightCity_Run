# Capitolo 7: La voce di Mira

Mappa dell'albero delle scelte. File generato da `tools/gen-tree.js`, non modificare a mano: i contenuti stanno in `src/chapters/ch7/`.

## Regole del sistema

- Ogni scena ha **4 scelte visibili** (A-D) e **2 esiti nascosti** decisi da un d10 dopo la scelta: **10** = successo critico, **1** = fallimento critico (10% ciascuno). Gli esiti critici hanno una destinazione e un valore di Acid Rain propri.
- **Acid Rain** parte da 0%. La scelta A di ogni scena è la **serie ideale** (valore 0). Allontanarsi dall'ideale aggiunge **+5%**. Tornarci toglie un valore che dipende dalla scena (-5, -10, -15, -20). Un fallimento critico aggiunge +10. Il valore resta tra 0 e 100.
- A **100%** scatta il tifone su Night City: game over.
- Le scelte "di attesa" tornano sulla stessa scena con +5%: rappresentano il tempo che passa verso l'asta delle 05:30.
- Dopo ogni scelta il gioco mostra un riquadro **Esito** con la scelta fatta, il d10 e il testo di raccordo (`ch[i][3]` nei dati) prima della scena successiva.

## Prologo: come è finito il capitolo precedente

| Finale precedente | Prologo | Acid Rain di partenza |
|---|---|---|
| La verità di Kessler | `i1` Dietro il sipario rosso → `c1` | 0% |
| Il conto saldato | `i2` Il peso del conto → `c1` | 10% |
| Il prezzo delle prove | `i3` Una copia nascosta → `c1` | 10% |
| Il disco gettato | `i4` Il messaggio di Teo → `c1` | 15% |

## Serie ideale

`c1` Il messaggio nascosto → `c2` Il vicolo dei lampioni → `m1` Il venditore di castagne → `c3` Il portone sbarrato → `c4` La sala vuota → `m2` La biglietteria → `c5` Dietro le quinte → `c6` Il camerino 7 → `m3` I manifesti → `c7` Dalla → `c8` L'imboscata di Mako → `m4` Il ballatoio → `c9` Sotto il sipario → `m5` Il sipario → `c10` Il perdono sul palco → `e1` La famiglia ritrovata

## Diagramma

```mermaid
flowchart TD
  c1["c1: Il messaggio nascosto"]
  d1["d1: La telefonata di Dalla"]
  d2["d2: Il posto di blocco dei Claws"]
  c2["c2: Il vicolo dei lampioni"]
  d3["d3: Droni sulla facciata"]
  c3["c3: Il portone sbarrato"]
  d4["d4: Il pavimento che cede"]
  c4["c4: La sala vuota"]
  d5["d5: Il cecchino sul ballatoio"]
  c5["c5: Dietro le quinte"]
  d6["d6: Teo dietro il fondale"]
  c6["c6: Il camerino 7"]
  d7["d7: La botola del palco"]
  c7["c7: Dalla"]
  d8["d8: Il tetto del teatro"]
  c8["c8: L'imboscata di Mako"]
  c9["c9: Sotto il sipario"]
  c10["c10: Il perdono sul palco"]
  m1["m1: Il venditore di castagne"]
  m2["m2: La biglietteria"]
  m3["m3: I manifesti"]
  m4["m4: Il ballatoio"]
  m5["m5: Il sipario"]
  e1(["e1: La famiglia ritrovata"])
  e2(["e2: Il prezzo di Dalla"])
  e3(["e3: La chiave di Mako"])
  e4(["e4: Il silenzio del teatro"])
  e5(["e5: Flatline sul palcoscenico"])
  c1 ==>|"A 0"| c2
  c1 -->|"B +5"| d1
  c1 -->|"D +5"| c1
  d1 ==>|"A 0"| c2
  d1 -->|"C +5"| d2
  d1 -->|"D +5"| d1
  d2 ==>|"A 0"| m1
  d2 -->|"C +10"| d3
  d2 -->|"D 0"| c1
  c2 ==>|"A 0"| m1
  c2 -->|"C +5"| d3
  c2 -->|"D +5"| c2
  d3 ==>|"A 0"| c4
  d3 -->|"C +10"| d3
  d3 -->|"D +5"| m1
  c3 ==>|"A 0"| c4
  c3 -->|"C +5"| d4
  c3 -->|"D +5"| c3
  d4 ==>|"A 0"| m2
  d4 -->|"B -5"| c6
  d4 -->|"C +5"| d4
  d4 -->|"D 0"| c4
  c4 ==>|"A 0"| m2
  c4 -->|"C +5"| d5
  c4 -->|"D +5"| c4
  d5 ==>|"A 0"| c6
  d5 -->|"C +10"| d5
  d5 -->|"D 0"| m2
  c5 ==>|"A 0"| c6
  c5 -->|"C +5"| d6
  c5 -->|"D +5"| c5
  d6 ==>|"A -5"| c6
  d6 -->|"D +10"| d6
  c6 ==>|"A 0"| m3
  c6 -->|"C +10"| d7
  c6 -->|"D +5"| c6
  d7 ==>|"A 0"| m3
  d7 -->|"C +5"| d7
  d7 -->|"D 0"| c6
  c7 ==>|"A 0"| c8
  c7 -->|"C +10"| d6
  c7 -->|"D +5"| c7
  d8 ==>|"A 0"| m4
  d8 -->|"C +10"| d8
  d8 -->|"D 0"| c8
  c8 ==>|"A 0"| m4
  c8 -->|"C +10"| d8
  c8 -->|"D +5"| c8
  c9 ==>|"A 0"| m5
  c9 -->|"C +5"| d7
  c9 -->|"D +5"| c9
  c10 ==>|"A 0"| e1
  c10 -->|"B 0"| e2
  c10 -->|"C 0"| e3
  c10 -->|"D 0"| e4
  m1 ==>|"A 0"| c3
  m1 -->|"C +5"| d3
  m1 -->|"D +5"| m1
  m2 ==>|"A 0"| c5
  m2 -->|"C +5"| d4
  m2 -->|"D +5"| m2
  m3 ==>|"A 0"| c7
  m3 -->|"C +5"| d6
  m3 -->|"D +5"| m3
  m4 ==>|"A 0"| c9
  m4 -->|"C +10"| d5
  m4 -->|"D +5"| m4
  m5 ==>|"A 0"| c10
  m5 -->|"C +5"| d7
  m5 -->|"D +5"| m5
```

Linea doppia = serie ideale. I rami critici sono nelle tabelle sotto.

## Scene

### `c1` Il messaggio nascosto

Deviazione. 20:00, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prepara l'attrezzatura e parti per il Teatro Hanami | `c2` Il vicolo dei lampioni | 0% |
| B | Rispondi a Dalla e chiedile cosa vuole | `d1` La telefonata di Dalla | +5% |
| C | Traccia la chiamata di Dalla con il deck | `c2` Il vicolo dei lampioni | -5% |
| D | Aspetta un'altra ora per essere più preparata | `c1` Il messaggio nascosto | +5% |
| 10 | *Successo critico* | `m1` Il venditore di castagne | -15% |
| 1 | *Fallimento critico* | `d1` La telefonata di Dalla | +10% |

### `d1` La telefonata di Dalla

Deviazione. 20:15, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Dille di aspettare al teatro e prosegui | `c2` Il vicolo dei lampioni | 0% |
| B | Riaggancia senza rispondere | `c2` Il vicolo dei lampioni | -5% |
| C | Chiedi a Teo di raggiungerti | `d2` Il posto di blocco dei Claws | +5% |
| D | Rimani in linea e fatti spiegare tutto | `d1` La telefonata di Dalla | +5% |
| 10 | *Successo critico* | `m1` Il venditore di castagne | -15% |
| 1 | *Fallimento critico* | `d2` Il posto di blocco dei Claws | +10% |

### `d2` Il posto di blocco dei Claws

Deviazione. 20:40, Vicoli di Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Passa dal tetto di un negozio e aggira il blocco | `m1` Il venditore di castagne | 0% |
| B | Hackera le moto dei Claws | `m1` Il venditore di castagne | -10% |
| C | Affronta il posto di blocco con la pistola | `d3` Droni sulla facciata | +10% |
| D | Torna all'officina e riprova più tardi | `c1` Il messaggio nascosto | 0% |
| 10 | *Successo critico* | `m1` Il venditore di castagne | -15% |
| 1 | *Fallimento critico* | `d3` Droni sulla facciata | +10% |

### `c2` Il vicolo dei lampioni

Deviazione. 21:00, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Aggira l'auto passando lungo il muro | `m1` Il venditore di castagne | 0% |
| B | Controlla l'auto con il deck | `m1` Il venditore di castagne | -5% |
| C | Bussa al finestrino | `d3` Droni sulla facciata | +5% |
| D | Aspetta che la figura se ne vada | `c2` Il vicolo dei lampioni | +5% |
| 10 | *Successo critico* | `c4` La sala vuota | -20% |
| 1 | *Fallimento critico* | `d3` Droni sulla facciata | +10% |

### `d3` Droni sulla facciata

Deviazione. 21:25, Facciata del Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Aspetta che i droni si allontanino e passa dalla porta | `c4` La sala vuota | 0% |
| B | Disattiva i droni con il deck | `c4` La sala vuota | -10% |
| C | Spara ai droni | `d3` Droni sulla facciata | +10% |
| D | Cerca un altro ingresso sul retro | `m1` Il venditore di castagne | +5% |
| 10 | *Successo critico* | `m2` La biglietteria | -20% |
| 1 | *Fallimento critico* | `c4` La sala vuota | +10% |

### `c3` Il portone sbarrato

Deviazione. 21:40, Teatro Hanami, ingresso.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Forza il lucchetto con calma e apri una fessura | `c4` La sala vuota | 0% |
| B | Hackera la serratura elettronica | `c4` La sala vuota | -5% |
| C | Rompi la catena con una spallata | `d4` Il pavimento che cede | +5% |
| D | Aspetta e ascolta dietro la porta | `c3` Il portone sbarrato | +5% |
| 10 | *Successo critico* | `m2` La biglietteria | -20% |
| 1 | *Fallimento critico* | `d4` Il pavimento che cede | +10% |

### `d4` Il pavimento che cede

Deviazione. 22:00, Foyer, Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Arrampicati e riemergi dal bordo | `m2` La biglietteria | 0% |
| B | Striscia nel sottosuolo verso il palcoscenico | `c6` Il camerino 7 | -5% |
| C | Resta immobile e ascolta chi viene | `d4` Il pavimento che cede | +5% |
| D | Sali con un cavo fissato al soffitto | `c4` La sala vuota | 0% |
| 10 | *Successo critico* | `c6` Il camerino 7 | -25% |
| 1 | *Fallimento critico* | `m2` La biglietteria | +10% |

### `c4` La sala vuota

Deviazione. 22:15, Platea, Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Avvicinati al palco con cautela | `m2` La biglietteria | 0% |
| B | Controlla le poltrone una per una | `m2` La biglietteria | +5% |
| C | Scansiona la sala con il deck | `d5` Il cecchino sul ballatoio | +5% |
| D | Resta all'ingresso e osserva | `c4` La sala vuota | +5% |
| 10 | *Successo critico* | `c6` Il camerino 7 | -20% |
| 1 | *Fallimento critico* | `d5` Il cecchino sul ballatoio | +10% |

### `d5` Il cecchino sul ballatoio

Deviazione. 22:35, Platea, Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Lasciati cadere dietro la fila di cassetti | `c6` Il camerino 7 | 0% |
| B | Accecalo con un impulso del deck | `c6` Il camerino 7 | -10% |
| C | Spara per prima | `d5` Il cecchino sul ballatoio | +10% |
| D | Corri verso le quinte | `m2` La biglietteria | 0% |
| 10 | *Successo critico* | `c6` Il camerino 7 | -25% |
| 1 | *Fallimento critico* | `c6` Il camerino 7 | +10% |

### `c5` Dietro le quinte

Deviazione. 22:50, Retropalco, Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Segui il corridoio fino al camerino 7 | `c6` Il camerino 7 | 0% |
| B | Sali la scaletta di ferro verso i camerini alti | `c6` Il camerino 7 | +5% |
| C | Controlla i fondali dipinti | `d6` Teo dietro il fondale | +5% |
| D | Resta tra le corde e ascolta | `c5` Dietro le quinte | +5% |
| 10 | *Successo critico* | `m3` I manifesti | -25% |
| 1 | *Fallimento critico* | `d6` Teo dietro il fondale | +10% |

### `d6` Teo dietro il fondale

Deviazione. 23:10, Retropalco, Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendi la sua mano e prosegui insieme | `c6` Il camerino 7 | -5% |
| B | Chiedigli cosa ha in quel sacco | `c6` Il camerino 7 | +5% |
| C | Digli di restare e vai avanti da sola | `c6` Il camerino 7 | 0% |
| D | Puntagli addosso la pistola | `d6` Teo dietro il fondale | +10% |
| 10 | *Successo critico* | `m3` I manifesti | -25% |
| 1 | *Fallimento critico* | `d7` La botola del palco | +10% |

### `c6` Il camerino 7

Deviazione. 23:20, Camerino 7, Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prova la data del compleanno di Mira | `m3` I manifesti | 0% |
| B | Forza la serratura con il deck | `m3` I manifesti | -5% |
| C | Rompi la scatola con un colpo | `d7` La botola del palco | +10% |
| D | Cerca altri indizi nel camerino | `c6` Il camerino 7 | +5% |
| 10 | *Successo critico* | `c8` L'imboscata di Mako | -25% |
| 1 | *Fallimento critico* | `d7` La botola del palco | +10% |

### `d7` La botola del palco

Deviazione. 23:40, Palcoscenico, Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Risali dalla scala di servizio | `m3` I manifesti | 0% |
| B | Spegni la luce con un colpo | `m3` I manifesti | -5% |
| C | Chiama chi sta sopra | `d7` La botola del palco | +5% |
| D | Cerca un altro passaggio sotto il palco | `c6` Il camerino 7 | 0% |
| 10 | *Successo critico* | `c8` L'imboscata di Mako | -25% |
| 1 | *Fallimento critico* | `m3` I manifesti | +10% |

### `c7` Dalla

Deviazione. 00:00, Palcoscenico, Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Chiedile perché l'ha fatto | `c8` L'imboscata di Mako | 0% |
| B | Ascolta la voce di Mira fino in fondo prima di rispondere | `c8` L'imboscata di Mako | -5% |
| C | Puntale la pistola contro | `d6` Teo dietro il fondale | +10% |
| D | Resta in silenzio e aspetta che continui | `c7` Dalla | +5% |
| 10 | *Successo critico* | `m4` Il ballatoio | -25% |
| 1 | *Fallimento critico* | `d8` Il tetto del teatro | +10% |

### `d8` Il tetto del teatro

Deviazione. 00:25, Tetto, Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Scendi per la scala antincendio verso il vicolo | `m4` Il ballatoio | 0% |
| B | Hackera il drone e usalo come diversivo | `m4` Il ballatoio | -10% |
| C | Spara al drone | `d8` Il tetto del teatro | +10% |
| D | Nasconditi dietro un camino | `c8` L'imboscata di Mako | 0% |
| 10 | *Successo critico* | `m4` Il ballatoio | -25% |
| 1 | *Fallimento critico* | `m4` Il ballatoio | +10% |

### `c8` L'imboscata di Mako

Deviazione. 00:30, Platea, Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Metti Dalla alle tue spalle e affronta Mako | `m4` Il ballatoio | 0% |
| B | Hackera le armi dei Claws | `m4` Il ballatoio | -10% |
| C | Spara a Mako | `d8` Il tetto del teatro | +10% |
| D | Cerca una via di fuga dietro il palco | `c8` L'imboscata di Mako | +5% |
| 10 | *Successo critico* | `m5` Il sipario | -25% |
| 1 | *Fallimento critico* | `d8` Il tetto del teatro | +10% |

### `c9` Sotto il sipario

Deviazione. 00:50, Palcoscenico, Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Porta Dalla e Teo nella botola e fuggi | `m5` Il sipario | 0% |
| B | Fai cadere il sipario sui Claws | `m5` Il sipario | -5% |
| C | Resta sul palco e parla con Mako | `d7` La botola del palco | +5% |
| D | Spegni le luci del teatro | `c9` Sotto il sipario | +5% |
| 10 | *Successo critico* | `m5` Il sipario | -25% |
| 1 | *Fallimento critico* | `d7` La botola del palco | +10% |

### `c10` Il perdono sul palco

Deviazione. 01:20, Palcoscenico, Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Perdona Dalla e trasmetti la confessione per chiudere con Mako | `e1` La famiglia ritrovata | 0% |
| B | Consegna Dalla a Mako in cambio della tua libertà | `e2` Il prezzo di Dalla | 0% |
| C | Scambia la chiave con Mako per proteggere Teo | `e3` La chiave di Mako | 0% |
| D | Lascia il teatro senza decidere | `e4` Il silenzio del teatro | 0% |
| 10 | *Successo critico* | `e1` La famiglia ritrovata | -25% |
| 1 | *Fallimento critico* | `e5` Flatline sul palcoscenico | +10% |

### `m1` Il venditore di castagne

Deviazione. 21:20, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Compra una castagna e ascolta cosa ricorda | `c3` Il portone sbarrato | 0% |
| B | Offri denaro per avere informazioni | `c3` Il portone sbarrato | +5% |
| C | Chiedigli di avvisarti se arriva qualcuno | `d3` Droni sulla facciata | +5% |
| D | Ringrazialo e vai | `m1` Il venditore di castagne | +5% |
| 10 | *Successo critico* | `c3` Il portone sbarrato | -15% |
| 1 | *Fallimento critico* | `d3` Droni sulla facciata | +10% |

### `m2` La biglietteria

Deviazione. 22:20, Foyer, Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Leggi il biglietto con calma | `c5` Dietro le quinte | 0% |
| B | Scansiona il registro con il deck | `c5` Dietro le quinte | -5% |
| C | Strappa il biglietto e corri | `d4` Il pavimento che cede | +5% |
| D | Resta a guardare il registro | `m2` La biglietteria | +5% |
| 10 | *Successo critico* | `c5` Dietro le quinte | -15% |
| 1 | *Fallimento critico* | `d4` Il pavimento che cede | +10% |

### `m3` I manifesti

Deviazione. 23:45, Retropalco, Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Studia i manifesti e cerca altri messaggi | `c7` Dalla | 0% |
| B | Strappa il manifesto con la scritta | `c7` Dalla | +5% |
| C | Scatta una foto con l'Agent | `d6` Teo dietro il fondale | +5% |
| D | Resta a guardare in silenzio | `m3` I manifesti | +5% |
| 10 | *Successo critico* | `c7` Dalla | -15% |
| 1 | *Fallimento critico* | `d6` Teo dietro il fondale | +10% |

### `m4` Il ballatoio

Deviazione. 00:40, Ballatoio, Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Scendi per la scala laterale | `c9` Sotto il sipario | 0% |
| B | Resta in alto e guarda cosa succede | `c9` Sotto il sipario | +5% |
| C | Spara a Mako dal ballatoio | `d5` Il cecchino sul ballatoio | +10% |
| D | Torna indietro nel retropalco | `m4` Il ballatoio | +5% |
| 10 | *Successo critico* | `c10` Il perdono sul palco | -20% |
| 1 | *Fallimento critico* | `d5` Il cecchino sul ballatoio | +10% |

### `m5` Il sipario

Deviazione. 01:10, Palcoscenico, Teatro Hanami.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Siediti al pianoforte e suona la melodia di Mira | `c10` Il perdono sul palco | 0% |
| B | Controlla il pianoforte con il deck | `c10` Il perdono sul palco | +5% |
| C | Chiudi il coperchio e vai oltre | `d7` La botola del palco | +5% |
| D | Resta immobile dietro il sipario | `m5` Il sipario | +5% |
| 10 | *Successo critico* | `c10` Il perdono sul palco | -20% |
| 1 | *Fallimento critico* | `d7` La botola del palco | +10% |

## Finali

| Id | Tipo | Titolo |
|---|---|---|
| `e1` | ideale | La famiglia ritrovata |
| `e2` | alternativo | Il prezzo di Dalla |
| `e3` | alternativo | La chiave di Mako |
| `e4` | alternativo | Il silenzio del teatro |
| `e5` | tragico | Flatline sul palcoscenico |

Il finale di tifone (game over) non è una scena: lo genera il motore quando Acid Rain raggiunge 100%.

## Per i capitoli successivi

- I finali `e1`-`e4` sono i punti di ingresso del Capitolo 8. 
- Stato da portare avanti (non ancora implementato): finale raggiunto, Acid Rain finale, eventuali oggetti (badge, busta di Mako, eddies).
