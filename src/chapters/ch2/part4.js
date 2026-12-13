Object.assign(ENDINGS, {
e1: { kind: "good", t: "Il segnale su Night City", time: "05:00", loc: "Ponte del Mercato, Japantown",
 txt: `Gli schermi del mercato si accendono uno dopo l'altro. Il logo di Sable Ridge, i contratti, i file di Halcyon, le firme di Dalla in calce a ogni pagina. La città, per una volta, guarda tutta nella stessa direzione.\n\nDalla non scappa. Resta ferma sul ponte, con l'impermeabile bianco bagnato di pioggia, a guardare il proprio nome scorrere sugli schermi. Poi si volta, mormora qualcosa a uno dei suoi uomini e sparisce nel fumo di una bancarella.\n\nTeo ti stringe la spalla. È libero, e il chip Halcyon, ormai pubblico, non vale più niente a nessuno. Resta una cosa sola: la firma sul file di prova non era solo di Dalla. C'è un secondo nome, e un'altra azienda, più grande di Sable Ridge.\n\nIl secondo capitolo è chiuso. Il terzo ha già una pista.` },
e2: { kind: "mid", t: "La protezione di Dalla", time: "04:50", loc: "Ponte del Mercato, Japantown",
 txt: `Dalla gira il chip tra le dita come una moneta. «Hai fatto la scelta più saggia, tesoro.» Poi fa un cenno, e due uomini portano via Teo senza una parola.\n\nTi lasciano mille eddies e un biglietto: un numero di telefono e un nome, Sable Ridge. «Lavorerai per noi,» dice Dalla, con la voce gentile di sempre. «Non ti fanno male quelli che stanno dalla parte giusta.»\n\nTeo non ti guarda mentre sale sul furgone. Non è rabbia, è delusione. E questa ti pesa più di qualunque pistola.` },
e3: { kind: "mid", t: "Il runner di Mako", time: "04:55", loc: "Ponte del Mercato, Japantown",
 txt: `Mako sorseggia il suo tè, poi fa un piccolo cenno. I suoi uomini lasciano libero Teo, che si accascia contro il parapetto, stremato ma vivo.\n\n«Il chip è mio,» dice Mako. «Sable Ridge pagherà bene per riaverlo, e io sarò generoso con chi me l'ha portato.» Ti allunga un nuovo Agent, con un contatto già salvato. «Da domani lavori per me, Nox. Nessuna scadenza. Nessuna via d'uscita.»\n\nDalla ti guarda dall'altra parte del ponte con un sorriso gelido. Non ha perso, ha solo cambiato avversario.` },
e4: { kind: "mid", t: "Teo è perso", time: "04:40", loc: "Vicoli di Japantown",
 txt: `Corri finché il mercato non è soltanto un rumore lontano. Quando ti fermi, nel buio di un portone, il tuo Agent vibra: un messaggio di Dalla, senza testo, con in allegato una foto di Teo, sul sedile di un furgone, con un sacco sulla testa.\n\nHai la pelle intera e i tuoi eddies. Ti resta anche il cristallo di dati, ancora in tasca. Non vale niente, ora. Sable Ridge ha già quello che voleva.\n\nTeo è sparito. La tua storia, per ora, finisce qui.` },
e5: { kind: "bad", t: "Flatline sul ponte", time: "03:25", loc: "Ponte del Mercato, Japantown",
 txt: `Il proiettile entra tra le costole e non esce. Il mercato, immobile, ti sale incontro mentre cadi in ginocchio sul ponte.\n\nTeo urla il tuo nome. Dalla non si muove. Mako, qualche passo più in là, posa la tazza sul parapetto con la cura di chi non vuole sporcarsi.\n\nLa pioggia acida ti cola negli occhi, e per la prima volta da settimane smette di bruciare. Nessuno ricorderà il tuo nome. Il segnale non andrà mai in onda.` }
});

