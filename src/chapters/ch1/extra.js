Object.assign(SCENES, {
m1: { t: "Il banco di Kenji", time: "02:30", loc: "Via Kabuki, Little Kabuki",
 txt: `Prima di scendere nella metro attraversi via Kabuki, dove le insegne lampeggiano sotto la pioggia acida. Un banco di ricambi abusivo resta aperto tutta la notte: è di Kenji, un vecchio che vende di tutto e non fa domande.\n\nHai pochi eddies in tasca e il Molo 9 non perdona chi arriva impreparato. Una voce, dietro di te, intanto, chiama il tuo nome.`,
 ch: [["Compra un medkit e due caricatori e prosegui", "s4", 0, "Kenji ti infila tutto in un sacchetto di carta senza alzare gli occhi. Costa il doppio del giusto, ma ora sei più pronto."],
      ["Chiedi a Kenji se ha visto qualcuno cercarti", "s4", 5, "Kenji scrolla le spalle: «Due moto, venti minuti fa.» Hai l'informazione, ma hai perso tempo prezioso."],
      ["Baratta il tuo vecchio Agent per un trasmettitore disturbante", "d3", 5, "Kenji accetta, ma ti spedisce via con un sorriso storto. Il trasmettitore funziona a metà, e qualcuno ha già notato lo scambio."],
      ["Resta a guardare la strada", "m1", 5, "Osservi la via dal banco. Ogni minuto in più è un minuto in cui i Claws possono arrivare."]],
 cs: ["Kenji ti riconosce come amico di Teo e ti regala una mappa a mano dei container del Molo 9.", "s4", -15],
 cf: ["Una moto compare in fondo alla via, con il faro puntato sul banco di Kenji.", "d3", 10] },

m2: { t: "Il cane del molo", time: "03:05", loc: "Molo 9, Watson",
 txt: `Prima del portone sul retro c'è una zona aperta: un piazzale di cemento con una gru, un cane randagio e un paio di fusti che gocciolano. Il magazzino è a una trentina di metri, con una luce gialla sul portone.\n\nSe attraversi senza pensarci, i sensori di movimento ti vedranno. Se aspetti troppo, la finestra di sicurezza si chiude.`,
 ch: [["Studia i sensori e attraversa il piazzale con i tempi giusti", "s6", 0, "Conti i cicli dei sensori. Al terzo giro scatti tra due fusti e raggiungi la parete senza far suonare nulla."],
      ["Distrai il cane con un pezzo di cibo", "s6", 5, "Il cane ti segue, il cibo lo trattiene. Ma il suo abbaiare, a metà piazzale, attira un'occhiata dalla garitta."],
      ["Spegni i sensori con il deck", "d6", 5, "Il deck li spegne tutti insieme. Troppo rumore elettronico, e in lontananza una sentinella alza la testa."],
      ["Aspetta nell'ombra che passi la ronda", "m2", 5, "Aspetti dietro un fusto. La pioggia acida ti brucia il collo, e la ronda torna una seconda volta."]],
 cs: ["Il cane ti riconosce come amico e ti guida lungo un percorso che evita ogni sensore.", "s6", -15],
 cf: ["Un faro ti inquadra. Qualcuno nella garitta grida di fermarti.", "d6", 10] },

m3: { t: "Il corridoio degli uffici", time: "03:30", loc: "Magazzino, Molo 9",
 txt: `Dal corridoio di servizio una scala di ferro sale agli uffici rialzati. Da lì, dietro un vetro sporco, senti due voci che discutono di una consegna in ritardo e di un conto da regolare. Una delle due è la voce roca di chi ti ha bussato alla porta.\n\nSe ascolti ancora qualche frase, saprai dove tengono la cassaforte. Ma ogni minuto in più peggiora le tue probabilità.`,
 ch: [["Ascolta ancora un momento e memorizza i turni", "s8", 0, "Impari che la cassaforte è al centro del magazzino e che il cambio di guardia è fra pochi minuti. Scendi con un vantaggio."],
      ["Registra la conversazione con l'Agent", "s8", 5, "L'Agent registra tutto, ma il microfono fa un bip sottile. Uno dei due si volta verso la porta."],
      ["Apri la porta e interrompi la riunione", "d8", 10, "Spingi la porta. I due uomini scattano in piedi, la tua pistola è già fuori."],
      ["Scendi senza ascoltare altro", "m3", 5, "Torni nella penombra. Sai poco, e il tempo corre."]],
 cs: ["Una frase chiave rivela il codice di apertura temporaneo della cassaforte. Lo memorizzi senza fiatare.", "s8", -15],
 cf: ["Un assito cigola sotto il tuo peso. Una testa compare sopra la ringhiera.", "d8", 10] },

m4: { t: "La busta di Mako", time: "03:52", loc: "Magazzino, Molo 9",
 txt: `Accanto al deck di Teo, nella cassaforte, c'è la busta con il logo di Mako: un rotolo di eddies e una lettera piegata in quattro. Se la prendi, sai che Mako lo noterà. Se la lasci, perdi un bottino e forse una prova.\n\nIntanto, nel magazzino, la sirena sta per partire.`,
 ch: [["Lascia la busta e prendi solo il deck", "s10", 0, "Metti da parte la tentazione. Il deck è tutto ciò che serve."],
      ["Prendi la busta e leggi la lettera di corsa", "s10", 5, "È un ordine di Mako a un suo uomo: «Il ragazzo del deck deve sparire.» Il ragazzo è Teo. Il tuo cuore accelera."],
      ["Prendi tutto: deck, busta e eddies", "d10", 10, "Riempi la borsa. La cassaforte emette un bip basso, e una luce rossa si accende sul tetto."],
      ["Ripensaci e richiudi la cassaforte", "m4", 5, "Chiudi. L'esitazione ti costa secondi che non hai."]],
 cs: ["La lettera contiene un indirizzo: l'ultimo rifugio noto di Teo. Lo memorizzi e lasci il resto.", "s10", -15],
 cf: ["Il pannello biometrico lampeggia di rosso: un secondo tentativo ha fatto scattare un allarme muto.", "d10", 10] },

m5: { t: "Il vagone fantasma", time: "04:22", loc: "Stazione del Molo 9",
 txt: `Sul binario della stazione sta fermo un vagone di servizio, senza luci, con le porte semiaperte. Potrebbe portarti via in silenzio, oppure essere una trappola dei Claws.\n\nSulla banchina senti già i passi di qualcuno che sale le scale.`,
 ch: [["Sali sul vagone fantasma e nasconditi", "s12", 0, "Ti infili sotto i sedili e trattieni il respiro. Il vagone resta fermo, ma nessuno guarda dentro."],
      ["Forza i comandi del vagone e fallo partire", "s12", 5, "I comandi cedono, il vagone avanza di pochi metri e si ferma con uno stridio. Il rumore attira l'attenzione."],
      ["Resta sulla banchina e affronta chi sale", "d11", 5, "Ti metti dietro un pilastro. I passi si fanno più lenti, più cauti."],
      ["Torna indietro verso il magazzino", "m5", 5, "Torni sui tuoi passi. Più ti allontani dal piano, più la pioggia ti cade addosso."]],
 cs: ["Il vagone parte da solo, sul binario giusto. Lo guidi in silenzio fino a un tratto sicuro.", "s12", -15],
 cf: ["Una luce bianca spazza il vagone: i Claws lo stanno perquisendo da fuori.", "d11", 10] }
});
(function () {
  const map = { s4: "m1", s6: "m2", s8: "m3", s10: "m4", s12: "m5" };
  Object.keys(SCENES).forEach((id) => {
    if (/^m\d/.test(id)) return;
    const sc = SCENES[id];
    const fix = (e) => { if (map[e[1]] && e[1] !== id) e[1] = map[e[1]]; };
    sc.ch.forEach(fix); fix(sc.cs); fix(sc.cf);
  });
})();
