# Capitolo 2: Il fantasma di Teo

Mappa dell'albero delle scelte. File generato da `tools/gen-tree.js`, non modificare a mano: i contenuti stanno in `src/chapters/ch2/`.

## Regole del sistema

- Ogni scena ha **4 scelte visibili** (A-D) e **2 esiti nascosti** decisi da un d10 dopo la scelta: **10** = successo critico, **1** = fallimento critico (10% ciascuno). Gli esiti critici hanno una destinazione e un valore di Acid Rain propri.
- **Acid Rain** parte da 0%. La scelta A di ogni scena è la **serie ideale** (valore 0). Allontanarsi dall'ideale aggiunge **+5%**. Tornarci toglie un valore che dipende dalla scena (-5, -10, -15, -20). Un fallimento critico aggiunge +10. Il valore resta tra 0 e 100.
- A **100%** scatta il tifone su Night City: game over.
- Le scelte "di attesa" tornano sulla stessa scena con +5%: rappresentano il tempo che passa verso l'asta delle 05:30.
- Dopo ogni scelta il gioco mostra un riquadro **Esito** con la scelta fatta, il d10 e il testo di raccordo (`ch[i][3]` nei dati) prima della scena successiva.

## Prologo: come è finito il capitolo precedente

| Finale precedente | Prologo | Acid Rain di partenza |
|---|---|---|
| Alba su Night City | `i1` Tre settimane dopo → `c1` | 0% |
| Il deck è tuo, ma non è pulito | `i2` Un nome in chiaro → `c1` | 10% |
| Il debito con Mako | `i3` Il lavoro nuovo → `c1` | 10% |
| A mani vuote | `i4` Senza il deck → `c1` | 15% |

## Serie ideale

`c1` La chiave di Teo → `c2` Il Mercato Notturno → `m1` Il venditore di cavi → `c3` Bancarella 41 → `m2` Il ripper di Japantown → `c4` Il furgone nero → `c5` Combat Zone → `m3` Il bar del confine → `c6` La porta della clinica → `c7` Teo → `m4` Il piano di Haze → `c8` Il blitz → `c9` La fuga nel tunnel → `m5` Il segnale di Mako → `c10` Il ponte del mercato → `e1` Il segnale su Night City

## Diagramma

```mermaid
flowchart TD
  c1["c1: La chiave di Teo"]
  d1["d1: Dalla al telefono"]
  d2["d2: Occhi sul cielo"]
  c2["c2: Il Mercato Notturno"]
  d3["d3: Il borseggiatore"]
  c3["c3: Bancarella 41"]
  d4["d4: Sib ha paura"]
  d5["d5: Inseguimento tra i banchi"]
  c4["c4: Il furgone nero"]
  d6["d6: Il pedaggio dei Cani di Ferro"]
  c5["c5: Combat Zone"]
  d7["d7: Il dottor Haze"]
  c6["c6: La porta della clinica"]
  d8["d8: Il corridoio in fiamme"]
  c7["c7: Teo"]
  c8["c8: Il blitz"]
  c9["c9: La fuga nel tunnel"]
  c10["c10: Il ponte del mercato"]
  m1["m1: Il venditore di cavi"]
  m2["m2: Il ripper di Japantown"]
  m3["m3: Il bar del confine"]
  m4["m4: Il piano di Haze"]
  m5["m5: Il segnale di Mako"]
  e1(["e1: Il segnale su Night City"])
  e2(["e2: La protezione di Dalla"])
  e3(["e3: Il runner di Mako"])
  e4(["e4: Teo è perso"])
  e5(["e5: Flatline sul ponte"])
  c1 ==>|"A 0"| c2
  c1 -->|"B +5"| d1
  c1 -->|"C +5"| d2
  c1 -->|"D +5"| c1
  d1 ==>|"A -5"| c2
  d1 -->|"C +5"| d2
  d1 -->|"D +5"| e4
  d2 ==>|"A -5"| c2
  d2 -->|"C +5"| m1
  d2 -->|"D +5"| d2
  c2 ==>|"A 0"| m1
  c2 -->|"B +5"| d3
  c2 -->|"D +5"| c2
  d3 ==>|"A -10"| m1
  d3 -->|"B +5"| d5
  c3 ==>|"A 0"| m2
  c3 -->|"B +5"| d4
  c3 -->|"D +5"| d5
  d4 ==>|"A 0"| m2
  d4 -->|"C +5"| c5
  d4 -->|"D +5"| d5
  d5 ==>|"A 0"| c5
  d5 -->|"B -5"| m2
  d5 -->|"C +10"| d6
  d5 -->|"D +5"| d5
  c4 ==>|"A 0"| c5
  c4 -->|"D +10"| d6
  d6 ==>|"A -5"| c5
  d6 -->|"C +10"| d7
  d6 -->|"D +5"| d6
  c5 ==>|"A 0"| m3
  c5 -->|"B +5"| c5
  c5 -->|"D +5"| d7
  d7 ==>|"A -5"| c7
  d7 -->|"C 0"| m3
  d7 -->|"D +10"| d8
  c6 ==>|"A 0"| c7
  c6 -->|"B +5"| c6
  c6 -->|"D +5"| d8
  d8 ==>|"A 0"| c7
  d8 -->|"C 0"| m3
  d8 -->|"D +5"| d8
  c7 ==>|"A 0"| m4
  c7 -->|"B +5"| d8
  c7 -->|"D +5"| c7
  c8 ==>|"A 0"| c9
  c8 -->|"C +10"| d8
  c8 -->|"D +5"| c8
  c9 ==>|"A 0"| m5
  c9 -->|"C +10"| d8
  c10 ==>|"A 0"| e1
  c10 -->|"B 0"| e3
  c10 -->|"C 0"| e2
  c10 -->|"D 0"| e4
  m1 ==>|"A 0"| c3
  m1 -->|"C +5"| d3
  m1 -->|"D +5"| m1
  m2 ==>|"A 0"| c4
  m2 -->|"C +5"| d5
  m2 -->|"D +5"| m2
  m3 ==>|"A 0"| c6
  m3 -->|"C +5"| d6
  m3 -->|"D +5"| m3
  m4 ==>|"A 0"| c8
  m4 -->|"C +5"| d8
  m4 -->|"D +5"| m4
  m5 ==>|"A 0"| c10
  m5 -->|"C +5"| c9
  m5 -->|"D +5"| m5
```

