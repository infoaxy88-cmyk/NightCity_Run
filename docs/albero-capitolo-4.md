# Capitolo 4: L'istituto Aster

Mappa dell'albero delle scelte. File generato da `tools/gen-tree.js`, non modificare a mano: i contenuti stanno in `src/chapters/ch4/`.

## Regole del sistema

- Ogni scena ha **4 scelte visibili** (A-D) e **2 esiti nascosti** decisi da un d10 dopo la scelta: **10** = successo critico, **1** = fallimento critico (10% ciascuno). Gli esiti critici hanno una destinazione e un valore di Acid Rain propri.
- **Acid Rain** parte da 0%. La scelta A di ogni scena è la **serie ideale** (valore 0). Allontanarsi dall'ideale aggiunge **+5%**. Tornarci toglie un valore che dipende dalla scena (-5, -10, -15, -20). Un fallimento critico aggiunge +10. Il valore resta tra 0 e 100.
- A **100%** scatta il tifone su Night City: game over.
- Le scelte "di attesa" tornano sulla stessa scena con +5%: rappresentano il tempo che passa verso l'asta delle 05:30.
- Dopo ogni scelta il gioco mostra un riquadro **Esito** con la scelta fatta, il d10 e il testo di raccordo (`ch[i][3]` nei dati) prima della scena successiva.

## Prologo: come è finito il capitolo precedente

| Finale precedente | Prologo | Acid Rain di partenza |
|---|---|---|
| La verità di Halcyon-2 | `i1` Sei mesi dopo → `c1` | 0% |
| Il disco spezzato | `i2` Il disco spezzato → `c1` | 10% |
| Il prezzo di Mako | `i3` Un favore di Mako → `c1` | 10% |
| Il fantasma di Night City | `i4` Fuga verso la costa → `c1` | 15% |

## Serie ideale

`c1` La strada della costa → `c2` Hotel Costa Dorata → `m1` Il porto dei pescatori → `c3` La scogliera → `c4` Accoglienza → `m2` Il giardino del sonno → `c5` L'ala del sonno → `c6` Stanza 17 → `m3` La sala delle terapie → `c7` L'ufficio di Voss → `c8` Protocollo Aster → `m4` Il furgone delle tre → `c9` Il sentiero della scogliera → `m5` La lancia al molo → `c10` Il molo vecchio → `e1` La luce su Pacifica

## Diagramma

```mermaid
flowchart TD
  c1["c1: La strada della costa"]
  d1["d1: Il controllo costiero"]
  c2["c2: Hotel Costa Dorata"]
  d2["d2: L'uomo della spiaggia"]
  c3["c3: La scogliera"]
  d3["d3: Sirene sulla scogliera"]
  c4["c4: Accoglienza"]
  d4["d4: Il corridoio bianco"]
  c5["c5: L'ala del sonno"]
  d6["d6: Gas dolce"]
  c6["c6: Stanza 17"]
  d7["d7: La memoria di Rina"]
  c7["c7: L'ufficio di Voss"]
  d5["d5: Il Kraken"]
  c8["c8: Protocollo Aster"]
  c9["c9: Il sentiero della scogliera"]
  d8["d8: Caccia in mare"]
  c10["c10: Il molo vecchio"]
  m1["m1: Il porto dei pescatori"]
  m2["m2: Il giardino del sonno"]
  m3["m3: La sala delle terapie"]
  m4["m4: Il furgone delle tre"]
  m5["m5: La lancia al molo"]
  e1(["e1: La luce su Pacifica"])
  e2(["e2: Rina libera, Aster intatto"])
  e3(["e3: Il contatto della valigetta"])
  e4(["e4: Sonno senza sogni"])
  e5(["e5: Flatline sul molo vecchio"])
  c1 ==>|"A 0"| c2
  c1 -->|"B +5"| d1
  c1 -->|"D +5"| c1
  d1 ==>|"A 0"| c2
  d1 -->|"D +10"| d3
  c2 ==>|"A 0"| m1
  c2 -->|"C +5"| d2
  c2 -->|"D +5"| c2
  d2 ==>|"A 0"| m1
  d2 -->|"C +10"| d3
  d2 -->|"D 0"| c2
  c3 ==>|"A 0"| c4
  c3 -->|"C +5"| d3
  c3 -->|"D +5"| c3
  d3 ==>|"A 0"| m1
  d3 -->|"C -5"| c4
  d3 -->|"D +10"| d3
  c4 ==>|"A 0"| m2
  c4 -->|"C +10"| d4
  c4 -->|"D +5"| c4
  d4 ==>|"A 0"| m2
  d4 -->|"D +5"| d4
  c5 ==>|"A 0"| c6
  c5 -->|"C +5"| d7
  c5 -->|"D +5"| c5
  d6 ==>|"A 0"| c6
  d6 -->|"C +10"| d6
  d6 -->|"D 0"| c4
  c6 ==>|"A 0"| m3
  c6 -->|"C +10"| d8
  c6 -->|"D +5"| c6
  d7 ==>|"A -5"| m3
  d7 -->|"D +5"| d7
  c7 ==>|"A 0"| c8
  c7 -->|"C +5"| d5
  c7 -->|"D +5"| c7
  d5 ==>|"A -5"| c8
  d5 -->|"C +10"| d5
  d5 -->|"D +5"| m3
  c8 ==>|"A 0"| m4
  c8 -->|"C +10"| d6
  c8 -->|"D +5"| c8
  c9 ==>|"A 0"| m5
  c9 -->|"C +5"| d8
  c9 -->|"D +5"| c9
  d8 ==>|"A -10"| m5
  d8 -->|"C +10"| d8
  c10 ==>|"A 0"| e1
  c10 -->|"B 0"| e2
  c10 -->|"C 0"| e3
  c10 -->|"D 0"| e4
  m1 ==>|"A 0"| c3
  m1 -->|"C +10"| d3
  m1 -->|"D +5"| m1
  m2 ==>|"A 0"| c5
  m2 -->|"C +5"| d4
  m2 -->|"D +5"| m2
  m3 ==>|"A 0"| c7
  m3 -->|"C +10"| d6
  m3 -->|"D +5"| m3
  m4 ==>|"A 0"| c9
  m4 -->|"C +5"| d3
  m4 -->|"D +5"| m4
  m5 ==>|"A 0"| c10
  m5 -->|"C +5"| d8
  m5 -->|"D +5"| m5
```

