# Capitolo 3: Il secondo nome

Mappa dell'albero delle scelte. File generato da `tools/gen-tree.js`, non modificare a mano: i contenuti stanno in `src/chapters/ch3/`.

## Regole del sistema

- Ogni scena ha **4 scelte visibili** (A-D) e **2 esiti nascosti** decisi da un d10 dopo la scelta: **10** = successo critico, **1** = fallimento critico (10% ciascuno). Gli esiti critici hanno una destinazione e un valore di Acid Rain propri.
- **Acid Rain** parte da 0%. La scelta A di ogni scena è la **serie ideale** (valore 0). Allontanarsi dall'ideale aggiunge **+5%**. Tornarci toglie un valore che dipende dalla scena (-5, -10, -15, -20). Un fallimento critico aggiunge +10. Il valore resta tra 0 e 100.
- A **100%** scatta il tifone su Night City: game over.
- Le scelte "di attesa" tornano sulla stessa scena con +5%: rappresentano il tempo che passa verso l'asta delle 05:30.
- Dopo ogni scelta il gioco mostra un riquadro **Esito** con la scelta fatta, il d10 e il testo di raccordo (`ch[i][3]` nei dati) prima della scena successiva.

## Prologo: come è finito il capitolo precedente

| Finale precedente | Prologo | Acid Rain di partenza |
|---|---|---|
| Il segnale su Night City | `i1` Quattro mesi dopo → `c1` | 0% |
| La protezione di Rina | `i2` Il libro paga → `c1` | 10% |
| Il runner di Mako | `i3` Il runner di Mako → `c1` | 10% |
| Teo è perso | `i4` Un'altra città → `c1` | 15% |

## Serie ideale

`c1` Il secondo nome → `c2` La finestra di manutenzione → `m1` Il caffè sotto la torre → `c3` Il badge di Vesper → `c4` L'ascensore → `c5` Piano 40 → `m2` La macchinetta del caffè → `c6` Il piano dei server → `m3` La sala di controllo → `c7` L'archivio Halcyon → `c8` Lockdown → `m4` La stanza dell'ostaggio → `c9` La discesa → `m5` Il messaggio di Teo → `c10` Il tetto del mondo → `e1` La verità di Halcyon-2

## Diagramma

```mermaid
flowchart TD
  c1["c1: Il secondo nome"]
  d1["d1: Il prezzo di Vesper"]
  d2["d2: Il badge sbagliato"]
  c2["c2: La finestra di manutenzione"]
  c3["c3: Il badge di Vesper"]
  d3["d3: L'interrogatorio"]
  c4["c4: L'ascensore"]
  d4["d4: Fra due piani"]
  c5["c5: Piano 40"]
  d5["d5: Il cane di ghiaccio"]
  c6["c6: Il piano dei server"]
  d7["d7: La voce di Rina"]
  c7["c7: L'archivio Halcyon"]
  d6["d6: Il corridoio blindato"]
  c8["c8: Lockdown"]
  c9["c9: La discesa"]
  d8["d8: I droni della torre"]
  c10["c10: Il tetto del mondo"]
  m1["m1: Il caffè sotto la torre"]
  m2["m2: La macchinetta del caffè"]
  m3["m3: La sala di controllo"]
  m4["m4: La stanza dell'ostaggio"]
  m5["m5: Il messaggio di Teo"]
  e1(["e1: La verità di Halcyon-2"])
  e2(["e2: Il disco spezzato"])
  e3(["e3: Il prezzo di Mako"])
  e4(["e4: Il fantasma di Night City"])
  e5(["e5: Flatline sul tetto"])
  c1 ==>|"A 0"| c2
  c1 -->|"B +5"| d1
  c1 -->|"D +5"| c1
  d1 ==>|"A 0"| m1
  d1 -->|"C +10"| d2
  d1 -->|"D +5"| d1
  d2 ==>|"A -5"| c4
  d2 -->|"C +10"| d3
  d2 -->|"D +5"| d2
  c2 ==>|"A 0"| m1
  c2 -->|"C +5"| d3
  c2 -->|"D +5"| c2
  c3 ==>|"A 0"| c4
  c3 -->|"C +5"| d3
  c3 -->|"D +5"| c3
  d3 ==>|"A -5"| c4
  d3 -->|"C +10"| d6
  d3 -->|"D +5"| d3
  c4 ==>|"A 0"| c5
  c4 -->|"C +5"| d4
  c4 -->|"D +5"| c4
  d4 ==>|"A 0"| c5
  d4 -->|"C +5"| d3
  d4 -->|"D +5"| d4
  c5 ==>|"A 0"| m2
  c5 -->|"C +5"| d7
  c5 -->|"D +5"| c5
  d5 ==>|"A -5"| m3
  d5 -->|"C +10"| d5
  d5 -->|"D +5"| m2
  c6 ==>|"A 0"| m3
  c6 -->|"C +5"| c6
  c6 -->|"D +5"| d5
  d7 ==>|"A 0"| m3
  d7 -->|"C +10"| d6
  d7 -->|"D +5"| d7
  c7 ==>|"A 0"| c8
  c7 -->|"C +10"| d6
  c7 -->|"D +5"| c7
  d6 ==>|"A 0"| c8
  d6 -->|"C +5"| d6
  d6 -->|"D 0"| c5
  c8 ==>|"A 0"| m4
  c8 -->|"C +10"| d6
  c8 -->|"D +5"| c8
  c9 ==>|"A 0"| m5
  c9 -->|"C +5"| d8
  c9 -->|"D +5"| c9
  d8 ==>|"A 0"| m5
  d8 -->|"C +5"| m4
  d8 -->|"D +5"| d8
  c10 ==>|"A 0"| e1
  c10 -->|"B 0"| e2
  c10 -->|"C 0"| e3
  c10 -->|"D 0"| e4
  m1 ==>|"A 0"| c3
  m1 -->|"C +10"| d2
  m1 -->|"D +5"| m1
  m2 ==>|"A 0"| c6
  m2 -->|"C +5"| d7
  m2 -->|"D +5"| m2
  m3 ==>|"A 0"| c7
  m3 -->|"C +5"| d5
  m3 -->|"D +5"| m3
  m4 ==>|"A 0"| c9
  m4 -->|"C +5"| d6
  m4 -->|"D +10"| m4
  m5 ==>|"A 0"| c10
  m5 -->|"C +5"| d8
  m5 -->|"D +5"| m5
```

