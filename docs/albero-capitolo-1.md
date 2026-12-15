# Capitolo 1: Il deck di Teo

Mappa dell'albero delle scelte. File generato da `tools/gen-tree.js`, non modificare a mano: i contenuti stanno in `src/chapters/ch1/`.

## Regole del sistema

- Ogni scena ha **4 scelte visibili** (A-D) e **2 esiti nascosti** decisi da un d10 dopo la scelta: **10** = successo critico, **1** = fallimento critico (10% ciascuno). Gli esiti critici hanno una destinazione e un valore di Acid Rain propri.
- **Acid Rain** parte da 0%. La scelta A di ogni scena è la **serie ideale** (valore 0). Allontanarsi dall'ideale aggiunge **+5%**. Tornarci toglie un valore che dipende dalla scena (-5, -10, -15, -20). Un fallimento critico aggiunge +10. Il valore resta tra 0 e 100.
- A **100%** scatta il tifone su Night City: game over.
- Le scelte "di attesa" tornano sulla stessa scena con +5%: rappresentano il tempo che passa verso l'asta delle 05:30.
- Dopo ogni scelta il gioco mostra un riquadro **Esito** con la scelta fatta, il d10 e il testo di raccordo (`ch[i][3]` nei dati) prima della scena successiva.

## Serie ideale

