# Capitolo 1: Il deck di Teo

Mappa dell'albero delle scelte. File generato da `tools/gen-tree.js`, non modificare a mano: i contenuti stanno in `src/chapters/ch1/`.

## Regole del sistema

- Ogni scena ha **4 scelte visibili** (A-D) e **2 esiti nascosti** decisi da un d10 dopo la scelta: **10** = successo critico, **1** = fallimento critico (10% ciascuno). Gli esiti critici hanno una destinazione e un valore di Acid Rain propri.
- **Acid Rain** parte da 0%. La scelta A di ogni scena è la **serie ideale** (valore 0). Allontanarsi dall'ideale aggiunge **+5%**. Tornarci toglie un valore che dipende dalla scena (-5, -10, -15, -20). Un fallimento critico aggiunge +10. Il valore resta tra 0 e 100.
- A **100%** scatta il tifone su Night City: game over.
- Le scelte "di attesa" tornano sulla stessa scena con +5%: rappresentano il tempo che passa verso l'asta delle 05:30.
- Dopo ogni scelta il gioco mostra un riquadro **Esito** con la scelta fatta, il d10 e il testo di raccordo (`ch[i][3]` nei dati) prima della scena successiva.

## Serie ideale

`s1` Bussano alla porta → `s2` Il vicolo → `s4` Linea per il Molo 9 → `s5` Il labirinto di container → `s6` Il portone sul retro → `s7` Dentro il magazzino → `s8` Il capo con il braccio cromato → `s9` La cassaforte → `s10` Blackout → `s11` Verso la stazione → `s12` Gli uomini di Mako → `e1` Alba su Night City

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
  s2 ==>|"A 0"| s4
  s2 -->|"B +5"| d3
  s2 -->|"C +5"| d4
  s2 -->|"D +5"| s2
  d3 ==>|"A -10"| s4
  d3 -->|"C +5"| d4
  d3 -->|"D +5"| d3
  d4 ==>|"A -5"| s4
  d4 -->|"C +5"| e3
  d4 -->|"D +5"| e5
  s4 ==>|"A 0"| s5
  s4 -->|"B +5"| d5
  s4 -->|"C +5"| s4
  d5 ==>|"A -5"| s5
  d5 -->|"C +5"| s6
  d5 -->|"D +5"| d5
  s5 ==>|"A 0"| s6
  s5 -->|"B +5"| d6
  s5 -->|"D +5"| s5
  d6 ==>|"A -10"| s6
  d6 -->|"D +5"| d7
  d7 ==>|"A -10"| s6
  d7 -->|"C +5"| e5
  d7 -->|"D +5"| e4
  s6 ==>|"A 0"| s7
  s6 -->|"D +5"| s6
  s7 ==>|"A 0"| s8
  s7 -->|"B +5"| d8
  s7 -->|"D +5"| s7
  d8 ==>|"A -5"| s8
  d8 -->|"D +5"| d8
  s8 ==>|"A 0"| s9
  s8 -->|"B +5"| d9
  s8 -->|"D +5"| s8
  d9 ==>|"A -10"| s9
  d9 -->|"D +5"| e3
  s9 ==>|"A 0"| s10
  s9 -->|"B +5"| d10
  d10 ==>|"A -10"| s10
  d10 -->|"C +5"| e5
  d10 -->|"D +5"| e3
  s10 ==>|"A 0"| s11
  s10 -->|"C +5"| e5
  s10 -->|"D +5"| s10
  s11 ==>|"A 0"| s12
  s11 -->|"B +5"| d11
  s11 -->|"D +5"| s11
  d11 ==>|"A -10"| s12
  d11 -->|"D +5"| e4
  s12 ==>|"A 0"| e1
  s12 -->|"B +5"| e3
  s12 -->|"C +5"| e2
  s12 -->|"D +5"| e4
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
| 10 | *Successo critico* | `s4` Linea per il Molo 9 | -10% |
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
| A | Sgattaiola a sinistra verso la metro, restando nell'ombra | `s4` Linea per il Molo 9 | 0% |
| B | Ruba l'utilitaria nel parcheggio | `d3` L'utilitaria rubata | +5% |
| C | Affronta il terzo uomo sul tetto | `d4` Fuoco incrociato | +5% |
| D | Aspetta nascosto che si allontanino | `s2` Il vicolo | +5% |
| 10 | *Successo critico* | `s5` Il labirinto di container | -10% |
| 1 | *Fallimento critico* | `d3` L'utilitaria rubata | +10% |

### `d3` L'utilitaria rubata

