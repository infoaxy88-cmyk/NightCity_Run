// Quattordici scene aggiuntive sul percorso principale: il capitolo passa da 15 a 29 scene giocate (percorso ideale).
Object.assign(SCENES, {
q1: { t: "Il tram notturno", time: "22:35", loc: "Tram notturno, verso Japantown",
 txt: `Il tram scivola tra i neon di Little Kabuki con un lamento di ferro bagnato. Sui sedili ci sono pochi passeggeri: un ragazzo con un tatuaggio sul volto, una donna che dorme contro il finestrino, un vecchio con una busta di plastica. Sul tabellone pubblicitario, il logo di Sable Ridge Biotech: «Dimenticare fa bene».\n\nLa chiave di Teo ti brucia in tasca. Il messaggio dice di non fidarti di nessuno, e in un vagone vuoto ogni sguardo sembra un controllo.`,
 ch: [["Tieni la chiave in tasca e guarda fuori dal finestrino", "c2", 0, "Il tram scivola tra i neon. Nessuno ti guarda due volte e scendi alla fermata giusta con il battito regolare."],
      ["Cambia posto e osserva chi ti segue", "c2", 5, "Cambi vagone due volte. Nessuno ti segue, ma il tempo che hai perso ti pesa addosso."],
      ["Riascolta il messaggio di Teo sul deck", "d2", 5, "Il deck si illumina sul tuo ginocchio. Fuori, un drone con un'elica piegata sul ventre si allinea al tram."],
      ["Resta seduta e lascia passare una fermata", "q1", 5, "Lasci passare una fermata. Il tram riparte, e la strada davanti a te non diventa più facile."]],
 cs: ["Il conducente ti lancia un'occhiata nello specchietto e ferma il tram proprio davanti all'ingresso del mercato, saltando due fermate.", "c2", -15],
 cf: ["Il tram frena di colpo. Un drone con un'elica piegata sul ventre lo sorvola e la sua luce rossa ti trova.", "d2", 10] },

q2: { t: "Il cappotto grigio", time: "23:00", loc: "Mercato Notturno, Japantown",
 txt: `A un banco di noodle ti siedi per guardare la folla senza dare nell'occhio. Accanto a te, a un metro, si siede la donna con il cappotto grigio. Ordina due porzioni, ne spinge una verso di te e non ti guarda.\n\n«Non ti voglio male,» dice a bassa voce, mescolando il brodo. «Voglio solo sapere quanti sono quelli che ti seguono. Perché sono più di quelli che pensi.»\n\nIl vapore sale tra voi. Hai due scelte: fidarti di una sconosciuta o ignorarla.`,
 ch: [["Ascolta la donna senza rivelare niente", "m1", 0, "Lei parla senza guardarti: «Non fidarti del mercato. Ha più occhi che bancarelle.» Si alza, lascia i soldi e sparisce tra le tende."],
      ["Offrile una mano in cambio di un'informazione", "m1", 5, "«Una mano? No. Ma ti dico una cosa: il tuo amico alla bancarella 41 ha già ricevuto visite.» Il suo tè si fredda."],
      ["Controlla chi altro è seduto al banco", "d3", 5, "Un ragazzo con una felpa gialla ti sfiora la tasca mentre ti volti. Le sue dita sono troppo veloci per essere un caso."],
      ["Fingi di mangiare e aspetta che se ne vada", "q2", 5, "Il brodo si raffredda. La donna non se ne va, e i minuti passano uno dopo l'altro."]],
 cs: ["La donna ti passa un biglietto sotto la ciotola: l'orario del cambio turno dei controlli. Sai quando passare.", "m1", -15],
 cf: ["Il brodo ti cade sulla manica. La donna in grigio si volta, e con lei due teste in fondo al banco.", "d5", 10] },

q3: { t: "Sotto le tende", time: "23:10", loc: "Mercato Notturno, Japantown",
 txt: `Tra i venditori di cavi e la bancarella 41 il mercato diventa un cunicolo di teloni. Cavi pendono all'altezza del viso, l'acqua acida cola da ogni piega. Per qualche metro non vedi né davanti né dietro: solo lampade rosse e ombre.\n\nUna bambina, seduta su una cassa, vende batterie di seconda mano. «Tre eddies,» dice. «E ti dico chi ti sta seguendo.»`,
 ch: [["Compra una batteria e chiedile chi ti segue", "c3", 0, "La bambina conta le monete con la serietà di un banchiere. «Un uomo con la cuffia. Ha già chiesto di te a tre banchi.» Poi torna alle sue batterie."],
      ["Passa oltre senza fermarti", "c3", 5, "Ti infili tra due teloni. Le gocce ti colpiscono la nuca e dietro di te qualcuno rallenta quando rallenti tu."],
      ["Cerca l'uomo con la cuffia con il deck", "d3", 5, "Il deck lo trova subito: a venti metri, e ti ha già vista. Incrocia il tuo sguardo e sparisce nella folla."],
      ["Nasconditi sotto un telone e aspetta che passi", "q3", 5, "Resti immobile. Dei passi si fermano a pochi centimetri, poi riprendono. Il cuore ti batte forte."]],
 cs: ["La bambina ti indica una scorciatoia tra due casse che porta dritto alla bancarella 41, senza passare davanti a nessuno.", "c3", -15],
 cf: ["Un cavo ti si impiglia al collo e il telone cade. Per un secondo sei sotto le luci rosse di tutto il mercato.", "d5", 10] },

q4: { t: "Il retro di Sib", time: "23:28", loc: "Retro della bancarella 41, Japantown",
 txt: `Sib ti porta dietro il banco, in uno spazio largo quanto un armadio, dove tiene una cassa di cyberoptic e un vecchio lettore di chiavi. Inserisce il cristallo di Teo. Sullo schermo compaiono tre righe di testo e una mappa: un edificio nel Combat Zone, una croce verde, un nome. Haze.\n\n«È lì che l'ha nascosto,» dice. «Ma c'è un problema. Il lettore lascia una traccia nel NET. Se qualcuno la segue, arriva qui.»`,
 ch: [["Cancella la traccia dal lettore con il deck", "m2", 0, "Il deck ripulisce il log in pochi secondi. Sib ti guarda con il sollievo di chi smette di trattenere il respiro."],
      ["Memorizza la mappa e di' a Sib di sparire", "m2", 5, "Sib annuisce, chiude il banco in fretta e infila la cassa in una sacca. «Non mi cercare,» dice, «per un po'.»"],
      ["Chiedi a Sib di venire con te", "d4", 5, "Sib esita, poi scuote la testa. Le sue mani tremano. Fuori, qualcuno ha cominciato a battere sulle lamiere."],
      ["Ricontrolla la mappa prima di partire", "q4", 5, "La mappa ha più vicoli di quanti ne ricordavi. Ogni minuto che passa, il lettore lascia una traccia più chiara."]],
 cs: ["Il lettore stampa una copia della mappa con i percorsi sicuri tra Japantown e il Combat Zone, disegnati a mano da Teo.", "m2", -15],
 cf: ["Il lettore emette un trillo e lo schermo diventa rosso. Fuori, due voci chiamano «Sib!»", "d4", 10] },

q5: { t: "Il tassista abusivo", time: "23:38", loc: "Uscita nord del mercato, Japantown",
 txt: `Fuori dal mercato un taxi senza insegne è fermo con il motore acceso. Il tassista fuma con il finestrino abbassato e ti studia come studia i clienti: da cima a fondo, senza fretta.\n\n«Combat Zone,» dice prima ancora che tu parli. «Si vede dalla faccia. Per arrivare al confine ti servono dieci minuti e cinquanta eddies. A piedi ne servono venti e un po' di fortuna.»\n\nDa qualche parte, a due isolati, un furgone nero con i fari spenti non si è mosso da quando sei uscita.`,
 ch: [["Rifiuta e prosegui a piedi", "c4", 0, "Lui alza le spalle e accende un'altra sigaretta. «Allora il Combat Zone te lo godi tutto,» dice."],
      ["Paga e fatti portare fino al confine", "c4", 5, "Il taxi odora di tabacco e di plastica bruciata. Ti lascia a un isolato dal furgone nero. Il tassista non fa domande e non ti guarda."],
      ["Chiedigli cosa sa del confine e di chi lo controlla", "d6", 5, "«I Cani di Ferro chiedono pedaggio a chiunque,» dice. Poi, più piano: «A te chiederanno di più.»"],
      ["Contratta il prezzo ancora per qualche minuto", "q5", 5, "Lui ride e abbassa il prezzo di cinque eddies. Poi lo rialza, e il tempo se ne va."]],
 cs: ["Il tassista riconosce la chiave di Teo che spunta dalla tasca: «Teo mi ha salvato il figlio. Sali, non ti faccio pagare.» Ti lascia più vicina di quanto speravi.", "c4", -15],
 cf: ["Il taxi parte con un sobbalzo e un drone lo segue. «Problemi tuoi,» dice il tassista, e frena.", "d6", 10] },

q6: { t: "Il quartiere spento", time: "00:00", loc: "Strada verso il Combat Zone",
 txt: `Più ti allontani da Japantown, meno neon restano. Le serrande sono abbassate, i lampioni funzionano a intermittenza e sui muri compaiono scritte in vernice rossa: CANI DI FERRO, 200 M. Il deck ti avverte che le telecamere sono finite.\n\nDavanti a te un uomo dorme su un cartone, con un cartello scritto a mano: «NON SVEGLIARMI». Dietro di lui il vicolo si divide: una strada illuminata e una nel buio.`,
 ch: [["Prendi la strada illuminata, restando sul lato delle ombre", "c5", 0, "La luce ti taglia a metà, ma nessuno guarda dalla finestra. Dopo duecento metri ritrovi il silenzio."],
      ["Prendi la strada buia e usa il deck per guidarti", "c5", 5, "Il deck traccia un percorso a infrarossi. Inciampi due volte su cavi che non vedi."],
      ["Sveglia l'uomo e chiedigli del confine", "d6", 5, "Si sveglia con un ringhio e fischia: due ombre si staccano dal buio. «Pedaggio,» dice una voce."],
      ["Aspetta qualche minuto e ascolta", "q6", 5, "Ascolti. Un fruscio, un respiro, il gocciolare della pioggia acida. Non è silenzio, è attesa."]],
 cs: ["L'uomo sul cartone apre un occhio, ti fa un cenno e indica la strada giusta: «Ti ho vista arrivare. Vai, e non dire a nessuno che ero qui.»", "c5", -15],
 cf: ["Un lampione esplode sopra di te. Nel buio, il fuoco di un bidone svela cinque sagome.", "d6", 10] },

q7: { t: "Il citofono", time: "00:23", loc: "Combat Zone, clinica di Haze",
 txt: `Bussi tre volte alla porta con la croce verde. Nessuno risponde. Poi un citofono arrugginito accanto allo stipite crepita: «La clinica è chiusa,» dice una voce di donna. «Se hai un'emergenza, aspetta al bar dell'angolo. Ti vengono a prendere.»\n\nLa lente rotta della telecamera si muove di un millimetro. Qualcuno, dall'altra parte, ti sta guardando.`,
 ch: [["Ringrazia e va al bar dell'angolo", "m3", 0, "Il citofono si spegne con un clic. Dietro di te, la strada vuota ti accompagna fino a un'insegna al neon blu."],
      ["Insisti mostrando la chiave alla telecamera", "m3", 5, "«Mostrami la chiave,» dice la voce. Lo fai. Dopo qualche secondo: «Aspetta al bar. Ti vengono a prendere.»"],
      ["Hackera il citofono e apri la porta", "d7", 5, "La serratura scatta, ma dietro la porta un fucile a pompa ti accoglie. «Chi sei?» ringhia qualcuno."],
      ["Aspetta davanti alla porta", "q7", 5, "Aspetti. Il citofono non risponde più, ma l'occhio della telecamera non ti perde di vista."]],
 cs: ["Il citofono si spegne e la porta si apre di due dita: qualcuno, dentro, ti ha riconosciuta dalla chiave. Passi senza dover aspettare nessun bar.", "c6", -15],
 cf: ["Il citofono emette un sibilo acuto. Dalla finestra sopra di te si apre una persiana: un fucile a pompa spunta tra le stecche.", "d7", 10] },

q8: { t: "Il cancello di lamiera", time: "00:40", loc: "Vicolo laterale, Combat Zone",
 txt: `L'uomo con la giacca da meccanico ti ha detto di aspettare. Dopo dieci minuti una ragazzina con un passamontagna ti sfiora la manica: «Haze ti aspetta. Seguimi e non rallentare.»\n\nTi conduce per un vicolo stretto, tra muri coperti di tag e scale antincendio ritorte. In fondo, un cancello di lamiera con una serratura nuova e una vecchia. «Tre colpi, poi due,» dice. «Se sbagli, il cancello ti mangia la mano.»`,
 ch: [["Bussa tre colpi, poi due", "c6", 0, "Il cancello scatta e si apre di una spanna. La ragazzina scompare senza un saluto."],
      ["Chiedi alla ragazzina chi sia Haze davvero", "c6", 5, "«Quello che ti cura se non hai soldi,» risponde. «E che ti uccide se gli menti.» Ti guarda un secondo di troppo."],
      ["Prova ad aprire la serratura con il deck", "d7", 5, "Il deck sente il meccanismo, ma la serratura vecchia è meccanica. Il cancello si spalanca da solo e una canna di fucile esce dal buio."],
      ["Aspetta che la ragazzina torni indietro", "q8", 5, "Lei non torna. Il vicolo si fa più stretto a ogni minuto, e la pioggia acida corrode il metallo."]],
 cs: ["La ragazzina ti passa una chiave d'ottone: «Per le emergenze.» Apri senza bussare. Haze ti aspetta e ti guarda stupito.", "c6", -15],
 cf: ["Il cancello vibra: qualcuno ha attivato una trappola elettrica. Una scossa ti attraversa il braccio.", "d7", 10] },

q9: { t: "La tenda di plastica", time: "01:08", loc: "Clinica di Haze, Combat Zone",
 txt: `La tenda di plastica è sporca di impronte. Dietro, il rumore del macchinario diventa un respiro lento, poi un monitor che scandisce battiti. Sul tavolino ci sono bende, siringhe monouso, una radio spenta e un dossier con una striscia di nastro rosso.\n\nHaze ti precede e abbassa la voce: «Non dire il suo nome. Le pareti hanno orecchie, qui.»`,
 ch: [["Ascolta Haze ed entra senza fare domande", "c7", 0, "Haze annuisce, solleva la tenda e ti lascia passare per prima. Il monitor smette di battere un attimo, poi riprende."],
      ["Chiedi a Haze cosa ha fatto a Teo", "c7", 5, "«Ho tolto quello che potevo. Il resto l'ha fatto lui, da solo.» Haze si strofina gli occhi."],
      ["Controlla il tavolino: siringhe e dossier", "d8", 5, "Sfiori un cavo scoperto. Una scintilla salta sul dossier e la plastica prende fuoco."],
      ["Aspetta fuori dalla tenda", "q9", 5, "Resti fuori. Il macchinario respira, Haze si agita, e ogni minuto è un rischio in più."]],
 cs: ["Dal fondo della stanza, Teo alza la mano: ti ha già vista. Haze tira la tenda e vi lascia soli, con il rumore del monitor.", "c7", -15],
 cf: ["Una siringa cade e rotola sul pavimento. Il monitor emette un bip acuto e nel corridoio una luce rossa pulsa.", "d8", 10] },

q10: { t: "Il chip Halcyon", time: "01:25", loc: "Clinica di Haze, Combat Zone",
 txt: `Haze appoggia il chip Halcyon su un lettore di fortuna e lo ingrandisce su un monitor a tubo catodico. Un reticolo di filamenti sottili attraversa il silicio, con una firma incisa a laser: «S.R.B.». Teo si china a guardare, poi sposta lo sguardo su di te.\n\n«Quel numero accanto alla firma è lo stesso che Rina ha sul badge,» dice. «Non l'ho mai detto a nessuno.»`,
 ch: [["Chiedi a Haze quanto tempo serve per copiare i dati", "m4", 0, "«Dieci minuti, forse quindici,» risponde Haze. «Ma se lo faccio, non esiste più un solo originale.»"],
      ["Chiedi a Teo cosa sa dei filamenti", "m4", 5, "Teo parla a bassa voce: i filamenti sono la parte che cancella i ricordi. «Non toccarli, Nox. Se si scaldano, non c'è modo di tornare.»"],
      ["Prova ad avviare il chip nel deck", "d8", 5, "Il chip si scalda di colpo. Un cortocircuito corre lungo la parete e il corridoio prende fuoco."],
      ["Resta a osservare il chip in silenzio", "q10", 5, "Il numero accanto alla firma è un nome mascherato. Più lo guardi, più il tempo corre."]],
 cs: ["Haze trova una seconda firma nascosta sotto il silicio: un percorso di accesso che solo chi ha progettato il chip può usare. Teo sorride per la prima volta.", "m4", -15],
 cf: ["Il lettore emette un ronzio. Sullo schermo compare una scritta: «ACCESSO NON AUTORIZZATO». Nel corridoio una sirena parte a basso volume.", "d8", 10] },

q11: { t: "Il silenzio prima del blitz", time: "01:38", loc: "Clinica di Haze, Combat Zone",
 txt: `Il tunnel è quasi pronto. Haze ha tolto l'ultimo pannello, Teo si è alzato e cammina appoggiato alla parete. L'aria cambia: il macchinario si zittisce da solo, una lampadina sfarfalla una sola volta.\n\nDall'alto, attutito, arriva un rumore che prima non c'era: il battito regolare di un rotore. «Non è il vento,» dice Teo. Haze spegne le luci. Hai pochi secondi.`,
 ch: [["Spegni il deck e resta in ascolto", "c8", 0, "Nel silenzio senti il rotore avvicinarsi, poi allontanarsi, poi tornare. Hai contato i secondi prima che arrivino."],
      ["Spingi Teo verso la botola", "c8", 5, "Teo protesta, ma obbedisce. Il rumore del rotore copre i vostri passi."],
      ["Sali sul tetto a guardare", "d8", 5, "Dal tetto vedi le corde calare lungo la facciata. Una luce ti trova, e il corridoio dietro di te prende fuoco."],
      ["Aspetta che Haze finisca", "q11", 5, "Haze lavora in silenzio. Il rotore sopra di voi si avvicina, e il tempo si accorcia."]],
 cs: ["Haze sfila da sotto il tavolo una cassa di fumogeni: sono tutto quello che serve per coprire la fuga.", "c8", -15],
 cf: ["Una lampadina esplode. Un fascio di luce passa attraverso la finestra e ti inquadra.", "d8", 10] },

q12: { t: "La botola", time: "01:55", loc: "Clinica di Haze, botola sul retro",
 txt: `Il pavimento vibra: la squadra ha già forzato la porta d'ingresso. Haze scosta l'armadio e solleva la botola con un grugnito: sotto, una scala stretta e un odore di fogna e ferro.\n\n«Prima Teo, poi tu,» dice. «Io chiudo da sopra.» Teo esita: la gamba non regge bene il peso. Le voci dietro la porta si fanno più vicine.`,
 ch: [["Aiuta Teo a scendere e segui subito", "c9", 0, "Lo sostieni per le spalle e scendi dopo di lui. Haze richiude la botola con un colpo secco."],
      ["Lancia un fumogeno nel corridoio e scendi", "c9", 5, "Il fumo copre il corridoio. Scendi tossendo, e dietro di te qualcuno impreca."],
      ["Resta di sopra e copri la fuga di Teo", "d8", 5, "Spari due colpi dalla porta. Una granata incendiaria risponde e il corridoio si riempie di fiamme."],
      ["Aspetta che Haze finisca di spostare l'armadio", "q12", 5, "L'armadio è pesante. Haze ansima, e la porta cede un po' di più a ogni colpo."]],
 cs: ["Haze ti passa un pugno di elettrodi: «Mettili sulla scala.» Quando i primi uomini la toccano, una scossa li respinge. Hai guadagnato un minuto.", "c9", -15],
 cf: ["La scala cede sotto Teo, che scivola di due pioli. Dietro di voi qualcuno spara.", "d8", 10] },

q13: { t: "Il collettore", time: "02:30", loc: "Tunnel di servizio, Combat Zone",
 txt: `L'acqua ti arriva alle ginocchia e ogni passo rimbomba. Teo si ferma, sfinito, appoggiato a un tubo. «Dammi un minuto.» Dietro di voi, sempre più lontano, il rumore dell'inseguimento si assottiglia.\n\nIn una nicchia del muro, un vecchio cartello: UFFICIO MANUTENZIONE. Una scatola dei fusibili ancora viva e un'uscita laterale chiusa da una grata.`,
 ch: [["Fai riposare Teo un minuto e ascolta il tunnel", "m5", 0, "Teo respira. Dopo un minuto riprende a camminare, più stabile. Il rumore degli inseguitori si è fermato."],
      ["Apri la grata e prosegui per l'uscita laterale", "m5", 5, "La grata cede con un cigolio. Oltre c'è un corridoio buio che puzza di fogna, ma sembra ancora più sicuro."],
      ["Torna indietro a vedere se vi seguono", "c9", 5, "Torni sui tuoi passi. Nell'acqua una torcia disegna un cerchio di luce a venti metri."],
      ["Aspetta con Teo nel buio", "q13", 5, "Restate fermi. Il tunnel respira e gocciola, e il tempo passa tra le tubature."]],
 cs: ["Nella scatola dei fusibili trovi una radio a pile. Teo la sintonizza: sente la squadra di Sable Ridge che si dirige nella direzione sbagliata.", "m5", -15],
 cf: ["Il piede ti scivola e Teo cade con te. Il rumore dell'acqua rimbomba lungo tutto il tunnel.", "c9", 10] },

q14: { t: "Le scale di servizio", time: "03:10", loc: "Sotto il Mercato, scale di servizio",
 txt: `Il tunnel sbuca in una cantina di cemento, con una scala di ferro che sale verso una botola. Da sopra filtrano il ronzio di un neon e il suono della pioggia. Teo si appoggia a te.\n\n«Dopo la botola c'è il mercato,» dice. «E sul ponte, Mako.» Hai la chiave in una tasca e il chip nell'altra. Qualunque cosa farai sul ponte, non potrai tornare indietro.`,
 ch: [["Sali per prima e controlla il mercato", "c10", 0, "Il mercato è vuoto. Solo la pioggia sulle tende. Fai cenno a Teo di salire."],
      ["Prepara il deck prima di salire", "c10", 5, "Colleghi il deck alla rete del ponte mentre sei ancora sotto. Il tempo scorre e Teo ti fissa."],
      ["Rispondi a Mako dal tunnel", "m5", 5, "Scrivi due righe. La risposta di Mako arriva subito: «Bene. Ti aspetto.»"],
      ["Aspetta che Teo riprenda fiato", "q14", 5, "Teo si siede su un gradino. Per un momento sembra più giovane, poi un'ombra gli attraversa il volto."]],
 cs: ["Sulla botola c'è una scritta a pennarello: «Il ponte è sorvegliato. Passa da sinistra.» Qualcuno, nel mercato, sta dalla tua parte.", "c10", -15],
 cf: ["La botola si blocca. Qualcuno, sopra, ci ha messo un peso. Una luce rossa lampeggia tra le fessure.", "m5", 10] }
});
(function () {
  // [scena di arrivo originale, scena nuova, scene di partenza i cui rami vengono deviati (null = tutte)]
  const rules = [["c2", "q1", null], ["m1", "q2", ["c2"]], ["c3", "q3", ["m1"]], ["m2", "q4", ["c3", "d4"]], ["c4", "q5", ["m2"]], ["c5", "q6", ["c4"]], ["m3", "q7", ["c5"]],
    ["c6", "q8", ["m3"]], ["c7", "q9", null], ["m4", "q10", ["c7"]], ["c8", "q11", ["m4"]], ["c9", "q12", ["c8"]], ["m5", "q13", ["c9"]], ["c10", "q14", ["m5"]]];
  Object.keys(SCENES).forEach((id) => {
    if (/^q\d/.test(id)) return;
    const sc = SCENES[id];
    const fix = (e) => { for (const [from, to, src] of rules) if (e[1] === from && e[1] !== id && (!src || src.includes(id))) { e[1] = to; return; } };
    sc.ch.forEach(fix); fix(sc.cs); fix(sc.cf);
  });
})();
