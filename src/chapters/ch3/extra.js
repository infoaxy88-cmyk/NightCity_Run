Object.assign(SCENES, {
m1: { t: "Il caffè sotto la torre", time: "00:12", loc: "Downtown, Torre Ostrander",
 txt: `Prima di tentare l'ingresso di servizio hai un quarto d'ora di margine. Un caffè aperto tutta la notte, proprio all'angolo della piazza, è pieno di dipendenti della Meridian in pausa, con i badge appesi al collo.\n\nUna cameriera ti porta un tè senza che tu l'abbia chiesto. Sul tavolo accanto, un badge è stato dimenticato accanto a una tazza.`,
 ch: [["Studia i dipendenti e copia i loro gesti", "c3", 0, "Osservi come tengono il badge, come salutano le guardie. Quando esci, sembri una di loro."],
      ["Copia il badge dimenticato con il deck", "c3", -5, "Un tocco discreto e il deck legge il badge. Dopo un minuto ne hai un duplicato perfetto."],
      ["Prendi il badge e vai via", "d2", 10, "Il badge sparisce dal tavolo. Mezzo minuto dopo, il suo proprietario torna indietro e urla."],
      ["Resta a bere il tè e a guardare la torre", "m1", 5, "Bevi lentamente. La pioggia batte sul vetro, i minuti scorrono."]],
 cs: ["La cameriera ti sussurra un codice: «Una porta di servizio ha il lettore rotto da una settimana.»", "c3", -15],
 cf: ["Un guardiano entra nel caffè e comincia a guardare in faccia ogni cliente.", "d3", 10] },

m2: { t: "La macchinetta del caffè", time: "01:12", loc: "Torre Ostrander, piano 40",
 txt: `Nel corridoio del piano 40 una macchinetta del caffè ronza accanto a una porta a vetri. Dentro, un uomo in camicia è chino su un tavolo con i fascicoli sparsi, con un badge direttivo sul tavolo.\n\nÈ solo, assorto, e tra un minuto potrebbe alzare lo sguardo.`,
 ch: [["Aspetta che esca e prosegui senza fretta", "c6", 0, "L'uomo prende il caffè e sparisce in un altro corridoio. La via è libera."],
      ["Copia il suo badge con il deck dalla porta", "c6", -5, "Il deck legge il badge attraverso il vetro. In due secondi, hai un accesso direttivo."],
      ["Entra e fingi di essere una collega", "d7", 5, "L'uomo alza gli occhi e ti scruta. «Non ti ho mai vista,» dice con calma."],
      ["Torna all'open space e nasconditi", "m2", 5, "Ti nascondi dietro una scrivania. L'uomo esce e passa a un metro da te."]],
 cs: ["L'uomo esce dalla stanza lasciando aperto il portatile. Il tuo deck vi entra in un secondo.", "c6", -15],
 cf: ["La macchinetta sputa un tonfo e un allarme sonoro. L'uomo si volta di scatto.", "d7", 10] },

m3: { t: "La sala di controllo", time: "02:00", loc: "Torre Ostrander, piano 61",
 txt: `Tra la sala server e l'archivio c'è una piccola sala di controllo con una vetrata sul corridoio. Dentro, un tecnico sonnecchia davanti a una fila di monitor. Se si sveglia, vedrà tutta la tua attività sulla rete.\n\nPotresti usarlo a tuo vantaggio, oppure evitarlo del tutto.`,
 ch: [["Aggira la sala e prosegui in silenzio", "c7", 0, "Passi rasente al muro. Il tecnico russa, i monitor lampeggiano, la vetrata non ti vede."],
      ["Entra e disattiva i monitor del tecnico", "c7", -5, "Un tocco sul quadro di comando e tutti i monitor mostrano un'immagine fissa. Il tecnico continua a dormire."],
      ["Sveglia il tecnico e fingi di essere del turno", "d5", 5, "Il tecnico ti guarda con occhi socchiusi. «Hai il badge?» chiede, e già si alza."],
      ["Aspetta che si sposti da solo", "m3", 5, "Aspetti. Il tecnico russa sempre più piano. Ogni minuto fa lavorare l'allarme dei sensori."]],
 cs: ["Sul tavolo del tecnico c'è un'unità di backup con le credenziali dell'archivio scritte su un adesivo.", "c7", -15],
 cf: ["Il tecnico si sveglia di colpo e preme il pulsante rosso sotto il tavolo.", "d5", 10] },

m4: { t: "La stanza dell'ostaggio", time: "02:48", loc: "Torre Ostrander, piano 55",
 txt: `Durante il lockdown, una porta si apre lungo il corridoio di fuga. Dentro, una donna in camicia è legata a una sedia: un'ingegnera della Meridian, con il badge ancora al collo. «Mi hanno rinchiusa perché ho letto troppo,» sussurra.\n\nLa squadra di sicurezza arriva fra pochi minuti. Puoi liberarla o proseguire.`,
 ch: [["Liberala e portala con te", "c9", 0, "Tagli le fascette. L'ingegnera ti indica una scala che non è sulla mappa e vi guida fuori."],
      ["Chiedile cosa sa prima di liberarla", "c9", 5, "Ti rivela che il progetto Halcyon-2 è già stato spostato. Perdi un minuto, ma impari il percorso."],
      ["Lasciala lì e vai avanti", "d6", 5, "Chiudi la porta. Il suo sguardo ti segue anche attraverso il vetro."],
      ["Chiama la sicurezza per liberarla", "m4", 10, "Il tuo messaggio è un errore. Gli uomini della sicurezza, a pochi metri, sentono il segnale."]],
 cs: ["L'ingegnera ti consegna una chiavetta con i piani dell'edificio e una scorciatoia fino alla facciata.", "c9", -15],
 cf: ["La porta si chiude alle tue spalle. Un gas anestetico comincia a salire.", "d6", 10] },

m5: { t: "Il messaggio di Teo", time: "03:35", loc: "Tetto, Downtown",
 txt: `Sul tetto del palazzo accanto alla torre, il tuo Agent squilla: Teo, con la voce rotta dal vento. «Ti vedo. Sei in vantaggio. Dalla ti aspetta, ma non è sola.»\n\nSotto di te, le squadre della Meridian stanno ancora cercando. Davanti, due scale e una passerella.`,
 ch: [["Prendi la scala che Teo ti indica", "c10", 0, "Scendi sul lato est. La scala è bagnata, ma nessuno sa che sei lì."],
      ["Chiama Teo e chiedigli cosa intende per «non è sola»", "c10", 5, "Teo ti spiega: un cecchino, forse due. La sua voce trema. Hai perso un minuto."],
      ["Prendi la passerella centrale", "d8", 5, "La passerella dondola. Sotto, i droni cominciano a muoversi."],
      ["Resta sul tetto a osservare", "m5", 5, "Resti nascosta dietro un comignolo. La pioggia acida ti brucia le mani."]],
 cs: ["Teo accende una luce segnale su un tetto lontano: il percorso più sicuro è tracciato per te.", "c10", -15],
 cf: ["Un drone ti scopre. Un faro ti illumina mentre ti volti.", "d8", 10] }
});
(function () {
  const map = { c3: "m1", c6: "m2", c7: "m3", c9: "m4", c10: "m5" };
  Object.keys(SCENES).forEach((id) => {
    if (/^m\d/.test(id)) return;
    const sc = SCENES[id];
    const fix = (e) => { if (map[e[1]] && e[1] !== id) e[1] = map[e[1]]; };
    sc.ch.forEach(fix); fix(sc.cs); fix(sc.cf);
  });
})();