Linea doppia = serie ideale. I rami critici sono nelle tabelle sotto.

## Scene

### `c1` La chiave di Teo

Deviazione. 22:10, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Esci dal retro con la chiave e raggiungi il Mercato Notturno a piedi | `c2` Il Mercato Notturno | 0% |
| B | Chiama Dalla e dille che hai un messaggio di Teo | `d1` Dalla al telefono | +5% |
| C | Traccia il messaggio con il deck per capire da dove arriva | `d2` Occhi sul cielo | +5% |
| D | Aspetta la mattina per decidere con calma | `c1` La chiave di Teo | +5% |
| 10 | *Successo critico* | `m1` Il venditore di cavi | -10% |
| 1 | *Fallimento critico* | `d2` Occhi sul cielo | +10% |

### `d1` Dalla al telefono

Deviazione. 22:20, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Riaggancia e spegni l'Agent | `c2` Il Mercato Notturno | -5% |
| B | Mentile: è stato un falso allarme | `c2` Il Mercato Notturno | -10% |
| C | Traccia la sua linea con il deck | `d2` Occhi sul cielo | +5% |
| D | Accetta di incontrarla | `e4` Teo è perso | +5% |
| 10 | *Successo critico* | `c2` Il Mercato Notturno | -15% |
| 1 | *Fallimento critico* | `d2` Occhi sul cielo | +10% |

### `d2` Occhi sul cielo

Deviazione. 22:30, Little Kabuki, sopra i tetti.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Abbatti il drone con un colpo silenziato | `c2` Il Mercato Notturno | -5% |
| B | Hackera il drone e dagli una rotta falsa | `c2` Il Mercato Notturno | -10% |
| C | Segui il suo segnale fino all'operatore | `m1` Il venditore di cavi | +5% |
| D | Ignora il drone e vai avanti | `d2` Occhi sul cielo | +5% |
| 10 | *Successo critico* | `c2` Il Mercato Notturno | -15% |
| 1 | *Fallimento critico* | `d5` Inseguimento tra i banchi | +10% |

### `c2` Il Mercato Notturno

Deviazione. 22:50, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Mescolati alla folla e avvicinati alla bancarella 41 con calma | `m1` Il venditore di cavi | 0% |
| B | Fendi la folla dritto verso la bancarella | `d3` Il borseggiatore | +5% |
| C | Scansiona la folla con il deck | `d3` Il borseggiatore | +5% |
| D | Osserva da un angolo prima di muoverti | `c2` Il Mercato Notturno | +5% |
| 10 | *Successo critico* | `m1` Il venditore di cavi | -10% |
| 1 | *Fallimento critico* | `d3` Il borseggiatore | +10% |