Linea doppia = serie ideale. I rami critici sono nelle tabelle sotto.

## Scene

### `c1` La strada della costa

Deviazione. 18:30, Strada costiera, verso Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Passa il controllo con i documenti di copertura e prosegui | `c2` Hotel Costa Dorata | 0% |
| B | Paga il pedaggio in contanti e non lasciare traccia | `d1` Il controllo costiero | +5% |
| C | Aggira il posto di blocco per una strada sterrata | `c2` Hotel Costa Dorata | -5% |
| D | Aspetta che il turno cambi prima di passare | `c1` La strada della costa | +5% |
| 10 | *Successo critico* | `m1` Il porto dei pescatori | -15% |
| 1 | *Fallimento critico* | `d1` Il controllo costiero | +10% |

### `d1` Il controllo costiero

Deviazione. 18:50, Posto di blocco, Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Di' che sei una tecnica in vacanza e mostra la prenotazione | `c2` Hotel Costa Dorata | 0% |
| B | Modifica il registro con il deck mentre parli | `c2` Hotel Costa Dorata | -10% |
| C | Offri cinquecento eddies di mancia | `c2` Hotel Costa Dorata | -5% |
| D | Tenta di scappare in auto | `d3` Sirene sulla scogliera | +10% |
| 10 | *Successo critico* | `m1` Il porto dei pescatori | -15% |
| 1 | *Fallimento critico* | `d3` Sirene sulla scogliera | +10% |

### `c2` Hotel Costa Dorata

Deviazione. 19:40, Lungomare, Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Sali in camera, studia l'Istituto dalla finestra e prepara il piano | `m1` Il porto dei pescatori | 0% |
| B | Ascolta le chiacchiere al bar dell'hotel | `m1` Il porto dei pescatori | -5% |
| C | Vai subito in spiaggia a osservare la clinica da vicino | `d2` L'uomo della spiaggia | +5% |
| D | Resta in camera e dormi un po' | `c2` Hotel Costa Dorata | +5% |
| 10 | *Successo critico* | `c4` Accoglienza | -20% |
| 1 | *Fallimento critico* | `d2` L'uomo della spiaggia | +10% |

### `d2` L'uomo della spiaggia