Deviazione. 02:22, Cancello di Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Hackera la visiera del tiratore con il deck | `s4` Linea per il Molo 9 | -10% |
| B | Esci dal lato libero e fuggi a piedi nel buio | `s4` Linea per il Molo 9 | -5% |
| C | Rispondi al fuoco dall'abitacolo | `d4` Fuoco incrociato | +5% |
| D | Resta sotto il cruscotto e aspetta | `d3` L'utilitaria rubata | +5% |
| 10 | *Successo critico* | `s4` Linea per il Molo 9 | -15% |
| 1 | *Fallimento critico* | `d4` Fuoco incrociato | +10% |

### `d4` Fuoco incrociato

Deviazione. 02:28, Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Striscia nel vicolo di servizio e scompari | `s4` Linea per il Molo 9 | -5% |
| B | Spegni i lampioni della via dal deck e sfrutta il buio | `s4` Linea per il Molo 9 | -10% |
| C | Arrenditi e prova a trattare con Mako | `e3` Il debito con Mako | +5% |
| D | Resta e combatti fino alla fine | `e5` Flatline sul molo | +5% |
| 10 | *Successo critico* | `s4` Linea per il Molo 9 | -15% |
| 1 | *Fallimento critico* | `e3` Il debito con Mako | +10% |

### `s4` Linea per il Molo 9

Tronco principale. 02:35, Metro di Little Kabuki.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Infila il cavo, scansiona il perimetro e lascia un loop sulla telecamera | `s5` Il labirinto di container | 0% |
| B | Cerca nel nodo i log di Teo e i compratori dell'asta | `d5` Nodo ostile | +5% |
| C | Ripassa il piano ancora una volta, senza collegarti | `s4` Linea per il Molo 9 | +5% |
| D | Chiama Dalla per sapere di più sul magazzino | `d5` Nodo ostile | +5% |
| 10 | *Successo critico* | `s6` Il portone sul retro | -10% |
| 1 | *Fallimento critico* | `d5` Nodo ostile | +10% |

### `d5` Nodo ostile

Deviazione. 02:42, Metro, linea per il porto.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Stacca il cavo e respira, poi riparti con più calma | `s5` Il labirinto di container | -5% |
| B | Chiudi il watchdog con un falso picco di carico | `s5` Il labirinto di container | -10% |
| C | Ignora tutto e corri al magazzino senza piano | `s6` Il portone sul retro | +5% |
| D | Insisti a frugare nei file di Teo | `d5` Nodo ostile | +5% |
| 10 | *Successo critico* | `s5` Il labirinto di container | -15% |
| 1 | *Fallimento critico* | `s6` Il portone sul retro | +10% |

### `s5` Il labirinto di container

Tronco principale. 02:50, Molo 9, Watson.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Sali su un container basso e studia il perimetro | `s6` Il portone sul retro | 0% |
| B | Vai dritto al portone sul retro | `d6` La sentinella | +5% |
| C | Cerca un altro ingresso dalla scala antincendio est | `d6` La sentinella | +5% |
| D | Aspetta ancora e ascolta il porto | `s5` Il labirinto di container | +5% |
| 10 | *Successo critico* | `s6` Il portone sul retro | -15% |
| 1 | *Fallimento critico* | `d6` La sentinella | +10% |

### `d6` La sentinella

Deviazione. 03:00, Molo 9, tra i container.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Hackera la sua radio prima che chiami | `s6` Il portone sul retro | -10% |
| B | Parla e bluffa per prendere tempo | `s6` Il portone sul retro | -5% |
| C | Colpiscilo con la pistola silenziata | `s6` Il portone sul retro | +5% |
| D | Scappa tra i container | `d7` Allarme nel porto | +5% |
| 10 | *Successo critico* | `s6` Il portone sul retro | -15% |
| 1 | *Fallimento critico* | `d7` Allarme nel porto | +10% |

### `d7` Allarme nel porto

Deviazione. 03:08, Molo 9, tra i container.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Spegni la radio del porto e svanisci tra i container | `s6` Il portone sul retro | -10% |
| B | Nasconditi sotto il molo, tra i pali bagnati | `s6` Il portone sul retro | -5% |
| C | Fermati e combatti con tutto quello che hai | `e5` Flatline sul molo | +5% |
| D | Corri alla stazione e prendi il primo treno | `e4` A mani vuote | +5% |
| 10 | *Successo critico* | `s6` Il portone sul retro | -15% |
| 1 | *Fallimento critico* | `e5` Flatline sul molo | +10% |

### `s6` Il portone sul retro

