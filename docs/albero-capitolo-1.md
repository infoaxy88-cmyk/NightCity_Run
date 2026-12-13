# Capitolo 1: Il deck di Teo

Mappa dell'albero delle scelte. File generato da `tools/gen-tree.js`, non modificare a mano: i contenuti stanno in `src/chapters/ch1/`.

## Regole del sistema

- Ogni scena ha **4 scelte visibili** (A-D) e **2 esiti nascosti** decisi da un d10 dopo la scelta: **10** = successo critico, **1** = fallimento critico (10% ciascuno). Gli esiti critici hanno una destinazione e un valore di Acid Rain propri.
- **Acid Rain** parte da 0%. La scelta A di ogni scena è la **serie ideale** (valore 0). Allontanarsi dall'ideale aggiunge **+5%**. Tornarci toglie un valore che dipende dalla scena (-5, -10, -15, -20). Un fallimento critico aggiunge +10. Il valore resta tra 0 e 100.
- A **100%** scatta il tifone su Night City: game over.
- Le scelte "di attesa" tornano sulla stessa scena con +5%: rappresentano il tempo che passa verso l'asta delle 05:30.
- Dopo ogni scelta il gioco mostra un riquadro **Esito** con la scelta fatta, il d10 e il testo di raccordo (`ch[i][3]` nei dati) prima della scena successiva.

## Serie ideale

`s1` Bussano alla porta → `s2` Il vicolo → `m1` Il banco di Kenji → `s4` Linea per il Molo 9 → `s5` Il labirinto di container → `m2` Il cane del molo → `s6` Il portone sul retro → `s7` Dentro il magazzino → `m3` Il corridoio degli uffici → `s8` Il capo con il braccio cromato → `s9` La cassaforte → `m4` La busta di Mako → `s10` Blackout → `s11` Verso la stazione → `m5` Il vagone fantasma → `s12` Gli uomini di Mako → `e1` Alba su Night City

## Diagramma

