Object.assign(SCENES, {
m1: { t: "Il porto dei pescatori", time: "21:20", loc: "Porticciolo di Pacifica",
 txt: `Prima di avvicinarti alla scogliera passi dal porticciolo: barche corrose dall'acido, reti, un bar con le luci spente a metà. Un vecchio pescatore ripara un motore e ti saluta senza girarsi.\n\n«Vai all'Istituto?» chiede. «Chi va in quel posto torna diverso. O non torna.»`,
 ch: [["Ascoltalo con attenzione", "c3", 0, "Il vecchio racconta che i furgoni escono dall'Istituto ogni notte alle tre. «Tre furgoni, sempre gli stessi.»"],
      ["Chiedigli se può portarti via mare", "c3", 5, "Il vecchio rifiuta, ma ti dà il nome di un amico. Ti consiglia di non fidarti troppo del mare."],
      ["Offri soldi in cambio della sua barca", "d3", 10, "Il vecchio ti guarda a lungo. Accetta, ma il suo sguardo dice che ti sei esposta."],
      ["Prosegui senza rispondere", "m1", 5, "Tiri dritto. Il suo sguardo ti segue fino al sentiero."]],
 cs: ["Il vecchio ti consegna una vecchia chiave e un'indicazione: un cancello sul retro che nessuno controlla.", "c3", -15],
 cf: ["Una luce di pattuglia illumina la banchina. Il vecchio ti spinge dietro una barca.", "d3", 10] },

m2: { t: "Il giardino del sonno", time: "22:30", loc: "Istituto Aster, giardino interno",
 txt: `Un giardino zen racchiuso nell'atrio, con ghiaia bianca e piante di plastica. Una dozzina di pazienti passeggiano in cerchio, con sorrisi immobili. Una donna anziana ti prende per mano e ti dice con voce dolce che non ricorda più il suo nome.\n\nOgni cosa qui è calma. Troppo calma.`,
 ch: [["Chiedile da quanto tempo è qui", "c5", 0, "«Sempre,» risponde la donna. Ma sul polso porta un braccialetto con una data di cinque anni prima."],
      ["Ascolta le conversazioni dei pazienti", "c5", 5, "Capisci che tutti ripetono le stesse frasi, imparate a memoria. Qualcuno li ha addestrati."],
      ["Cerca la telecamera nascosta", "d4", 5, "La trovi tra i rami di una pianta finta. Ma anche la telecamera ti ha trovata."],
      ["Siediti con loro", "m2", 5, "Ti siedi sulla ghiaia. Il tempo si ferma, e tu con lui."]],
 cs: ["La donna anziana ti sussurra: «Cerca la stanza 17.» E scompare tra le altre.", "c5", -15],
 cf: ["Una paziente comincia a gridare un nome che non è il tuo. Ogni sguardo si volta verso di te.", "d4", 10] },

m3: { t: "La sala delle terapie", time: "00:00", loc: "Istituto Aster, piano superiore",
 txt: `Passando davanti alla sala delle terapie, vedi dietro un vetro una dozzina di poltrone con i caschi collegati. Un'infermiera regola le macchine, un medico annuisce. Su ogni poltrona, un paziente con gli occhi aperti e vuoti.\n\nÈ qui che si cancella, giorno dopo giorno.`,
 ch: [["Registra la scena con il deck per le prove", "c7", 0, "Il deck cattura il video in alta risoluzione. Le prove serviranno."],
      ["Interrompi la seduta spegnendo le macchine", "c7", 5, "Le macchine si spengono con un sospiro. I pazienti sbattono le palpebre, qualcuno piange."],
      ["Entra e fingi di essere un medico", "d6", 10, "Il medico ti guarda stupito. «Non la conosco,» dice con voce lenta."],
      ["Passa oltre senza guardare", "m3", 5, "Tiri dritto. Il rumore delle macchine ti segue lungo il corridoio."]],
 cs: ["Una paziente ti riconosce e ti porge una chiave: «Quella dell'ufficio di Voss. Non la volevano più.»", "c7", -15],
 cf: ["Un allarme suona nella stanza. L'infermiera si volta e ti vede.", "d6", 10] },

m4: { t: "Il furgone delle tre", time: "01:10", loc: "Retro dell'Istituto Aster",
 txt: `Dal retro dell'Istituto si sente il motore di un furgone. È uno dei tre furgoni di cui parlava il pescatore: un portello aperto, casse sigillate, due uomini che caricano senza fretta.\n\nPotrebbe essere un mezzo di fuga. Potrebbe essere un'occasione per scoprire dove vanno i dati.`,
 ch: [["Nasconditi nel furgone", "c9", 0, "Ti infili tra due casse. Il furgone parte con un sobbalzo e ti scarica a poca distanza dal sentiero."],
      ["Hackera il furgone e fallo fermare", "c9", -5, "Il deck blocca il motore. Gli uomini imprecano e aprono il cofano mentre ti allontani."],
      ["Segui il furgone a piedi", "d3", 5, "Corri tra le rocce, senza perderlo di vista. Il fiato si accorcia e il furgone scompare."],
      ["Aspetta che i due uomini si allontanino", "m4", 5, "Aspetti. I due non si muovono, e la pioggia ti consuma."]],
 cs: ["Dentro le casse c'è un hard disk con la scritta ASTER: BACKUP. Lo prendi senza essere vista.", "c9", -15],
 cf: ["Uno degli uomini si volta all'improvviso e ti vede dietro la cassa.", "d3", 10] },

m5: { t: "La lancia al molo", time: "02:15", loc: "Molo vecchio, Pacifica",
 txt: `Il molo è deserto, con la lancia che dondola sulle onde. Rina è seduta a poppa, avvolta nella tua giacca, con lo sguardo perso. «Non so chi sono,» dice. «Ma so che devo ricordare.»\n\nDietro di voi, i fari della Guardia Costiera tagliano il buio. Davanti, il mare nero.`,
 ch: [["Parti subito con la lancia", "c10", 0, "Il motore parte al secondo tentativo. Ti allontani dal molo con il vento in faccia."],
      ["Aiuta Rina a salire e controlla se ci sono feriti", "c10", 5, "Rina è pallida ma illesa. Ti sorride a fatica. Il tempo è volato."],
      ["Cerca una seconda barca per depistare gli inseguitori", "d8", 5, "Trovi una barca vecchia. La spingi in mare senza equipaggio per attirare i fari."],
      ["Resta sul molo e guarda la costa", "m5", 5, "Guardi i fari avvicinarsi. Il tempo ti scivola addosso."]],
 cs: ["La lancia ha il pieno e una mappa delle correnti attaccata al cruscotto. Qualcuno ti ha preparato la fuga.", "c10", -15],
 cf: ["Un faro vi inquadra in pieno. Una voce amplificata ordina di fermarvi.", "d8", 10] }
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