Deviazione. 20:30, Spiaggia di Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Parla con lui e fingi di essere una paziente in arrivo | `m1` Il porto dei pescatori | 0% |
| B | Hackera la sua radiolina e interrompi il suo segnale | `m1` Il porto dei pescatori | -10% |
| C | Colpiscilo alla nuca e nascondilo tra gli scogli | `d3` Sirene sulla scogliera | +10% |
| D | Cambia direzione e torna all'hotel | `c2` Hotel Costa Dorata | 0% |
| 10 | *Successo critico* | `c4` Accoglienza | -20% |
| 1 | *Fallimento critico* | `d3` Sirene sulla scogliera | +10% |

### `c3` La scogliera

Deviazione. 21:30, Sentiero sulla scogliera, Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Presentati al cancello come nuova paziente | `c4` Accoglienza | 0% |
| B | Entra dal retro seguendo il furgone delle consegne | `c4` Accoglienza | -5% |
| C | Scala la scogliera e arriva dal mare | `d3` Sirene sulla scogliera | +5% |
| D | Osserva ancora dal sentiero | `c3` La scogliera | +5% |
| 10 | *Successo critico* | `m2` Il giardino del sonno | -20% |
| 1 | *Fallimento critico* | `d3` Sirene sulla scogliera | +10% |

### `d3` Sirene sulla scogliera

Deviazione. 21:50, Scogliera, Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Nasconditi in una grotta tra le rocce | `m1` Il porto dei pescatori | 0% |
| B | Disattiva i fari con il deck | `m1` Il porto dei pescatori | -10% |
| C | Rispondi alla guardia con la storia della turista smarrita | `c4` Accoglienza | -5% |
| D | Spara ai fari e fuggi verso il mare | `d3` Sirene sulla scogliera | +10% |
| 10 | *Successo critico* | `c4` Accoglienza | -20% |
| 1 | *Fallimento critico* | `m1` Il porto dei pescatori | +10% |

### `c4` Accoglienza

Deviazione. 22:10, Istituto Aster, atrio.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Accetta, ma con il deck disturba lo scanner | `m2` Il giardino del sonno | 0% |
| B | Rifiuta con grazia e chiedi un colloquio con il direttore | `m2` Il giardino del sonno | +5% |
| C | Colpisci la dottoressa e prendi il suo badge | `d4` Il corridoio bianco | +10% |
| D | Chiedi un po' di tempo per pensarci | `c4` Accoglienza | +5% |
| 10 | *Successo critico* | `c6` Stanza 17 | -25% |
| 1 | *Fallimento critico* | `d4` Il corridoio bianco | +10% |

### `d4` Il corridoio bianco

Deviazione. 22:30, Istituto Aster, ala ovest.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Trattieni il fiato e corri alla porta | `m2` Il giardino del sonno | 0% |
| B | Metti fuori uso le prese d'aria con il deck | `m2` Il giardino del sonno | -10% |
| C | Usa una maschera antigas dal kit | `m2` Il giardino del sonno | -5% |
| D | Torna indietro e nasconditi in un armadio | `d4` Il corridoio bianco | +5% |
| 10 | *Successo critico* | `c6` Stanza 17 | -20% |
| 1 | *Fallimento critico* | `m2` Il giardino del sonno | +10% |

### `c5` L'ala del sonno

Deviazione. 22:40, Istituto Aster, ala est.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Prendi l'ascensore con il badge della dottoressa | `c6` Stanza 17 | 0% |
| B | Passa dalla scala e supera la guardia | `c6` Stanza 17 | -5% |
| C | Apri le porte dei pazienti per vedere se c'è Rina | `d7` La memoria di Rina | +5% |
| D | Aspetta che l'infermiera sparisca | `c5` L'ala del sonno | +5% |
| 10 | *Successo critico* | `c6` Stanza 17 | -25% |
| 1 | *Fallimento critico* | `d6` Gas dolce | +10% |

### `d6` Gas dolce

Deviazione. 23:00, Istituto Aster, corridoio di servizio.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Trattieni il fiato e corri verso la porta | `c6` Stanza 17 | 0% |
| B | Spegni la ventilazione con il deck | `c6` Stanza 17 | -10% |
| C | Copriti con un panno bagnato e combatti | `d6` Gas dolce | +10% |
| D | Torna all'atrio e ricomincia | `c4` Accoglienza | 0% |
| 10 | *Successo critico* | `c6` Stanza 17 | -20% |
| 1 | *Fallimento critico* | `c6` Stanza 17 | +10% |

### `c6` Stanza 17

