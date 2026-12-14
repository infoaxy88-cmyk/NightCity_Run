Object.assign(ENDINGS, {
e1: { kind: "good", t: "La luce su Pacifica", time: "05:00", loc: "Pacifica, all'alba",
 txt: `All'alba, ogni schermo di Pacifica mostra lo stesso elenco: nomi, firme, date di cancellazioni. Politici, dirigenti, vecchie glorie che hanno pagato per dimenticare ciò che avevano fatto. L'Istituto Aster viene chiuso prima di mezzogiorno, e i pazienti vengono restituiti alle famiglie, a pezzi, ma interi.\n\nDalla ride per la prima volta da mesi. Ricorda tutto, e per una volta non sembra una condanna. Ti stringe la mano e ti dice dove trovare Teo.\n\nResta una riga, in fondo al disco, che non hai mostrato a nessuno: «Soggetto 0: N.» Una data, di sette anni fa. E il tuo nome.\n\nIl quarto capitolo è chiuso. Il quinto comincia da te.` },
e2: { kind: "mid", t: "Rina libera, Aster intatto", time: "04:30", loc: "Pacifica, all'alba",
 txt: `Voss resta sul molo con il suo bastone, a guardare la lancia che si allontana. Non ti ferma. «Un giorno tornerà a chiedere di dimenticare,» dice, piano.\n\nDalla dorme sul fondo della barca, con la tua giacca sulle spalle. L'istituto resta aperto e i pazienti continuano a sorridere, ma tu hai fatto ciò che dovevi.\n\nDell'archivio non hai portato via niente. Ma una riga, nella tua memoria, non se ne va: «Soggetto 0.»` },
e3: { kind: "mid", t: "Il contatto della valigetta", time: "04:40", loc: "Pacifica, all'alba",
 txt: `La valigetta è piena di eddies e di banconote vere. Nel biglietto, un nome: la fixer di una corporazione che non hai mai incontrato. «Quando avrò bisogno di te, ti chiamerò,» dice.\n\nDalla ti guarda dal molo senza un gesto. Non è rabbia, è qualcosa di più freddo. Sei più ricca. E più sola.` },
e4: { kind: "mid", t: "Sonno senza sogni", time: "03:00", loc: "Istituto Aster",
 txt: `Ti svegli sul divano di un atrio bianco, con una coperta sulle gambe e un tè accanto. Non ricordi come sei arrivata, né da quanto sei qui.\n\nUn'infermiera ti sorride. «Bentornata, signora. Il suo soggiorno è terminato.» Ti consegna una busta con il tuo nome. Dentro, una chiave e un biglietto scritto a mano: «Quando avrai bisogno di ricordare, vieni da me. Rina.»\n\nSul polso porti un livido che non sai spiegare.` },
e5: { kind: "bad", t: "Flatline sul molo vecchio", time: "02:35", loc: "Molo vecchio, Pacifica",
 txt: `Il colpo ti prende al petto. L'acqua nera ti sale incontro mentre cadi sul legno marcio del molo.\n\nDalla urla il tuo nome, ma il vento lo porta via. Voss non si muove. La donna in tailleur guarda l'orologio.\n\nIl disco rotola sulle assi e finisce in mare. Nessuno saprà mai che cosa conteneva.` }
});

Object.assign(INTROS, {
i1: { t: "Sei mesi dopo", time: "18:00", loc: "Officina, Little Kabuki",
 txt: `Sei mesi dopo la torre, la città ti sembra una stanza troppo piccola. La Meridian è sotto inchiesta, Teo dorme finalmente senza incubi, e sul tuo banco c'è un biglietto lasciato da Rina: «Pacifica. Istituto Aster.»\n\nUn nome, un indirizzo, e una frase scritta a mano: «Lì è cominciato tutto.»\n\nHai caricato l'auto prima ancora di decidere di andare.`, to: "c1" },
i2: { t: "Il disco spezzato", time: "18:00", loc: "Officina, Little Kabuki",
 txt: `Teo ha spezzato il disco, e per qualche mese la cosa ti è bastata. Poi una notte è arrivato un messaggio senza mittente: «Pacifica. Istituto Aster. Rina è lì.»\n\nHai capito subito che non era una trappola. Era una richiesta d'aiuto.\n\nHai caricato l'auto e hai preso la strada della costa.`, to: "c1" },
i3: { t: "Un favore di Mako", time: "18:00", loc: "Officina, Little Kabuki",
 txt: `Mako ti ha ripagata bene, e ti ha tenuta stretta. Per mesi hai fatto lavori per lui, senza chiedere perché. Poi, una sera, ti ha dato un nome e un indirizzo: Istituto Aster, Pacifica.\n\n«Un vecchio affare,» ha detto. «Voglio sapere cosa c'è dentro. Se trovi Rina, portamela.»\n\nHai detto sì. Una parte di te voleva già andarci.`, to: "c1" },
i4: { t: "Fuga verso la costa", time: "18:00", loc: "Officina, Little Kabuki",
 txt: `Dopo la notte sul tetto sei sparita. Un nuovo nome, una nuova stanza, nessun legame. Per sei mesi Night City ha vissuto senza di te.\n\nPoi è arrivato un messaggio da un numero che non conoscevi: «Pacifica. Istituto Aster. Qualcuno ti cerca.»\n\nNon sai chi. Hai preso l'auto.`, to: "c1" }
});

START.push(
 { t: "La verità di Halcyon-2", sub: "Finale ideale del Capitolo 3. Parti da zero Acid Rain.", intro: "i1", acid: 0 },
 { t: "Il disco spezzato", sub: "Teo ha distrutto le prove. Parti al 10%.", intro: "i2", acid: 10 },
 { t: "Il prezzo di Mako", sub: "Lavori per Mako. Parti al 10%.", intro: "i3", acid: 10 },
 { t: "Il fantasma di Night City", sub: "Sei sparita dalla città. Parti al 15%.", intro: "i4", acid: 15 }
);

TYPHOON = `Il cielo sopra Pacifica diventa verde, poi nero. Il vento strappa i cartelli dell'Istituto Aster e li scaglia sulla scogliera, mentre il mare si alza in muri d'acqua acida che divorano il molo. Le sirene d'allerta coprono ogni altra voce.\n\nNon c'è più tempo per Rina, per Voss, per l'archivio. Devi lasciare l'avventura e metterti in salvo, adesso, prima che la costa ti inghiotta.`;
