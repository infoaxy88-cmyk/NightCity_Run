Object.assign(SCENES, {
m1: { t: "Il mercato del pesce", time: "22:50", loc: "Watson, vicino al Molo 17",
 txt: `Prima del molo, un mercato di pesce già chiuso, con banchi sgocciolanti e odore di sale e metallo. Un vecchio pescatore pulisce una rete sotto una tettoia. Ti vede e solleva lo sguardo.\n\n«Vai al Faro?» chiede. «Brutta idea. Ci sono luci strane, di notte. E una voce che canta.»`,
 ch: [["Chiedigli di raccontare cosa ha visto", "c3", 0, "Il pescatore dice che la canzone comincia a mezzanotte. «Una voce di donna, giovane. Sempre la stessa melodia.»"],
      ["Offrigli dei soldi per fargli da guida", "c3", 5, "Il pescatore accetta, ma ti rallenta con i suoi racconti."],
      ["Chiedigli se ha visto uomini in tuta grigia", "d2", 5, "Il vecchio annuisce con un brivido. «Ne ho visti dieci. Con i furgoni.»"],
      ["Ringrazialo e vai avanti", "m1", 5, "Prosegui. Il tempo scorre sotto la pioggia."]],
 cs: ["Il pescatore ti presta una barchetta: un modo silenzioso per raggiungere il Faro dal mare.", "c3", -15],
 cf: ["Un faro di pattuglia ti inquadra. Il pescatore sparisce sotto la tettoia.", "d2", 10] },

m2: { t: "Il labirinto di container", time: "23:50", loc: "Molo 17, Watson",
 txt: `Prima della base del Faro, un campo di container impilati disegna corridoi stretti, con luci rosse che si accendono e si spengono. Sui container, graffiti: nomi, date, un disegno di un faro con una bambina.\n\nQualcuno ha segnato la strada con piccole frecce bianche.`,
 ch: [["Segui le frecce bianche", "c5", 0, "Le frecce ti guidano per un percorso tortuoso. Dopo dieci minuti, sei ai piedi del Faro."],
      ["Mappa il labirinto con il deck", "c5", -5, "Il deck disegna una mappa tridimensionale. Trovi un passaggio che le frecce ignorano."],
      ["Ignora le frecce e vai dritto", "d4", 5, "Ti perdi tra i container. Una sirena si accende da qualche parte."],
      ["Aspetta che le luci si spengano", "m2", 5, "Aspetti. Le luci rosse pulsano come un cuore."]],
 cs: ["Un container si apre di scatto: dentro c'è Teo, con una torcia e un sorriso. «Ti aspettavo.»", "c5", -15],
 cf: ["Una luce rossa ti inchioda. Qualcuno grida da un container in alto.", "d4", 10] },

m3: { t: "La scala di luce", time: "01:15", loc: "NET, architettura N17",
 txt: `Nel NET, il Faro è una colonna di luce con una scala che sale in spirale. Sui pianerottoli, porte chiuse con piccole targhe: «Infanzia», «Scuola», «Teatro», «Lavoro Dune».\n\nOgni porta è un ricordo. Una sola è socchiusa: «Nox».`,
 ch: [["Passa oltre senza entrare in nessuna porta", "c7", 0, "Sali. Dietro le porte senti voci, risate, un pianoforte. Non ti fermi."],
      ["Apri la porta con il tuo nome", "c7", 5, "Dentro, una stanza vuota con un letto e una foto: due bambine. Ti rimane un nodo in gola."],
      ["Apri la porta «Lavoro Dune»", "d6", 10, "Dietro la porta, il grido. Il sangue. Il ricordo ti travolge."],
      ["Resta sul pianerottolo ad ascoltare", "m3", 5, "Ascolti le voci dietro le porte. Il tempo scorre."]],
 cs: ["La porta con il tuo nome si apre su una scala nascosta che sale direttamente alla biblioteca.", "c7", -15],
 cf: ["Una porta si spalanca e un'ombra nera ti afferra il polso.", "d6", 10] },

m4: { t: "Il corridoio di specchi", time: "02:10", loc: "Faro, interno",
 txt: `Un corridoio di specchi sporchi, che moltiplicano la tua immagine all'infinito. Ogni tuo riflesso ti guarda con un'espressione diversa: paura, rabbia, tristezza, speranza.\n\nIn fondo, la porta d'uscita. Ma lo specchio di mezzo mostra Mira, non te.`,
 ch: [["Passa davanti allo specchio di Mira senza fermarti", "c9", 0, "Passi oltre. Il riflesso di Mira ti sorride, e per un attimo senti la sua mano sulla tua spalla."],
      ["Ferma lo specchio e guardala negli occhi", "c9", 5, "Mira ti dice una sola frase: «Fidati.» Poi scompare."],
      ["Rompi lo specchio con un colpo", "d8", 10, "Lo specchio si frantuma. Una pioggia di vetri riempie il corridoio e il Faro vibra."],
      ["Torna indietro", "m4", 5, "Torni indietro. Gli specchi moltiplicano il tuo rimorso."]],
 cs: ["Lo specchio di Mira si trasforma in una porta. La attraversi e ti ritrovi sul molo, sana e salva.", "c10", -20],
 cf: ["Gli specchi cominciano a incrinarsi. Una scheggia ti taglia la guancia.", "d8", 10] },

m5: { t: "Il furgone", time: "02:30", loc: "Strada di Watson",
 txt: `Il furgone corre lungo il lungomare, con la pioggia che sferza il parabrezza e i droni di Orbital dietro di voi. Teo guida con una mano, Dalla controlla i retrovisori, e tu hai in mano il modulo azzurro.\n\nMira ti parla piano: «Non devi decidere adesso. Ma il tempo stringe.»`,
 ch: [["Ascolta Mira fino in fondo", "c10", 0, "Mira ti racconta di un posto nel NET dove potrebbe vivere in pace. Ti chiede di crederle."],
      ["Chiedi a Teo e Dalla cosa ne pensano", "c10", 5, "Teo dice: «Tu decidi.» Dalla piange in silenzio. Il tempo stringe."],
      ["Spegni i droni con il deck", "d8", 5, "I droni si fermano a mezz'aria. Ma il deck scotta."],
      ["Fermati sul ciglio della strada", "m5", 5, "Il furgone si ferma. Il motore ansima, la pioggia batte sul tetto."]],
 cs: ["Un varco nella strada porta il furgone dritto all'ingresso di un tunnel sicuro. Orbital perde le vostre tracce.", "c10", -20],
 cf: ["Un colpo di fucile spezza il lunotto posteriore. Dalla grida.", "d8", 10] }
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