### `d3` Il borseggiatore

Deviazione. 23:00, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Segui il segnale dell'Agent con il deck | `m1` Il venditore di cavi | -10% |
| B | Insegui il ragazzino tra la folla | `d5` Inseguimento tra i banchi | +5% |
| C | Paga i venditori per bloccarlo | `m1` Il venditore di cavi | -5% |
| D | Lascia perdere l'Agent e vai alla bancarella | `m1` Il venditore di cavi | +5% |
| 10 | *Successo critico* | `m1` Il venditore di cavi | -15% |
| 1 | *Fallimento critico* | `d5` Inseguimento tra i banchi | +10% |

### `c3` Bancarella 41

Deviazione. 23:15, Mercato Notturno, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Mostrale la chiave e chiedile dove si nasconde Teo | `m2` Il ripper di Japantown | 0% |
| B | Chiedile prima se qualcuno la sta cercando | `d4` Sib ha paura | +5% |
| C | Pagala con 200 eddies per avere una risposta rapida | `m2` Il ripper di Japantown | 0% |
| D | Prendi la chiave e vai a cercare da solo | `d5` Inseguimento tra i banchi | +5% |
| 10 | *Successo critico* | `c5` Combat Zone | -15% |
| 1 | *Fallimento critico* | `d5` Inseguimento tra i banchi | +10% |

### `d4` Sib ha paura

Deviazione. 23:20, Mercato Notturno, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendila per il polso e portala nel retro della bancarella | `m2` Il ripper di Japantown | 0% |
| B | Parlale con calma, abbassa la voce | `m2` Il ripper di Japantown | -5% |
| C | Offri un lavoro: tienila lontana dal mercato per qualche ora | `c5` Combat Zone | +5% |
| D | Lasciala andare e cercala dopo | `d5` Inseguimento tra i banchi | +5% |
| 10 | *Successo critico* | `c5` Combat Zone | -15% |
| 1 | *Fallimento critico* | `d5` Inseguimento tra i banchi | +10% |

### `d5` Inseguimento tra i banchi

Deviazione. 23:30, Mercato Notturno, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Corri verso il vicolo a sud | `c5` Combat Zone | 0% |
| B | Spegni le luci del mercato con il deck | `m2` Il ripper di Japantown | -5% |
| C | Resta e affronta gli inseguitori | `d6` Il pedaggio dei Cani di Ferro | +10% |
| D | Nasconditi in un banco di tessuti | `d5` Inseguimento tra i banchi | +5% |
| 10 | *Successo critico* | `c5` Combat Zone | -20% |
| 1 | *Fallimento critico* | `d6` Il pedaggio dei Cani di Ferro | +10% |

### `c4` Il furgone nero

Deviazione. 23:40, Confine di Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Aggira il furgone da un tetto basso e prosegui | `c5` Combat Zone | 0% |
| B | Hackera il furgone dall'esterno | `c5` Combat Zone | -10% |
| C | Sali sulla metropolitana notturna | `c5` Combat Zone | -5% |
| D | Affronta il furgone con un'imboscata | `d6` Il pedaggio dei Cani di Ferro | +10% |
| 10 | *Successo critico* | `c5` Combat Zone | -20% |
| 1 | *Fallimento critico* | `d6` Il pedaggio dei Cani di Ferro | +10% |

### `d6` Il pedaggio dei Cani di Ferro

Deviazione. 00:05, Confine del Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Paga i cento eddies | `c5` Combat Zone | -5% |
| B | Di' che ti manda Sib e che stai andando da Haze | `c5` Combat Zone | -10% |
| C | Attacca il capobanda per primo | `d7` Il dottor Haze | +10% |
| D | Indietreggia e cerca un'altra strada | `d6` Il pedaggio dei Cani di Ferro | +5% |
| 10 | *Successo critico* | `m3` Il bar del confine | -20% |
| 1 | *Fallimento critico* | `d7` Il dottor Haze | +10% |

### `c5` Combat Zone

