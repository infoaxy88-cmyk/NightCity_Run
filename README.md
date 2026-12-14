# Night City Run

Avventura testuale a scelta multipla ambientata nella Night City di *Cyberpunk RED*. Un solo file HTML, nessuna dipendenza e nessuna chiamata a servizi esterni: si gioca aprendo `index.html` (elenco dei capitoli) oppure direttamente `ch1.html` / `ch2.html` in un browser.

**Capitolo 7: La voce di Mira.** Al Teatro Hanami, nel messaggio nascosto di Mira, Nox scopre chi vendette il piano del lavoro Dune.
**Capitolo 8: L'eco di Mira.** Al faro del Molo 17, Orbital Ventures vuole il fantasma digitale di Mira.

**Capitolo 9: Il Pettine.** Nella Torre Orbital, Ravel e il suo Pettine danno la caccia a Mira e al Coro di voci prigioniere.

**Capitolo 10: La Prima Voce.** All'Istituto Aster di Pacifica, Nox scopre chi ha scritto il primo codice delle voci e chiude l'arco.

**Sfondi.** Ogni scena ha uno sfondo pixel-art generato a runtime (`tools/art.js`), scelto dal luogo della scena.

**Capitolo 6: Il debito di Mira.** Al gala di Adrian Kessler, nella Corporate Zone, Nox cerca il traditore del lavoro in cui è morta sua sorella.

**Capitolo 5: Soggetto Zero.** Nei Badlands, alla Stazione Aurora, Nox cerca la memoria di sette anni fa che qualcuno ha cancellato.

**Capitolo 4: L'istituto Aster.** Pacifica, sei mesi dopo: Nox cerca Rina in una clinica dove i ricchi pagano per dimenticare.

**Capitolo 3: Il secondo nome.** Quattro mesi dopo: Nox infiltra la Torre Ostrander della Meridian Group per recuperare le prove di Halcyon-2 (Luck a 5).

**Capitolo 2: Il fantasma di Teo.** Qualche settimana dopo, con una Nox potenziata (punti **Luck** per tirare due d10). Si parte scegliendo il finale del Capitolo 1.

**Capitolo 1: Il deck di Teo.** Nox, netrunner di Little Kabuki, deve recuperare dal Molo 9 il vecchio cyberdeck di Teo prima che i Tyger Claws lo mettano all'asta all'alba.

## Come si gioca

- Ogni scena ha **4 scelte**. Dopo la scelta il destino tira un **d10**: un **10** apre un ramo nascosto di **successo critico**, un **1** uno di **fallimento critico** (10% ciascuno).
- Dopo ogni azione un riquadro **Esito** mostra la scelta fatta, il tiro e che cosa succede davvero, prima della scena seguente.
- **Acid Rain** parte da 0%. Ogni scelta che ti allontana dalla serie *ideale* aggiunge +5%, ogni scelta che ci riporta toglie una quantità che dipende dalla scena. A **100%** un tifone investe Night City e la run finisce.
- Cinque finali: uno ideale, tre alternativi, uno tragico. Il salvataggio è automatico nel browser (`localStorage`).

## Struttura

```
index.html                     elenco dei capitoli (adatto a GitHub Pages)
ch1.html ch2.html              capitoli già compilati, apribili da soli
src/template.html              motore: interfaccia, dado, Acid Rain, pioggia
src/chapters/ch1/ ch2/         contenuti dei capitoli
  meta.json                    numero, titolo, chiave di salvataggio, file da caricare
  part1.js part2.js part3.js   scene, scelte, esiti critici, finali
  patches.js                   correzioni di continuità sulle scene
  outcomes1.js outcomes2.js    testi di esito di ogni scelta (4 per scena)
tools/build.js <cartella>       compila chN.html
tools/build-all.js             compila tutti i capitoli e index.html
tools/validate.js              controlla grafo, esiti, raggiungibilità, tifone
tools/gen-tree.js              genera docs/albero-capitolo-N.md
docs/albero-capitolo-N.md      mappa dell'albero (diagramma, tabelle, finali)
```

## Comandi

```sh
node tools/validate.js src/chapters/ch2   # struttura e raggiungibilità
node tools/build-all.js                   # rigenera chN.html e index.html
node tools/gen-tree.js src/chapters/ch2   # rigenera la mappa in docs/
```

Servono solo Node 16+ e nessun pacchetto.

## Formato di una scena

```js
s1: { t: "Titolo", time: "02:10", loc: "Luogo",
  txt: "Testo della scena, paragrafi separati da \n\n.",
  ch: [ ["Scelta A (serie ideale)", "id_destinazione", 0, "Testo d'esito di A"],
        ["Scelta B", "d1", 5, "Testo d'esito di B"], /* C, D */ ],
  cs: ["Testo successo critico", "id_destinazione", -10],
  cf: ["Testo fallimento critico", "id_destinazione", 10] }
```

I tre numeri sono la variazione di Acid Rain. La scelta A è sempre la serie ideale. Se una scelta riporta sulla stessa scena, vale come attesa (+5%).

## Aggiungere un capitolo

1. Copia `src/chapters/ch1` in `src/chapters/ch2` e cambia `meta.json` (numero, titolo, `storageKey`, scena di partenza).
2. Scrivi scene, finali ed esiti. Il Capitolo 2 parte dai finali `e1`-`e4` del Capitolo 1.
3. `node tools/validate.js src/chapters/ch2`, poi `node tools/build.js src/chapters/ch2` e `node tools/gen-tree.js src/chapters/ch2`.

## Licenza e note

Progetto di fan, senza scopo di lucro. *Cyberpunk RED* è un marchio di R. Talsorian Games.

## Installazione come app (PWA)

Il sito è installabile su smartphone: `manifest.webmanifest`, `icons/` e `sw.js` (generato da `tools/build-all.js`, funziona anche offline). Va servito via HTTPS, per esempio con GitHub Pages (Settings, Pages, branch `main`, cartella root). Rina home, su smartphone, compare il pulsante «Installa come app». Su iPhone si usa Safari, Condividi, Aggiungi alla schermata Home.
