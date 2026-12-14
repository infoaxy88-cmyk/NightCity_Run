# Capitolo 8: L'eco di Mira

Mappa dell'albero delle scelte. File generato da `tools/gen-tree.js`, non modificare a mano: i contenuti stanno in `src/chapters/ch8/`.

## Regole del sistema

- Ogni scena ha **4 scelte visibili** (A-D) e **2 esiti nascosti** decisi da un d10 dopo la scelta: **10** = successo critico, **1** = fallimento critico (10% ciascuno). Gli esiti critici hanno una destinazione e un valore di Acid Rain propri.
- **Acid Rain** parte da 0%. La scelta A di ogni scena è la **serie ideale** (valore 0). Allontanarsi dall'ideale aggiunge **+5%**. Tornarci toglie un valore che dipende dalla scena (-5, -10, -15, -20). Un fallimento critico aggiunge +10. Il valore resta tra 0 e 100.
- A **100%** scatta il tifone su Night City: game over.
- Le scelte "di attesa" tornano sulla stessa scena con +5%: rappresentano il tempo che passa verso l'asta delle 05:30.
- Dopo ogni scelta il gioco mostra un riquadro **Esito** con la scelta fatta, il d10 e il testo di raccordo (`ch[i][3]` nei dati) prima della scena successiva.

## Prologo: come è finito il capitolo precedente

| Finale precedente | Prologo | Acid Rain di partenza |
|---|---|---|
| La famiglia ritrovata | `i1` Una data che non torna → `c1` | 0% |
| Il prezzo di Rina | `i2` Il conto di Rina → `c1` | 10% |
| La chiave di Mako | `i3` Un debito con Mako → `c1` | 10% |
| Il silenzio del teatro | `i4` Il nastro in tasca → `c1` | 15% |

## Serie ideale

`c1` Tre mesi fa → `c2` Il piano → `m1` Il mercato del pesce → `c3` Il molo → `c4` L'ingresso del Faro → `m2` Il labirinto di container → `c5` La scala a chiocciola → `c6` La sala degli schermi → `m3` La scala di luce → `c7` La biblioteca → `c8` Mira → `m4` Il corridoio di specchi → `c9` La squadra di Orbital → `m5` Il furgone → `c10` La scelta di Mira → `e1` Mira nella rete

## Diagramma

```mermaid
flowchart TD
  c1["c1: Tre mesi fa"]
  d1["d1: Teo e Rina"]
  d2["d2: Il posto di blocco di Orbital"]
  c2["c2: Il piano"]
  d3["d3: Il cortile dei container"]
  c3["c3: Il molo"]
  d4["d4: La gru"]
  c4["c4: L'ingresso del Faro"]
  d5["d5: Il guardiano del Faro"]
  c5["c5: La scala a chiocciola"]
  d6["d6: Il diluvio dei ricordi"]
  c6["c6: La sala degli schermi"]
  d7["d7: Orbital nel NET"]
  c7["c7: La biblioteca"]
  c8["c8: Mira"]
  d8["d8: Il Faro trema"]
  c9["c9: La squadra di Orbital"]
  c10["c10: La scelta di Mira"]
  m1["m1: Il mercato del pesce"]
  m2["m2: Il labirinto di container"]
  m3["m3: La scala di luce"]
  m4["m4: Il corridoio di specchi"]
  m5["m5: Il furgone"]
  e1(["e1: Mira nella rete"])
  e2(["e2: Una voce nella testa"])
  e3(["e3: Il prezzo di Mira"])
  e4(["e4: La candela"])
  e5(["e5: Flatline sul furgone"])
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
  d3 -->|"C +5"| d3
  c3 ==>|"A 0"| c4
  c3 -->|"C +10"| d4
  c3 -->|"D +5"| c3
  d4 ==>|"A 0"| m2
  d4 -->|"C +10"| d4
  d4 -->|"D 0"| c4
  c4 ==>|"A 0"| m2
  c4 -->|"C +5"| d5
  c4 -->|"D +5"| c4
  d5 ==>|"A 0"| c6
  d5 -->|"C +10"| d5
  d5 -->|"D 0"| c4
  c5 ==>|"A 0"| c6
  c5 -->|"C +5"| d6
  c5 -->|"D +5"| c5
  d6 ==>|"A 0"| m3
  d6 -->|"C +5"| c6
  d6 -->|"D +10"| d6
  c6 ==>|"A 0"| m3
  c6 -->|"C +5"| d7
  c6 -->|"D +5"| c6
  d7 ==>|"A 0"| m3
  d7 -->|"C +10"| d7
  d7 -->|"D +5"| c6
  c7 ==>|"A 0"| c8
  c7 -->|"C +5"| d6
  c7 -->|"D +5"| c7
  c8 ==>|"A 0"| m4
  c8 -->|"C +5"| d8
  c8 -->|"D +5"| c8
  d8 ==>|"A 0"| m4
  d8 -->|"C +10"| d8
  d8 -->|"D +5"| m5
  c9 ==>|"A 0"| m5
  c9 -->|"C +5"| d8
  c9 -->|"D +5"| c9
  c10 ==>|"A 0"| e1
  c10 -->|"B 0"| e2
  c10 -->|"C 0"| e3
  c10 -->|"D 0"| e4
  m1 ==>|"A 0"| c3
  m1 -->|"C +5"| d2
  m1 -->|"D +5"| m1
  m2 ==>|"A 0"| c5
  m2 -->|"C +5"| d4
  m2 -->|"D +5"| m2
  m3 ==>|"A 0"| c7
  m3 -->|"C +10"| d6
  m3 -->|"D +5"| m3
  m4 ==>|"A 0"| c9
  m4 -->|"C +10"| d8
  m4 -->|"D +5"| m4
  m5 ==>|"A 0"| c10
  m5 -->|"C +5"| d8
  m5 -->|"D +5"| m5
```