Deviazione. 23:15, Istituto Aster, piano inferiore.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Siediti accanto a lei e raccontale chi è | `m3` La sala delle terapie | 0% |
| B | Collega il deck al suo casco per recuperare i ricordi | `m3` La sala delle terapie | -5% |
| C | Prendila e portala subito fuori | `d8` Caccia in mare | +10% |
| D | Chiedile dove tiene gli archivi di Voss | `c6` Stanza 17 | +5% |
| 10 | *Successo critico* | `m3` La sala delle terapie | -25% |
| 1 | *Fallimento critico* | `d7` La memoria di Rina | +10% |

### `d7` La memoria di Rina

Deviazione. 23:30, Istituto Aster, piano inferiore.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Aiutala con calma, una memoria alla volta | `m3` La sala delle terapie | -5% |
| B | Forzala a ricordare il codice dell'archivio | `m3` La sala delle terapie | +5% |
| C | Lasciala qui e va' da sola | `m3` La sala delle terapie | 0% |
| D | Fai silenzio e aspetta che si calmi | `d7` La memoria di Rina | +5% |
| 10 | *Successo critico* | `m3` La sala delle terapie | -25% |
| 1 | *Fallimento critico* | `d6` Gas dolce | +10% |

### `c7` L'ufficio di Voss

Deviazione. 00:10, Istituto Aster, piano superiore.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Collega i plug e scendi nell'archivio con il deck | `c8` Protocollo Aster | 0% |
| B | Copia l'archivio dal terminale con un cavo | `c8` Protocollo Aster | -5% |
| C | Cerca il dottor Voss prima di toccare il terminale | `d5` Il Kraken | +5% |
| D | Perquisisci la scrivania | `c7` L'ufficio di Voss | +5% |
| 10 | *Successo critico* | `m4` Il furgone delle tre | -25% |
| 1 | *Fallimento critico* | `d5` Il Kraken | +10% |

### `d5` Il Kraken

Deviazione. 00:30, NET, architettura Aster.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Attacca con il programma Banhammer | `c8` Protocollo Aster | -5% |
| B | Aggira il Kraken scivolando lungo il fondale | `c8` Protocollo Aster | -10% |
| C | Combatti con il tuo avatar | `d5` Il Kraken | +10% |
| D | Scollegati e riprova più tardi | `m3` La sala delle terapie | +5% |
| 10 | *Successo critico* | `m4` Il furgone delle tre | -25% |
| 1 | *Fallimento critico* | `c8` Protocollo Aster | +10% |

### `c8` Protocollo Aster

Deviazione. 00:50, Istituto Aster.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Copia l'archivio e fuggi con Rina | `m4` Il furgone delle tre | 0% |
| B | Ferma il protocollo con il deck | `m4` Il furgone delle tre | -5% |
| C | Spara al terminale di Voss | `d6` Gas dolce | +10% |
| D | Aspetta e guarda cosa succede | `c8` Protocollo Aster | +5% |
| 10 | *Successo critico* | `m4` Il furgone delle tre | -25% |
| 1 | *Fallimento critico* | `d6` Gas dolce | +10% |

### `c9` Il sentiero della scogliera

Deviazione. 01:20, Scogliera, Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Scendi al molo con Rina e salta sulla lancia | `m5` La lancia al molo | 0% |
| B | Blocca la strada con un'auto hackerata | `m5` La lancia al molo | -5% |
| C | Prendi la strada principale | `d8` Caccia in mare | +5% |
| D | Aspetta che le pattuglie si allontanino | `c9` Il sentiero della scogliera | +5% |
| 10 | *Successo critico* | `m5` La lancia al molo | -25% |
| 1 | *Fallimento critico* | `d8` Caccia in mare | +10% |

### `d8` Caccia in mare

Deviazione. 01:40, Costa di Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Spegni i sistemi delle motovedette con il deck | `m5` La lancia al molo | -10% |
| B | Vira verso gli scogli per seminarle | `m5` La lancia al molo | -5% |
| C | Spara ai fari | `d8` Caccia in mare | +10% |
| D | Rallenta e prova a trattare | `d8` Caccia in mare | +5% |
| 10 | *Successo critico* | `m5` La lancia al molo | -25% |
| 1 | *Fallimento critico* | `m5` La lancia al molo | +10% |

### `c10` Il molo vecchio

