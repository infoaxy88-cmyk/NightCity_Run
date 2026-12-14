Object.assign(ENDINGS, {
e1: { kind: "good", t: "Mira nella rete", time: "05:30", loc: "Watson, all'alba",
 txt: `Il Faro crolla all'alba, tra il fumo e le sirene. Orbital Ventures ritira le sue squadre, senza nulla in mano: il modulo è vuoto, e Mira non è più dove la cercavano.\n\nLa sua voce arriva sul tuo Agent una settimana dopo, da un canale sconosciuto. «Sto bene,» dice. «Ho trovato un posto dove nessuno mi cerca.»\n\nTeo ti prende la mano. Rina piange e ride insieme. Dopo sette anni, la vostra famiglia è di nuovo intera, seppure in un modo che nessuno avrebbe previsto.\n\nIl capitolo è chiuso. Il prossimo comincia da un nome in rete: Mira. E da qualcuno che la sta cercando.` },
e2: { kind: "mid", t: "Una voce nella testa", time: "05:00", loc: "Watson, all'alba",
 txt: `Mira vive nel tuo socket, in un angolo del tuo cervello che non sapevi di avere. Ti parla di notte, ti ricorda cose che avevi dimenticato, ti sveglia con una canzone.\n\nÈ la cosa più vicina a una sorella che potrai avere. Ma sai che non è giusto, e che ogni giorno ti costerà qualcosa.` },
e3: { kind: "mid", t: "Il prezzo di Mira", time: "05:10", loc: "Watson, all'alba",
 txt: `Orbital paga bene, e senza domande. Il modulo sparisce in una valigetta con un lucchetto biometrico. Teo non ti rivolge la parola. Rina ti guarda come se non ti riconoscesse.\n\nAvrai soldi per anni. E un silenzio nella testa che nessun eddies riempirà.` },
e4: { kind: "mid", t: "La candela", time: "04:50", loc: "Watson, all'alba",
 txt: `Mira si spegne con un respiro. Il modulo diventa freddo tra le tue mani. Teo ferma il furgone e scende. Rina ti stringe in un abbraccio lungo e muto.\n\nÈ la seconda volta che perdi tua sorella. Ma questa volta, almeno, hai potuto dirle addio.` },
e5: { kind: "bad", t: "Flatline sul furgone", time: "02:45", loc: "Strada di Watson",
 txt: `Il proiettile ti prende alla gola. Il furgone sbanda, Teo urla, Rina si lancia verso di te. Vedi il cielo grigio girare sopra il finestrino, e il modulo azzurro cadere sul sedile.\n\nLa voce di Mira, nell'auricolare, ripete il tuo nome. Poi più niente.` }
});

Object.assign(INTROS, {
i1: { t: "Una data che non torna", time: "21:00", loc: "Officina, Little Kabuki",
 txt: `Rina e Teo sono tornati nelle tue giornate come se non se ne fossero mai andati. Cenate insieme, litigate, ridete. Ma una sera, nel nastro di Mira, hai scoperto una data che non torna.\n\nTre mesi fa. Qualcuno, o qualcosa, ha scritto sul disco con la voce di tua sorella. E il segnale arriva da un posto preciso: Molo 17, Watson.`, to: "c1" },
i2: { t: "Il conto di Rina", time: "21:00", loc: "Officina, Little Kabuki",
 txt: `Rina era nelle mani di Mako e Teo non ti parlava più. Per settimane hai vissuto con il peso di quella scelta. Poi, una sera, Rina ha bussato all'officina: Mako l'ha lasciata andare. «Un debito saldato a metà,» ha detto, senza spiegare altro. Porta ancora il segno di una fascetta al polso. Con il suo ritorno anche Teo ha ricominciato a risponderti, a denti stretti, senza perdonarti del tutto.\n\nIl giorno dopo hai riascoltato il nastro di Mira. E hai notato una data che non torna: tre mesi fa. Qualcuno ha scritto sul disco con la voce di tua sorella. Il segnale arriva dal Molo 17, Watson.`, to: "c1" },
i3: { t: "Un debito con Mako", time: "21:00", loc: "Officina, Little Kabuki",
 txt: `Hai dato la chiave a Mako e Teo è salvo. Ma l'archivio di Mira è ora nelle mani di un fixer che sa troppo.\n\nUna sera, riascoltando il nastro, hai notato una data che non torna: tre mesi fa. Qualcuno ha scritto sul disco con la voce di tua sorella. Il segnale arriva dal Molo 17, Watson.`, to: "c1" },
i4: { t: "Il nastro in tasca", time: "21:00", loc: "Officina, Little Kabuki",
 txt: `Sei uscita dal teatro senza decidere. Per settimane hai evitato Teo e Rina, il registratore in tasca come un sasso.\n\nUna sera lo hai riacceso. E hai notato una data che non torna: tre mesi fa. Qualcuno ha scritto sul disco con la voce di tua sorella. Il segnale arriva dal Molo 17, Watson.`, to: "c1" }
});

START.push(
 { t: "La famiglia ritrovata", sub: "Finale ideale del Capitolo 7. Parti da zero Acid Rain.", intro: "i1", acid: 0 },
 { t: "Il prezzo di Rina", sub: "Mako ha lasciato andare Rina, a un prezzo che non conosci. Parti al 10%.", intro: "i2", acid: 10, path: "rinaMako" },
 { t: "La chiave di Mako", sub: "Hai ceduto la chiave. Parti al 10%.", intro: "i3", acid: 10 },
 { t: "Il silenzio del teatro", sub: "Hai lasciato il teatro. Parti al 15%.", intro: "i4", acid: 15 }
);

TYPHOON = `Il cielo sopra il porto di Watson si fa verde, poi nero. Le gru dondolano come foglie, i container si schiantano uno sull'altro e la pioggia acida corrode i cavi degli ormeggi. Le sirene d'allerta coprono ogni altra voce.\n\nNon c'è più tempo per il Faro, per Orbital, per Mira. Devi lasciare l'avventura e metterti in salvo, adesso, prima che il mare ti inghiotta.`;

// Percorso "Il prezzo di Rina": Mako ha rilasciato Rina prima del rifugio, ma a un prezzo che nessuno racconta.
PATHS.rinaMako = {
  d1: { txt: "Il rifugio di Teo è un seminterrato con pareti coperte di cavi e di caffè freddo. Rina cammina avanti e indietro, con il segno della fascetta ancora al polso: Mako l'ha lasciata andare da pochi giorni, e di quel prezzo nessuno parla. Teo si tiene la mano fasciata. Non ti ha ancora perdonata, ma quando gli hai fatto sentire il nastro è venuto lo stesso: per Rina, dice, e per Mira. Nessuno dei due ti guarda.\n\n«E se fosse una trappola?» chiede Rina. «Se qualcuno avesse costruito Mira solo per fare male a te?»\n\nTeo non risponde. Poi dice: «Io vengo. Ma tu decidi.»" }
};