Linea doppia = serie ideale. I rami critici sono nelle tabelle sotto.

## Scene

### `c1` Il secondo nome

Deviazione. 23:30, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Studia la planimetria e prepara un piano di ingresso | `c2` La finestra di manutenzione | 0% |
| B | Chiama subito il fixer Vesper per procurarti un badge | `d1` Il prezzo di Vesper | +5% |
| C | Chiedi aiuto a Teo, ovunque sia ora | `c2` La finestra di manutenzione | -5% |
| D | Aspetta il mattino per decidere | `c1` Il secondo nome | +5% |
| 10 | *Successo critico* | `m1` Il caffè sotto la torre | -15% |
| 1 | *Fallimento critico* | `d1` Il prezzo di Vesper | +10% |

### `d1` Il prezzo di Vesper

Deviazione. 23:50, Rooftop bar, Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Paga i duemila | `m1` Il caffè sotto la torre | 0% |
| B | Contratta fino a mille | `m1` Il caffè sotto la torre | +5% |
| C | Hackera il suo Agent e prendi il badge | `d2` Il badge sbagliato | +10% |
| D | Vai via e cerca un altro fornitore | `d1` Il prezzo di Vesper | +5% |
| 10 | *Successo critico* | `m1` Il caffè sotto la torre | -15% |
| 1 | *Fallimento critico* | `d3` L'interrogatorio | +10% |

### `d2` Il badge sbagliato

Deviazione. 00:10, Lobby, Torre Ostrander.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Sorridi e di' che sei rientrata prima | `c4` L'ascensore | -5% |
| B | Modifica il badge con il deck mentre parli | `c4` L'ascensore | -10% |
| C | Corri verso l'uscita laterale | `d3` L'interrogatorio | +10% |
| D | Chiedi un caffè alla guardia per distrarla | `d2` Il badge sbagliato | +5% |
| 10 | *Successo critico* | `c4` L'ascensore | -15% |
| 1 | *Fallimento critico* | `d3` L'interrogatorio | +10% |

### `c2` La finestra di manutenzione

Deviazione. 00:00, Downtown, Torre Ostrander.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Aspetta la finestra e attraversa la piazza con un passo da dipendente | `m1` Il caffè sotto la torre | 0% |
| B | Anticipa e rendi tu stessa cieca la piazza | `m1` Il caffè sotto la torre | -5% |
| C | Aggira la piazza dal vicolo di servizio | `d3` L'interrogatorio | +5% |
| D | Resta nell'ombra a osservare i turni | `c2` La finestra di manutenzione | +5% |
| 10 | *Successo critico* | `c4` L'ascensore | -20% |
| 1 | *Fallimento critico* | `d3` L'interrogatorio | +10% |

