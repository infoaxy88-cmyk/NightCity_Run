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

`c1` La chiave di Teo → `q1` Il tram notturno → `c2` Il Mercato Notturno → `q2` Il cappotto grigio → `m1` Il venditore di cavi → `q3` Sotto le tende → `c3` Bancarella 41 → `q4` Il retro di Sib → `m2` Il ripper di Japantown → `q5` Il tassista abusivo → `c4` Il furgone nero → `q6` Il quartiere spento → `c5` Combat Zone → `q7` Il citofono → `m3` Il bar del confine → `q8` Il cancello di lamiera → `c6` La porta della clinica → `q9` La tenda di plastica → `c7` Teo → `q10` Il chip Halcyon → `m4` Il piano di Haze → `q11` Il silenzio prima del blitz → `c8` Il blitz → `q12` La botola → `c9` La fuga nel tunnel → `q13` Il collettore → `m5` Il segnale di Mako → `q14` Le scale di servizio → `c10` Il ponte del mercato → `e1` Il segnale su Night City

## Diagramma

```mermaid
flowchart TD
  c1["c1: La chiave di Teo"]
  d1["d1: Rina al telefono"]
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
  q1["q1: Il tram notturno"]
  q2["q2: Il cappotto grigio"]
  q3["q3: Sotto le tende"]
  q4["q4: Il retro di Sib"]
  q5["q5: Il tassista abusivo"]
  q6["q6: Il quartiere spento"]
  q7["q7: Il citofono"]
  q8["q8: Il cancello di lamiera"]
  q9["q9: La tenda di plastica"]
  q10["q10: Il chip Halcyon"]
  q11["q11: Il silenzio prima del blitz"]
  q12["q12: La botola"]
  q13["q13: Il collettore"]
  q14["q14: Le scale di servizio"]
  e1(["e1: Il segnale su Night City"])
  e2(["e2: La protezione di Rina"])
  e3(["e3: Il runner di Mako"])
  e4(["e4: Teo è perso"])
  e5(["e5: Flatline sul ponte"])
  c1 ==>|"A 0"| q1
  c1 -->|"B +5"| d1
  c1 -->|"C +5"| d2
  c1 -->|"D +5"| c1
  d1 ==>|"A -5"| q1
  d1 -->|"C +5"| d2
  d1 -->|"D +5"| e4
  d2 ==>|"A -5"| q1
  d2 -->|"C +5"| m1
  d2 -->|"D +5"| d2
  c2 ==>|"A 0"| q2
  c2 -->|"B +5"| d3
  c2 -->|"D +5"| c2
  d3 ==>|"A -10"| m1
  d3 -->|"B +5"| d5
  c3 ==>|"A 0"| q4
  c3 -->|"B +5"| d4
  c3 -->|"D +5"| d5
  d4 ==>|"A 0"| q4
  d4 -->|"C +5"| c5
  d4 -->|"D +5"| d5
  d5 ==>|"A 0"| c5
  d5 -->|"B -5"| m2
  d5 -->|"C +10"| d6
  d5 -->|"D +5"| d5
  c4 ==>|"A 0"| q6
  c4 -->|"D +10"| d6
  d6 ==>|"A -5"| c5
  d6 -->|"C +10"| d7
  d6 -->|"D +5"| d6
  c5 ==>|"A 0"| q7
  c5 -->|"B +5"| c5
  c5 -->|"D +5"| d7
  d7 ==>|"A -5"| q9
  d7 -->|"C 0"| m3
  d7 -->|"D +10"| d8
  c6 ==>|"A 0"| q9
  c6 -->|"B +5"| c6
  c6 -->|"D +5"| d8
  d8 ==>|"A 0"| q9
  d8 -->|"C 0"| m3
  d8 -->|"D +5"| d8
  c7 ==>|"A 0"| q10
  c7 -->|"B +5"| d8
  c7 -->|"D +5"| c7
  c8 ==>|"A 0"| q12
  c8 -->|"C +10"| d8
  c8 -->|"D +5"| c8
  c9 ==>|"A 0"| q13
  c9 -->|"C +10"| d8
  c10 ==>|"A 0"| e1
  c10 -->|"B 0"| e3
  c10 -->|"C 0"| e2
  c10 -->|"D 0"| e4
  m1 ==>|"A 0"| q3
  m1 -->|"C +5"| d3
  m1 -->|"D +5"| m1
  m2 ==>|"A 0"| q5
  m2 -->|"C +5"| d5
  m2 -->|"D +5"| m2
  m3 ==>|"A 0"| q8
  m3 -->|"C +5"| d6
  m3 -->|"D +5"| m3
  m4 ==>|"A 0"| q11
  m4 -->|"C +5"| d8
  m4 -->|"D +5"| m4
  m5 ==>|"A 0"| q14
  m5 -->|"C +5"| c9
  m5 -->|"D +5"| m5
  q1 ==>|"A 0"| c2
  q1 -->|"C +5"| d2
  q1 -->|"D +5"| q1
  q2 ==>|"A 0"| m1
  q2 -->|"C +5"| d3
  q2 -->|"D +5"| q2
  q3 ==>|"A 0"| c3
  q3 -->|"C +5"| d3
  q3 -->|"D +5"| q3
  q4 ==>|"A 0"| m2
  q4 -->|"C +5"| d4
  q4 -->|"D +5"| q4
  q5 ==>|"A 0"| c4
  q5 -->|"C +5"| d6
  q5 -->|"D +5"| q5
  q6 ==>|"A 0"| c5
  q6 -->|"C +5"| d6
  q6 -->|"D +5"| q6
  q7 ==>|"A 0"| m3
  q7 -->|"C +5"| d7
  q7 -->|"D +5"| q7
  q8 ==>|"A 0"| c6
  q8 -->|"C +5"| d7
  q8 -->|"D +5"| q8
  q9 ==>|"A 0"| c7
  q9 -->|"C +5"| d8
  q9 -->|"D +5"| q9
  q10 ==>|"A 0"| m4
  q10 -->|"C +5"| d8
  q10 -->|"D +5"| q10
  q11 ==>|"A 0"| c8
  q11 -->|"C +5"| d8
  q11 -->|"D +5"| q11
  q12 ==>|"A 0"| c9
  q12 -->|"C +5"| d8
  q12 -->|"D +5"| q12
  q13 ==>|"A 0"| m5
  q13 -->|"C +5"| c9
  q13 -->|"D +5"| q13
  q14 ==>|"A 0"| c10
  q14 -->|"C +5"| m5
  q14 -->|"D +5"| q14
```