Deviazione. 00:20, Combat Zone, Night City.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Avvicinati con calma e bussa tre volte | `m3` Il bar del confine | 0% |
| B | Controlla prima che nessuno ti segua | `c5` Combat Zone | +5% |
| C | Hackera la telecamera e guarda dentro | `m3` Il bar del confine | -5% |
| D | Entra dal retro, per un vicolo laterale | `d7` Il dottor Haze | +5% |
| 10 | *Successo critico* | `c7` Teo | -20% |
| 1 | *Fallimento critico* | `d7` Il dottor Haze | +10% |

### `d7` Il dottor Haze

Deviazione. 00:35, Clinica di Haze, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Mostra la chiave di Teo e di' il tuo nome | `c7` Teo | -5% |
| B | Di' che ti manda Sib | `c7` Teo | -10% |
| C | Alza le mani e parla piano | `m3` Il bar del confine | 0% |
| D | Punta la pistola contro di lui | `d8` Il corridoio in fiamme | +10% |
| 10 | *Successo critico* | `c7` Teo | -20% |
| 1 | *Fallimento critico* | `d8` Il corridoio in fiamme | +10% |

### `c6` La porta della clinica

Deviazione. 00:50, Clinica di Haze, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Segui il dottore fino alla tenda | `c7` Teo | 0% |
| B | Chiedi prima chi è già entrato | `c6` La porta della clinica | +5% |
| C | Controlla il corridoio con il deck | `c7` Teo | -5% |
| D | Entra dalla finestra sul retro | `d8` Il corridoio in fiamme | +5% |
| 10 | *Successo critico* | `c7` Teo | -20% |
| 1 | *Fallimento critico* | `d8` Il corridoio in fiamme | +10% |

### `d8` Il corridoio in fiamme

Deviazione. 01:10, Clinica di Haze, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Corri attraverso le fiamme verso la voce | `c7` Teo | 0% |
| B | Spegni l'impianto elettrico con il deck | `c7` Teo | -10% |
| C | Torna indietro e cerca un'altra uscita | `m3` Il bar del confine | 0% |
| D | Aspetta che il fuoco si abbassi | `d8` Il corridoio in fiamme | +5% |
| 10 | *Successo critico* | `c7` Teo | -20% |
| 1 | *Fallimento critico* | `c7` Teo | +10% |

### `c7` Teo

Deviazione. 01:20, Clinica di Haze, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Credigli e chiedigli il piano per uscire dal Combat Zone | `m4` Il piano di Haze | 0% |
| B | Chiedi a Haze di analizzare il chip prima di muoverti | `d8` Il corridoio in fiamme | +5% |
| C | Esigi di sapere tutto di Dalla | `m4` Il piano di Haze | +5% |
| D | Rifiuta di muoverti finché non dorme un po' | `c7` Teo | +5% |
| 10 | *Successo critico* | `m4` Il piano di Haze | -20% |
| 1 | *Fallimento critico* | `m4` Il piano di Haze | +10% |

### `c8` Il blitz

Deviazione. 01:45, Clinica di Haze, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendi Teo e fuggi dal tunnel sotto la clinica | `c9` La fuga nel tunnel | 0% |
| B | Hackera le armi della squadra | `c9` La fuga nel tunnel | -5% |
| C | Resisti e spara dalla porta | `d8` Il corridoio in fiamme | +10% |
| D | Nasconditi con Teo e aspetta | `c8` Il blitz | +5% |
| 10 | *Successo critico* | `c9` La fuga nel tunnel | -20% |
| 1 | *Fallimento critico* | `d8` Il corridoio in fiamme | +10% |

### `c9` La fuga nel tunnel

Deviazione. 02:10, Tunnel di servizio, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendi la strada a sinistra, verso il Mercato Notturno | `m5` Il segnale di Mako | 0% |
| B | Metti fuori uso il quadro elettrico per fermare l'inseguimento | `m5` Il segnale di Mako | -5% |
| C | Prendi il collettore a destra e tenta di uscire dalla città | `d8` Il corridoio in fiamme | +10% |
| D | Sfida la squadra in una zona di tiro dal tunnel | `d8` Il corridoio in fiamme | +10% |
| 10 | *Successo critico* | `m5` Il segnale di Mako | -20% |
| 1 | *Fallimento critico* | `d8` Il corridoio in fiamme | +10% |

### `c10` Il ponte del mercato

