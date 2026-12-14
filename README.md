# Night City Run

Avventura testuale a scelta multipla ambientata nella Night City di *Cyberpunk RED*. Dieci capitoli, un solo file HTML per capitolo, nessuna dipendenza e nessuna chiamata a servizi esterni: si gioca aprendo `index.html` (selezione dei capitoli) oppure direttamente `ch1.html` … `ch10.html` in un browser.

## Capitoli

| # | Titolo | In breve |
|---|---|---|
| 1 | Il deck di Teo | Nox, netrunner di Little Kabuki, recupera dal Molo 9 il vecchio deck di Teo prima dell'asta dei Tyger Claws. |
| 2 | Il fantasma di Teo | Qualche settimana dopo, con Nox potenziata (punti **Luck**). Si parte scegliendo il finale del Capitolo 1. |
| 3 | Il secondo nome | Quattro mesi dopo: infiltrazione nella Torre Ostrander della Meridian per le prove di Halcyon-2. |
| 4 | L'istituto Aster | Pacifica: Nox cerca Rina in una clinica dove i ricchi pagano per dimenticare. |
| 5 | Soggetto Zero | Badlands, Stazione Aurora: la memoria di sette anni fa che qualcuno ha cancellato. |
| 6 | Il debito di Mira | Il gala di Adrian Kessler, nella Corporate Zone. |
| 7 | La voce di Mira | Teatro Hanami: chi vendette il piano del lavoro Dune. |
| 8 | L'eco di Mira | Il Faro del Molo 17: Orbital Ventures vuole il fantasma digitale di Mira. |
| 9 | Il Pettine | Torre Orbital: Ravel e il suo Pettine danno la caccia a Mira e al Coro. |
| 10 | La Prima Voce | Istituto Aster, Pacifica: chi ha scritto il primo codice delle voci. Chiude l'arco. |

Ogni capitolo dal 2 in poi si apre con la domanda «Come è finito il Capitolo N-1?»: la risposta decide il prologo e l'Acid Rain di partenza.

## Come si gioca

- Ogni scena ha **4 scelte** (l'ordine cambia a ogni visita). Dopo la scelta il destino tira un **d10**: un **10** apre un ramo nascosto di **successo critico**, un **1** uno di **fallimento critico** (10% ciascuno).
- Dopo ogni azione un riquadro **Esito** mostra la scelta fatta, il tiro e che cosa succede davvero.
- **Acid Rain** parte da 0% (o dal valore del prologo). Ogni scelta che ti allontana dalla serie *ideale* aggiunge +5%, ogni scelta che ci riporta toglie una quantità che dipende dalla scena. A **100%** un tifone investe Night City e la run finisce.
- Cinque finali per capitolo: uno ideale, tre alternativi, uno tragico. Il salvataggio è automatico nel browser (`localStorage`).
- **Orologio**: l'orario mostrato sulle scene non torna mai indietro. Se una scelta riporta a una scena già vista, l'orario riparte da quello attuale più qualche minuto.
- **Percorsi**: alcuni prologhi attivano varianti di testo nelle scene (per esempio nel Capitolo 3 Teo è prigioniero di Rina, nel Capitolo 8 Rina è appena stata rilasciata da Mako, nel Capitolo 10 Mira si è spenta). Le varianti cambiano solo i testi, non il grafo.
- **Sfondi**: ogni scena ha uno sfondo pixel-art generato a runtime (`tools/art.js`) dal luogo della scena; la pagina di selezione ha il proprio.

## Struttura

```
index.html                     selezione dei capitoli (adatto a GitHub Pages)
ch1.html … ch10.html           capitoli compilati, apribili da soli
manifest.webmanifest icons/ sw.js   app installabile (PWA)
src/template.html              motore: interfaccia, dado, Acid Rain, orologio, percorsi, pioggia
src/chapters/chN/              contenuti del capitolo N
  meta.json                    numero, titolo, chiave di salvataggio, funzioni, file da caricare
  part1.js part2.js part3.js   scene, scelte, esiti critici, finali, prologhi, START, PATHS
  extra.js                     scene di intermezzo (m1-m5)
tools/art.js                   sfondi pixel-art procedurali
tools/build.js <cartella>      compila chN.html
tools/build-all.js             compila tutti i capitoli, index.html e sw.js
tools/validate.js <cartella>   controlla grafo, esiti, raggiungibilità, tifone, varianti
tools/gen-tree.js <cartella>   genera docs/albero-capitolo-N.md
docs/albero-capitolo-N.md      mappa dell'albero (diagramma, tabelle, finali, varianti)
```

## Comandi

```sh
node tools/validate.js src/chapters/ch3   # struttura e raggiungibilità
node tools/build-all.js                   # rigenera chN.html, index.html e sw.js
node tools/gen-tree.js src/chapters/ch3   # rigenera la mappa in docs/
```

Servono solo Node 16+ e nessun pacchetto.

## Formato di una scena

```js
c1: { t: "Titolo", time: "02:10", loc: "Luogo",
  txt: "Testo della scena, paragrafi separati da \n\n.",
  ch: [ ["Scelta A (serie ideale)", "id_destinazione", 0, "Testo d'esito di A"],
        ["Scelta B", "d1", 5, "Testo d'esito di B"], /* C, D */ ],
  cs: ["Testo successo critico", "id_destinazione", -10],
  cf: ["Testo fallimento critico", "id_destinazione", 10] }
```

I tre numeri sono la variazione di Acid Rain. La scelta A è sempre la serie ideale. Se una scelta riporta sulla stessa scena, vale come attesa (+5%).

## Prologhi e percorsi

```js
START.push({ t: "Titolo del finale precedente", sub: "Spiegazione", intro: "i2", acid: 10, path: "nomePercorso" });
PATHS.nomePercorso = {
  c1: { ch: { 2: ["Nuovo testo della scelta C", "Nuovo testo d'esito"] }, cs: "Nuovo testo critico" },
  c10: { txt: "Nuovo testo della scena" }
};
```

Una variante può sostituire `t`, `txt`, `loc`, `time`, il testo e l'esito di una scelta (`ch`) e il testo dei critici (`cs`, `cf`). Destinazioni e Acid Rain restano quelli della scena base.

## Aggiungere un capitolo

1. Copia la cartella di un capitolo e cambia `meta.json` (numero, titolo, `storageKey`, file).
2. Scrivi scene, finali ed esiti. Il capitolo parte dai finali `e1`-`e4` del precedente (`START`).
3. `node tools/validate.js`, poi `node tools/build-all.js` e `node tools/gen-tree.js`.

## Installazione come app (PWA)

`manifest.webmanifest`, `icons/` e `sw.js` (generato da `tools/build-all.js`, funziona anche offline) rendono il sito installabile. Va servito via HTTPS, per esempio con GitHub Pages (Settings, Pages, branch `main`, cartella root). Su smartphone compare il pulsante «Installa come app» nella pagina di selezione; su iPhone si usa Safari, Condividi, Aggiungi alla schermata Home.

## Licenza e note

Progetto di fan, senza scopo di lucro. *Cyberpunk RED* è un marchio di R. Talsorian Games.