Linea doppia = serie ideale. I rami critici sono nelle tabelle sotto.

## Scene

### `c1` Tre mesi fa

Deviazione. 21:00, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Traccia la firma FARO/N17 con il deck | `c2` Il piano | 0% |
| B | Chiama Teo e Rina e raccontagli cosa hai trovato | `d1` Teo e Rina | +5% |
| C | Controlla la voce con un analizzatore | `c2` Il piano | -5% |
| D | Aspetta l'alba per muoverti | `c1` Tre mesi fa | +5% |
| 10 | *Successo critico* | `m1` Il mercato del pesce | -15% |
| 1 | *Fallimento critico* | `d1` Teo e Rina | +10% |

### `d1` Teo e Rina

Deviazione. 21:30, Rifugio di Teo, Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Accetta il loro aiuto e andate insieme | `c2` Il piano | 0% |
| B | Digli che andrai da sola | `c2` Il piano | -5% |
| C | Chiedi a Rina cosa sa sul Faro | `d2` Il posto di blocco di Orbital | +5% |
| D | Aspetta che si calmino | `d1` Teo e Rina | +5% |
| 10 | *Successo critico* | `m1` Il mercato del pesce | -15% |
| 1 | *Fallimento critico* | `d2` Il posto di blocco di Orbital | +10% |

### `d2` Il posto di blocco di Orbital

Deviazione. 22:10, Strada di Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Usa un'identità falsa da tecnico di manutenzione | `m1` Il mercato del pesce | 0% |
| B | Hackera i furgoni e mettili fuori uso | `m1` Il mercato del pesce | -10% |
| C | Aggira il blocco passando dal canale | `d3` Il cortile dei container | +5% |
| D | Torna indietro e prova da un'altra parte | `c2` Il piano | 0% |
| 10 | *Successo critico* | `m1` Il mercato del pesce | -15% |
| 1 | *Fallimento critico* | `d3` Il cortile dei container | +10% |

### `c2` Il piano

Deviazione. 22:30, Rifugio di Teo, Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prepara un piano combinato: fisico e NET insieme | `m1` Il mercato del pesce | 0% |
| B | Entra solo dal NET e lascia Teo e Rina fuori | `m1` Il mercato del pesce | +5% |
| C | Studia i turni dei sorveglianti con il deck | `d3` Il cortile dei container | +5% |
| D | Discuti ancora il piano | `c2` Il piano | +5% |
| 10 | *Successo critico* | `c4` L'ingresso del Faro | -20% |
| 1 | *Fallimento critico* | `d3` Il cortile dei container | +10% |