Linea doppia = serie ideale. I rami critici sono nelle tabelle sotto.

## Scene

### `c1` La chiave di Teo

Deviazione. 22:10, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Esci dal retro con la chiave e raggiungi il Mercato Notturno a piedi | `q1` Il tram notturno | 0% |
| B | Chiama Rina e dille che hai un messaggio di Teo | `d1` Rina al telefono | +5% |
| C | Traccia il messaggio con il deck per capire da dove arriva | `d2` Occhi sul cielo | +5% |
| D | Aspetta la mattina per decidere con calma | `c1` La chiave di Teo | +5% |
| 10 | *Successo critico* | `m1` Il venditore di cavi | -10% |
| 1 | *Fallimento critico* | `d2` Occhi sul cielo | +10% |

### `d1` Rina al telefono

Deviazione. 22:20, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Riaggancia e spegni l'Agent | `q1` Il tram notturno | -5% |
| B | Mentile: è stato un falso allarme | `q1` Il tram notturno | -10% |
| C | Traccia la sua linea con il deck | `d2` Occhi sul cielo | +5% |
| D | Accetta di incontrarla | `e4` Teo è perso | +5% |
| 10 | *Successo critico* | `q1` Il tram notturno | -15% |
| 1 | *Fallimento critico* | `d2` Occhi sul cielo | +10% |

### `d2` Occhi sul cielo

