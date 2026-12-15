// Tredici scene aggiuntive sul percorso principale: il capitolo passa da 16 a 29 scene giocate (percorso ideale).
Object.assign(SCENES, {
p1: { t: "La discesa nel vicolo", time: "02:12", loc: "Vicolo dietro l'officina",
 txt: `La scala di ferro è viscida di pioggia acida e vibra a ogni passo. Sotto di te, nel vicolo, una moto è parcheggiata di traverso con il motore ancora caldo. Dall'officina arrivano colpi, poi un vetro che cade: stanno già cercando dentro.\n\nL'ultimo tratto della scala è staccato dal muro e cede se lo carichi male. Un errore adesso fa più rumore di tre pistole.`,
 ch: [["Scendi lungo il bordo, dove la scala è ancorata al muro", "s2", 0, "Tieni il peso sul montante. La scala non emette un suono e i piedi toccano l'asfalto senza far rumore."],
      ["Salta l'ultimo tratto sulla moto parcheggiata", "s2", 5, "Atterri sul sellino e il parafango rimbomba come un tamburo. Qualcuno, dall'officina, urla di fermarsi."],
      ["Scendi in fretta e affronta chi ti ha sentito", "d4", 5, "Un Claw si affaccia dalla finestra con la pistola già alzata. Non c'è più tempo per la discrezione."],
      ["Aspetta sul pianerottolo che il rumore si calmi", "p1", 5, "Ti schiacci contro il muro. Sotto, i passi girano attorno alla moto e il tempo scorre."]],
 cs: ["L'ultimo tratto si abbassa da solo, con un meccanismo che non ricordavi: la scala ti deposita nel vicolo senza un rumore.", "s2", -15],
 cf: ["Un piolo cede. Cadi per due metri e il palmo si sbuccia contro la ringhiera.", "d4", 10] },

p2: { t: "Il noodle bar chiuso", time: "02:22", loc: "Retro del noodle bar, Little Kabuki",
 txt: `Il retro del noodle bar è un cortile minuscolo con bidoni, casse di bottiglie e una griglia da cui esce vapore caldo. Una lampadina gialla illumina un cartello scrostato: SOLO PERSONALE. La porta di servizio è socchiusa e dentro, tra i fornelli spenti, una donna anziana sta lavando una pentola. Ha alzato gli occhi su di te. Non grida.\n\nDietro di te, nel vicolo, i passi si avvicinano. Davanti hai la scorciatoia verso via Kabuki, ma passa attraverso la cucina.`,
 ch: [["Chiedi alla cuoca di lasciarti passare dalla cucina", "m1", 0, "La cuoca fa un cenno verso la porta sul davanti. «Dieci secondi,» dice. «Poi non ti ho visto mai.» Esci in via Kabuki con l'odore di brodo addosso."],
      ["Offri cinquanta eddies per il disturbo", "m1", 5, "Lei non prende i soldi, ma li guarda. «Per il tè,» dice, e li infila in tasca. Ti lascia passare con uno sguardo che pesa."],
      ["Salta il muretto e corri nella strada", "d4", 5, "Scavalchi il muretto e atterri in mezzo alla strada, sotto un neon rosso. Una raffica ti passa a un palmo dalla testa."],
      ["Nasconditi dietro i bidoni e aspetta", "p2", 5, "Trattieni il respiro. I passi si fermano a un metro dai bidoni e una torcia taglia il cortile."]],
 cs: ["La cuoca apre senza una parola la porta del frigorifero: dietro c'è una porticina che dà direttamente su via Kabuki. Nessuno ti vedrà uscire.", "m1", -15],
 cf: ["Un bidone rotola sul selciato con un clangore. Una torcia si accende in fondo al vicolo.", "d4", 10] },

p3: { t: "La chiamata di Rina", time: "02:33", loc: "Ingresso della metro, Little Kabuki",
 txt: `L'ingresso della metro è una bocca di cemento con scale unte e un tornello che brilla di rosso. Mentre cerchi il credito, l'Agent vibra: Rina. La voce è tesa, bassa, di chi parla da un posto dove non dovrebbe.\n\n«Nox, ascoltami. Quel deck non è solo roba di Teo. Dentro c'è un file con i nomi di chi lo ha pagato. Se finisce a Mako, Teo non è più al sicuro. Se finisce a te, forse sì.»\n\nDietro di lei si sente una porta che sbatte. Poi la linea cade.`,
 ch: [["Richiama Rina per capire di che file parla", "s4", 0, "Squilla a vuoto, ma un messaggio arriva dopo pochi secondi: «Cerca il file con le firme.» Poi più nulla."],
      ["Salva la chiamata e scendi in metro senza rispondere", "s4", 5, "Archivi la chiamata. Le scale scivolano sotto i piedi: hai perso un minuto, ma ora hai una prova da riascoltare con calma."],
      ["Rintraccia l'origine della chiamata con il deck", "d4", 5, "Il deck trova la fonte in pochi secondi, ma il tuo segnale ha acceso un'insegna: due moto svoltano all'angolo."],
      ["Resta all'imbocco a riascoltare il messaggio", "p3", 5, "Lo riascolti tre volte. Più lo ascolti, meno ti sembra una richiesta e più ti sembra un avvertimento."]],
 cs: ["Rina richiama: ha messo un falso segnale a Watson. Per qualche minuto i Claws guarderanno altrove.", "s4", -15],
 cf: ["La chiamata ha lasciato una traccia: le moto in fondo alla via si girano verso di te.", "d4", 10] },

p4: { t: "Fermata Watson", time: "02:46", loc: "Metro, fermata Watson",
 txt: `Il convoglio frena con uno stridio e le porte si aprono su una banchina quasi vuota. Un neon è morto da mesi, un altro sfarfalla. Sul muro, tra un graffito dei Tyger Claws e una pubblicità sbiadita, una telecamera ti segue con un occhio rosso.\n\nUn controllore con un tablet è fermo vicino all'uscita e scansiona i biglietti di chi sale. Il suo sguardo si ferma su di te un secondo di troppo.\n\nIl deck, nella tracolla, pesa come una prova.`,
 ch: [["Mostra il credito e passa con passo tranquillo", "s5", 0, "Il tablet suona. Il controllore annuisce, già distratto da un altro viaggiatore. Sei fuori dalla stazione."],
      ["Hackera il tablet del controllore mentre passi", "s5", -5, "Il tablet registra un biglietto valido a un nome inventato. Il controllore ti restituisce lo sguardo, annoiato."],
      ["Attraversa i binari e scendi dall'altro lato", "d5", 5, "Attraversi i binari. Il nodo del porto si sveglia al tuo passaggio e ti segue come un'ombra."],
      ["Aspetta il treno successivo", "p4", 5, "Resti sulla banchina. Il controllore non ti perde di vista e i minuti diventano lunghi."]],
 cs: ["Il controllore, senza alzare gli occhi, ti apre il tornello di servizio: «Passa, passa. Ho finito il turno.»", "s5", -15],
 cf: ["Il tablet emette un bip acuto. Il controllore alza gli occhi e la mano scende verso il fianco.", "d5", 10] },

p5: { t: "Il carro ponte", time: "02:57", loc: "Molo 9, Watson",
 txt: `Un carro ponte arrugginito pende sopra la banchina, con il gancio che dondola nel vento. Sotto, una fila di container è stata ammucchiata a formare un muro con una sola apertura. La pioggia ha lasciato pozzanghere azzurre dove l'olio si mescola all'acido.\n\nDa qui senti il ronzio dei fari e il cigolio del gancio. Se ti sposti a ovest, un container ha la porta socchiusa: dentro c'è abbastanza posto per nasconderti.`,
 ch: [["Sali su un container e conta i turni delle torce", "m2", 0, "Due torce, una ronda ogni otto minuti. Memorizzi il percorso e scendi senza un rumore."],
      ["Entra nel container socchiuso e aspetta la ronda", "m2", 5, "Dentro c'è odore di pesce e plastica bruciata. Ascolti passare i passi, e la pazienza si consuma."],
      ["Attraversa il muro di container di corsa", "d6", 5, "Corri tra i fusti e lo stridio dei container risponde. Una torcia gira di colpo verso di te."],
      ["Resta all'ombra del carro ponte a guardare", "p5", 5, "Guardi il gancio dondolare. Ogni minuto in più è un minuto in meno prima dell'asta."]],
 cs: ["Il gancio del carro ponte, mosso dal vento, copre il rumore dei tuoi passi: attraversi il tratto più esposto senza che nessuno si volti.", "m2", -15],
 cf: ["Un cavo si stacca dal carro ponte e batte sul container come una frustata. Un fascio di luce ti cerca.", "d6", 10] },

p6: { t: "La ronda", time: "03:10", loc: "Molo 9, retro del magazzino",
 txt: `Il piazzale è vuoto, ma tra due bidoni di nafta un Claw con la sigaretta tra le labbra fa avanti e indietro, dando le spalle alla porta. Ha il manganello elettrico appeso alla cintura e il tatuaggio di una tigre sul collo. Ogni tanto sbadiglia.\n\nIl cambio turno è vicino. Quando arriverà il collega ci saranno due paia d'occhi sul portone. Hai pochi minuti per arrivare sotto la tettoia.`,
 ch: [["Aspetta che si volti, poi corri sotto la tettoia", "s6", 0, "Conti fino a quattro. Lui si china ad accendersi una sigaretta e tu sei già al riparo, con il cuore in gola."],
      ["Lancia un sasso a destra per distrarlo", "s6", 5, "Il sasso rimbalza su un fusto. Lui si gira, impugna il manganello e va a controllare, borbottando."],
      ["Avvicinati per sorprenderlo alle spalle", "d6", 5, "Un passo di troppo. Lui si volta e il fascio della torcia ti prende in pieno."],
      ["Aspetta ancora nell'ombra", "p6", 5, "Resti dietro il bidone. Il Claw sbadiglia, guarda l'ora e ricomincia a camminare."]],
 cs: ["Il cambio turno arriva in anticipo: i due si fermano a parlare di calcio e voltano le spalle al portone. Hai il tempo di attraversare con calma.", "s6", -15],
 cf: ["Il suo Agent suona. Lui guarda in direzione del tuo nascondiglio.", "d7", 10] },

p7: { t: "Lo spogliatoio dei Claws", time: "03:19", loc: "Magazzino, Molo 9",
 txt: `Il portone si apre su una stanza stretta: panche, armadietti di lamiera, odore di sudore e di acido. Le giacche dei Claws sono appese a una fila di ganci, ciascuna con una tigre rossa cucita sulla schiena. Da qualche parte un rubinetto gocciola.\n\nIn fondo, un'altra porta dà sul corridoio di servizio. Se indossi una giacca, forse nessuno ti guarderà due volte. Ma gli armadietti sono chiusi con serrature a codice, e ogni rumore potrebbe svegliare chi dorme nella stanza accanto.`,
 ch: [["Indossa una giacca da Claw e passa dal corridoio", "s7", 0, "La giacca ti sta larga. Il cappuccio nasconde il viso. Nessuno ti guarda mentre cammini."],
      ["Cerca nell'armadietto un codice o una chiave", "s7", 5, "Il codice è scritto con il pennarello all'interno dell'anta: 4-2-0-9. Lo provi, ma ci metti un minuto di troppo."],
      ["Spegni la luce e ascolta cosa succede", "d8", 5, "Il buio ti ingoia, ma tra le panche una gamba urta il metallo. Un tonfo sordo attraversa il magazzino."],
      ["Aspetta che il rubinetto smetta di gocciolare", "p7", 5, "Non smette. Conti le gocce, e ogni goccia è un secondo che non hai."]],
 cs: ["Nell'armadietto vicino all'uscita trovi una radio dei Claws già accesa sul canale giusto. Ascolti la loro rotta e sai dove non andare.", "s7", -15],
 cf: ["Un armadietto si spalanca da solo e una torcia cade a terra rotolando. Un passo pesante si ferma.", "d8", 10] },

p8: { t: "Le voci dietro il vetro", time: "03:25", loc: "Magazzino, Molo 9",
 txt: `Sul fondo del corridoio, la porta a vetri smerigliati lascia filtrare una luce calda e il tintinnio di bicchieri. Sono compratori: un uomo con un cappotto, una donna con un bastone, un terzo che parla piano. Parlano dei lotti dell'asta come di merci. «Il lotto diciassette è un deck vecchio con un file molto interessante,» dice qualcuno.\n\nÈ il deck di Teo. Nessuno, dentro, sa che sei qui. Il vetro ti separa da loro di mezzo metro, e i tuoi passi nel corridoio sono già un rischio.`,
 ch: [["Resta immobile e ascolta il prezzo e i nomi", "m3", 0, "Memorizzi tre nomi e una cifra. Qualcuno ride, qualcuno batte un bicchiere sul tavolo. Poi si passa ad altri lotti."],
      ["Registra le voci con l'Agent", "m3", 5, "L'Agent registra tutto, ma il microfono vibra contro il vetro. Una voce si interrompe: «Che cos'è stato?»"],
      ["Bussa leggermente sul vetro e scappa", "d8", 5, "Il tuo gesto ha l'effetto di una detonazione: le voci si fermano e una sedia scricchiola."],
      ["Allontanati prima che qualcuno ti noti", "p8", 5, "Fai due passi indietro e il corridoio ti restituisce il silenzio. Ma ora non sai più cosa sta succedendo."]],
 cs: ["Dal vetro filtrano un nome e un numero di telefono: il lotto diciassette ha già un compratore, e sai dove trovarlo. Un'informazione utile, e gratuita.", "m3", -15],
 cf: ["La donna con il bastone si volta di scatto verso la porta a vetri. Un'ombra le attraversa lo sguardo.", "d8", 10] },

p9: { t: "Il lotto diciassette", time: "03:33", loc: "Magazzino, Molo 9",
 txt: `Tra le casse, su un banco da lavoro, un tablet è rimasto acceso. Mostra il catalogo dell'asta: foto, numeri, una descrizione secca per ogni lotto. Il diciassette è il deck di Teo, con una nota in rosso: «Contenuto sensibile. Non aprire.» Accanto, una cifra di partenza e un'ora: 05:30.\n\nRyo se n'è andato un momento dall'ufficio e la sua tazza fuma ancora sul davanzale. Hai pochi secondi per decidere se copiare il catalogo, cancellarlo o lasciarlo dov'è.`,
 ch: [["Copia il catalogo sul tuo deck e rimetti a posto il tablet", "s8", 0, "Il file passa in pochi secondi. Il tablet torna dov'era, con lo schermo ancora acceso."],
      ["Cancella il lotto diciassette dal catalogo", "s8", 5, "Il lotto sparisce. Un avviso lampeggia: «Errore di sincronizzazione.» Qualcuno lo noterà, prima o poi."],
      ["Prendi il tablet e portalo con te", "d9", 5, "Il tablet vibra tra le dita e fa un trillo. Il capo, dall'altra parte delle casse, alza la testa."],
      ["Resta a leggere il catalogo ancora un po'", "p9", 5, "Scorri i lotti uno per uno. Ogni numero è una vita venduta a metà prezzo, e il tempo se ne va."]],
 cs: ["Nel catalogo c'è un link alle immagini di sorveglianza: dalla tua stessa posizione vedi dove sono le telecamere cieche.", "s8", -15],
 cf: ["Il tablet si blocca con un suono acuto. Una luce rossa lampeggia sul pannello della cassaforte lontana.", "d9", 10] },

p10: { t: "Il filo teso", time: "03:40", loc: "Magazzino, Molo 9",
 txt: `Tra le casse e la cassaforte, a trenta centimetri da terra, brilla un filo sottile quasi invisibile. È collegato a un sensore sul muro e il sensore a una sirena. Non l'avevi visto prima perché la luce lo prendeva di taglio.\n\nUn Claw ha appena attraversato la stanza con le mani in tasca. Non l'ha toccato: ci è passato sopra con un passo largo, per abitudine. Se ne fossi certo potresti passare anche tu. Ma il magazzino è pieno di ombre che sembrano fili.`,
 ch: [["Scavalca il filo come ha fatto il Claw", "s9", 0, "Un passo largo, uno più corto. Sei dall'altra parte, con il cuore che batte come una trivella."],
      ["Taglia il filo con le cesoie e sistema il sensore", "s9", 5, "Il filo cede senza rumore. Il sensore lampeggia una volta e si calma, ma resta la sensazione di aver lasciato una traccia."],
      ["Spegni il sensore con il deck", "d9", 5, "Il deck interrompe il segnale. Il capo, al piano, si volta di scatto."],
      ["Aspetta e osserva un altro giro del Claw", "p10", 5, "Il Claw ripassa, stavolta più lentamente. Ma il tempo corre anche per te."]],
 cs: ["Il Claw si ferma, si china e riannoda il filo come un laccio di scarpa. Ha appena mostrato dove passare.", "s9", -15],
 cf: ["Il filo vibra sotto la suola. Il sensore sul muro lampeggia una volta e una voce chiede: «Chi c'è?»", "d9", 10] },

p11: { t: "La porta est", time: "04:00", loc: "Magazzino, porta est",
 txt: `Il buio è totale e puzza di fusibili bruciati. Dietro di te, torce in cerca e voci che si chiamano a gridi. Tasti il muro fino a trovare la barra della porta antincendio. I chiavistelli magnetici sono caduti con la corrente: la porta cede appena la spingi.\n\nOltre c'è il porto, la pioggia e un'ombra di container. Ma la barra, spinta, farà suonare un allarme a batteria. Devi decidere in fretta: aprire piano, forzare, o cercare un altro uscio.`,
 ch: [["Spingi la barra piano, un millimetro alla volta", "s11", 0, "Il metallo geme appena. La porta si apre su una striscia di pioggia e di aria salata."],
      ["Spingi forte e corri fuori", "s11", 5, "Un trillo breve parte dalla batteria della barra. Corri nella pioggia prima che qualcuno lo senta."],
      ["Torna indietro e cerca un'altra uscita", "d10", 5, "Torni nel buio, e il laser rosso di una pistola ti trova."],
      ["Aspetta che l'allarme residuo si spenga", "p11", 5, "Trattieni il respiro. Il trillo si affievolisce, ma le torce si avvicinano."]],
 cs: ["La porta si apre da sola a un tuo tocco: qualcuno l'ha lasciata sbloccata dall'esterno. Esci in un attimo, senza un rumore.", "s11", -15],
 cf: ["La barra batte contro il telaio e un allarme a batteria grida tre volte. Dietro di te una torcia si accende.", "d10", 10] },

p12: { t: "Tra le barche", time: "04:12", loc: "Banchina, Molo 9",
 txt: `La banchina è un lungo nastro di cemento bagnato, con barche da pesca legate a bitte arrugginite. L'acqua nera sciacqua contro le fiancate. Alle tue spalle il magazzino è un faro di luce gialla e di urla. Ti resta il tratto fino al neon della stazione, cento metri senza altro riparo che le barche.\n\nSu una di esse, un vecchio pescatore fuma sotto un telo cerato. Guarda te, guarda il deck, e non dice una parola.`,
 ch: [["Passa accanto alle barche con passo calmo", "m5", 0, "Il vecchio ti segue con lo sguardo fino alla curva. Poi riprende a fumare."],
      ["Chiedi al pescatore di nasconderti sotto il telo", "m5", 5, "Lui scrolla le spalle e solleva un angolo del telo. Sotto, puzza di pesce e di tabacco, ma i fari dei Claws ti passano sopra."],
      ["Corri dritto verso la stazione", "d11", 5, "Hai corso troppo allo scoperto. Un guardiano all'ingresso alza la testa."],
      ["Resta a guardare l'acqua e riprendi fiato", "p12", 5, "L'acqua nera ondeggia. Ogni respiro ti ricorda che l'allarme non si è spento."]],
 cs: ["Il pescatore indica con la brace una barca ormeggiata più avanti: dentro c'è un giubbotto impermeabile. Con quello addosso nessuno ti riconoscerà.", "m5", -15],
 cf: ["Una bitta ti prende alla caviglia. Cadi di lato e il deck batte contro il cemento con un rumore secco.", "d11", 10] },

p13: { t: "Il tabellone dei treni", time: "04:26", loc: "Stazione del Molo 9",
 txt: `Il tabellone sopra il binario mostra un solo treno: quattro minuti. Il neon della stazione tremola e sulle scale senti ancora i passi, ora più vicini. Un'auto nera ha appena spento i fari nel piazzale: non vedi chi c'è dentro.\n\nIl deck pesa nella tracolla. Se dentro ci sono i log di Teo, vuoi cancellarli? Se li cancelli, forse lo salvi, ma perdi la ragione per cui sei qui.`,
 ch: [["Controlla le uscite e tieni il deck stretto", "s12", 0, "Studi i due pilastri, la scala, il tunnel. Quando i passi si fermano, hai già deciso."],
      ["Apri il deck e guarda cosa contiene", "s12", 5, "Il file si apre in un lampo: la lista di nomi che Rina temeva. Hai guardato troppo a lungo."],
      ["Scendi nel tunnel e cerca un'altra uscita", "d11", 5, "Nel tunnel il rumore dei passi ti segue. Il guardiano con l'ombrello grida qualcosa."],
      ["Aspetta il treno con calma", "p13", 5, "I minuti sul tabellone scendono a uno. Anche i passi sulle scale."]],
 cs: ["Il treno entra in stazione con un minuto di anticipo. Le porte si aprono, nessuno scende. Hai davanti una via d'uscita pulita.", "s12", -15],
 cf: ["Il tabellone si spegne di colpo. Nel buio, una voce ripete il tuo nome.", "d11", 10] }
});
(function () {
  // [scena di arrivo originale, scena nuova, scene di partenza i cui rami vengono deviati (null = tutte)]
  const rules = [["s2", "p1", ["s1", "d1", "d2"]], ["m1", "p2", ["s2"]], ["s4", "p3", ["m1"]], ["s5", "p4", ["s4", "d5"]], ["m2", "p5", null],
    ["s6", "p6", ["m2"]], ["s7", "p7", ["s6"]], ["m3", "p8", null], ["s8", "p9", ["m3"]], ["s9", "p10", null], ["s11", "p11", ["s10"]], ["m5", "p12", ["s11"]], ["s12", "p13", ["m5"]]];
  Object.keys(SCENES).forEach((id) => {
    if (/^p\d/.test(id)) return;
    const sc = SCENES[id];
    const fix = (e) => { for (const [from, to, src] of rules) if (e[1] === from && e[1] !== id && (!src || src.includes(id))) { e[1] = to; return; } };
    sc.ch.forEach(fix); fix(sc.cs); fix(sc.cf);
  });
})();