### `d3` Il cortile dei container

Deviazione. 23:00, Molo 17, Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Corri tra i container fino al Faro | `c4` L'ingresso del Faro | 0% |
| B | Hackera le luci del cortile | `c4` L'ingresso del Faro | -10% |
| C | Nasconditi in un container aperto | `d3` Il cortile dei container | +5% |
| D | Spara alla torcia | `d3` Il cortile dei container | +10% |
| 10 | *Successo critico* | `m2` Il labirinto di container | -20% |
| 1 | *Fallimento critico* | `c4` L'ingresso del Faro | +10% |

### `c3` Il molo

Deviazione. 23:10, Molo 17, Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Avanza lungo il molo, restando nell'ombra delle gru | `c4` L'ingresso del Faro | 0% |
| B | Controlla il molo con il deck alla ricerca di sensori | `c4` L'ingresso del Faro | -5% |
| C | Chiama il nome di Mira ad alta voce | `d4` La gru | +10% |
| D | Aspetta che il vento cambi | `c3` Il molo | +5% |
| 10 | *Successo critico* | `m2` Il labirinto di container | -20% |
| 1 | *Fallimento critico* | `d4` La gru | +10% |

### `d4` La gru

Deviazione. 23:35, Molo 17, Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Corri sotto la gru e raggiungi il Faro | `m2` Il labirinto di container | 0% |
| B | Hackera la gru e fermala | `m2` Il labirinto di container | -10% |
| C | Spara al cavo | `d4` La gru | +10% |
| D | Nasconditi dietro un magazzino | `c4` L'ingresso del Faro | 0% |
| 10 | *Successo critico* | `m2` Il labirinto di container | -20% |
| 1 | *Fallimento critico* | `m2` Il labirinto di container | +10% |

### `c4` L'ingresso del Faro

Deviazione. 23:45, Faro, Molo 17.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Gira la chiave ed entra | `m2` Il labirinto di container | 0% |
| B | Hackera il lettore per sicurezza | `m2` Il labirinto di container | -5% |
| C | Controlla le finestre prima di entrare | `d5` Il guardiano del Faro | +5% |
| D | Aspetta Teo e Rina all'esterno | `c4` L'ingresso del Faro | +5% |
| 10 | *Successo critico* | `c6` La sala degli schermi | -20% |
| 1 | *Fallimento critico* | `d5` Il guardiano del Faro | +10% |

### `d5` Il guardiano del Faro

Deviazione. 00:10, NET, architettura N17.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Rispondi con sincerità: «Sono Nox, cerco mia sorella» | `c6` La sala degli schermi | 0% |
| B | Aggira la domanda con un'identità falsa | `c6` La sala degli schermi | -10% |
| C | Attaccalo con un programma | `d5` Il guardiano del Faro | +10% |
| D | Scollegati e riprova | `c4` L'ingresso del Faro | 0% |
| 10 | *Successo critico* | `c6` La sala degli schermi | -25% |
| 1 | *Fallimento critico* | `c6` La sala degli schermi | +10% |

### `c5` La scala a chiocciola

Deviazione. 00:20, Faro, interno.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Sali la scala senza fermarti | `c6` La sala degli schermi | 0% |
| B | Entra nella stanza della luce azzurra | `c6` La sala degli schermi | +5% |
| C | Controlla le scritte sulle pareti | `d6` Il diluvio dei ricordi | +5% |
| D | Resta ad ascoltare il respiro del Faro | `c5` La scala a chiocciola | +5% |
| 10 | *Successo critico* | `m3` La scala di luce | -25% |
| 1 | *Fallimento critico* | `d6` Il diluvio dei ricordi | +10% |

### `d6` Il diluvio dei ricordi

Deviazione. 00:40, NET, architettura N17.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Chiudi gli occhi e ripeti il tuo nome | `m3` La scala di luce | 0% |
| B | Assorbi le immagini una per una, lentamente | `m3` La scala di luce | -5% |
| C | Scollega i plug per interrompere il flusso | `c6` La sala degli schermi | +5% |
| D | Insegui un ricordo che ti chiama | `d6` Il diluvio dei ricordi | +10% |
| 10 | *Successo critico* | `c8` Mira | -25% |
| 1 | *Fallimento critico* | `m3` La scala di luce | +10% |