Deviazione. 22:30, Little Kabuki, sopra i tetti.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Abbatti il drone con un colpo silenziato | `q1` Il tram notturno | -5% |
| B | Hackera il drone e dagli una rotta falsa | `q1` Il tram notturno | -10% |
| C | Segui il suo segnale fino all'operatore | `m1` Il venditore di cavi | +5% |
| D | Ignora il drone e vai avanti | `d2` Occhi sul cielo | +5% |
| 10 | *Successo critico* | `q1` Il tram notturno | -15% |
| 1 | *Fallimento critico* | `d5` Inseguimento tra i banchi | +10% |

### `c2` Il Mercato Notturno

Deviazione. 22:50, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Mescolati alla folla e avvicinati alla bancarella 41 con calma | `q2` Il cappotto grigio | 0% |
| B | Fendi la folla dritto verso la bancarella | `d3` Il borseggiatore | +5% |
| C | Scansiona la folla con il deck | `d3` Il borseggiatore | +5% |
| D | Osserva da un angolo prima di muoverti | `c2` Il Mercato Notturno | +5% |
| 10 | *Successo critico* | `q2` Il cappotto grigio | -10% |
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
| A | Mostrale la chiave e chiedile dove si nasconde Teo | `q4` Il retro di Sib | 0% |
| B | Chiedile prima se qualcuno la sta cercando | `d4` Sib ha paura | +5% |
| C | Pagala con 200 eddies per avere una risposta rapida | `q4` Il retro di Sib | 0% |
| D | Prendi la chiave e vai a cercare da solo | `d5` Inseguimento tra i banchi | +5% |
| 10 | *Successo critico* | `c5` Combat Zone | -15% |
| 1 | *Fallimento critico* | `d5` Inseguimento tra i banchi | +10% |

### `d4` Sib ha paura

Deviazione. 23:20, Mercato Notturno, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendila per il polso e portala nel retro della bancarella | `q4` Il retro di Sib | 0% |
| B | Parlale con calma, abbassa la voce | `q4` Il retro di Sib | -5% |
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
| A | Aggira il furgone da un tetto basso e prosegui | `q6` Il quartiere spento | 0% |
| B | Hackera il furgone dall'esterno | `q6` Il quartiere spento | -10% |
| C | Sali sulla metropolitana notturna | `q6` Il quartiere spento | -5% |
| D | Affronta il furgone con un'imboscata | `d6` Il pedaggio dei Cani di Ferro | +10% |
| 10 | *Successo critico* | `q6` Il quartiere spento | -20% |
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
| A | Avvicinati con calma e bussa tre volte | `q7` Il citofono | 0% |
| B | Controlla prima che nessuno ti segua | `c5` Combat Zone | +5% |
| C | Hackera la telecamera e guarda dentro | `q7` Il citofono | -5% |
| D | Entra dal retro, per un vicolo laterale | `d7` Il dottor Haze | +5% |
| 10 | *Successo critico* | `q9` La tenda di plastica | -20% |
| 1 | *Fallimento critico* | `d7` Il dottor Haze | +10% |

### `d7` Il dottor Haze

Deviazione. 00:35, Clinica di Haze, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Mostra la chiave di Teo e di' il tuo nome | `q9` La tenda di plastica | -5% |
| B | Di' che ti manda Sib | `q9` La tenda di plastica | -10% |
| C | Alza le mani e parla piano | `m3` Il bar del confine | 0% |
| D | Punta la pistola contro di lui | `d8` Il corridoio in fiamme | +10% |
| 10 | *Successo critico* | `q9` La tenda di plastica | -20% |
| 1 | *Fallimento critico* | `d8` Il corridoio in fiamme | +10% |

### `c6` La porta della clinica

Deviazione. 00:50, Clinica di Haze, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Segui il dottore fino alla tenda | `q9` La tenda di plastica | 0% |
| B | Chiedi prima chi è già entrato | `c6` La porta della clinica | +5% |
| C | Controlla il corridoio con il deck | `q9` La tenda di plastica | -5% |
| D | Entra dalla finestra sul retro | `d8` Il corridoio in fiamme | +5% |
| 10 | *Successo critico* | `q9` La tenda di plastica | -20% |
| 1 | *Fallimento critico* | `d8` Il corridoio in fiamme | +10% |

### `d8` Il corridoio in fiamme

