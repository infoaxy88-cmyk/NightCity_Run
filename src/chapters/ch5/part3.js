Object.assign(ENDINGS, {
e1: { kind: "good", t: "Mira", time: "10:30", loc: "Badlands, all'alba",
 txt: `Ricordi tutto. La cucina, il vapore, la voce di Mira che ti chiama «Nox» perché non riusciva a dire il tuo nome vero. Il lavoro andato storto, la corsa, il grido. Il dolore è lo stesso di allora, ma ora hai le spalle per sostenerlo.\n\nTeo non ti chiede perdono. Resta seduto nella sabbia, e quando il sole è alto ti porge una borraccia. «Quando vorrai, ricominciamo,» dice.\n\nIn fondo al modulo c'è un'ultima cartella, con una data nel futuro prossimo e un indirizzo a Night City: la sede di chi pagò Voss per tenerti zitta.\n\nIl quinto capitolo è chiuso. Il sesto ha un nome da cercare.` },
e2: { kind: "mid", t: "Il fuoco nel bidone", time: "09:20", loc: "Badlands",
 txt: `Il modulo si scioglie nel fuoco senza un suono. Teo guarda le fiamme come se guardasse un funerale, poi ti mette una mano sulla spalla. «Mi dispiace,» dice, e non aggiunge altro.\n\nRiparti con Ines verso la città. Non hai ricordi nuovi, ma neanche un peso nuovo. Il nome di Mira resta sul disco, in fondo, come una cicatrice che non fa male.\n\nÈ una scelta. Qualcuno, un giorno, ti dirà che avresti dovuto ricordare.` },
e3: { kind: "mid", t: "Il prezzo del passato", time: "09:40", loc: "Badlands",
 txt: `Mako controlla il modulo con una lente d'oro, poi lo chiude in una valigetta di piombo. Ti lascia una busta con il saldo, e un messaggio: «Quando vorrai sapere di cosa è fatta la tua vita, chiamami.»\n\nTeo non ti guarda. Ines ti riporta al campo senza una parola. Sei più ricca, e il tuo passato adesso ha un proprietario.` },
e4: { kind: "mid", t: "Metà di Mira", time: "10:00", loc: "Badlands",
 txt: `Cammini per ore nella luce bianca, con la memoria a metà. Ricordi la cucina, ma non il grido. Ricordi il canto, ma non il volto. Mira è una voce senza viso, una ragazza che ride in una stanza vuota.\n\nNon sai se sia più doloroso così, o se sia il più vicino alla pace che potevi ottenere. Teo ti guarda da lontano, con gli occhi di chi ha perso una scommessa.\n\nCerchi un posto dove dormire, e un modo per riconoscere ciò che hai perso.` },
e5: { kind: "bad", t: "Flatline sulla duna", time: "09:05", loc: "Badlands, nord di Night City",
 txt: `Il colpo ti prende alla schiena. Cadi in avanti nella sabbia calda, con il modulo che ti scivola dalle dita e rotola lungo la duna.\n\nTeo urla il tuo nome. Ines spara due colpi al buio e il motore del furgone ruggisce. Il sole brucia sopra di te, e il cielo ha il colore di un ricordo che non tornerà.\n\nNessuno saprà mai che cosa c'era in quel modulo.` }
});

Object.assign(INTROS, {
i1: { t: "Sette anni", time: "21:00", loc: "Officina, Little Kabuki",
 txt: `Dopo Pacifica, per giorni non hai parlato con nessuno. La riga in fondo al disco ti è rimasta addosso: «Soggetto 0: N.» Una data di sette anni fa, in un anno di cui non hai alcun ricordo.\n\nHai provato a cercare nei vecchi archivi, nelle foto, nei referti. Nessuna traccia. Come se qualcuno avesse tolto con una pinza un anno intero.\n\nStanotte, per la prima volta, il tuo Agent squilla con un nome che non senti da mesi.`, to: "c1" },
i2: { t: "Il vecchio conto", time: "21:00", loc: "Officina, Little Kabuki",
 txt: `Hai riportato Dalla a casa, ma l'Istituto Lete è rimasto aperto, e una riga in fondo a un disco non ti ha lasciata dormire: «Soggetto 0: N.»\n\nSette anni fa. Un anno vuoto. Nel frattempo, i tuoi lavori sono diventati più rischiosi e la tua fiducia più sottile.\n\nStanotte il tuo Agent squilla: è Teo.`, to: "c1" },
i3: { t: "Un pegno di Mako", time: "21:00", loc: "Officina, Little Kabuki",
 txt: `Con la valigetta di eddies hai comprato silenzio e comfort, ma non pace. Il contatto che ti ha lasciato la fixer di Pacifica ti ha dato un nome: Aurora.\n\nIn quel nome c'era una data di sette anni fa e una riga: «Soggetto 0: N.» Hai cominciato a cercare per conto tuo.\n\nStanotte, il tuo Agent squilla con un nome inatteso: Teo.`, to: "c1" },
i4: { t: "Il biglietto di Dalla", time: "21:00", loc: "Officina, Little Kabuki",
 txt: `Ti sei svegliata sul divano di un atrio bianco, con una busta in mano e un livido sul polso. Non ricordi le settimane prima, ma il biglietto di Dalla ti ha guidata a casa.\n\nSul banco, un disco che non ricordi di aver copiato, con una riga: «Soggetto 0: N.»\n\nStanotte, il tuo Agent squilla. È Teo.`, to: "c1" }
});

START.push(
 { t: "La luce su Pacifica", sub: "Finale ideale del Capitolo 4. Parti da zero Acid Rain.", intro: "i1", acid: 0 },
 { t: "Dalla libera, Lete intatto", sub: "Hai portato via Dalla. Parti al 10%.", intro: "i2", acid: 10 },
 { t: "Il contatto della valigetta", sub: "Hai venduto l'archivio. Parti al 10%.", intro: "i3", acid: 10 },
 { t: "Sonno senza sogni", sub: "Hai cancellato le tue settimane. Parti al 15%.", intro: "i4", acid: 15 }
);

TYPHOON = `Il cielo sopra i Badlands si fa verde, poi nero. Il vento solleva muri di sabbia e pioggia acida, la strada sparisce, e il furgone di Ines è un puntino in mezzo al nulla. Le sirene dei campi nomadi suonano a lutto.\n\nNon c'è più tempo per Aurora, per Mira, per Teo. Devi lasciare l'avventura e metterti in salvo, adesso, prima che il deserto ti inghiotta.`;