`s1` Bussano alla porta → `p1` La discesa nel vicolo → `s2` Il vicolo → `p2` Il noodle bar chiuso → `m1` Il banco di Kenji → `p3` La chiamata di Rina → `s4` Linea per il Molo 9 → `p4` Fermata Watson → `s5` Il labirinto di container → `p5` Il carro ponte → `m2` Il cane del molo → `p6` La ronda → `s6` Il portone sul retro → `p7` Lo spogliatoio dei Claws → `s7` Dentro il magazzino → `p8` Le voci dietro il vetro → `m3` Il corridoio degli uffici → `p9` Il lotto diciassette → `s8` Il capo con il braccio cromato → `p10` Il filo teso → `s9` La cassaforte → `m4` La busta di Mako → `s10` Blackout → `p11` La porta est → `s11` Verso la stazione → `p12` Tra le barche → `m5` Il vagone fantasma → `p13` Il tabellone dei treni → `s12` Gli uomini di Mako → `e1` Alba su Night City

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
  p1["p1: La discesa nel vicolo"]
  p2["p2: Il noodle bar chiuso"]
  p3["p3: La chiamata di Rina"]
  p4["p4: Fermata Watson"]
  p5["p5: Il carro ponte"]
  p6["p6: La ronda"]
  p7["p7: Lo spogliatoio dei Claws"]
  p8["p8: Le voci dietro il vetro"]
  p9["p9: Il lotto diciassette"]
  p10["p10: Il filo teso"]
  p11["p11: La porta est"]
  p12["p12: Tra le barche"]
  p13["p13: Il tabellone dei treni"]
  e1(["e1: Alba su Night City"])
  e2(["e2: Il deck è tuo, ma non è pulito"])
  e3(["e3: Il debito con Mako"])
  e4(["e4: A mani vuote"])
  e5(["e5: Flatline sul molo"])
  s1 ==>|"A 0"| p1
  s1 -->|"B +5"| d1
  s1 -->|"C +5"| d2
  d1 ==>|"A -5"| p1
  d1 -->|"C +5"| d2
  d1 -->|"D +5"| e3
  d2 ==>|"A -5"| p1
  d2 -->|"C +5"| e5
  d2 -->|"D +5"| d2
  s2 ==>|"A 0"| p2
  s2 -->|"B +5"| d3
  s2 -->|"C +5"| d4
  s2 -->|"D +5"| s2
  d3 ==>|"A -10"| m1
  d3 -->|"C +5"| d4
  d3 -->|"D +5"| d3
  d4 ==>|"A -5"| m1
  d4 -->|"C +5"| e3
  d4 -->|"D +5"| e5
  s4 ==>|"A 0"| p4
  s4 -->|"B +5"| d5
  s4 -->|"C +5"| s4
  d5 ==>|"A -5"| p4
  d5 -->|"C +5"| p5
  d5 -->|"D +5"| d5
  s5 ==>|"A 0"| p5
  s5 -->|"B +5"| d6
  s5 -->|"D +5"| s5
  d6 ==>|"A -10"| p5
  d6 -->|"D +5"| d7
  d7 ==>|"A -10"| p5
  d7 -->|"C +5"| e5
  d7 -->|"D +5"| e4
  s6 ==>|"A 0"| p7
  s6 -->|"D +5"| s6
  s7 ==>|"A 0"| p8
  s7 -->|"B +5"| d8
  s7 -->|"D +5"| s7
  d8 ==>|"A -5"| p8
  d8 -->|"D +5"| d8
  s8 ==>|"A 0"| p10
  s8 -->|"B +5"| d9
  s8 -->|"D +5"| s8
  d9 ==>|"A -10"| p10
  d9 -->|"D +5"| e3
  s9 ==>|"A 0"| m4
  s9 -->|"B +5"| d10
  d10 ==>|"A -10"| m4
  d10 -->|"C +5"| e5
  d10 -->|"D +5"| e3
  s10 ==>|"A 0"| p11
  s10 -->|"C +5"| e5
  s10 -->|"D +5"| s10
  s11 ==>|"A 0"| p12
  s11 -->|"B +5"| d11
  s11 -->|"D +5"| s11
  d11 ==>|"A -10"| m5
  d11 -->|"D +5"| e4
  s12 ==>|"A 0"| e1
  s12 -->|"B +5"| e3
  s12 -->|"C +5"| e2
  s12 -->|"D +5"| e4
  m1 ==>|"A 0"| p3
  m1 -->|"C +5"| d3
  m1 -->|"D +5"| m1
  m2 ==>|"A 0"| p6
  m2 -->|"C +5"| d6
  m2 -->|"D +5"| m2
  m3 ==>|"A 0"| p9
  m3 -->|"C +10"| d8
  m3 -->|"D +5"| m3
  m4 ==>|"A 0"| s10
  m4 -->|"C +10"| d10
  m4 -->|"D +5"| m4
  m5 ==>|"A 0"| p13
  m5 -->|"C +5"| d11
  m5 -->|"D +5"| m5
  p1 ==>|"A 0"| s2
  p1 -->|"C +5"| d4
  p1 -->|"D +5"| p1
  p2 ==>|"A 0"| m1
  p2 -->|"C +5"| d4
  p2 -->|"D +5"| p2
  p3 ==>|"A 0"| s4
  p3 -->|"C +5"| d4
  p3 -->|"D +5"| p3
  p4 ==>|"A 0"| s5
  p4 -->|"C +5"| d5
  p4 -->|"D +5"| p4
  p5 ==>|"A 0"| m2
  p5 -->|"C +5"| d6
  p5 -->|"D +5"| p5
  p6 ==>|"A 0"| s6
  p6 -->|"C +5"| d6
  p6 -->|"D +5"| p6
  p7 ==>|"A 0"| s7
  p7 -->|"C +5"| d8
  p7 -->|"D +5"| p7
  p8 ==>|"A 0"| m3
  p8 -->|"C +5"| d8
  p8 -->|"D +5"| p8
  p9 ==>|"A 0"| s8
  p9 -->|"C +5"| d9
  p9 -->|"D +5"| p9
  p10 ==>|"A 0"| s9
  p10 -->|"C +5"| d9
  p10 -->|"D +5"| p10
  p11 ==>|"A 0"| s11
  p11 -->|"C +5"| d10
  p11 -->|"D +5"| p11
  p12 ==>|"A 0"| m5
  p12 -->|"C +5"| d11
  p12 -->|"D +5"| p12
  p13 ==>|"A 0"| s12
  p13 -->|"C +5"| d11
  p13 -->|"D +5"| p13