```mermaid
flowchart TD
  s1["s1: Bussano alla porta"]
  d1["d1: Porta sfondata"]
  d2["d2: Sparatoria sulla soglia"]
  s2["s2: Il vicolo"]
  d3["d3: L'utilitaria rubata"]
  d4["d4: Fuoco incrociato"]
  s4["s4: Linea per il Molo 9"]
  d5["d5: Nodo ostile"]
  s5["s5: Il labirinto di container"]
  d6["d6: La sentinella"]
  d7["d7: Allarme nel porto"]
  s6["s6: Il portone sul retro"]
  s7["s7: Dentro il magazzino"]
  d8["d8: Rumore sbagliato"]
  s8["s8: Il capo con il braccio cromato"]
  d9["d9: Il capo reagisce"]
  s9["s9: La cassaforte"]
  d10["d10: Pistola puntata"]
  s10["s10: Blackout"]
  s11["s11: Verso la stazione"]
  d11["d11: Il guardiano"]
  s12["s12: Gli uomini di Mako"]
  m1["m1: Il banco di Kenji"]
  m2["m2: Il cane del molo"]
  m3["m3: Il corridoio degli uffici"]
  m4["m4: La busta di Mako"]
  m5["m5: Il vagone fantasma"]
  e1(["e1: Alba su Night City"])
  e2(["e2: Il deck è tuo, ma non è pulito"])
  e3(["e3: Il debito con Mako"])
  e4(["e4: A mani vuote"])
  e5(["e5: Flatline sul molo"])
  s1 ==>|"A 0"| s2
  s1 -->|"B +5"| d1
  s1 -->|"C +5"| d2
  d1 ==>|"A -5"| s2
  d1 -->|"C +5"| d2
  d1 -->|"D +5"| e3
  d2 ==>|"A -5"| s2
  d2 -->|"C +5"| e5
  d2 -->|"D +5"| d2
  s2 ==>|"A 0"| m1
  s2 -->|"B +5"| d3
  s2 -->|"C +5"| d4
  s2 -->|"D +5"| s2
  d3 ==>|"A -10"| m1
  d3 -->|"C +5"| d4
  d3 -->|"D +5"| d3
  d4 ==>|"A -5"| m1
  d4 -->|"C +5"| e3
  d4 -->|"D +5"| e5
  s4 ==>|"A 0"| s5
  s4 -->|"B +5"| d5
  s4 -->|"C +5"| s4
  d5 ==>|"A -5"| s5
  d5 -->|"C +5"| m2
  d5 -->|"D +5"| d5
  s5 ==>|"A 0"| m2
  s5 -->|"B +5"| d6
  s5 -->|"D +5"| s5
  d6 ==>|"A -10"| m2
  d6 -->|"D +5"| d7
  d7 ==>|"A -10"| m2
  d7 -->|"C +5"| e5
  d7 -->|"D +5"| e4
  s6 ==>|"A 0"| s7
  s6 -->|"D +5"| s6
  s7 ==>|"A 0"| m3
  s7 -->|"B +5"| d8
  s7 -->|"D +5"| s7
  d8 ==>|"A -5"| m3
  d8 -->|"D +5"| d8
  s8 ==>|"A 0"| s9
  s8 -->|"B +5"| d9
  s8 -->|"D +5"| s8
  d9 ==>|"A -10"| s9
  d9 -->|"D +5"| e3
  s9 ==>|"A 0"| m4
  s9 -->|"B +5"| d10
  d10 ==>|"A -10"| m4
  d10 -->|"C +5"| e5
  d10 -->|"D +5"| e3
  s10 ==>|"A 0"| s11
  s10 -->|"C +5"| e5
  s10 -->|"D +5"| s10
  s11 ==>|"A 0"| m5
  s11 -->|"B +5"| d11
  s11 -->|"D +5"| s11
  d11 ==>|"A -10"| m5
  d11 -->|"D +5"| e4
  s12 ==>|"A 0"| e1
  s12 -->|"B +5"| e3
  s12 -->|"C +5"| e2
  s12 -->|"D +5"| e4
  m1 ==>|"A 0"| s4
  m1 -->|"C +5"| d3
  m1 -->|"D +5"| m1
  m2 ==>|"A 0"| s6
  m2 -->|"C +5"| d6
  m2 -->|"D +5"| m2
  m3 ==>|"A 0"| s8
  m3 -->|"C +10"| d8
  m3 -->|"D +5"| m3
  m4 ==>|"A 0"| s10
  m4 -->|"C +10"| d10
  m4 -->|"D +5"| m4
  m5 ==>|"A 0"| s12
  m5 -->|"C +5"| d11
  m5 -->|"D +5"| m5
```

Linea doppia = serie ideale. I rami critici sono nelle tabelle sotto.

## Scene

### `s1` Bussano alla porta

Tronco principale. 02:10, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Esci dalla finestra sul retro e scendi la scala antincendio | `s2` Il vicolo | 0% |
| B | Parla attraverso la porta per prendere tempo | `d1` Porta sfondata | +5% |
| C | Spara attraverso la porta con la pistola silenziata | `d2` Sparatoria sulla soglia | +5% |
| D | Barrica la porta e prova a bloccare le loro moto dal deck | `d1` Porta sfondata | +5% |
| 10 | *Successo critico* | `m1` Il banco di Kenji | -10% |
| 1 | *Fallimento critico* | `d1` Porta sfondata | +10% |

### `d1` Porta sfondata

Deviazione. 02:12, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Tuffati dalla finestra e scendi la scala di ferro | `s2` Il vicolo | -5% |
| B | Rovescia il banco addosso al primo e scappa | `s2` Il vicolo | -5% |
| C | Colpisci il primo che entra | `d2` Sparatoria sulla soglia | +5% |
| D | Alza le mani e arrenditi | `e3` Il debito con Mako | +5% |
| 10 | *Successo critico* | `s2` Il vicolo | -15% |
| 1 | *Fallimento critico* | `d2` Sparatoria sulla soglia | +10% |

### `d2` Sparatoria sulla soglia

