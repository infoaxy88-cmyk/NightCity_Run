Object.assign(SCENES, {
m1: { t: "Il fuoco dei nomadi", time: "03:30", loc: "Strada nei Badlands",
 txt: `A metà strada, Ines accosta presso un fuoco acceso in una conca di roccia. Una piccola carovana di nomadi sta cenando: voci, risate, una chitarra scordata. Ti offrono una ciotola di zuppa e un posto accanto al fuoco.\n\n«Dieci minuti,» dice Ines. «Poi ripartiamo.»`,
 ch: [["Mangia e ascolta le storie dei nomadi", "c3", 0, "La zuppa è calda e piccante. Un vecchio nomade ti racconta che Aurora è un luogo dove «la gente entra e non esce uguale».",],
      ["Chiedi se qualcuno conosce la Stazione Aurora", "c3", 5, "Un ragazzo ti disegna una mappa sulla sabbia. Ma ti accorgi che sta parlando troppo."],
      ["Controlla la strada con il deck", "d3", 5, "Il deck vede un'anomalia: una tempesta a est, vicinissima. Meglio ripartire subito."],
      ["Resta al fuoco a riposare", "m1", 5, "Il calore ti addormenta. Quando ti svegli, il fuoco è quasi spento."]],
 cs: ["Un nomade ti regala un amuleto: «Porta fortuna a chi va ad Aurora.» Il suo sguardo dice che sa più di quanto dica.", "c3", -15],
 cf: ["Una moto si ferma al margine del campo. I Raffers hanno trovato anche questo posto.", "d3", 10] },

m2: { t: "Il pozzo secco", time: "04:40", loc: "Badlands",
 txt: `A un'ora da Aurora il furgone si ferma presso un pozzo secco. Ines scende a controllare il motore, mentre tu guardi l'orizzonte. Dietro un ammasso di rottami, qualcosa luccica: una tenda dei vecchi tecnici di Aurora.\n\nDentro, forse, c'è qualcosa che può servirti.`,
 ch: [["Perquisisci la tenda con calma", "c5", 0, "Trovi un taccuino con codici e orari. Alcuni nomi ti sono familiari, uno ti fa battere il cuore."],
      ["Prendi solo ciò che sembra importante", "c5", 5, "Prendi un badge e una pila di fogli. Ma il tuo passaggio ha mosso la polvere, e qualcuno lo noterà."],
      ["Lascia la tenda e vai avanti", "d5", 5, "Torni al furgone con la sensazione di aver perso un'occasione."],
      ["Controlla prima che non sia una trappola", "m2", 5, "Giri attorno alla tenda con il deck. Non c'è nulla, ma intanto il sole si alza."]],
 cs: ["Sotto il tavolo c'è una cassa di strumenti e una tessera di accesso con la scritta PERSONALE DEL PROGETTO.", "c5", -15],
 cf: ["Una trappola scatta sotto i tuoi piedi: un filo con un allarme sonoro.", "d5", 10] },

m3: { t: "I dormitori", time: "06:50", loc: "Stazione Aurora, sottosuolo",
 txt: `Un lungo corridoio di porte numerate: i dormitori dei soggetti. Ogni stanza ha un letto, una scrivania, un armadietto con un nome scritto a mano. Alcune porte sono aperte, e da una vedi un orsetto di peluche sul cuscino.\n\nIn fondo, una porta con il tuo nome e una targa: SOGGETTO ZERO.`,
 ch: [["Entra nella stanza con il tuo nome", "c7", 0, "Il letto, l'armadietto, una foto sulla scrivania: due ragazze che ridono. Una sei tu."],
      ["Perquisisci le altre stanze", "c7", 5, "Trovi agende, lettere, diari. Tutti con la stessa grafia, tutti con le stesse parole: «Non dimenticare.»"],
      ["Cerca il registro dei soggetti", "d6", 5, "Il registro è su un tavolo. Mentre lo leggi, una luce nel corridoio si accende di scatto."],
      ["Resta fuori dalla porta e respira", "m3", 5, "Ti appoggi al muro. La stanza ti chiama, ma non riesci ancora a varcarla."]],
 cs: ["Sulla scrivania c'è una lettera sigillata con il tuo nome e una frase: «Se leggi questo, sei pronta.»", "c7", -15],
 cf: ["Una voce registrata risuona nel corridoio: «Soggetto Zero, riposo.» Ti si piegano le ginocchia.", "d6", 10] },

m4: { t: "La sala controllo", time: "07:45", loc: "Stazione Aurora, sala controllo",
 txt: `Mentre il complesso trema, ti ritrovi in una sala controllo: una fila di monitor, una console, un grande schermo con il conto alla rovescia. Una camera di sicurezza mostra il tunnel che hai davanti e, più in là, Teo che corre.\n\nUn pulsante giallo, sulla console, dice: RALLENTA PROTOCOLLO.`,
 ch: [["Premi il pulsante giallo e rallenta il conto alla rovescia", "c9", 0, "Il conto rallenta. Hai guadagnato due minuti preziosi."],
      ["Scarica i log del complesso con il deck", "c9", 5, "Il deck copia il registro: tutti i nomi, tutte le date. Ma ogni secondo conta."],
      ["Chiama Teo con l'interfono", "d8", 5, "Teo risponde ansimando. Ti indica la strada, ma perdi tempo."],
      ["Ignora la sala e corri", "m4", 5, "Corri. Il conto alla rovescia continua alle tue spalle."]],
 cs: ["Il pulsante giallo ferma del tutto il protocollo. Il complesso smette di tremare per qualche minuto.", "c9", -15],
 cf: ["Il pulsante scatta: il conto alla rovescia accelera.", "d8", 10] },

m5: { t: "La duna di Teo", time: "08:50", loc: "Badlands, a nord di Night City",
 txt: `Teo ti aspetta in cima a una duna, con il braccio fasciato e un'espressione che non gli avevi mai visto. «Prima di decidere,» dice, «devi sapere tre cose.»\n\nAlle sue spalle, il furgone di Ines. Più in là, il sole.`,
 ch: [["Ascoltalo senza interromperlo", "c10", 0, "Teo racconta: Mira non è morta per un errore, ma per un tradimento. «E io l'ho taciuto per sette anni.»"],
      ["Chiedigli se ha un'altra verità da dirti", "c10", 5, "«Una sola,» risponde Teo. «Ti voglio bene.» E non aggiunge altro."],
      ["Gli volti le spalle e ti allontani", "c9", 10, "Cammini lungo la duna. Teo ti segue con lo sguardo e non ti chiama."],
      ["Aspetta che parli per primo", "m5", 5, "Aspetti. Il vento soffia tra voi, ma nessuno dei due ha il coraggio di cominciare."]],
 cs: ["Teo ti porge un nastro con la voce di Mira. «L'ho tenuto tutti questi anni,» dice. E tu ascolti.", "c10", -15],
 cf: ["Un drone sulla cresta della duna prende la mira.", "c9", 10] }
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
