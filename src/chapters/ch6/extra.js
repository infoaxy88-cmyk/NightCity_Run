Object.assign(SCENES, {
m1: { t: "Il guardaroba", time: "22:00", loc: "Attico Kessler, ingresso",
 txt: `Prima del salone c'è un guardaroba con una ragazza in divisa che ritira cappotti e borse. Dietro di lei, un metal detector a forma di arco di cristallo, e un uomo con un auricolare che osserva ogni ospite.\n\nHai la lama nel tacco e il mini-deck nella manica. Se passano, il piano regge. Altrimenti, no.`,
 ch: [["Lascia il cappotto e passa sotto l'arco con calma", "c3", 0, "L'arco non suona. Il tuo mini-deck è stato schermato dal sarto, e la lama è di ceramica."],
      ["Fai una battuta alla ragazza del guardaroba", "c3", 5, "La ragazza sorride e ti dà il numero del cappotto. Ma l'uomo con l'auricolare ti ha sentita ridere troppo."],
      ["Disturba l'arco con il deck mentre passi", "d4", 5, "L'arco lampeggia di verde, ma l'uomo con l'auricolare si volta verso di te."],
      ["Aspetta che la fila si accorci", "m1", 5, "Aspetti. La fila si fa più rada e i controlli più attenti."]],
 cs: ["La ragazza del guardaroba ti sussurra: «Il signor Kessler odia le giacche nere. Vada dritta in sala.» E ti lascia passare.", "c3", -15],
 cf: ["L'arco suona. L'uomo con l'auricolare ti fa cenno di fermarti.", "d4", 10] },

m2: { t: "La cucina di servizio", time: "23:15", loc: "Attico Kessler, cucina",
 txt: `Un corridoio laterale porta alla cucina: vapore, pentole, camerieri che corrono con vassoi d'argento. Nessuno ti guarda, nessuno ti ferma. Da qui, una scala porta al piano degli uffici senza passare dal corridoio dei ritratti.\n\nUn cuoco ti fissa e sembra volerti dire qualcosa.`,
 ch: [["Chiedi al cuoco di indicarti la scala", "c5", 0, "Il cuoco ti guarda, annuisce e ti indica una porta di servizio. «Non l'ha vista nessuno,» dice."],
      ["Prendi un vassoio e attraversa la cucina fingendoti una cameriera", "c5", 5, "Con un vassoio in mano nessuno ti nota. Ma un cameriere ti urta e rovescia lo champagne."],
      ["Intercetta il cuoco e chiedigli cosa sa di Kessler", "d5", 5, "Il cuoco si spaventa e chiama qualcuno. «Hex!» grida."],
      ["Resta nascosta dietro un frigorifero", "m2", 5, "Aspetti. Il vapore ti appiccica i capelli al viso, e il tempo scorre."]],
 cs: ["Il cuoco ti consegna un grembiule e una chiave: «Mia figlia conosceva Mira. Vada.»", "c5", -15],
 cf: ["Un cameriere grida: «Quella non è dello staff!»", "d5", 10] },

m3: { t: "La galleria dei ritratti", time: "00:20", loc: "Torre Redwood, galleria",
 txt: `Un lungo corridoio tappezzato di ritratti: i direttori della Redwood, uno dopo l'altro, con occhi di vernice a olio. In fondo, un ritratto più recente: Kessler e una ragazza giovane. Non è Mira, ma ha lo stesso sorriso timido.\n\nDietro il quadro, una porta nascosta. O forse è solo una cornice.`,
 ch: [["Studia il ritratto e cerca la porta nascosta", "c7", 0, "Una leggera pressione sul bordo della cornice e la parete scorre di lato. Dietro, la cassaforte."],
      ["Scansiona la galleria con il deck", "c7", -5, "Il deck trova un cavo nascosto sotto il tappeto, che porta dritto all'ufficio."],
      ["Tocca il ritratto con la mano", "d7", 10, "Il ritratto è collegato a un sensore. Sotto di te, il pavimento si illumina di rosso."],
      ["Resta a guardare i volti dei direttori", "m3", 5, "Guardi ogni occhio dipinto. Ti sembra che ti guardino a loro volta."]],
 cs: ["Il ritratto si apre da solo: una scala segreta ti porta direttamente al piano della cassaforte.", "c7", -15],
 cf: ["Una luce rossa si accende nel corridoio. Una voce metallica avvisa: «Presenza non autorizzata.»", "d7", 10] },

m4: { t: "La scala di servizio", time: "01:10", loc: "Torre Redwood, scala",
 txt: `La scala di servizio scende nel buio per dieci piani, con una luce d'emergenza ogni due rampe. Dal basso salgono passi pesanti e voci in codice; dall'alto, il rumore dei droni che battono i corridoi.\n\nSei nel mezzo, con il disco in tasca.`,
 ch: [["Scendi a due gradini per volta e cerca un'uscita laterale", "c9", 0, "Scendi con attenzione, fiato corto. Al sesto piano trovi una porta senza lettore."],
      ["Rimani vicina al muro e lasciali passare", "c9", 5, "Due guardie salgono senza vederti. Ma il tempo che perdi qui pesa."],
      ["Disattiva le luci d'emergenza e corri", "d8", 5, "Il buio ti ingoia, ma anche i tuoi inseguitori. Qualcuno spara a caso."],
      ["Torna all'ufficio", "c8", 0, "Risali la scala. L'ufficio è come l'hai lasciato, ma la porta è socchiusa."]],
 cs: ["Una botola nel pianerottolo ti porta direttamente al tetto, con un cavo da calata già teso.", "c10", -20],
 cf: ["Una guardia ti vede da due rampe più in basso e urla di fermarti.", "d8", 10] },

m5: { t: "Il montacarichi", time: "01:40", loc: "Torre Redwood, terrazza",
 txt: `Un montacarichi sale lentamente al tetto, tra due pareti di vetro. Dal basso, le luci rosse del lockdown illuminano il tuo riflesso: una donna con un abito nero rovinato e un disco in mano.\n\nQuando arriverà in cima, vedrai Kessler. O lui vedrà te.`,
 ch: [["Preparati e controlla il disco", "c10", 0, "Controlli ogni cosa: pistola, deck, disco. Quando le porte si aprono sei pronta."],
      ["Manda un messaggio a Teo per avvisarlo", "c10", 5, "«Sto salendo,» scrivi. Teo risponde subito: «Anch'io.» La sua risposta ti scalda e ti rallenta."],
      ["Ferma il montacarichi tra due piani", "d8", 5, "Il montacarichi si blocca. Dall'alto, i droni ti trovano dopo pochi minuti."],
      ["Torna indietro al piano di sotto", "m5", 5, "Il montacarichi scende. Più ti allontani, più il tempo si accorcia."]],
 cs: ["Il montacarichi si ferma da solo davanti a Kessler. Lui ti aspettava, a mani nude.", "c10", -20],
 cf: ["Le porte si aprono su un cecchino. Il suo laser ti sfiora la fronte.", "d8", 10] }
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