Deviazione. 02:13, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Salta dalla finestra, ferito, e perditi nel vicolo | `s2` Il vicolo | -5% |
| B | Scarica un picco di corrente dal trasformatore sul loro lato | `s2` Il vicolo | -10% |
| C | Resisti e combatti fino all'ultimo colpo | `e5` Flatline sul molo | +5% |
| D | Ricarica e resta dietro il banco | `d2` Sparatoria sulla soglia | +5% |
| 10 | *Successo critico* | `s2` Il vicolo | -15% |
| 1 | *Fallimento critico* | `e5` Flatline sul molo | +10% |

### `s2` Il vicolo

Tronco principale. 02:15, Vicolo dietro l'officina.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Sgattaiola a sinistra verso la metro, restando nell'ombra | `m1` Il banco di Kenji | 0% |
| B | Ruba l'utilitaria nel parcheggio | `d3` L'utilitaria rubata | +5% |
| C | Affronta il terzo uomo sul tetto | `d4` Fuoco incrociato | +5% |
| D | Aspetta nascosto che si allontanino | `s2` Il vicolo | +5% |
| 10 | *Successo critico* | `s5` Il labirinto di container | -10% |
| 1 | *Fallimento critico* | `d3` L'utilitaria rubata | +10% |

### `d3` L'utilitaria rubata

Deviazione. 02:22, Cancello di Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Hackera la visiera del tiratore con il deck | `m1` Il banco di Kenji | -10% |
| B | Esci dal lato libero e fuggi a piedi nel buio | `m1` Il banco di Kenji | -5% |
| C | Rispondi al fuoco dall'abitacolo | `d4` Fuoco incrociato | +5% |
| D | Resta sotto il cruscotto e aspetta | `d3` L'utilitaria rubata | +5% |
| 10 | *Successo critico* | `m1` Il banco di Kenji | -15% |
| 1 | *Fallimento critico* | `d4` Fuoco incrociato | +10% |

### `d4` Fuoco incrociato

Deviazione. 02:28, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Striscia nel vicolo di servizio e scompari | `m1` Il banco di Kenji | -5% |
| B | Spegni i lampioni della via dal deck e sfrutta il buio | `m1` Il banco di Kenji | -10% |
| C | Arrenditi e prova a trattare con Mako | `e3` Il debito con Mako | +5% |
| D | Resta e combatti fino alla fine | `e5` Flatline sul molo | +5% |
| 10 | *Successo critico* | `m1` Il banco di Kenji | -15% |
| 1 | *Fallimento critico* | `e3` Il debito con Mako | +10% |

### `s4` Linea per il Molo 9

Tronco principale. 02:35, Metro di Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Infila il cavo, scansiona il perimetro e lascia un loop sulla telecamera | `s5` Il labirinto di container | 0% |
| B | Cerca nel nodo i log di Teo e i compratori dell'asta | `d5` Nodo ostile | +5% |
| C | Ripassa il piano ancora una volta, senza collegarti | `s4` Linea per il Molo 9 | +5% |
| D | Chiama Dalla per sapere di più sul magazzino | `d5` Nodo ostile | +5% |
| 10 | *Successo critico* | `m2` Il cane del molo | -10% |
| 1 | *Fallimento critico* | `d5` Nodo ostile | +10% |

### `d5` Nodo ostile

Deviazione. 02:42, Metro, linea per il porto.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Stacca il cavo e respira, poi riparti con più calma | `s5` Il labirinto di container | -5% |
| B | Chiudi il watchdog con un falso picco di carico | `s5` Il labirinto di container | -10% |
| C | Ignora tutto e corri al magazzino senza piano | `m2` Il cane del molo | +5% |
| D | Insisti a frugare nei file di Teo | `d5` Nodo ostile | +5% |
| 10 | *Successo critico* | `s5` Il labirinto di container | -15% |
| 1 | *Fallimento critico* | `m2` Il cane del molo | +10% |

### `s5` Il labirinto di container

Tronco principale. 02:50, Molo 9, Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Sali su un container basso e studia il perimetro | `m2` Il cane del molo | 0% |
| B | Vai dritto al portone sul retro | `d6` La sentinella | +5% |
| C | Cerca un altro ingresso dalla scala antincendio est | `d6` La sentinella | +5% |
| D | Aspetta ancora e ascolta il porto | `s5` Il labirinto di container | +5% |
| 10 | *Successo critico* | `m2` Il cane del molo | -15% |
| 1 | *Fallimento critico* | `d6` La sentinella | +10% |

