Object.assign(SCENES, {
m1: { t: "Il venditore di castagne", time: "21:20", loc: "Little Kabuki",
 txt: `Sotto un portico, un venditore ambulante arrostisce castagne in un bidone con il fuoco. Ti riconosce. Era qui anche quando eri una bambina, e il suo viso è invecchiato quanto il teatro.\n\n«Vai all'Hanami?» chiede. «Ieri sera un uomo con gli occhiali scuri ci ha lasciato un pacco. E stanotte due auto sono passate tre volte.»`,
 ch: [["Compra una castagna e ascolta cosa ricorda", "c3", 0, "Il vecchio ti racconta che le due auto portavano targhe di Watson. «Uomini che non guardano le insegne,» aggiunge."],
      ["Offri denaro per avere informazioni", "c3", 5, "Il vecchio prende gli eddies e ti sussurra un'informazione in cambio. Ma ti sei fermata troppo."],
      ["Chiedigli di avvisarti se arriva qualcuno", "d3", 5, "Il vecchio annuisce. Ma i droni, sopra di voi, hanno già notato il vostro scambio."],
      ["Ringrazialo e vai", "m1", 5, "Prosegui senza fermarti. La pioggia ti graffia il collo e il tempo scorre."]],
 cs: ["Il vecchio ti consegna una chiave arrugginita: «Era di tua sorella. Tienila.» Non ti spiega altro.", "c3", -15],
 cf: ["Un'auto nera rallenta accanto al portico. Il finestrino si abbassa.", "d3", 10] },

m2: { t: "La biglietteria", time: "22:20", loc: "Foyer, Teatro Hanami",
 txt: `Nel foyer, un banco di legno con un vetro rotto: la vecchia biglietteria. Sul piano, un registro con date e nomi scritti con calligrafia elegante. L'ultimo spettacolo è di dieci anni fa: «Sipario Rosso, di M. R.»\n\nAccanto al registro, un bigliettino con la scrittura di Mira: «Per N.»`,
 ch: [["Leggi il biglietto con calma", "c5", 0, "«Se sei qui, hai capito il mio messaggio. Sali al camerino 7. Ma non da sola.»"],
      ["Scansiona il registro con il deck", "c5", -5, "Il deck legge gli ultimi nomi: tre sconosciuti e uno che conosci bene: Dalla."],
      ["Strappa il biglietto e corri", "d4", 5, "Il biglietto si sbriciola tra le dita. Ma l'allarme sotto il banco scatta lo stesso."],
      ["Resta a guardare il registro", "m2", 5, "Osservi il registro, pagina dopo pagina. Il tempo scorre e la pioggia batte sul tetto."]],
 cs: ["Il vetro rotto nasconde un secondo biglietto: un codice di sei cifre. «La data in cui cantavamo.»", "c5", -15],
 cf: ["Il pavimento sotto la biglietteria cede di colpo.", "d4", 10] },

m3: { t: "I manifesti", time: "23:45", loc: "Retropalco, Teatro Hanami",
 txt: `Un corridoio coperto di manifesti: «Madame Butterfly», «Il Fantasma dell'Opera», «Sipario Rosso». Su ciascuno, una piccola firma a penna: M.R. Mira recitava qui, da ragazza, e ti portava sempre dietro le quinte.\n\nIn fondo, un manifesto più recente con una scritta a pennarello: «Nox, non fidarti dei sorrisi.»`,
 ch: [["Studia i manifesti e cerca altri messaggi", "c7", 0, "Dietro uno dei manifesti trovi un messaggio inciso nel muro: «La voce non mente.»"],
      ["Strappa il manifesto con la scritta", "c7", 5, "Sotto il manifesto, un vano nel muro con una scatola vuota. Qualcuno è passato prima di te."],
      ["Scatta una foto con l'Agent", "d6", 5, "Il flash illumina il corridoio. Una figura, in fondo, si volta di scatto."],
      ["Resta a guardare in silenzio", "m3", 5, "Ricordi le serate in platea, la mano di Mira nella tua. Il tempo scorre."]],
 cs: ["Dietro il manifesto di «Sipario Rosso» c'è una porta con un lucchetto già aperto. Qualcuno ti ha preparato la via.", "c7", -15],
 cf: ["Un faro si accende alle tue spalle. Una voce: «Fermati dove sei.»", "d6", 10] },

m4: { t: "Il ballatoio", time: "00:40", loc: "Ballatoio, Teatro Hanami",
 txt: `Il ballatoio corre lungo i muri della platea, con balaustre di legno e poltrone scoperte. Da qui vedi tutto: i Claws in fondo, Mako che sorseggia il tè, Dalla e Teo sul palco.\n\nSe scendi al palco da qui, nessuno ti vedrà fino all'ultimo secondo. Ma il ballatoio non è sicuro: le travi scricchiolano.`,
 ch: [["Scendi per la scala laterale", "c9", 0, "Scendi tra le quinte, con il fiato trattenuto. Atterri accanto a Teo senza che nessuno ti veda."],
      ["Resta in alto e guarda cosa succede", "c9", 5, "Dal ballatoio vedi Mako parlare, Dalla rispondere, Teo stringere i pugni. Ma il tempo non aspetta."],
      ["Spara a Mako dal ballatoio", "d5", 10, "Il colpo manca di poco. Mako alza lo sguardo e sorride. «Brava,» dice."],
      ["Torna indietro nel retropalco", "m4", 5, "Torni sui tuoi passi. Una trave cigola, e dei detriti cadono nel buio."]],
 cs: ["Sul ballatoio c'è un riflettore ancora funzionante. Lo punti sul palco: Mako si accorge di essere in trappola.", "c10", -20],
 cf: ["Una trave si spezza. Rimani appesa alla balaustra con una mano sola.", "d5", 10] },

m5: { t: "Il sipario", time: "01:10", loc: "Palcoscenico, Teatro Hanami",
 txt: `Il sipario rosso, strappato a metà, pende sopra il palcoscenico come una ferita aperta. Dietro, in un angolo, un vecchio pianoforte con il coperchio alzato. Sui tasti, una polvere sottile e, al centro, un'impronta di mano.\n\nQualcuno ha suonato di recente.`,
 ch: [["Siediti al pianoforte e suona la melodia di Mira", "c10", 0, "Le dita ricordano prima della mente: sono tre note, poi quattro. Il teatro intero tace."],
      ["Controlla il pianoforte con il deck", "c10", 5, "Il deck trova un microfono nascosto nella cassa. Qualcuno ci stava ascoltando."],
      ["Chiudi il coperchio e vai oltre", "d7", 5, "Chiudi il coperchio con un colpo. Il suono rimbomba come un tuono e la botola, sotto di te, scatta."],
      ["Resta immobile dietro il sipario", "m5", 5, "Aspetti. Il teatro è un silenzio carico, e il tempo continua a scorrere."]],
 cs: ["Il pianoforte si accende da solo: una melodia di bambina, registrata anni fa. Tutti si fermano ad ascoltare.", "c10", -20],
 cf: ["Una corda del sipario si spezza. Il velluto pesante ti cade addosso.", "d7", 10] }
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