### `c3` Il badge di Vesper

Deviazione. 00:20, Ingresso di servizio, Torre Ostrander.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Passa il badge e prosegui senza fretta | `c4` L'ascensore | 0% |
| B | Fai passare il deck davanti al lettore per sicurezza | `c4` L'ascensore | -5% |
| C | Aggira le telecamere con una scia di fumo | `d3` L'interrogatorio | +5% |
| D | Aspetta che le telecamere voltino le spalle | `c3` Il badge di Vesper | +5% |
| 10 | *Successo critico* | `c5` Piano 40 | -20% |
| 1 | *Fallimento critico* | `d2` Il badge sbagliato | +10% |

### `d3` L'interrogatorio

Deviazione. 00:40, Lobby, Torre Ostrander.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Spiega che sei una tecnica del turno notte | `c4` L'ascensore | -5% |
| B | Mostra un ordine di lavoro falso creato con il deck | `c4` L'ascensore | -10% |
| C | Colpisci la guardia più vicina e corri | `d6` Il corridoio blindato | +10% |
| D | Cerca di temporeggiare con domande | `d3` L'interrogatorio | +5% |
| 10 | *Successo critico* | `c5` Piano 40 | -20% |
| 1 | *Fallimento critico* | `d6` Il corridoio blindato | +10% |

### `c4` L'ascensore

Deviazione. 00:55, Torre Ostrander, piano terra.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Inserisci il codice di Teo e premi il piano 40 | `c5` Piano 40 | 0% |
| B | Collega il deck al pannello e riscrivi il piano | `c5` Piano 40 | -5% |
| C | Prendi le scale antincendio | `d4` Fra due piani | +5% |
| D | Aspetta un altro dipendente per salire con lui | `c4` L'ascensore | +5% |
| 10 | *Successo critico* | `m2` La macchinetta del caffè | -20% |
| 1 | *Fallimento critico* | `d4` Fra due piani | +10% |

### `d4` Fra due piani

Deviazione. 01:10, Torre Ostrander, vano ascensore.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Esci dalla botola e sali per i cavi | `c5` Piano 40 | 0% |
| B | Hackera l'isolamento di sicurezza | `c5` Piano 40 | -10% |
| C | Chiama i tecnici fingendoti dipendente | `d3` L'interrogatorio | +5% |
| D | Aspetta in silenzio | `d4` Fra due piani | +5% |
| 10 | *Successo critico* | `m2` La macchinetta del caffè | -20% |
| 1 | *Fallimento critico* | `d6` Il corridoio blindato | +10% |

### `c5` Piano 40

Deviazione. 01:15, Torre Ostrander, piano 40.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Attraversa l'open space e sali per la scala interna | `m2` La macchinetta del caffè | 0% |
| B | Disattiva i sensori con il deck e corri | `m2` La macchinetta del caffè | -5% |
| C | Controlla le scrivanie in cerca di un secondo badge | `d7` La voce di Rina | +5% |
| D | Aspetta nell'ombra che passi la ronda | `c5` Piano 40 | +5% |
| 10 | *Successo critico* | `m3` La sala di controllo | -20% |
| 1 | *Fallimento critico* | `d6` Il corridoio blindato | +10% |

### `d5` Il cane di ghiaccio

Deviazione. 01:40, NET, architettura Ostrander.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Lancia un virus di dissolvenza e passa | `m3` La sala di controllo | -5% |
| B | Usa un programma di Eraser per cancellarlo | `m3` La sala di controllo | -10% |
| C | Combattilo corpo a corpo con il tuo avatar | `d5` Il cane di ghiaccio | +10% |
| D | Scollegati e ritenta fra un minuto | `m2` La macchinetta del caffè | +5% |
| 10 | *Successo critico* | `m3` La sala di controllo | -20% |
| 1 | *Fallimento critico* | `d5` Il cane di ghiaccio | +10% |

### `c6` Il piano dei server

Deviazione. 01:30, Torre Ostrander, piano 61.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Collega i plug e scendi nel NET dalla postazione | `m3` La sala di controllo | 0% |
| B | Aggira la postazione con il deck portatile | `m3` La sala di controllo | -5% |
| C | Controlla prima la stanza per trappole fisiche | `c6` Il piano dei server | +5% |
| D | Entra in rete dall'armadio più vicino | `d5` Il cane di ghiaccio | +5% |
| 10 | *Successo critico* | `c8` Lockdown | -20% |
| 1 | *Fallimento critico* | `d5` Il cane di ghiaccio | +10% |

### `d7` La voce di Rina