### `d6` La sentinella

Deviazione. 03:00, Molo 9, tra i container.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Hackera la sua radio prima che chiami | `m2` Il cane del molo | -10% |
| B | Parla e bluffa per prendere tempo | `m2` Il cane del molo | -5% |
| C | Colpiscilo con la pistola silenziata | `m2` Il cane del molo | +5% |
| D | Scappa tra i container | `d7` Allarme nel porto | +5% |
| 10 | *Successo critico* | `m2` Il cane del molo | -15% |
| 1 | *Fallimento critico* | `d7` Allarme nel porto | +10% |

### `d7` Allarme nel porto

Deviazione. 03:08, Molo 9, tra i container.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Spegni la radio del porto e svanisci tra i container | `m2` Il cane del molo | -10% |
| B | Nasconditi sotto il molo, tra i pali bagnati | `m2` Il cane del molo | -5% |
| C | Fermati e combatti con tutto quello che hai | `e5` Flatline sul molo | +5% |
| D | Corri alla stazione e prendi il primo treno | `e4` A mani vuote | +5% |
| 10 | *Successo critico* | `m2` Il cane del molo | -15% |
| 1 | *Fallimento critico* | `e5` Flatline sul molo | +10% |

### `s6` Il portone sul retro

Tronco principale. 03:15, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendi di mira la telecamera con un loop e forza la serratura in silenzio | `s7` Dentro il magazzino | 0% |
| B | Forza la serratura con il cacciavite, senza loop, e fai in fretta | `s7` Dentro il magazzino | +5% |
| C | Elimina l'uomo col manganello e poi entra | `s7` Dentro il magazzino | +5% |
| D | Aspetta che il manganello si allontani | `s6` Il portone sul retro | +5% |
| 10 | *Successo critico* | `m3` Il corridoio degli uffici | -10% |
| 1 | *Fallimento critico* | `d6` La sentinella | +10% |

### `s7` Dentro il magazzino

Tronco principale. 03:20, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Resta basso tra le casse e studia le telecamere dalla rete | `m3` Il corridoio degli uffici | 0% |
| B | Sali la scala verso l'ufficio rialzato | `d8` Rumore sbagliato | +5% |
| C | Vai dritto verso la cassaforte lungo la parete | `d8` Rumore sbagliato | +5% |
| D | Aspetta nel corridoio che le voci si allontanino | `s7` Dentro il magazzino | +5% |
| 10 | *Successo critico* | `s9` La cassaforte | -10% |
| 1 | *Fallimento critico* | `d8` Rumore sbagliato | +10% |

### `d8` Rumore sbagliato

Deviazione. 03:27, Scala dell'ufficio, magazzino.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Nasconditi tra le casse, al buio | `m3` Il corridoio degli uffici | -5% |
| B | Bluffa con la voce, fingendoti uno dei Claws | `m3` Il corridoio degli uffici | -10% |
| C | Spara al Claw che sta scendendo | `m3` Il corridoio degli uffici | +5% |
| D | Resta immobile a metà rampa | `d8` Rumore sbagliato | +5% |
| 10 | *Successo critico* | `m3` Il corridoio degli uffici | -15% |
| 1 | *Fallimento critico* | `d10` Pistola puntata | +10% |

### `s8` Il capo con il braccio cromato

Tronco principale. 03:35, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Congela il terminale di Ryo e blocca i servo del braccio del capo dalla rete | `s9` La cassaforte | 0% |
| B | Spara al capo subito, mentre è girato | `d9` Il capo reagisce | +5% |
| C | Prova a disattivare solo il sensore biometrico della cassaforte | `d9` Il capo reagisce | +5% |
| D | Aspetta che anche lui si allontani | `s8` Il capo con il braccio cromato | +5% |
| 10 | *Successo critico* | `s9` La cassaforte | -15% |
| 1 | *Fallimento critico* | `d9` Il capo reagisce | +10% |

### `d9` Il capo reagisce