### `c6` La sala degli schermi

Deviazione. 01:00, Faro, sesto piano.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Siediti e collega i plug al terminale | `m3` La scala di luce | 0% |
| B | Rispondi per iscritto, senza collegarti | `m3` La scala di luce | +5% |
| C | Scansiona il terminale con il deck | `d7` Orbital nel NET | +5% |
| D | Resta in piedi e osserva la sala | `c6` La sala degli schermi | +5% |
| 10 | *Successo critico* | `c8` Mira | -25% |
| 1 | *Fallimento critico* | `d7` Orbital nel NET | +10% |

### `d7` Orbital nel NET

Deviazione. 01:20, NET, architettura N17.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Chiudi il portale alle loro spalle | `m3` La scala di luce | 0% |
| B | Intrappolali in un loop di dati | `m3` La scala di luce | -10% |
| C | Combattili uno per uno | `d7` Orbital nel NET | +10% |
| D | Scollegati e fuggi | `c6` La sala degli schermi | +5% |
| 10 | *Successo critico* | `c8` Mira | -25% |
| 1 | *Fallimento critico* | `m3` La scala di luce | +10% |

### `c7` La biblioteca

Deviazione. 01:30, NET, architettura N17.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Raggiungi il libro nero senza leggere altro | `c8` Mira | 0% |
| B | Leggi un ricordo felice prima di proseguire | `c8` Mira | +5% |
| C | Cerca il nome di Rina tra i libri | `d6` Il diluvio dei ricordi | +5% |
| D | Resta tra gli scaffali e ascolta | `c7` La biblioteca | +5% |
| 10 | *Successo critico* | `m4` Il corridoio di specchi | -25% |
| 1 | *Fallimento critico* | `d6` Il diluvio dei ricordi | +10% |

### `c8` Mira

Deviazione. 01:50, NET, architettura N17.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Siediti accanto a lei e ascolta | `m4` Il corridoio di specchi | 0% |
| B | Chiedile chi l'ha costruita | `m4` Il corridoio di specchi | +5% |
| C | Chiedile se vuole che la liberi | `d8` Il Faro trema | +5% |
| D | Resta in silenzio e guardala | `c8` Mira | +5% |
| 10 | *Successo critico* | `m5` Il furgone | -25% |
| 1 | *Fallimento critico* | `d8` Il Faro trema | +10% |

### `d8` Il Faro trema

Deviazione. 02:10, Faro, interno.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Corri giù per la scala a chiocciola | `m4` Il corridoio di specchi | 0% |
| B | Disattiva la carica con il deck | `m4` Il corridoio di specchi | -10% |
| C | Resta con Mira e proteggila | `d8` Il Faro trema | +10% |
| D | Salta dalla finestra sul molo | `m5` Il furgone | +5% |
| 10 | *Successo critico* | `m5` Il furgone | -25% |
| 1 | *Fallimento critico* | `m4` Il corridoio di specchi | +10% |

### `c9` La squadra di Orbital

Deviazione. 02:20, Molo 17, Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Corri verso il furgone con Teo e Rina | `m5` Il furgone | 0% |
| B | Spegni l'antenna parabolica di Orbital | `m5` Il furgone | -5% |
| C | Torna dentro il Faro e salva Mira | `d8` Il Faro trema | +5% |
| D | Resta nascosta tra i container | `c9` La squadra di Orbital | +5% |
| 10 | *Successo critico* | `m5` Il furgone | -25% |
| 1 | *Fallimento critico* | `d8` Il Faro trema | +10% |

### `c10` La scelta di Mira

Deviazione. 02:40, Molo 17, Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Libera Mira nel NET e lasciala vivere in rete | `e1` Mira nella rete | 0% |
| B | Conserva Mira in un chip e portala con te | `e2` Una voce nella testa | 0% |
| C | Vendi Mira a Orbital Ventures | `e3` Il prezzo di Mira | 0% |
| D | Lascia che Mira si spenga | `e4` La candela | 0% |
| 10 | *Successo critico* | `e1` Mira nella rete | -25% |
| 1 | *Fallimento critico* | `e5` Flatline sul furgone | +10% |