Deviazione. 01:50, Torre Ostrander, piano 61.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascoltala e chiedi cosa vuole | `m3` La sala di controllo | 0% |
| B | Chiedile il codice e poi mandala via | `m3` La sala di controllo | -5% |
| C | Puntale la pistola | `d6` Il corridoio blindato | +10% |
| D | Tira dritto senza risponderle | `d7` La voce di Rina | +5% |
| 10 | *Successo critico* | `m3` La sala di controllo | -20% |
| 1 | *Fallimento critico* | `d6` Il corridoio blindato | +10% |

### `c7` L'archivio Halcyon

Deviazione. 02:10, NET, archivio Ostrander.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Copia tutto su un disco sicuro e scollegati | `c8` Lockdown | 0% |
| B | Invia una copia a Teo e una a un giornalista | `c8` Lockdown | -5% |
| C | Cancella l'archivio dopo averne letto un campione | `d6` Il corridoio blindato | +10% |
| D | Resta a leggere il contenuto prima di decidere | `c7` L'archivio Halcyon | +5% |
| 10 | *Successo critico* | `m4` La stanza dell'ostaggio | -25% |
| 1 | *Fallimento critico* | `d5` Il cane di ghiaccio | +10% |

### `d6` Il corridoio blindato

Deviazione. 02:25, Torre Ostrander, piano 61.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Corri lungo il muro, sotto il tiro delle torrette | `c8` Lockdown | 0% |
| B | Hackera le torrette | `c8` Lockdown | -10% |
| C | Nasconditi in una nicchia e aspetta | `d6` Il corridoio blindato | +5% |
| D | Torna indietro e cerca un'altra uscita | `c5` Piano 40 | 0% |
| 10 | *Successo critico* | `c8` Lockdown | -20% |
| 1 | *Fallimento critico* | `c8` Lockdown | +10% |

### `c8` Lockdown

Deviazione. 02:40, Torre Ostrander.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Scendi con la gabbia dei lavavetri sul fianco della torre | `m4` La stanza dell'ostaggio | 0% |
| B | Spegni l'impianto elettrico con il deck | `m4` La stanza dell'ostaggio | -5% |
| C | Combatti nel corridoio fino alla scala | `d6` Il corridoio blindato | +10% |
| D | Nasconditi in un ufficio e aspetta | `c8` Lockdown | +5% |
| 10 | *Successo critico* | `m5` Il messaggio di Teo | -25% |
| 1 | *Fallimento critico* | `d6` Il corridoio blindato | +10% |

### `c9` La discesa

Deviazione. 03:00, Facciata, Torre Ostrander.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Salta sul tetto del grattacielo accanto | `m5` Il messaggio di Teo | 0% |
| B | Taglia il cavo e lasciati cadere sul ponte pedonale | `m5` Il messaggio di Teo | -5% |
| C | Usa il deck per prendere il controllo di un drone da trasporto | `d8` I droni della torre | +5% |
| D | Resta nella gabbia e scendi fino al suolo | `c9` La discesa | +5% |
| 10 | *Successo critico* | `m5` Il messaggio di Teo | -25% |
| 1 | *Fallimento critico* | `d8` I droni della torre | +10% |

### `d8` I droni della torre

Deviazione. 03:15, Cieli di Downtown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Abbatti i droni uno alla volta con la pistola | `m5` Il messaggio di Teo | 0% |
| B | Prendi il controllo di uno e fallo schiantare contro gli altri | `m5` Il messaggio di Teo | -10% |
| C | Lasciati cadere su un balcone e nasconditi | `m4` La stanza dell'ostaggio | +5% |
| D | Continua a fuggire senza reagire | `d8` I droni della torre | +5% |
| 10 | *Successo critico* | `m5` Il messaggio di Teo | -20% |
| 1 | *Fallimento critico* | `m5` Il messaggio di Teo | +10% |

### `c10` Il tetto del mondo

Deviazione. 04:00, Tetto, Downtown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Trasmetti tutto alla rete pubblica e alle redazioni | `e1` La verità di Halcyon-2 | 0% |
| B | Consegna il disco a Teo e lascia che sia lui a decidere | `e2` Il disco spezzato | 0% |
| C | Vendi il disco a Mako e ottieni protezione | `e3` Il prezzo di Mako | 0% |
| D | Distruggi il disco e sparisci dalla città | `e4` Il fantasma di Night City | 0% |
| 10 | *Successo critico* | `e1` La verità di Halcyon-2 | -25% |
| 1 | *Fallimento critico* | `e5` Flatline sul tetto | +10% |

### `m1` Il caffè sotto la torre

