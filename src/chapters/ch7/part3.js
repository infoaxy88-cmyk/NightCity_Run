Object.assign(ENDINGS, {
e1: { kind: "good", t: "La famiglia ritrovata", time: "04:30", loc: "Little Kabuki, all'alba",
 txt: `Mako lascia il teatro con le mani vuote e la sua rete in frantumi: la registrazione di Rina, con il suo nome e le sue prove, sta già girando tra i fixer di Watson. Per un po', nessuno si fiderà di lui.\n\nRina, Teo e tu uscite dal Teatro Hanami alle prime luci. Nessuno parla. Teo ti porge il registratore. Rina, la sorella di Teo, ti prende la mano e non la molla.\n\nIn fondo al nastro, dopo l'ultima frase di Mira, c'è un secondo timestamp: una data che non torna. Non sette anni fa. Tre mesi fa.\n\nIl settimo capitolo è chiuso. L'ottavo comincia da una domanda: chi ha parlato in quel nastro?` },
e2: { kind: "mid", t: "Il prezzo di Rina", time: "03:40", loc: "Teatro Hanami",
 txt: `Mako porta via Rina con una gentilezza che sa di condanna. Lei non ti guarda, non chiede aiuto. Teo urla, ma due Claws lo trattengono per le braccia.\n\nHai la tua libertà e la chiave dell'archivio. Hai anche una nuova ombra, che ti segue lungo il corridoio come una colpa.` },
e3: { kind: "mid", t: "La chiave di Mako", time: "03:50", loc: "Teatro Hanami",
 txt: `La chiave passa di mano come una moneta. Mako sorride, Teo respira. Rina ti guarda con un misto di sollievo e di dolore.\n\nL'archivio di Mira è nelle mani di un fixer che non ha mai dimenticato un debito. Non sai che cosa ne farà. Sai solo che per ora, a Teo, nessuno farà del male.` },
e4: { kind: "mid", t: "Il silenzio del teatro", time: "03:30", loc: "Little Kabuki",
 txt: `Esci dal teatro senza voltarti. Le luci delle moto dei Claws ti sfiorano, ma nessuno si muove. Qualcuno, alle tue spalle, pronuncia il tuo nome. Non rispondi.\n\nIl registratore resta nella tua tasca, ancora acceso. La voce di Mira continua a parlare piano, in una stanza vuota, finché le batterie non si spengono.` },
e5: { kind: "bad", t: "Flatline sul palcoscenico", time: "01:25", loc: "Palcoscenico, Teatro Hanami",
 txt: `Il colpo ti prende al petto, e il palco ti sembra la cosa più vicina al cielo. Il sipario, a brandelli, ti oscilla sopra la testa come l'ultima scenografia.\n\nTeo urla il tuo nome. Rina ti stringe la mano e non la molla. Mako, per un attimo, abbassa la tazza.\n\nNessuno ricorderà la tua ultima battuta.` }
});

Object.assign(INTROS, {
i1: { t: "Dietro il sipario rosso", time: "20:00", loc: "Officina, Little Kabuki",
 txt: `La confessione di Kessler ha aperto le porte di tre tribunali. Teo dorme finalmente, e Rina non risponde alle chiamate da giorni.\n\nA te resta il messaggio di Mira, la sua voce nel disco. «Non cercarmi,» dice. «Cerca chi aveva più da perdere di tutti.» E una frase che non capivi: «Dietro il sipario rosso.»\n\nStanotte l'hai capita. Il Teatro Hanami, a dieci minuti dall'officina.`, to: "c1" },
i2: { t: "Il peso del conto", time: "20:00", loc: "Officina, Little Kabuki",
 txt: `Kessler è morto, e la città ha dimenticato in una settimana. Tu no. Nel disco che hai portato via c'è una cartella senza nome e una voce di donna: Mira.\n\n«Non cercarmi,» dice. «Cerca chi aveva più da perdere di tutti.» E poi: «Dietro il sipario rosso.»\n\nStanotte l'hai capita. Il Teatro Hanami, a dieci minuti dall'officina.`, to: "c1" },
i3: { t: "Una copia nascosta", time: "20:00", loc: "Officina, Little Kabuki",
 txt: `Hai venduto le prove e il tuo conto è pieno. Ma prima di consegnare il disco hai copiato un file nascosto, e lo ascolti ogni sera: la voce di Mira.\n\n«Non cercarmi,» dice. «Cerca chi aveva più da perdere di tutti.» E: «Dietro il sipario rosso.»\n\nStanotte l'hai capita. Il Teatro Hanami, a dieci minuti dall'officina.`, to: "c1" },
i4: { t: "Il messaggio di Teo", time: "20:00", loc: "Officina, Little Kabuki",
 txt: `Hai gettato il disco ai piedi di Kessler, ma Teo ne aveva una copia. Te l'ha mandata con un solo messaggio: «Ascoltala.»\n\nÈ la voce di Mira: «Non cercarmi. Cerca chi aveva più da perdere di tutti.» E: «Dietro il sipario rosso.»\n\nStanotte l'hai capita. Il Teatro Hanami, a dieci minuti dall'officina.`, to: "c1" }
});

START.push(
 { t: "La verità di Kessler", sub: "Finale ideale del Capitolo 6. Parti da zero Acid Rain.", intro: "i1", acid: 0 },
 { t: "Il conto saldato", sub: "Hai ucciso Kessler. Parti al 10%.", intro: "i2", acid: 10 },
 { t: "Il prezzo delle prove", sub: "Hai venduto le prove. Parti al 10%.", intro: "i3", acid: 10 },
 { t: "Il disco gettato", sub: "Hai lasciato le prove a Kessler. Parti al 15%.", intro: "i4", acid: 15 }
);

TYPHOON = `Il cielo sopra Little Kabuki diventa verde, poi nero. Le insegne dei teatri si staccano e vanno a sbattere contro le facciate, l'acqua corrode i pali dei lampioni e le sirene d'allerta coprono ogni altra voce.\n\nNon c'è più tempo per Rina, per Mako, per Mira. Devi lasciare l'avventura e metterti in salvo, adesso, prima che il quartiere ti inghiotta.`;