Deviazione. 03:20, Ponte del Mercato Notturno, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Trasmetti le prove di Sable Ridge sugli schermi del mercato | `e1` Il segnale su Night City | 0% |
| B | Offri il chip a Mako in cambio della libertà di Teo | `e3` Il runner di Mako | 0% |
| C | Consegna il chip a Dalla e ottieni la sua protezione | `e2` La protezione di Dalla | 0% |
| D | Lascia Teo e fuggi da sola | `e4` Teo è perso | 0% |
| 10 | *Successo critico* | `e1` Il segnale su Night City | -20% |
| 1 | *Fallimento critico* | `e5` Flatline sul ponte | +10% |

### `m1` Il venditore di cavi

Deviazione. 23:05, Mercato Notturno, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ringrazialo e chiedigli chi la sta cercando | `c3` Bancarella 41 | 0% |
| B | Compra un cavo e mettilo in tasca senza parlare | `c3` Bancarella 41 | +5% |
| C | Chiedigli di avvisare Sib del tuo arrivo | `d3` Il borseggiatore | +5% |
| D | Ignoralo e prosegui | `m1` Il venditore di cavi | +5% |
| 10 | *Successo critico* | `c3` Bancarella 41 | -15% |
| 1 | *Fallimento critico* | `d5` Inseguimento tra i banchi | +10% |

### `m2` Il ripper di Japantown

Deviazione. 23:35, Retro del Mercato, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Fai sistemare l'armorjack e paga | `c4` Il furgone nero | 0% |
| B | Compra una dose di stimolanti per correre meglio | `c4` Il furgone nero | +5% |
| C | Chiedi informazioni sulla clinica di Haze | `d5` Inseguimento tra i banchi | +5% |
| D | Aspetta fuori dalla baracca | `m2` Il ripper di Japantown | +5% |
| 10 | *Successo critico* | `c4` Il furgone nero | -15% |
| 1 | *Fallimento critico* | `d5` Inseguimento tra i banchi | +10% |

### `m3` Il bar del confine

Deviazione. 00:25, Bordo del Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Siediti e chiedigli cosa sa | `c6` La porta della clinica | 0% |
| B | Paga da bere al barista in cambio di un favore | `c6` La porta della clinica | +5% |
| C | Ignora l'uomo e vai avanti | `d6` Il pedaggio dei Cani di Ferro | +5% |
| D | Aspetta e osserva chi entra e chi esce | `m3` Il bar del confine | +5% |
| 10 | *Successo critico* | `c6` La porta della clinica | -15% |
| 1 | *Fallimento critico* | `d6` Il pedaggio dei Cani di Ferro | +10% |

### `m4` Il piano di Haze

Deviazione. 01:30, Clinica di Haze, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Aiuta Haze a preparare il tunnel | `c8` Il blitz | 0% |
| B | Aiuta Teo a rimettersi in piedi | `c8` Il blitz | +5% |
| C | Controlla il tetto per eventuali pattuglie | `d8` Il corridoio in fiamme | +5% |
| D | Resta in silenzio e ascolta | `m4` Il piano di Haze | +5% |
| 10 | *Successo critico* | `c8` Il blitz | -15% |
| 1 | *Fallimento critico* | `d8` Il corridoio in fiamme | +10% |

### `m5` Il segnale di Mako

Deviazione. 03:00, Tunnel sotto il Mercato.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ignora il messaggio e prosegui | `c10` Il ponte del mercato | 0% |
| B | Rispondi a Mako e prendi tempo | `c10` Il ponte del mercato | +5% |
| C | Traccia il segnale di Mako con il deck | `c9` La fuga nel tunnel | +5% |
| D | Spegni l'Agent e aspetta nel buio | `m5` Il segnale di Mako | +5% |
| 10 | *Successo critico* | `c10` Il ponte del mercato | -15% |
| 1 | *Fallimento critico* | `c9` La fuga nel tunnel | +10% |

## Finali

| Id | Tipo | Titolo |
|---|---|---|
| `e1` | ideale | Il segnale su Night City |
| `e2` | alternativo | La protezione di Dalla |
| `e3` | alternativo | Il runner di Mako |
| `e4` | alternativo | Teo è perso |
| `e5` | tragico | Flatline sul ponte |

Il finale di tifone (game over) non è una scena: lo genera il motore quando Acid Rain raggiunge 100%.

## Per i capitoli successivi

- I finali `e1`-`e4` sono i punti di ingresso del Capitolo 3. 
- Stato da portare avanti (non ancora implementato): finale raggiunto, Acid Rain finale, eventuali oggetti (badge, busta di Mako, eddies).