Deviazione. 02:30, Molo vecchio, Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Trasmetti l'archivio al mondo e libera i pazienti | `e1` La luce su Pacifica | 0% |
| B | Porta via Rina e lascia l'archivio a Voss | `e2` Rina libera, Aster intatto | 0% |
| C | Vendi l'archivio alla donna in tailleur | `e3` Il contatto della valigetta | 0% |
| D | Usa il casco di Voss per cancellare le tue ultime settimane | `e4` Sonno senza sogni | 0% |
| 10 | *Successo critico* | `e1` La luce su Pacifica | -25% |
| 1 | *Fallimento critico* | `e5` Flatline sul molo vecchio | +10% |

### `m1` Il porto dei pescatori

Deviazione. 21:20, Porticciolo di Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Ascoltalo con attenzione | `c3` La scogliera | 0% |
| B | Chiedigli se può portarti via mare | `c3` La scogliera | +5% |
| C | Offri soldi in cambio della sua barca | `d3` Sirene sulla scogliera | +10% |
| D | Prosegui senza rispondere | `m1` Il porto dei pescatori | +5% |
| 10 | *Successo critico* | `c3` La scogliera | -15% |
| 1 | *Fallimento critico* | `d3` Sirene sulla scogliera | +10% |

### `m2` Il giardino del sonno

Deviazione. 22:30, Istituto Aster, giardino interno.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Chiedile da quanto tempo è qui | `c5` L'ala del sonno | 0% |
| B | Ascolta le conversazioni dei pazienti | `c5` L'ala del sonno | +5% |
| C | Cerca la telecamera nascosta | `d4` Il corridoio bianco | +5% |
| D | Siediti con loro | `m2` Il giardino del sonno | +5% |
| 10 | *Successo critico* | `c5` L'ala del sonno | -15% |
| 1 | *Fallimento critico* | `d4` Il corridoio bianco | +10% |

### `m3` La sala delle terapie

Deviazione. 00:00, Istituto Aster, piano superiore.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Registra la scena con il deck per le prove | `c7` L'ufficio di Voss | 0% |
| B | Interrompi la seduta spegnendo le macchine | `c7` L'ufficio di Voss | +5% |
| C | Entra e fingi di essere un medico | `d6` Gas dolce | +10% |
| D | Passa oltre senza guardare | `m3` La sala delle terapie | +5% |
| 10 | *Successo critico* | `c7` L'ufficio di Voss | -15% |
| 1 | *Fallimento critico* | `d6` Gas dolce | +10% |

### `m4` Il furgone delle tre

Deviazione. 01:10, Retro dell'Istituto Aster.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Nasconditi nel furgone | `c9` Il sentiero della scogliera | 0% |
| B | Hackera il furgone e fallo fermare | `c9` Il sentiero della scogliera | -5% |
| C | Segui il furgone a piedi | `d3` Sirene sulla scogliera | +5% |
| D | Aspetta che i due uomini si allontanino | `m4` Il furgone delle tre | +5% |
| 10 | *Successo critico* | `c9` Il sentiero della scogliera | -15% |
| 1 | *Fallimento critico* | `d3` Sirene sulla scogliera | +10% |

### `m5` La lancia al molo

Deviazione. 02:15, Molo vecchio, Pacifica.

| | Scelta | Va a | Acid Rain |
|---|---|---|---|
| A | Parti subito con la lancia | `c10` Il molo vecchio | 0% |
| B | Aiuta Rina a salire e controlla se ci sono feriti | `c10` Il molo vecchio | +5% |
| C | Cerca una seconda barca per depistare gli inseguitori | `d8` Caccia in mare | +5% |
| D | Resta sul molo e guarda la costa | `m5` La lancia al molo | +5% |
| 10 | *Successo critico* | `c10` Il molo vecchio | -15% |
| 1 | *Fallimento critico* | `d8` Caccia in mare | +10% |

## Finali

| Id | Tipo | Titolo |
|---|---|---|
| `e1` | ideale | La luce su Pacifica |
| `e2` | alternativo | Rina libera, Aster intatto |
| `e3` | alternativo | Il contatto della valigetta |
| `e4` | alternativo | Sonno senza sogni |
| `e5` | tragico | Flatline sul molo vecchio |

Il finale di tifone (game over) non è una scena: lo genera il motore quando Acid Rain raggiunge 100%.

## Per i capitoli successivi

- I finali `e1`-`e4` sono i punti di ingresso del Capitolo 5. 
- Stato da portare avanti (non ancora implementato): finale raggiunto, Acid Rain finale, eventuali oggetti (badge, busta di Mako, eddies).
