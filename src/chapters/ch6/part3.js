Object.assign(ENDINGS, {
e1: { kind: "good", t: "La verità di Kessler", time: "05:00", loc: "Night City, all'alba",
 txt: `Alle sei del mattino, le redazioni di Night City aprono con lo stesso titolo. «Lavoro Dune: il tradimento che costò la vita a otto persone.» La registrazione con la voce di Kessler gira in ogni quartiere. Prima di mezzogiorno è in custodia, e il Consiglio Redwood sospende ogni suo incarico.\n\nTeo ti aspetta sul tetto fino all'alba. Rina, per la prima volta, non scappa. «Mira lo sapeva,» dice. «Sapeva che qualcuno aveva venduto il piano. Aveva lasciato un messaggio.»\n\nIl messaggio è nel disco, in fondo, in una cartella senza nome. È una voce. «Nox, se senti questo, non cercarmi. Cerca chi aveva più da perdere di tutti.»\n\nIl sesto capitolo è chiuso. Il settimo comincia da una voce.` },
e2: { kind: "mid", t: "Il conto saldato", time: "02:05", loc: "Tetto, torre Redwood",
 txt: `Il corpo di Kessler resta sul cemento bagnato mentre il vento porta via il rumore dello sparo. Hex abbassa il fucile e si volta. Non ti ferma.\n\nTeo non dice niente. Rina piange, in silenzio, e tu scendi la scala con la pistola ancora calda. Sei libera, e per la prima volta in sette anni non c'è più nessuno da cercare.\n\nÈ una vittoria che ha il sapore dell'acido. I giornali, domani, parleranno di un delitto. Nessuno dirà il perché.` },
e3: { kind: "mid", t: "Il prezzo delle prove", time: "02:10", loc: "Tetto, torre Redwood",
 txt: `L'offerta arriva da una società che non conosci, e il prezzo ti fa girare la testa. Accetti. Prima di consegnare il disco ne copi di nascosto la cartella senza nome, quella con la voce di Mira, poi l'elicottero ti porta via con un assegno in tasca. Kessler cade sotto un'accusa, ma una di comodo: il vero tradimento resta sepolto.\n\nTeo non ti saluta. Rina ti guarda dall'eliporto con un'espressione che non sai decifrare. Sei più ricca, e con un nuovo padrone.` },
e4: { kind: "mid", t: "Il disco gettato", time: "02:00", loc: "Tetto, torre Redwood",
 txt: `Il disco rimbalza due volte sul cemento prima di fermarsi ai piedi di Kessler. Lui lo raccoglie lentamente, come un oggetto fragile. «Grazie,» dice. «Non te lo meritavo.»\n\nScendi la scala senza voltarti. Teo e Rina restano sul tetto, a guardarti sparire nella pioggia. Hai lasciato la verità in mano al colpevole. Forse è un atto di pietà. Forse è soltanto stanchezza.` },
e5: { kind: "bad", t: "Flatline sull'eliporto", time: "01:55", loc: "Tetto, torre Redwood",
 txt: `Il proiettile ti prende sotto la clavicola, e il cielo gira. Cadi sul cemento bagnato mentre le luci dell'eliporto si fanno sempre più piccole.\n\nTeo urla. Kessler resta immobile. Hex ricarica con calma, e non guarda nessuno.\n\nIl disco rotola sul bordo del tetto e cade nel vuoto, in mezzo alla pioggia.` }
});

Object.assign(INTROS, {
i1: { t: "Un indirizzo a Night City", time: "19:00", loc: "Officina, Little Kabuki",
 txt: `Il nastro con la voce di Mira lo ascolti ogni sera. Ricordi tutto, adesso: la cucina, il lavoro, il grido. Il dolore non passa, ma ha trovato un posto dove stare.\n\nNella cartella finale del modulo c'è un indirizzo a Night City, nella Corporate Zone. La torre di Adrian Kessler, vicepresidente della Redwood Consolidated: l'uomo che pagò Voss perché tu dimenticassi.\n\nStasera c'è un gala all'attico. Nessuno ti aspetta.`, to: "c1" },
i2: { t: "Un nome sussurrato", time: "19:00", loc: "Officina, Little Kabuki",
 txt: `Hai bruciato il modulo e hai scelto di non ricordare. Ma una sera Teo ti ha cercata e, con la voce di chi paga un debito, ti ha dato un nome: Adrian Kessler.\n\n«Non te lo dico per vendetta,» ha detto. «Te lo dico perché hai il diritto di decidere cosa farne.»\n\nStasera Kessler dà un gala all'attico della sua torre, nella Corporate Zone.`, to: "c1" },
i3: { t: "Il favore di Mako", time: "19:00", loc: "Officina, Little Kabuki",
 txt: `Mako ha il tuo passato in una valigetta di piombo e non ti ha mai chiesto di riaverlo indietro. Ma una sera ti ha mandato un messaggio: «Ho letto il modulo. Se vuoi giustizia, il nome è Adrian Kessler.»\n\nLo ha fatto perché gli conviene. Lo sai. Ma il nome è vero.\n\nStasera Kessler dà un gala all'attico della sua torre, nella Corporate Zone.`, to: "c1" },
i4: { t: "Un frammento", time: "19:00", loc: "Officina, Little Kabuki",
 txt: `Ricordi una cucina, una voce, un canto. Non il volto di chi ti ha tradita. Ma in un angolo del modulo che hai portato via c'è un nome, scritto a penna: «Kessler.»\n\nHai cercato in rete e hai trovato un uomo: Adrian Kessler, vicepresidente della Redwood Consolidated. Stasera dà un gala all'attico della sua torre, nella Corporate Zone.`, to: "c1" }
});

START.push(
 { t: "Mira", sub: "Finale ideale del Capitolo 5. Parti da zero Acid Rain.", intro: "i1", acid: 0 },
 { t: "Il fuoco nel bidone", sub: "Hai bruciato il modulo. Parti al 10%.", intro: "i2", acid: 10 },
 { t: "Il prezzo del passato", sub: "Il tuo passato è di Mako. Parti al 10%.", intro: "i3", acid: 10 },
 { t: "Metà di Mira", sub: "Ricordi solo a metà. Parti al 15%.", intro: "i4", acid: 15 }
);

TYPHOON = `Il cielo sopra la Corporate Zone vira al verde, poi al nero. Le vetrate delle torri tremano, i cartelli pubblicitari volano via come foglie e la pioggia acida scende in lamine che sciolgono le insegne. Le sirene d'allerta coprono i violini del gala.\n\nNon c'è più tempo per Kessler, per Mira, per la verità. Devi lasciare l'avventura e metterti in salvo, adesso, prima che la città ti inghiotta.`;