Object.assign(INTROS, {
i1: { t: "Tre settimane dopo", time: "22:00", loc: "Officina, Little Kabuki",
 txt: `Sono passate tre settimane dalla notte del Molo 9. Il deck di Teo è tornato a casa sua, i Claws non ti cercano più, e l'officina ha un banco nuovo.\n\nHai usato i soldi di Dalla per un cyberdeck da cinque slot, una armorjack più pesante e un chipware socket nuovo. Ti senti più forte. Più veloce, forse, ma non più tranquilla: la cartella cifrata con la tua firma è ancora lì, sul vecchio deck.\n\nStanotte l'hai finalmente decifrata.`, to: "c1" },
i2: { t: "Un nome in chiaro", time: "22:00", loc: "Officina, Little Kabuki",
 txt: `Il deck è tuo, e con lui un conto aperto. Mako ha saputo prima di sera che il tuo nome era nei log di Teo, e da allora ti manda un messaggio ogni due giorni: nessuna minaccia, solo una cortesia fredda.\n\nIn tre settimane hai investito tutto in te stessa: un nuovo deck, una armorjack più solida, un chipware socket. Ti senti più pronta. La paura è rimasta.\n\nStanotte hai finalmente decifrato la cartella «Nox» sul deck di Teo.`, to: "c1" },
i3: { t: "Il lavoro nuovo", time: "22:00", loc: "Officina, Little Kabuki",
 txt: `Per tre settimane hai lavorato per Mako Ibuki. Piccole intrusioni, qualche furto di dati, un paio di sere in cui hai chiuso gli occhi e hai fatto quello che serviva. In cambio, hai avuto un deck da cinque slot e un'armorjack nuova.\n\nMako non ha chiesto niente di Teo. Tu sì: nelle notti libere hai lavorato alla cartella cifrata che porta il tuo nome.\n\nStanotte l'hai aperta. E non l'hai detto a nessuno.`, to: "c1" },
i4: { t: "Senza il deck", time: "22:00", loc: "Officina, Little Kabuki",
 txt: `Il deck di Teo è andato all'asta senza di te. Sei rimasta con la tua pistola, una armorjack ammaccata e il ricordo dell'ultima voce di Dalla.\n\nHai ricostruito tutto da zero: un deck nuovo, più economico ma tuo, una armorjack migliore e il chipware socket che ti serviva. Tre settimane di lavoro duro e di silenzi.\n\nIeri è arrivato un messaggio anonimo con un solo allegato. Stanotte sei riuscita ad aprirlo: è la voce di Teo.`, to: "c1" }
});

START.push(
 { t: "Alba su Night City", sub: "Finale ideale del Capitolo 1. Ripartiamo da zero Acid Rain.", intro: "i1", acid: 0 },
 { t: "Il deck è tuo, ma non è pulito", sub: "Hai il deck, ma il tuo nome è in chiaro. Parti al 10%.", intro: "i2", acid: 10 },
 { t: "Il debito con Mako", sub: "Lavori per Mako Ibuki. Parti al 10%.", intro: "i3", acid: 10 },
 { t: "A mani vuote", sub: "Hai perso il deck e il lavoro. Parti al 15%.", intro: "i4", acid: 15 }
);

CHAR = {
 name: "Nox", intro: "Netrunner. Tre settimane di allenamento e di lavori hanno migliorato le sue stat. In verde sono quelle cresciute dal Capitolo 1.",
 stats: [["INT", 8], ["REF", 7], ["DEX", 7], ["TECH", 7], ["COOL", 6], ["WILL", 7], ["LUCK", 6], ["MOVE", 5], ["BODY", 4], ["EMP", 5]],
 up: ["INT", "REF", "TECH", "WILL", "LUCK"],
 skills: [["Interface", 5, true], ["Stealth", 6, true], ["Electronics/Security Tech", 6, true], ["Evasion", 5, true], ["Handgun", 3, false], ["Perception", 3, false], ["Cryptography", 3, true], ["Streetwise", 3, false], ["Basic Tech", 3, false]],
 cyberware: ["Neural Link", "Interface Plugs", "Chipware Socket (nuovo)"],
 gear: ["Cyberdeck a 5 slot (nuovo)", "Armorjack Medium SP 12 (nuova)", "Medium Pistol silenziata", "Agent", "Circa 640 eddies"]
};

TYPHOON = `Il cielo sopra Japantown diventa verde, poi nero. Il vento strappa i teloni del mercato e li spedisce per aria come uccelli ciechi. Le sirene d'allerta coprono ogni altra voce, e la pioggia acida scende ormai in lenzuoli che sciolgono le insegne.\n\nNon c'è più tempo per Teo, per Dalla, per Sable Ridge. Devi lasciare l'avventura e metterti in salvo, adesso, prima che la città ti inghiotta.`;