Deviazione. 01:10, Clinica di Haze, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Corri attraverso le fiamme verso la voce | `q9` La tenda di plastica | 0% |
| B | Spegni l'impianto elettrico con il deck | `q9` La tenda di plastica | -10% |
| C | Torna indietro e cerca un'altra uscita | `m3` Il bar del confine | 0% |
| D | Aspetta che il fuoco si abbassi | `d8` Il corridoio in fiamme | +5% |
| 10 | *Successo critico* | `q9` La tenda di plastica | -20% |
| 1 | *Fallimento critico* | `q9` La tenda di plastica | +10% |

### `c7` Teo

Deviazione. 01:20, Clinica di Haze, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Credigli e chiedigli il piano per uscire dal Combat Zone | `q10` Il chip Halcyon | 0% |
| B | Chiedi a Haze di analizzare il chip prima di muoverti | `d8` Il corridoio in fiamme | +5% |
| C | Esigi di sapere tutto di Rina | `q10` Il chip Halcyon | +5% |
| D | Rifiuta di muoverti finché non dorme un po' | `c7` Teo | +5% |
| 10 | *Successo critico* | `q10` Il chip Halcyon | -20% |
| 1 | *Fallimento critico* | `q10` Il chip Halcyon | +10% |

### `c8` Il blitz

Deviazione. 01:45, Clinica di Haze, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendi Teo e fuggi dal tunnel sotto la clinica | `q12` La botola | 0% |
| B | Hackera le armi della squadra | `q12` La botola | -5% |
| C | Resisti e spara dalla porta | `d8` Il corridoio in fiamme | +10% |
| D | Nasconditi con Teo e aspetta | `c8` Il blitz | +5% |
| 10 | *Successo critico* | `q12` La botola | -20% |
| 1 | *Fallimento critico* | `d8` Il corridoio in fiamme | +10% |

### `c9` La fuga nel tunnel

Deviazione. 02:10, Tunnel di servizio, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendi la strada a sinistra, verso il Mercato Notturno | `q13` Il collettore | 0% |
| B | Metti fuori uso il quadro elettrico per fermare l'inseguimento | `q13` Il collettore | -5% |
| C | Prendi il collettore a destra e tenta di uscire dalla città | `d8` Il corridoio in fiamme | +10% |
| D | Sfida la squadra in una zona di tiro dal tunnel | `d8` Il corridoio in fiamme | +10% |
| 10 | *Successo critico* | `q13` Il collettore | -20% |
| 1 | *Fallimento critico* | `d8` Il corridoio in fiamme | +10% |

### `c10` Il ponte del mercato

Deviazione. 03:20, Ponte del Mercato Notturno, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Trasmetti le prove di Sable Ridge sugli schermi del mercato | `e1` Il segnale su Night City | 0% |
| B | Offri il chip a Mako in cambio della libertà di Teo | `e3` Il runner di Mako | 0% |
| C | Consegna il chip a Rina e ottieni la sua protezione | `e2` La protezione di Rina | 0% |
| D | Lascia Teo e fuggi da sola | `e4` Teo è perso | 0% |
| 10 | *Successo critico* | `e1` Il segnale su Night City | -20% |
| 1 | *Fallimento critico* | `e5` Flatline sul ponte | +10% |

### `m1` Il venditore di cavi

Deviazione. 23:05, Mercato Notturno, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ringrazialo e chiedigli chi la sta cercando | `q3` Sotto le tende | 0% |
| B | Compra un cavo e mettilo in tasca senza parlare | `q3` Sotto le tende | +5% |
| C | Chiedigli di avvisare Sib del tuo arrivo | `d3` Il borseggiatore | +5% |
| D | Ignoralo e prosegui | `m1` Il venditore di cavi | +5% |
| 10 | *Successo critico* | `q3` Sotto le tende | -15% |
| 1 | *Fallimento critico* | `d5` Inseguimento tra i banchi | +10% |

### `m2` Il ripper di Japantown

