Object.assign(SCENES, {
m1: { t: "Il venditore di cavi", time: "23:05", loc: "Mercato Notturno, Japantown",
 txt: `Prima di arrivare alla bancarella 41 devi passare davanti a una fila di venditori di cavi. Il più vecchio ti guarda per tutto il tempo e, appena gli sei accanto, ti fa cenno di avvicinarti.\n\n«Cerchi Sib,» dice a bassa voce. «Qualcuno la sta cercando prima di te.»`,
 ch: [["Ringrazialo e chiedigli chi la sta cercando", "c3", 0, "Il vecchio descrive il cappotto grigio e l'uomo con la cuffia. «Non comprano niente,» aggiunge. Sai ora chi evitare."],
      ["Compra un cavo e mettilo in tasca senza parlare", "c3", 5, "Compri un cavo qualsiasi. Il vecchio sorride e non dice altro, ma il cappotto grigio ti ha visto fermarti."],
      ["Chiedigli di avvisare Sib del tuo arrivo", "d3", 5, "Il vecchio manda un ragazzino. Troppo tardi: il ragazzino sparisce, e con lui il tuo Agent."],
      ["Ignoralo e prosegui", "m1", 5, "Tiri dritto. Il vecchio scuote la testa. Il rumore della folla ti inghiotte."]],
 cs: ["Il vecchio ti consegna un biglietto: un passaggio laterale che porta alla bancarella senza attraversare la folla.", "c3", -15],
 cf: ["Una mano ti afferra il polso: «Signor Nox?» Il cappotto grigio ti ha raggiunto.", "d5", 10] },

m2: { t: "Il ripper di Japantown", time: "23:35", loc: "Retro del Mercato, Japantown",
 txt: `Sib ti ha dato un indirizzo, ma ti serve un po' di tempo per prepararti. Dietro il mercato, in una baracca di lamiera, un ripper lavora a notte fonda. Sulla porta un cartello: «Riparazioni rapide, niente domande.»\n\nIl Combat Zone ti aspetta, e il tuo armamento non è ideale.`,
 ch: [["Fai sistemare l'armorjack e paga", "c4", 0, "Il ripper rinforza le giunture dell'armorjack con una striscia di kevlar. Non ti chiede nulla."],
      ["Compra una dose di stimolanti per correre meglio", "c4", 5, "La dose ti scalda il sangue. Ti senti più veloce, ma anche più nervosa."],
      ["Chiedi informazioni sulla clinica di Haze", "d5", 5, "Il ripper sa molto: «Haze non ama le visite.» Ti consiglia un percorso che non sembra affatto sicuro."],
      ["Aspetta fuori dalla baracca", "m2", 5, "Aspetti sotto la lamiera, con la pioggia sul collo. Il tempo non ti aiuta."]],
 cs: ["Il ripper ti regala un trasmettitore con un codice per la clinica: «Dillo a Haze e capirà.»", "c4", -15],
 cf: ["Un'ombra si muove alle spalle della baracca. Qualcuno ti ha seguita.", "d5", 10] },

m3: { t: "Il bar del confine", time: "00:25", loc: "Bordo del Combat Zone",
 txt: `Prima del Combat Zone vero e proprio, c'è un bar dove si fermano i viandanti per un'ultima bevanda. Un bancone di lamiera, quattro sgabelli, un barista con il braccio chromato che non alza mai lo sguardo.\n\nAl bancone, un uomo magro con una giacca da meccanico ti fissa. «Vai a Haze?» chiede. «Una brutta notte per andarci.»`,
 ch: [["Siediti e chiedigli cosa sa", "c6", 0, "L'uomo ti racconta che stanotte la clinica è sorvegliata da due squadre. «Una è quella dei Cani. L'altra no,» aggiunge."],
      ["Paga da bere al barista in cambio di un favore", "c6", 5, "Il barista ti passa un biglietto con l'orario della ronda. Costa caro, e qualcuno lo ha visto."],
      ["Ignora l'uomo e vai avanti", "d6", 5, "Esci dal bar. L'uomo ti segue con lo sguardo, poi si alza e ti viene dietro."],
      ["Aspetta e osserva chi entra e chi esce", "m3", 5, "Passi un'ora al bancone. Entrano due guardie, escono tre ombre."]],
 cs: ["L'uomo si rivela un amico di Haze e ti accompagna fin davanti alla porta della clinica.", "c6", -15],
 cf: ["Qualcuno getta un bicchiere sul bancone. Tutti nel bar si voltano verso di te.", "d6", 10] },

m4: { t: "Il piano di Haze", time: "01:30", loc: "Clinica di Haze, Combat Zone",
 txt: `Haze ha spostato un armadio e scoperto una botola. «C'è un tunnel di servizio,» dice. «Ma devo prepararlo prima.» Teo ha pochi minuti per rimettersi in piedi.\n\nNon hai molto tempo. Puoi aiutare Haze, aiutare Teo o controllare il tetto.`,
 ch: [["Aiuta Haze a preparare il tunnel", "c8", 0, "Sposti casse, apri la botola, controlli le luci. Il tunnel è pronto in tre minuti."],
      ["Aiuta Teo a rimettersi in piedi", "c8", 5, "Gli porti acqua e un ricostituente. Teo cammina, ma i minuti sono scivolati via."],
      ["Controlla il tetto per eventuali pattuglie", "d8", 5, "Dal tetto vedi la strada: due furgoni si avvicinano, ancora lontani. Sai quanto tempo ti resta."],
      ["Resta in silenzio e ascolta", "m4", 5, "Ascolti i rumori della clinica. Qualcuno sale le scale e il tempo vola."]],
 cs: ["Haze ti consegna una granata a fumo e una torcia. «Ti serviranno, credimi.»", "c8", -15],
 cf: ["Dall'esterno, un colpo di fucile fa saltare una finestra della clinica.", "d8", 10] },

m5: { t: "Il segnale di Mako", time: "03:00", loc: "Tunnel sotto il Mercato",
 txt: `Nel buio del tunnel, il tuo Agent vibra: un messaggio di Mako. «So dove sei, Nox. Ti aspetto sul ponte. Porta il ragazzo.» Una fotografia di Teo, da una telecamera di sorveglianza, accompagna il testo.\n\nSe rispondi, Mako saprà cosa stai per fare. Se non rispondi, saprà comunque.`,
 ch: [["Ignora il messaggio e prosegui", "c10", 0, "Rimetti l'Agent in tasca. Il tunnel sale, e dopo pochi minuti vedi la luce dei neon del mercato."],
      ["Rispondi a Mako e prendi tempo", "c10", 5, "Scrivi: «Ci vediamo sul ponte.» Mako risponde con una faccina sorridente. Il suo sorriso ti pesa."],
      ["Traccia il segnale di Mako con il deck", "c9", 5, "Il deck risale la fonte del messaggio. Mako ti sta già guardando da una telecamera del tunnel."],
      ["Spegni l'Agent e aspetta nel buio", "m5", 5, "Ti fermi. Teo respira piano. Qualcosa, dietro di voi, si muove."]],
 cs: ["Il messaggio contiene una chiave nascosta: Mako, senza volerlo, ti ha dato accesso alla rete del ponte.", "c10", -15],
 cf: ["Una luce si accende in fondo al tunnel. Qualcuno ti ha aspettata.", "c9", 10] }
});
(function () {
  const map = { c3: "m1", c4: "m2", c6: "m3", c8: "m4", c10: "m5" };
  Object.keys(SCENES).forEach((id) => {
    if (/^m\d/.test(id)) return;
    const sc = SCENES[id];
    const fix = (e) => { if (map[e[1]] && e[1] !== id) e[1] = map[e[1]]; };
    sc.ch.forEach(fix); fix(sc.cs); fix(sc.cf);
  });
})();