### `m1` Il mercato del pesce

Deviazione. 22:50, Watson, vicino al Molo 17.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Chiedigli di raccontare cosa ha visto | `c3` Il molo | 0% |
| B | Offrigli dei soldi per fargli da guida | `c3` Il molo | +5% |
| C | Chiedigli se ha visto uomini in tuta grigia | `d2` Il posto di blocco di Orbital | +5% |
| D | Ringrazialo e vai avanti | `m1` Il mercato del pesce | +5% |
| 10 | *Successo critico* | `c3` Il molo | -15% |
| 1 | *Fallimento critico* | `d2` Il posto di blocco di Orbital | +10% |

### `m2` Il labirinto di container

Deviazione. 23:50, Molo 17, Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Segui le frecce bianche | `c5` La scala a chiocciola | 0% |
| B | Mappa il labirinto con il deck | `c5` La scala a chiocciola | -5% |
| C | Ignora le frecce e vai dritto | `d4` La gru | +5% |
| D | Aspetta che le luci si spengano | `m2` Il labirinto di container | +5% |
| 10 | *Successo critico* | `c5` La scala a chiocciola | -15% |
| 1 | *Fallimento critico* | `d4` La gru | +10% |

### `m3` La scala di luce

Deviazione. 01:15, NET, architettura N17.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Passa oltre senza entrare in nessuna porta | `c7` La biblioteca | 0% |
| B | Apri la porta con il tuo nome | `c7` La biblioteca | +5% |
| C | Apri la porta «Lavoro Dune» | `d6` Il diluvio dei ricordi | +10% |
| D | Resta sul pianerottolo ad ascoltare | `m3` La scala di luce | +5% |
| 10 | *Successo critico* | `c7` La biblioteca | -15% |
| 1 | *Fallimento critico* | `d6` Il diluvio dei ricordi | +10% |

### `m4` Il corridoio di specchi

Deviazione. 02:10, Faro, interno.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Passa davanti allo specchio di Mira senza fermarti | `c9` La squadra di Orbital | 0% |
| B | Ferma lo specchio e guardala negli occhi | `c9` La squadra di Orbital | +5% |
| C | Rompi lo specchio con un colpo | `d8` Il Faro trema | +10% |
| D | Torna indietro | `m4` Il corridoio di specchi | +5% |
| 10 | *Successo critico* | `c10` La scelta di Mira | -20% |
| 1 | *Fallimento critico* | `d8` Il Faro trema | +10% |

### `m5` Il furgone

Deviazione. 02:30, Strada di Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascolta Mira fino in fondo | `c10` La scelta di Mira | 0% |
| B | Chiedi a Teo e Rina cosa ne pensano | `c10` La scelta di Mira | +5% |
| C | Spegni i droni con il deck | `d8` Il Faro trema | +5% |
| D | Fermati sul ciglio della strada | `m5` Il furgone | +5% |
| 10 | *Successo critico* | `c10` La scelta di Mira | -20% |
| 1 | *Fallimento critico* | `d8` Il Faro trema | +10% |

## Finali

| Id | Tipo | Titolo |
|---|---|---|
| `e1` | ideale | Mira nella rete |
| `e2` | alternativo | Una voce nella testa |
| `e3` | alternativo | Il prezzo di Mira |
| `e4` | alternativo | La candela |
| `e5` | tragico | Flatline sul furgone |

## Varianti di percorso

Il prologo scelto attiva varianti di testo (destinazioni e Acid Rain restano invariati).

### `rinaMako`

Attivata da: Il prezzo di Rina.

- `d1` Teo e Rina: testo


Il finale di tifone (game over) non è una scena: lo genera il motore quando Acid Rain raggiunge 100%.

## Per i capitoli successivi

- I finali `e1`-`e4` sono i punti di ingresso del Capitolo 9. 
- Stato da portare avanti (non ancora implementato): finale raggiunto, Acid Rain finale, eventuali oggetti (badge, busta di Mako, eddies).