Deviazione. 23:35, Retro del Mercato, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Fai sistemare l'armorjack e paga | `q5` Il tassista abusivo | 0% |
| B | Compra una dose di stimolanti per correre meglio | `q5` Il tassista abusivo | +5% |
| C | Chiedi informazioni sulla clinica di Haze | `d5` Inseguimento tra i banchi | +5% |
| D | Aspetta fuori dalla baracca | `m2` Il ripper di Japantown | +5% |
| 10 | *Successo critico* | `q5` Il tassista abusivo | -15% |
| 1 | *Fallimento critico* | `d5` Inseguimento tra i banchi | +10% |

### `m3` Il bar del confine

Deviazione. 00:25, Bordo del Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Siediti e chiedigli cosa sa | `q8` Il cancello di lamiera | 0% |
| B | Paga da bere al barista in cambio di un favore | `q8` Il cancello di lamiera | +5% |
| C | Ignora l'uomo e vai avanti | `d6` Il pedaggio dei Cani di Ferro | +5% |
| D | Aspetta e osserva chi entra e chi esce | `m3` Il bar del confine | +5% |
| 10 | *Successo critico* | `q8` Il cancello di lamiera | -15% |
| 1 | *Fallimento critico* | `d6` Il pedaggio dei Cani di Ferro | +10% |

### `m4` Il piano di Haze

Deviazione. 01:30, Clinica di Haze, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Aiuta Haze a preparare il tunnel | `q11` Il silenzio prima del blitz | 0% |
| B | Aiuta Teo a rimettersi in piedi | `q11` Il silenzio prima del blitz | +5% |
| C | Controlla il tetto per eventuali pattuglie | `d8` Il corridoio in fiamme | +5% |
| D | Resta in silenzio e ascolta | `m4` Il piano di Haze | +5% |
| 10 | *Successo critico* | `q11` Il silenzio prima del blitz | -15% |
| 1 | *Fallimento critico* | `d8` Il corridoio in fiamme | +10% |

### `m5` Il segnale di Mako

Deviazione. 03:00, Tunnel sotto il Mercato.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ignora il messaggio e prosegui | `q14` Le scale di servizio | 0% |
| B | Rispondi a Mako e prendi tempo | `q14` Le scale di servizio | +5% |
| C | Traccia il segnale di Mako con il deck | `c9` La fuga nel tunnel | +5% |
| D | Spegni l'Agent e aspetta nel buio | `m5` Il segnale di Mako | +5% |
| 10 | *Successo critico* | `q14` Le scale di servizio | -15% |
| 1 | *Fallimento critico* | `c9` La fuga nel tunnel | +10% |

### `q1` Il tram notturno

Deviazione. 22:35, Tram notturno, verso Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Tieni la chiave in tasca e guarda fuori dal finestrino | `c2` Il Mercato Notturno | 0% |
| B | Cambia posto e osserva chi ti segue | `c2` Il Mercato Notturno | +5% |
| C | Riascolta il messaggio di Teo sul deck | `d2` Occhi sul cielo | +5% |
| D | Resta seduta e lascia passare una fermata | `q1` Il tram notturno | +5% |
| 10 | *Successo critico* | `c2` Il Mercato Notturno | -15% |
| 1 | *Fallimento critico* | `d2` Occhi sul cielo | +10% |

### `q2` Il cappotto grigio

Deviazione. 23:00, Mercato Notturno, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascolta la donna senza rivelare niente | `m1` Il venditore di cavi | 0% |
| B | Offrile una mano in cambio di un'informazione | `m1` Il venditore di cavi | +5% |
| C | Controlla chi altro è seduto al banco | `d3` Il borseggiatore | +5% |
| D | Fingi di mangiare e aspetta che se ne vada | `q2` Il cappotto grigio | +5% |
| 10 | *Successo critico* | `m1` Il venditore di cavi | -15% |
| 1 | *Fallimento critico* | `d5` Inseguimento tra i banchi | +10% |

### `q3` Sotto le tende