Deviazione. 00:12, Downtown, Torre Ostrander.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Studia i dipendenti e copia i loro gesti | `c3` Il badge di Vesper | 0% |
| B | Copia il badge dimenticato con il deck | `c3` Il badge di Vesper | -5% |
| C | Prendi il badge e vai via | `d2` Il badge sbagliato | +10% |
| D | Resta a bere il tè e a guardare la torre | `m1` Il caffè sotto la torre | +5% |
| 10 | *Successo critico* | `c3` Il badge di Vesper | -15% |
| 1 | *Fallimento critico* | `d3` L'interrogatorio | +10% |

### `m2` La macchinetta del caffè

Deviazione. 01:12, Torre Ostrander, piano 40.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Aspetta che esca e prosegui senza fretta | `c6` Il piano dei server | 0% |
| B | Copia il suo badge con il deck dalla porta | `c6` Il piano dei server | -5% |
| C | Entra e fingi di essere una collega | `d7` La voce di Rina | +5% |
| D | Torna all'open space e nasconditi | `m2` La macchinetta del caffè | +5% |
| 10 | *Successo critico* | `c6` Il piano dei server | -15% |
| 1 | *Fallimento critico* | `d7` La voce di Rina | +10% |

### `m3` La sala di controllo

Deviazione. 02:00, Torre Ostrander, piano 61.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Aggira la sala e prosegui in silenzio | `c7` L'archivio Halcyon | 0% |
| B | Entra e disattiva i monitor del tecnico | `c7` L'archivio Halcyon | -5% |
| C | Sveglia il tecnico e fingi di essere del turno | `d5` Il cane di ghiaccio | +5% |
| D | Aspetta che si sposti da solo | `m3` La sala di controllo | +5% |
| 10 | *Successo critico* | `c7` L'archivio Halcyon | -15% |
| 1 | *Fallimento critico* | `d5` Il cane di ghiaccio | +10% |

### `m4` La stanza dell'ostaggio

Deviazione. 02:48, Torre Ostrander, piano 55.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Liberala e portala con te | `c9` La discesa | 0% |
| B | Chiedile cosa sa prima di liberarla | `c9` La discesa | +5% |
| C | Lasciala lì e vai avanti | `d6` Il corridoio blindato | +5% |
| D | Chiama la sicurezza per liberarla | `m4` La stanza dell'ostaggio | +10% |
| 10 | *Successo critico* | `c9` La discesa | -15% |
| 1 | *Fallimento critico* | `d6` Il corridoio blindato | +10% |

### `m5` Il messaggio di Teo

Deviazione. 03:35, Tetto, Downtown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendi la scala che Teo ti indica | `c10` Il tetto del mondo | 0% |
| B | Chiama Teo e chiedigli cosa intende per «non è sola» | `c10` Il tetto del mondo | +5% |
| C | Prendi la passerella centrale | `d8` I droni della torre | +5% |
| D | Resta sul tetto a osservare | `m5` Il messaggio di Teo | +5% |
| 10 | *Successo critico* | `c10` Il tetto del mondo | -15% |
| 1 | *Fallimento critico* | `d8` I droni della torre | +10% |

## Finali

| Id | Tipo | Titolo |
|---|---|---|
| `e1` | ideale | La verità di Halcyon-2 |
| `e2` | alternativo | Il disco spezzato |
| `e3` | alternativo | Il prezzo di Mako |
| `e4` | alternativo | Il fantasma di Night City |
| `e5` | tragico | Flatline sul tetto |

## Varianti di percorso

Il prologo scelto attiva varianti di testo (destinazioni e Acid Rain restano invariati).

### `teoPreso`

Attivata da: La protezione di Rina, Teo è perso.

- `c1` Il secondo nome: scelte C
- `c4` L'ascensore: scelte A
- `c6` Il piano dei server: successo critico
- `d7` La voce di Rina: successo critico
- `c7` L'archivio Halcyon: scelte B
- `m5` Il messaggio di Teo: titolo, testo, scelte A, B, successo critico
- `c10` Il tetto del mondo: testo, scelte B, D, successo critico
- `e1` La verità di Halcyon-2: testo
- `e2` Il disco spezzato: testo
- `e4` Il fantasma di Night City: testo


Il finale di tifone (game over) non è una scena: lo genera il motore quando Acid Rain raggiunge 100%.

## Per i capitoli successivi

- I finali `e1`-`e4` sono i punti di ingresso del Capitolo 4. 
- Stato da portare avanti (non ancora implementato): finale raggiunto, Acid Rain finale, eventuali oggetti (badge, busta di Mako, eddies).