Deviazione. 03:41, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Stendilo con il calcio della pistola, senza ucciderlo | `s9` La cassaforte | -10% |
| B | Sfrutta la confusione e corri alla cassaforte | `s9` La cassaforte | -5% |
| C | Uccidilo prima che si riprenda | `s9` La cassaforte | +5% |
| D | Parla e prova a trattare con lui | `e3` Il debito con Mako | +5% |
| 10 | *Successo critico* | `s9` La cassaforte | -15% |
| 1 | *Fallimento critico* | `e3` Il debito con Mako | +10% |

### `s9` La cassaforte

Tronco principale. 03:45, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Inganna il sensore con un ritocco al firmware e prendi solo il deck | `m4` La busta di Mako | 0% |
| B | Forza il pannello a mano con l'Electronics/Security Tech | `d10` Pistola puntata | +5% |
| C | Strappa il coperchio e prendi solo il deck, senza troppa cura | `m4` La busta di Mako | +5% |
| D | Apri e prendi anche la busta di Mako e gli eddies | `d10` Pistola puntata | +5% |
| 10 | *Successo critico* | `s11` Verso la stazione | -10% |
| 1 | *Fallimento critico* | `d10` Pistola puntata | +10% |

### `d10` Pistola puntata

Deviazione. 03:50, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Spegni la corrente del magazzino dal quadro | `m4` La busta di Mako | -10% |
| B | Afferra il deck e buttati dietro le casse | `m4` La busta di Mako | -5% |
| C | Spara al Claw prima che lo faccia lui | `e5` Flatline sul molo | +5% |
| D | Alza le mani e arrenditi | `e3` Il debito con Mako | +5% |
| 10 | *Successo critico* | `m4` La busta di Mako | -15% |
| 1 | *Fallimento critico* | `e3` Il debito con Mako | +10% |

### `s10` Blackout

Tronco principale. 03:55, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Sovraccarica il quadro e scivola nel buio verso la porta antincendio | `s11` Verso la stazione | 0% |
| B | Corri al portone principale senza coprire i rumori | `s11` Verso la stazione | +5% |
| C | Spara a caso e apriti la via a colpi | `e5` Flatline sul molo | +5% |
| D | Aspetta nel buio che calmino la situazione | `s10` Blackout | +5% |
| 10 | *Successo critico* | `s11` Verso la stazione | -15% |
| 1 | *Fallimento critico* | `s11` Verso la stazione | +10% |

### `s11` Verso la stazione

Tronco principale. 04:05, Molo 9, tra i container.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Raggiungi la stazione sfruttando foschia e ombre | `m5` Il vagone fantasma | 0% |
| B | Nasconditi tra le barche lungo la banchina | `d11` Il guardiano | +5% |
| C | Cancella subito i log di Teo dal deck, in corsa | `d11` Il guardiano | +5% |
| D | Aspetta che l'allarme si spenga | `s11` Verso la stazione | +5% |
| 10 | *Successo critico* | `m5` Il vagone fantasma | -10% |
| 1 | *Fallimento critico* | `d11` Il guardiano | +10% |

### `d11` Il guardiano

Deviazione. 04:15, Stazione del Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Bluffa: sei un tecnico che torna a casa dopo una rissa | `m5` Il vagone fantasma | -10% |
| B | Hackerigli il telefono prima che chiami | `m5` Il vagone fantasma | -5% |
| C | Colpiscilo con il calcio della pistola | `m5` Il vagone fantasma | +5% |
| D | Fuggi a piedi nei vicoli del porto, senza deck | `e4` A mani vuote | +5% |
| 10 | *Successo critico* | `m5` Il vagone fantasma | -15% |
| 1 | *Fallimento critico* | `e3` Il debito con Mako | +10% |

### `s12` Gli uomini di Mako

Tronco principale. 04:30, Stazione del Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Cancella i log di Teo dal deck e salta sul treno prima che arrivino | `e1` Alba su Night City | 0% |
| B | Negozia con Mako e offri il tuo aiuto in cambio del deck | `e3` Il debito con Mako | +5% |
| C | Corri nel tunnel con il deck, ma lascia i log intatti | `e2` Il deck è tuo, ma non è pulito | +5% |
| D | Lascia il deck sulla banchina e fuggi con la pelle | `e4` A mani vuote | +5% |
| 10 | *Successo critico* | `e1` Alba su Night City | -20% |
| 1 | *Fallimento critico* | `e5` Flatline sul molo | +10% |