Deviazione. 23:10, Mercato Notturno, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Compra una batteria e chiedile chi ti segue | `c3` Bancarella 41 | 0% |
| B | Passa oltre senza fermarti | `c3` Bancarella 41 | +5% |
| C | Cerca l'uomo con la cuffia con il deck | `d3` Il borseggiatore | +5% |
| D | Nasconditi sotto un telone e aspetta che passi | `q3` Sotto le tende | +5% |
| 10 | *Successo critico* | `c3` Bancarella 41 | -15% |
| 1 | *Fallimento critico* | `d5` Inseguimento tra i banchi | +10% |

### `q4` Il retro di Sib

Deviazione. 23:28, Retro della bancarella 41, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Cancella la traccia dal lettore con il deck | `m2` Il ripper di Japantown | 0% |
| B | Memorizza la mappa e di' a Sib di sparire | `m2` Il ripper di Japantown | +5% |
| C | Chiedi a Sib di venire con te | `d4` Sib ha paura | +5% |
| D | Ricontrolla la mappa prima di partire | `q4` Il retro di Sib | +5% |
| 10 | *Successo critico* | `m2` Il ripper di Japantown | -15% |
| 1 | *Fallimento critico* | `d4` Sib ha paura | +10% |

### `q5` Il tassista abusivo

Deviazione. 23:38, Uscita nord del mercato, Japantown.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Rifiuta e prosegui a piedi | `c4` Il furgone nero | 0% |
| B | Paga e fatti portare fino al confine | `c4` Il furgone nero | +5% |
| C | Chiedigli cosa sa del confine e di chi lo controlla | `d6` Il pedaggio dei Cani di Ferro | +5% |
| D | Contratta il prezzo ancora per qualche minuto | `q5` Il tassista abusivo | +5% |
| 10 | *Successo critico* | `c4` Il furgone nero | -15% |
| 1 | *Fallimento critico* | `d6` Il pedaggio dei Cani di Ferro | +10% |

### `q6` Il quartiere spento

Deviazione. 00:00, Strada verso il Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendi la strada illuminata, restando sul lato delle ombre | `c5` Combat Zone | 0% |
| B | Prendi la strada buia e usa il deck per guidarti | `c5` Combat Zone | +5% |
| C | Sveglia l'uomo e chiedigli del confine | `d6` Il pedaggio dei Cani di Ferro | +5% |
| D | Aspetta qualche minuto e ascolta | `q6` Il quartiere spento | +5% |
| 10 | *Successo critico* | `c5` Combat Zone | -15% |
| 1 | *Fallimento critico* | `d6` Il pedaggio dei Cani di Ferro | +10% |

### `q7` Il citofono

Deviazione. 00:23, Combat Zone, clinica di Haze.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ringrazia e va al bar dell'angolo | `m3` Il bar del confine | 0% |
| B | Insisti mostrando la chiave alla telecamera | `m3` Il bar del confine | +5% |
| C | Hackera il citofono e apri la porta | `d7` Il dottor Haze | +5% |
| D | Aspetta davanti alla porta | `q7` Il citofono | +5% |
| 10 | *Successo critico* | `c6` La porta della clinica | -15% |
| 1 | *Fallimento critico* | `d7` Il dottor Haze | +10% |

### `q8` Il cancello di lamiera

Deviazione. 00:40, Vicolo laterale, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Bussa tre colpi, poi due | `c6` La porta della clinica | 0% |
| B | Chiedi alla ragazzina chi sia Haze davvero | `c6` La porta della clinica | +5% |
| C | Prova ad aprire la serratura con il deck | `d7` Il dottor Haze | +5% |
| D | Aspetta che la ragazzina torni indietro | `q8` Il cancello di lamiera | +5% |
| 10 | *Successo critico* | `c6` La porta della clinica | -15% |
| 1 | *Fallimento critico* | `d7` Il dottor Haze | +10% |

### `q9` La tenda di plastica

Deviazione. 01:08, Clinica di Haze, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascolta Haze ed entra senza fare domande | `c7` Teo | 0% |
| B | Chiedi a Haze cosa ha fatto a Teo | `c7` Teo | +5% |
| C | Controlla il tavolino: siringhe e dossier | `d8` Il corridoio in fiamme | +5% |
| D | Aspetta fuori dalla tenda | `q9` La tenda di plastica | +5% |
| 10 | *Successo critico* | `c7` Teo | -15% |
| 1 | *Fallimento critico* | `d8` Il corridoio in fiamme | +10% |

