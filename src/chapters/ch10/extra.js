Object.assign(SCENES, {
m1: { t: "Il molo dei pescatori", time: "05:50", loc: "Molo vecchio, Pacifica",
 txt: `Prima del lungomare, un vecchio molo di legno, con barche tirate a secco e reti stese ad asciugare. Una donna anziana rammenda una rete sotto una tettoia. Quando ti vede, solleva lo sguardo.\n\n«Vai all'Istituto?» chiede. «Una volta c'era una voce che cantava, di notte. Da qualche settimana, canta anche di giorno.»`,
 ch: [["Chiedile di raccontare cosa ha sentito", "c3", 0, "La donna dice che la nenia sale dal sottosuolo, ogni sera, alla stessa ora. «Una donna giovane,» dice. «Sempre la stessa melodia.»"],
      ["Offrile dei soldi per una barca", "c3", 5, "La donna accetta, ma ti rallenta con i suoi racconti."],
      ["Chiedile se ha visto uomini in grigio", "d3", 5, "«Una squadra,» dice. «Hanno comprato tutte le barche per il giorno dopo.»"],
      ["Ringraziala e va' avanti", "m1", 5, "Prosegui. Il tempo scorre sotto la pioggia."]],
 cs: ["La donna ti porge una torcia a dinamo: «Per il sottosuolo. Mia figlia ci lavorava, una volta.»", "c3", -15],
 cf: ["Un faro di pattuglia si accende sul molo. La donna sparisce sotto la tettoia.", "d3", 10] },

m2: { t: "L'ala ovest", time: "07:10", loc: "Istituto Aster, ala ovest",
 txt: `Un'ala dismessa, con le stanze chiuse da nastro giallo e i letti coperti di lenzuola. Sulle pareti, disegni di bambini: case, mare, gatti. In fondo, un'ultima stanza con la porta aperta e un registratore acceso.\n\nDal registratore esce una voce: «Se mi senti, non fidarti di chi ti promette di non perdere nessuno.»`,
 ch: [["Ascolta la registrazione fino in fondo", "c5", 0, "La voce è di Voss, giovane. Dice: «Ho fatto un errore. Non avrei dovuto lasciarla sola.»"],
      ["Spegni il registratore e vai avanti", "c5", -5, "Il registratore si spegne. Resti sola con i disegni e con il tuo respiro."],
      ["Cerca altre registrazioni nella stanza", "d5", 5, "Trovi cinquanta nastri. Uno porta il tuo nome. Il deck ti scotta le mani."],
      ["Resta nell'ala a guardare i disegni", "m2", 5, "Guardi i disegni. Il tempo passa, tra gatti e case di bambini."]],
 cs: ["Dietro un disegno di mare, un pannello scorre e svela una scala che scende direttamente al sottosuolo.", "c5", -20],
 cf: ["Le luci dell'ala si spengono tutte insieme. Una voce ripete: «Ospite non registrato.»", "d5", 10] },

m3: { t: "L'archivio delle nenie", time: "08:40", loc: "NET, archivio Aster",
 txt: `Un archivio nel NET, con scaffali di luce che salgono fino a un soffitto invisibile. Ogni scaffale custodisce una nenia: di madri, di nonne, di sorelle. Alcune sono in lingue che non riconosci.\n\nIn fondo, uno scaffale con un solo nome: «Nox». Dentro, una voce di bambina che ride.`,
 ch: [["Ascolta la tua voce da bambina", "c7", 0, "È una ninna nanna cantata da tua madre. Il ricordo ti attraversa come un'onda."],
      ["Lascia la voce dov'è e va' avanti", "c7", -5, "Ti volti. Alle tue spalle, la risata si spegne piano."],
      ["Apri altri scaffali", "d7", 5, "Trovi la voce di Mira, e quella di Teo. Il deck scotta."],
      ["Resta nell'archivio ad ascoltare", "m3", 5, "Ascolti. Il tempo scorre, tra le nenie."]],
 cs: ["Marta compare tra gli scaffali: «Vieni, Nox. Ti mostro la strada.»", "c7", -15],
 cf: ["Una sirena riempie l'archivio. Le nenie si zittiscono tutte insieme.", "d7", 10] },

m4: { t: "La biblioteca", time: "10:00", loc: "Istituto Aster, piano superiore",
 txt: `Una biblioteca silenziosa, con scaffali di legno scuro e un grande tavolo di noce. Sul tavolo, un libro aperto: il diario di Voss, con la calligrafia fitta e disordinata.\n\nL'ultima riga, a penna: «Se qualcuno leggerà, sappia che non ho mai smesso di amarla.»`,
 ch: [["Leggi il diario fino in fondo", "c9", 0, "Il diario racconta di Marta, di una febbre e di una macchina. Alla fine, una lista di nomi: tutti quelli che Orbital ha preso dopo di lei."],
      ["Fotografa il diario e va' avanti", "c9", -5, "Scatti tre foto. Quando alzi lo sguardo, la stanza si è fatta più scura."],
      ["Cerca un passaggio dietro gli scaffali", "d8", 5, "Dietro gli scaffali, un corridoio stretto. Ma una porta in fondo si apre di colpo."],
      ["Resta a leggere ancora", "m4", 5, "Leggi. Il tempo scorre, tra pagine e silenzio."]],
 cs: ["Il libro si chiude da solo, e sul tavolo compare una chiave d'argento: «Per la scogliera,» sussurra una voce.", "c9", -15],
 cf: ["Una finestra va in frantumi. Qualcuno ti spara dall'esterno.", "d8", 10] },

m5: { t: "Il sentiero sulla scogliera", time: "11:10", loc: "Sentiero sulla scogliera, Pacifica",
 txt: `Un sentiero di sassi bianchi, stretto tra il mare e il glicine. Il vento porta l'odore di sale e di limoni. Voss cammina lento, appoggiato al bastone, con Marta che gli sfiora la spalla come una luce di nebbia.\n\nTeo e Rina vi seguono a pochi passi, in silenzio. Ravel chiude la fila, con lo sguardo sul mare.`,
 ch: [["Cammina accanto a Voss e Marta", "c10", 0, "Marta parla piano: «Sono stanca, Nox. Ma ho paura di sparire sola.»"],
      ["Chiedi a Ravel cosa ne pensa", "c10", 5, "Ravel risponde: «Tu decidi, Nox. Io ho già avuto la mia scelta.»"],
      ["Fermati a guardare il mare", "d8", 5, "Ti fermi. Il vento sferza il sentiero e un colpo di fucile spacca una roccia."],
      ["Siediti su una pietra e aspetta", "m5", 5, "Aspetti. Il mare si increspa e il tempo si accorcia."]],
 cs: ["Il sentiero si apre sul mare e il sole buca le nuvole: una luce sul molo, come un invito.", "c10", -20],
 cf: ["Un colpo di fucile spezza il silenzio. Rina grida.", "d8", 10] }
});
(function () {
  const map = { c3: "m1", c5: "m2", c7: "m3", c9: "m4", c10: "m5" };
  Object.keys(SCENES).forEach((id) => {
    if (/^m\d/.test(id)) return;
    const sc = SCENES[id];
    const fix = (e) => { if (map[e[1]] && e[1] !== id) e[1] = map[e[1]]; };
    sc.ch.forEach(fix); fix(sc.cs); fix(sc.cf);
  });
})();
