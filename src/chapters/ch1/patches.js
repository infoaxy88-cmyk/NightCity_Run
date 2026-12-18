/* Continuity patches: scenes must make sense whichever way the player arrives. */
const P = (id, f) => f(SCENES[id] || ENDINGS[id]);
P("s2", (s) => { s.txt = s.txt.replace("Tocchi l'asfalto senza un suono. Dietro il muro", "Sei nel vicolo dietro l'officina. Dietro il muro"); });
P("s5", (s) => {
  s.txt = `L'odore del porto è di salsedine, nafta e pesce marcio. Alla stazione un cartello graffitato dei Tyger Claws segna il territorio e un guardiano annoiato fuma al tornello, il telefono in mano. Non alza gli occhi.\n\nTra i container vedi il profilo del magazzino a trecento metri: un parallelepipedo di lamiera con una luce gialla sul portone principale. Una gru arrugginita cigola nel vento, un cane randagio rovista tra i rifiuti.\n\nPuoi avvicinarti con calma, studiare il perimetro, oppure andare dritto al portone. Qualche sentinella potrebbe già essere in attesa.`;
});
P("s6", (s) => {
  s.txt = `Il portone posteriore è una lastra d'acciaio con una tettoia, un bidone dell'olio e un lucchetto elettronico che lampeggia verde. Sopra l'architrave una telecamera gira nel suo ciclo di venti secondi: un loop, o una finestra di pochi secondi, decide se ti vedranno.\n\nUn uomo massiccio con giacca di pelle e manganello elettrico gira il perimetro con una torcia. Da dentro arrivano voci. Alle 05:30 parte l'asta.\n\nUn solo errore e il sistema ti vedrebbe arrivare.`;
  s.ch[0][0] = "Prendi di mira la telecamera con un loop e forza la serratura in silenzio";
  s.ch[1][0] = "Forza la serratura con il cacciavite, senza loop, e fai in fretta";
});
P("d6", (s) => {
  s.txt = `Il fascio di una torcia ti inchioda in pieno petto, un bianco crudo che ti fa lacrimare.\n\n"Ehi! Chi sei, gonk? Fermo lì!"\n\nÈ un Tyger Claw sulla trentina, spalle larghe, una tigre tatuata che sale dal collo alla mascella. Ha una mano sulla pistola e l'altra sulla radio. Non ha ancora dato l'allarme: vuole prima capire se sei un ragazzino qualunque o una minaccia. Ma il pollice è sul tasto.\n\nSei a pochi metri da lui, tra due pile di container, con il deck alla cintura.`;
  s.ch[3][0] = "Scappa tra i container";
});
P("s7", (s) => { s.ch[0][0] = "Resta basso tra le casse e studia le telecamere dalla rete"; });
P("d8", (s) => {
  s.t = "Rumore sbagliato";
  s.txt = `Un rumore sbagliato rompe il silenzio: una grata che geme sotto un peso, una cassa che scivola, qualcosa di metallico che rotola sul cemento. Si spande nel magazzino come una nota storta.\n\nI passi del capo si fermano. Attraverso la porta a vetri la risata si spegne a metà. In cima alla scala una sedia scricchiola: Ryo ha tolto i piedi dalla scrivania.\n\n"Ehi," dice una voce calma, quasi gentile. Il cromo tintinna mentre si volta. "Chi c'è?"\n\nNon ti ha ancora visto. Hai un uomo sotto e uno sopra.`;
  s.ch[0][0] = "Nasconditi tra le casse, al buio";
  s.ch[1][0] = "Bluffa con la voce, fingendoti uno dei Claws";
  s.cs[0] = "Il rumore si ripete, ma Ryo, sopra, pensa a un tubo che si dilata col freddo. Si risiede. Nessuno guarda in basso.";
});
P("s8", (s) => {
  s.txt = `Sei nascosto tra le casse del magazzino. Ryo, nell'ufficio rialzato, guarda i monitor delle telecamere. Il capo con il braccio cromato cammina intorno alla cassaforte portatile, con la mano buona sulla fondina e il cromo che ronza piano. Quel braccio ha un attuatore con interfaccia wireless: dal palmare del capo, se riesci ad agganciarlo, puoi tentare un salto fino al blocco servo.\n\nTra te e la cassaforte ci sono dodici metri e una pila di casse. Il pannello biometrico lampeggia ambra.\n\nL'asta è alle 05:30.`;
  s.ch[0][0] = "Congela il terminale di Ryo e blocca i servo del braccio del capo dalla rete";
});
P("d9", (s) => {
  s.txt = `Il capo ti vede all'ultimo. Si gira, la mano buona che va alla fondina, il cromo che si apre e si chiude con un ronzio. Ha il volto stravolto dalla rabbia e dalla sorpresa.\n\n"Tu... sei tu, il ragazzino della rete!"\n\nDietro di lui il pannello della cassaforte lampeggia ambra. Più in alto, nell'ufficio, Ryo grida il suo nome. Hai la pistola silenziata, il cyberdeck e una sola occasione.`;
  s.ch[1][0] = "Sfrutta la confusione e corri alla cassaforte";
});
P("s9", (s) => {
  s.txt = `Sei davanti alla cassaforte portatile. Il pannello biometrico lampeggia ambra: legge temperatura, polso e disegno delle vene di una mano viva, e rifiuta tutto il resto. Un trucco al firmware potrebbe ingannarlo; la forza bruta farebbe rumore.\n\nRina rete sai che il deck di Teo è là dentro, isolato, e che accanto c'è una busta con il logo di Mako e un rotolo di eddies. Dal fondo del magazzino arrivano voci e stivali. Hai pochi secondi.`;
  s.ch[0][0] = "Inganna il sensore con un ritocco al firmware e prendi solo il deck";
  s.ch[1][0] = "Forza il pannello a mano con l'Electronics/Security Tech";
  s.ch[2][0] = "Strappa il coperchio e prendi solo il deck, senza troppa cura";
  s.ch[3][0] = "Apri e prendi anche la busta di Mako e gli eddies";
  s.cs[0] = "Il pannello legge una mano giusta, un polso che batte, le vene che combaciano. Si apre con un sospiro idraulico, senza un solo allarme: dentro, il deck di Teo, con il teschio sorridente e le iniziali T.K. incise a punta di cacciavite.";
  s.cf[0] = "Il sensore rifiuta e lampeggia rosso. Strappi il coperchio a forza: il deck è tuo, ma il rumore fa il resto, e un Claw ti punta la pistola alla schiena.";
});
P("s10", (s) => {
  s.txt = `Il magazzino è in allerta: voci, torce, il palmare del capo che trilla un conto alla rovescia di cui non conosci la lunghezza. Il quadro elettrico in fondo alla parete è l'unico modo di togliere agli altri la vista.\n\nIl sistema e il suo Wisp sono svegli e ti riconoscono. Le uscite sono due: il portone principale e una porta antincendio sul lato est, con chiavistelli magnetici che, se la corrente cade, cedono.`;
  s.ch[0][0] = "Sovraccarica il quadro e scivola nel buio verso la porta antincendio";
});
P("s11", (s) => { s.txt = s.txt.replace("Spingi la barra antipanico e ti lasci inghiottire dalla foschia.", "Sei fuori dal magazzino, nella foschia."); });
P("s12", (s) => { s.ch[0][0] = "Cancella i log di Teo dal deck e salta sul treno prima che arrivino"; });
P("e3", (s) => { s.txt = s.txt.replace("L'asta parte senza di te. Il deck è tornato nella cassaforte. E tu hai un lavoro nuovo, che non hai scelto.", "Il deck di Teo finisce sulla scrivania di Mako, accanto alla tazza. Prima di consegnarlo hai copiato di nascosto la cartella cifrata con il tuo nome. L'asta salta, e tu hai un lavoro nuovo, che non hai scelto."); });
P("e5", (s) => { s.txt = s.txt.replace("Il deck di Teo resta accanto a te, con il suo adesivo di teschio sorridente. Qualcuno lo raccoglierà. Nessuno ricorderà il tuo nome.", "Il deck di Teo andrà all'asta senza di te. Nessuno ricorderà il tuo nome."); });