### `q10` Il chip Halcyon

Deviazione. 01:25, Clinica di Haze, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Chiedi a Haze quanto tempo serve per copiare i dati | `m4` Il piano di Haze | 0% |
| B | Chiedi a Teo cosa sa dei filamenti | `m4` Il piano di Haze | +5% |
| C | Prova ad avviare il chip nel deck | `d8` Il corridoio in fiamme | +5% |
| D | Resta a osservare il chip in silenzio | `q10` Il chip Halcyon | +5% |
| 10 | *Successo critico* | `m4` Il piano di Haze | -15% |
| 1 | *Fallimento critico* | `d8` Il corridoio in fiamme | +10% |

### `q11` Il silenzio prima del blitz

Deviazione. 01:38, Clinica di Haze, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Spegni il deck e resta in ascolto | `c8` Il blitz | 0% |
| B | Spingi Teo verso la botola | `c8` Il blitz | +5% |
| C | Sali sul tetto a guardare | `d8` Il corridoio in fiamme | +5% |
| D | Aspetta che Haze finisca | `q11` Il silenzio prima del blitz | +5% |
| 10 | *Successo critico* | `c8` Il blitz | -15% |
| 1 | *Fallimento critico* | `d8` Il corridoio in fiamme | +10% |

### `q12` La botola

Deviazione. 01:55, Clinica di Haze, botola sul retro.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Aiuta Teo a scendere e segui subito | `c9` La fuga nel tunnel | 0% |
| B | Lancia un fumogeno nel corridoio e scendi | `c9` La fuga nel tunnel | +5% |
| C | Resta di sopra e copri la fuga di Teo | `d8` Il corridoio in fiamme | +5% |
| D | Aspetta che Haze finisca di spostare l'armadio | `q12` La botola | +5% |
| 10 | *Successo critico* | `c9` La fuga nel tunnel | -15% |
| 1 | *Fallimento critico* | `d8` Il corridoio in fiamme | +10% |

### `q13` Il collettore

Deviazione. 02:30, Tunnel di servizio, Combat Zone.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Fai riposare Teo un minuto e ascolta il tunnel | `m5` Il segnale di Mako | 0% |
| B | Apri la grata e prosegui per l'uscita laterale | `m5` Il segnale di Mako | +5% |
| C | Torna indietro a vedere se vi seguono | `c9` La fuga nel tunnel | +5% |
| D | Aspetta con Teo nel buio | `q13` Il collettore | +5% |
| 10 | *Successo critico* | `m5` Il segnale di Mako | -15% |
| 1 | *Fallimento critico* | `c9` La fuga nel tunnel | +10% |

### `q14` Le scale di servizio

Deviazione. 03:10, Sotto il Mercato, scale di servizio.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Sali per prima e controlla il mercato | `c10` Il ponte del mercato | 0% |
| B | Prepara il deck prima di salire | `c10` Il ponte del mercato | +5% |
| C | Rispondi a Mako dal tunnel | `m5` Il segnale di Mako | +5% |
| D | Aspetta che Teo riprenda fiato | `q14` Le scale di servizio | +5% |
| 10 | *Successo critico* | `c10` Il ponte del mercato | -15% |
| 1 | *Fallimento critico* | `m5` Il segnale di Mako | +10% |

## Finali

| Id | Tipo | Titolo |
|---|---|---|
| `e1` | ideale | Il segnale su Night City |
| `e2` | alternativo | La protezione di Rina |
| `e3` | alternativo | Il runner di Mako |
| `e4` | alternativo | Teo è perso |
| `e5` | tragico | Flatline sul ponte |

Il finale di tifone (game over) non è una scena: lo genera il motore quando Acid Rain raggiunge 100%.

## Per i capitoli successivi

- I finali `e1`-`e4` sono i punti di ingresso del Capitolo 3. 
- Stato da portare avanti (non ancora implementato): finale raggiunto, Acid Rain finale, eventuali oggetti (badge, busta di Mako, eddies).