```

Linea doppia = serie ideale. I rami critici sono nelle tabelle sotto.

## Scene

### `s1` Bussano alla porta

Tronco principale. 02:10, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Esci dalla finestra sul retro e scendi la scala antincendio | `p1` La discesa nel vicolo | 0% |
| B | Parla attraverso la porta per prendere tempo | `d1` Porta sfondata | +5% |
| C | Spara attraverso la porta con la pistola silenziata | `d2` Sparatoria sulla soglia | +5% |
| D | Barrica la porta e prova a bloccare le loro moto dal deck | `d1` Porta sfondata | +5% |
| 10 | *Successo critico* | `m1` Il banco di Kenji | -10% |
| 1 | *Fallimento critico* | `d1` Porta sfondata | +10% |

### `d1` Porta sfondata

Deviazione. 02:12, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Tuffati dalla finestra e scendi la scala di ferro | `p1` La discesa nel vicolo | -5% |
| B | Rovescia il banco addosso al primo e scappa | `p1` La discesa nel vicolo | -5% |
| C | Colpisci il primo che entra | `d2` Sparatoria sulla soglia | +5% |
| D | Alza le mani e arrenditi | `e3` Il debito con Mako | +5% |
| 10 | *Successo critico* | `p1` La discesa nel vicolo | -15% |
| 1 | *Fallimento critico* | `d2` Sparatoria sulla soglia | +10% |

### `d2` Sparatoria sulla soglia

Deviazione. 02:13, Officina, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Salta dalla finestra, ferito, e perditi nel vicolo | `p1` La discesa nel vicolo | -5% |
| B | Scarica un picco di corrente dal trasformatore sul loro lato | `p1` La discesa nel vicolo | -10% |
| C | Resisti e combatti fino all'ultimo colpo | `e5` Flatline sul molo | +5% |
| D | Ricarica e resta dietro il banco | `d2` Sparatoria sulla soglia | +5% |
| 10 | *Successo critico* | `p1` La discesa nel vicolo | -15% |
| 1 | *Fallimento critico* | `e5` Flatline sul molo | +10% |

### `s2` Il vicolo

Tronco principale. 02:15, Vicolo dietro l'officina.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Sgattaiola a sinistra verso la metro, restando nell'ombra | `p2` Il noodle bar chiuso | 0% |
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
| A | Infila il cavo, scansiona il perimetro e lascia un loop sulla telecamera | `p4` Fermata Watson | 0% |
| B | Cerca nel nodo i log di Teo e i compratori dell'asta | `d5` Nodo ostile | +5% |
| C | Ripassa il piano ancora una volta, senza collegarti | `s4` Linea per il Molo 9 | +5% |
| D | Chiama Rina per sapere di più sul magazzino | `d5` Nodo ostile | +5% |
| 10 | *Successo critico* | `p5` Il carro ponte | -10% |
| 1 | *Fallimento critico* | `d5` Nodo ostile | +10% |

### `d5` Nodo ostile

Deviazione. 02:42, Metro, linea per il porto.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Stacca il cavo e respira, poi riparti con più calma | `p4` Fermata Watson | -5% |
| B | Chiudi il watchdog con un falso picco di carico | `p4` Fermata Watson | -10% |
| C | Ignora tutto e corri al magazzino senza piano | `p5` Il carro ponte | +5% |
| D | Insisti a frugare nei file di Teo | `d5` Nodo ostile | +5% |
| 10 | *Successo critico* | `p4` Fermata Watson | -15% |
| 1 | *Fallimento critico* | `p5` Il carro ponte | +10% |

### `s5` Il labirinto di container

Tronco principale. 02:50, Molo 9, Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Sali su un container basso e studia il perimetro | `p5` Il carro ponte | 0% |
| B | Vai dritto al portone sul retro | `d6` La sentinella | +5% |
| C | Cerca un altro ingresso dalla scala antincendio est | `d6` La sentinella | +5% |
| D | Aspetta ancora e ascolta il porto | `s5` Il labirinto di container | +5% |
| 10 | *Successo critico* | `p5` Il carro ponte | -15% |
| 1 | *Fallimento critico* | `d6` La sentinella | +10% |

### `d6` La sentinella

Deviazione. 03:00, Molo 9, tra i container.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Hackera la sua radio prima che chiami | `p5` Il carro ponte | -10% |
| B | Parla e bluffa per prendere tempo | `p5` Il carro ponte | -5% |
| C | Colpiscilo con la pistola silenziata | `p5` Il carro ponte | +5% |
| D | Scappa tra i container | `d7` Allarme nel porto | +5% |
| 10 | *Successo critico* | `p5` Il carro ponte | -15% |
| 1 | *Fallimento critico* | `d7` Allarme nel porto | +10% |

### `d7` Allarme nel porto

Deviazione. 03:08, Molo 9, tra i container.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Spegni la radio del porto e svanisci tra i container | `p5` Il carro ponte | -10% |
| B | Nasconditi sotto il molo, tra i pali bagnati | `p5` Il carro ponte | -5% |
| C | Fermati e combatti con tutto quello che hai | `e5` Flatline sul molo | +5% |
| D | Corri alla stazione e prendi il primo treno | `e4` A mani vuote | +5% |
| 10 | *Successo critico* | `p5` Il carro ponte | -15% |
| 1 | *Fallimento critico* | `e5` Flatline sul molo | +10% |

### `s6` Il portone sul retro

Tronco principale. 03:15, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendi di mira la telecamera con un loop e forza la serratura in silenzio | `p7` Lo spogliatoio dei Claws | 0% |
| B | Forza la serratura con il cacciavite, senza loop, e fai in fretta | `p7` Lo spogliatoio dei Claws | +5% |
| C | Elimina l'uomo col manganello e poi entra | `p7` Lo spogliatoio dei Claws | +5% |
| D | Aspetta che il manganello si allontani | `s6` Il portone sul retro | +5% |
| 10 | *Successo critico* | `p8` Le voci dietro il vetro | -10% |
| 1 | *Fallimento critico* | `d6` La sentinella | +10% |

### `s7` Dentro il magazzino

Tronco principale. 03:20, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Resta basso tra le casse e studia le telecamere dalla rete | `p8` Le voci dietro il vetro | 0% |
| B | Sali la scala verso l'ufficio rialzato | `d8` Rumore sbagliato | +5% |
| C | Vai dritto verso la cassaforte lungo la parete | `d8` Rumore sbagliato | +5% |
| D | Aspetta nel corridoio che le voci si allontanino | `s7` Dentro il magazzino | +5% |
| 10 | *Successo critico* | `p10` Il filo teso | -10% |
| 1 | *Fallimento critico* | `d8` Rumore sbagliato | +10% |

### `d8` Rumore sbagliato

Deviazione. 03:27, Scala dell'ufficio, magazzino.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Nasconditi tra le casse, al buio | `p8` Le voci dietro il vetro | -5% |
| B | Bluffa con la voce, fingendoti uno dei Claws | `p8` Le voci dietro il vetro | -10% |
| C | Spara al Claw che sta scendendo | `p8` Le voci dietro il vetro | +5% |
| D | Resta immobile a metà rampa | `d8` Rumore sbagliato | +5% |
| 10 | *Successo critico* | `p8` Le voci dietro il vetro | -15% |
| 1 | *Fallimento critico* | `d10` Pistola puntata | +10% |

### `s8` Il capo con il braccio cromato

Tronco principale. 03:35, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Congela il terminale di Ryo e blocca i servo del braccio del capo dalla rete | `p10` Il filo teso | 0% |
| B | Spara al capo subito, mentre è girato | `d9` Il capo reagisce | +5% |
| C | Prova a disattivare solo il sensore biometrico della cassaforte | `d9` Il capo reagisce | +5% |
| D | Aspetta che anche lui si allontani | `s8` Il capo con il braccio cromato | +5% |
| 10 | *Successo critico* | `p10` Il filo teso | -15% |
| 1 | *Fallimento critico* | `d9` Il capo reagisce | +10% |

### `d9` Il capo reagisce

Deviazione. 03:41, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Stendilo con il calcio della pistola, senza ucciderlo | `p10` Il filo teso | -10% |
| B | Sfrutta la confusione e corri alla cassaforte | `p10` Il filo teso | -5% |
| C | Uccidilo prima che si riprenda | `p10` Il filo teso | +5% |
| D | Parla e prova a trattare con lui | `e3` Il debito con Mako | +5% |
| 10 | *Successo critico* | `p10` Il filo teso | -15% |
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
| A | Sovraccarica il quadro e scivola nel buio verso la porta antincendio | `p11` La porta est | 0% |
| B | Corri al portone principale senza coprire i rumori | `p11` La porta est | +5% |
| C | Spara a caso e apriti la via a colpi | `e5` Flatline sul molo | +5% |
| D | Aspetta nel buio che calmino la situazione | `s10` Blackout | +5% |
| 10 | *Successo critico* | `p11` La porta est | -15% |
| 1 | *Fallimento critico* | `p11` La porta est | +10% |

### `s11` Verso la stazione

Tronco principale. 04:05, Molo 9, tra i container.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Raggiungi la stazione sfruttando foschia e ombre | `p12` Tra le barche | 0% |
| B | Nasconditi tra le barche lungo la banchina | `d11` Il guardiano | +5% |
| C | Cancella subito i log di Teo dal deck, in corsa | `d11` Il guardiano | +5% |
| D | Aspetta che l'allarme si spenga | `s11` Verso la stazione | +5% |
| 10 | *Successo critico* | `p12` Tra le barche | -10% |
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
| A | Compra un medkit e due caricatori e prosegui | `p3` La chiamata di Rina | 0% |
| B | Chiedi a Kenji se ha visto qualcuno cercarti | `p3` La chiamata di Rina | +5% |
| C | Baratta il tuo vecchio Agent per un trasmettitore disturbante | `d3` L'utilitaria rubata | +5% |
| D | Resta a guardare la strada | `m1` Il banco di Kenji | +5% |
| 10 | *Successo critico* | `p3` La chiamata di Rina | -15% |
| 1 | *Fallimento critico* | `d3` L'utilitaria rubata | +10% |

### `m2` Il cane del molo

Deviazione. 03:05, Molo 9, Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Studia i sensori e attraversa il piazzale con i tempi giusti | `p6` La ronda | 0% |
| B | Distrai il cane con un pezzo di cibo | `p6` La ronda | +5% |
| C | Spegni i sensori con il deck | `d6` La sentinella | +5% |
| D | Aspetta nell'ombra che passi la ronda | `m2` Il cane del molo | +5% |
| 10 | *Successo critico* | `p6` La ronda | -15% |
| 1 | *Fallimento critico* | `d6` La sentinella | +10% |

### `m3` Il corridoio degli uffici

Deviazione. 03:30, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascolta ancora un momento e memorizza i turni | `p9` Il lotto diciassette | 0% |
| B | Registra la conversazione con l'Agent | `p9` Il lotto diciassette | +5% |
| C | Apri la porta e interrompi la riunione | `d8` Rumore sbagliato | +10% |
| D | Scendi senza ascoltare altro | `m3` Il corridoio degli uffici | +5% |
| 10 | *Successo critico* | `p9` Il lotto diciassette | -15% |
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
| A | Sali sul vagone fantasma e nasconditi | `p13` Il tabellone dei treni | 0% |
| B | Forza i comandi del vagone e fallo partire | `p13` Il tabellone dei treni | +5% |
| C | Resta sulla banchina e affronta chi sale | `d11` Il guardiano | +5% |
| D | Torna indietro verso il magazzino | `m5` Il vagone fantasma | +5% |
| 10 | *Successo critico* | `p13` Il tabellone dei treni | -15% |
| 1 | *Fallimento critico* | `d11` Il guardiano | +10% |

### `p1` La discesa nel vicolo

Deviazione. 02:12, Vicolo dietro l'officina.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Scendi lungo il bordo, dove la scala è ancorata al muro | `s2` Il vicolo | 0% |
| B | Salta l'ultimo tratto sulla moto parcheggiata | `s2` Il vicolo | +5% |
| C | Scendi in fretta e affronta chi ti ha sentito | `d4` Fuoco incrociato | +5% |
| D | Aspetta sul pianerottolo che il rumore si calmi | `p1` La discesa nel vicolo | +5% |
| 10 | *Successo critico* | `s2` Il vicolo | -15% |
| 1 | *Fallimento critico* | `d4` Fuoco incrociato | +10% |

### `p2` Il noodle bar chiuso

Deviazione. 02:22, Retro del noodle bar, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Chiedi alla cuoca di lasciarti passare dalla cucina | `m1` Il banco di Kenji | 0% |
| B | Offri cinquanta eddies per il disturbo | `m1` Il banco di Kenji | +5% |
| C | Salta il muretto e corri nella strada | `d4` Fuoco incrociato | +5% |
| D | Nasconditi dietro i bidoni e aspetta | `p2` Il noodle bar chiuso | +5% |
| 10 | *Successo critico* | `m1` Il banco di Kenji | -15% |
| 1 | *Fallimento critico* | `d4` Fuoco incrociato | +10% |

### `p3` La chiamata di Rina

Deviazione. 02:33, Ingresso della metro, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Richiama Rina per capire di che file parla | `s4` Linea per il Molo 9 | 0% |
| B | Salva la chiamata e scendi in metro senza rispondere | `s4` Linea per il Molo 9 | +5% |
| C | Rintraccia l'origine della chiamata con il deck | `d4` Fuoco incrociato | +5% |
| D | Resta all'imbocco a riascoltare il messaggio | `p3` La chiamata di Rina | +5% |
| 10 | *Successo critico* | `s4` Linea per il Molo 9 | -15% |
| 1 | *Fallimento critico* | `d4` Fuoco incrociato | +10% |

### `p4` Fermata Watson

Deviazione. 02:46, Metro, fermata Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Mostra il credito e passa con passo tranquillo | `s5` Il labirinto di container | 0% |
| B | Hackera il tablet del controllore mentre passi | `s5` Il labirinto di container | -5% |
| C | Attraversa i binari e scendi dall'altro lato | `d5` Nodo ostile | +5% |
| D | Aspetta il treno successivo | `p4` Fermata Watson | +5% |
| 10 | *Successo critico* | `s5` Il labirinto di container | -15% |
| 1 | *Fallimento critico* | `d5` Nodo ostile | +10% |

### `p5` Il carro ponte

Deviazione. 02:57, Molo 9, Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Sali su un container e conta i turni delle torce | `m2` Il cane del molo | 0% |
| B | Entra nel container socchiuso e aspetta la ronda | `m2` Il cane del molo | +5% |
| C | Attraversa il muro di container di corsa | `d6` La sentinella | +5% |
| D | Resta all'ombra del carro ponte a guardare | `p5` Il carro ponte | +5% |
| 10 | *Successo critico* | `m2` Il cane del molo | -15% |
| 1 | *Fallimento critico* | `d6` La sentinella | +10% |

### `p6` La ronda

Deviazione. 03:10, Molo 9, retro del magazzino.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Aspetta che si volti, poi corri sotto la tettoia | `s6` Il portone sul retro | 0% |
| B | Lancia un sasso a destra per distrarlo | `s6` Il portone sul retro | +5% |
| C | Avvicinati per sorprenderlo alle spalle | `d6` La sentinella | +5% |
| D | Aspetta ancora nell'ombra | `p6` La ronda | +5% |
| 10 | *Successo critico* | `s6` Il portone sul retro | -15% |
| 1 | *Fallimento critico* | `d7` Allarme nel porto | +10% |

### `p7` Lo spogliatoio dei Claws

Deviazione. 03:19, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Indossa una giacca da Claw e passa dal corridoio | `s7` Dentro il magazzino | 0% |
| B | Cerca nell'armadietto un codice o una chiave | `s7` Dentro il magazzino | +5% |
| C | Spegni la luce e ascolta cosa succede | `d8` Rumore sbagliato | +5% |
| D | Aspetta che il rubinetto smetta di gocciolare | `p7` Lo spogliatoio dei Claws | +5% |
| 10 | *Successo critico* | `s7` Dentro il magazzino | -15% |
| 1 | *Fallimento critico* | `d8` Rumore sbagliato | +10% |

### `p8` Le voci dietro il vetro

Deviazione. 03:25, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Resta immobile e ascolta il prezzo e i nomi | `m3` Il corridoio degli uffici | 0% |
| B | Registra le voci con l'Agent | `m3` Il corridoio degli uffici | +5% |
| C | Bussa leggermente sul vetro e scappa | `d8` Rumore sbagliato | +5% |
| D | Allontanati prima che qualcuno ti noti | `p8` Le voci dietro il vetro | +5% |
| 10 | *Successo critico* | `m3` Il corridoio degli uffici | -15% |
| 1 | *Fallimento critico* | `d8` Rumore sbagliato | +10% |

### `p9` Il lotto diciassette

Deviazione. 03:33, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Copia il catalogo sul tuo deck e rimetti a posto il tablet | `s8` Il capo con il braccio cromato | 0% |
| B | Cancella il lotto diciassette dal catalogo | `s8` Il capo con il braccio cromato | +5% |
| C | Prendi il tablet e portalo con te | `d9` Il capo reagisce | +5% |
| D | Resta a leggere il catalogo ancora un po' | `p9` Il lotto diciassette | +5% |
| 10 | *Successo critico* | `s8` Il capo con il braccio cromato | -15% |
| 1 | *Fallimento critico* | `d9` Il capo reagisce | +10% |

### `p10` Il filo teso

Deviazione. 03:40, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Scavalca il filo come ha fatto il Claw | `s9` La cassaforte | 0% |
| B | Taglia il filo con le cesoie e sistema il sensore | `s9` La cassaforte | +5% |
| C | Spegni il sensore con il deck | `d9` Il capo reagisce | +5% |
| D | Aspetta e osserva un altro giro del Claw | `p10` Il filo teso | +5% |
| 10 | *Successo critico* | `s9` La cassaforte | -15% |
| 1 | *Fallimento critico* | `d9` Il capo reagisce | +10% |

### `p11` La porta est

Deviazione. 04:00, Magazzino, porta est.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Spingi la barra piano, un millimetro alla volta | `s11` Verso la stazione | 0% |
| B | Spingi forte e corri fuori | `s11` Verso la stazione | +5% |
| C | Torna indietro e cerca un'altra uscita | `d10` Pistola puntata | +5% |
| D | Aspetta che l'allarme residuo si spenga | `p11` La porta est | +5% |
| 10 | *Successo critico* | `s11` Verso la stazione | -15% |
| 1 | *Fallimento critico* | `d10` Pistola puntata | +10% |

### `p12` Tra le barche

Deviazione. 04:12, Banchina, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Passa accanto alle barche con passo calmo | `m5` Il vagone fantasma | 0% |
| B | Chiedi al pescatore di nasconderti sotto il telo | `m5` Il vagone fantasma | +5% |
| C | Corri dritto verso la stazione | `d11` Il guardiano | +5% |
| D | Resta a guardare l'acqua e riprendi fiato | `p12` Tra le barche | +5% |
| 10 | *Successo critico* | `m5` Il vagone fantasma | -15% |
| 1 | *Fallimento critico* | `d11` Il guardiano | +10% |

### `p13` Il tabellone dei treni

Deviazione. 04:26, Stazione del Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Controlla le uscite e tieni il deck stretto | `s12` Gli uomini di Mako | 0% |
| B | Apri il deck e guarda cosa contiene | `s12` Gli uomini di Mako | +5% |
| C | Scendi nel tunnel e cerca un'altra uscita | `d11` Il guardiano | +5% |
| D | Aspetta il treno con calma | `p13` Il tabellone dei treni | +5% |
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