Tronco principale. 03:15, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendi di mira la telecamera con un loop e forza la serratura in silenzio | `s7` Dentro il magazzino | 0% |
| B | Forza la serratura con il cacciavite, senza loop, e fai in fretta | `s7` Dentro il magazzino | +5% |
| C | Elimina l'uomo col manganello e poi entra | `s7` Dentro il magazzino | +5% |
| D | Aspetta che il manganello si allontani | `s6` Il portone sul retro | +5% |
| 10 | *Successo critico* | `s8` Il capo con il braccio cromato | -10% |
| 1 | *Fallimento critico* | `d6` La sentinella | +10% |

### `s7` Dentro il magazzino

Tronco principale. 03:20, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Resta basso tra le casse e studia le telecamere dalla rete | `s8` Il capo con il braccio cromato | 0% |
| B | Sali la scala verso l'ufficio rialzato | `d8` Rumore sbagliato | +5% |
| C | Vai dritto verso la cassaforte lungo la parete | `d8` Rumore sbagliato | +5% |
| D | Aspetta nel corridoio che le voci si allontanino | `s7` Dentro il magazzino | +5% |
| 10 | *Successo critico* | `s9` La cassaforte | -10% |
| 1 | *Fallimento critico* | `d8` Rumore sbagliato | +10% |

### `d8` Rumore sbagliato

Deviazione. 03:27, Scala dell'ufficio, magazzino.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Nasconditi tra le casse, al buio | `s8` Il capo con il braccio cromato | -5% |
| B | Bluffa con la voce, fingendoti uno dei Claws | `s8` Il capo con il braccio cromato | -10% |
| C | Spara al Claw che sta scendendo | `s8` Il capo con il braccio cromato | +5% |
| D | Resta immobile a metà rampa | `d8` Rumore sbagliato | +5% |
| 10 | *Successo critico* | `s8` Il capo con il braccio cromato | -15% |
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
| A | Inganna il sensore con un ritocco al firmware e prendi solo il deck | `s10` Blackout | 0% |
| B | Forza il pannello a mano con l'Electronics/Security Tech | `d10` Pistola puntata | +5% |
| C | Strappa il coperchio e prendi solo il deck, senza troppa cura | `s10` Blackout | +5% |
| D | Apri e prendi anche la busta di Mako e gli eddies | `d10` Pistola puntata | +5% |
| 10 | *Successo critico* | `s11` Verso la stazione | -10% |
| 1 | *Fallimento critico* | `d10` Pistola puntata | +10% |

### `d10` Pistola puntata

Deviazione. 03:50, Magazzino, Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Spegni la corrente del magazzino dal quadro | `s10` Blackout | -10% |
| B | Afferra il deck e buttati dietro le casse | `s10` Blackout | -5% |
| C | Spara al Claw prima che lo faccia lui | `e5` Flatline sul molo | +5% |
| D | Alza le mani e arrenditi | `e3` Il debito con Mako | +5% |
| 10 | *Successo critico* | `s10` Blackout | -15% |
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
| A | Raggiungi la stazione sfruttando foschia e ombre | `s12` Gli uomini di Mako | 0% |
| B | Nasconditi tra le barche lungo la banchina | `d11` Il guardiano | +5% |
| C | Cancella subito i log di Teo dal deck, in corsa | `d11` Il guardiano | +5% |
| D | Aspetta che l'allarme si spenga | `s11` Verso la stazione | +5% |
| 10 | *Successo critico* | `s12` Gli uomini di Mako | -10% |
| 1 | *Fallimento critico* | `d11` Il guardiano | +10% |

### `d11` Il guardiano

Deviazione. 04:15, Stazione del Molo 9.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Bluffa: sei un tecnico che torna a casa dopo una rissa | `s12` Gli uomini di Mako | -10% |
| B | Hackerigli il telefono prima che chiami | `s12` Gli uomini di Mako | -5% |
| C | Colpiscilo con il calcio della pistola | `s12` Gli uomini di Mako | +5% |
| D | Fuggi a piedi nei vicoli del porto, senza deck | `e4` A mani vuote | +5% |
| 10 | *Successo critico* | `s12` Gli uomini di Mako | -15% |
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

- I finali `e1`-`e4` sono i punti di ingresso del Capitolo 2. Gancio narrativo di `e1`: la cartella cifrata «Nox» nel deck di Teo, con data di tre settimane fa.
- Stato da portare avanti (non ancora implementato): finale raggiunto, Acid Rain finale, eventuali oggetti (badge, busta di Mako, eddies).