### `m1` Il banco di Kenji

Deviazione. 02:30, Via Kabuki, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Compra un medkit e due caricatori e prosegui | `s4` Linea per il Molo 9 | 0% |
| B | Chiedi a Kenji se ha visto qualcuno cercarti | `s4` Linea per il Molo 9 | +5% |
| C | Baratta il tuo vecchio Agent per un trasmettitore disturbante | `d3` L'utilitaria rubata | +5% |
| D | Resta a guardare la strada | `m1` Il banco di Kenji | +5% |
| 10 | *Successo critico* | `s4` Linea per il Molo 9 | -15% |
| 1 | *Fallimento critico* | `d3` L'utilitaria rubata | +10% |

### `m2` Il cane del molo

Deviazione. 03:05, Molo 9, Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Studia i sensori e attraversa il piazzale con i tempi giusti | `s6` Il portone sul retro | 0% |
| B | Distrai il cane con un pezzo di cibo | `s6` Il portone sul retro | +5% |
| C | Spegni i sensori con il deck | `d6` La sentinella | +5% |
| D | Aspetta nell'ombra che passi la ronda | `m2` Il cane del molo | +5% |
| 10 | *Successo critico* | `s6` Il portone sul retro | -15% |
| 1 | *Fallimento critico* | `d6` La sentinella | +10% |

### `m3` Il corridoio degli uffici

Deviazione. 03:30, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascolta ancora un momento e memorizza i turni | `s8` Il capo con il braccio cromato | 0% |
| B | Registra la conversazione con l'Agent | `s8` Il capo con il braccio cromato | +5% |
| C | Apri la porta e interrompi la riunione | `d8` Rumore sbagliato | +10% |
| D | Scendi senza ascoltare altro | `m3` Il corridoio degli uffici | +5% |
| 10 | *Successo critico* | `s8` Il capo con il braccio cromato | -15% |
| 1 | *Fallimento critico* | `d8` Rumore sbagliato | +10% |

### `m4` La busta di Mako

Deviazione. 03:52, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Lascia la busta e prendi solo il deck | `s10` Blackout | 0% |
| B | Prendi la busta e leggi la lettera di corsa | `s10` Blackout | +5% |
| C | Prendi tutto: deck, busta e eddies | `d10` Pistola puntata | +10% |
| D | Ripensaci e richiudi la cassaforte | `m4` La busta di Mako | +5% |
| 10 | *Successo critico* | `s10` Blackout | -15% |
| 1 | *Fallimento critico* | `d10` Pistola puntata | +10% |

### `m5` Il vagone fantasma

Deviazione. 04:22, Stazione del Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Sali sul vagone fantasma e nasconditi | `s12` Gli uomini di Mako | 0% |
| B | Forza i comandi del vagone e fallo partire | `s12` Gli uomini di Mako | +5% |
| C | Resta sulla banchina e affronta chi sale | `d11` Il guardiano | +5% |
| D | Torna indietro verso il magazzino | `m5` Il vagone fantasma | +5% |
| 10 | *Successo critico* | `s12` Gli uomini di Mako | -15% |
| 1 | *Fallimento critico* | `d11` Il guardiano | +10% |

## Finali

| Id | Tipo | Titolo |
|---|---|---|
| `e1` | ideale | Alba su Night City |
| `e2` | alternativo | Il deck è tuo, ma non è pulito |
| `e3` | alternativo | Il debito con Mako |
| `e4` | alternativo | A mani vuote |
| `e5` | tragico | Flatline sul molo |

Il finale di tifone (game over) non è una scena: lo genera il motore quando Acid Rain raggiunge 100%.

## Per i capitoli successivi

- I finali `e1`-`e4` sono i punti di ingresso del Capitolo 2. 
- Stato da portare avanti (non ancora implementato): finale raggiunto, Acid Rain finale, eventuali oggetti (badge, busta di Mako, eddies).
