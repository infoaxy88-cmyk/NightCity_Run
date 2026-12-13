/* OUT[sceneId] = four outcome texts, in the same order as the four choices.
   Each one says what the chosen action actually does and sets up the next scene. */
const OUT = {};
OUT.s1 = [
 "Ti infili il deck sotto la giacca e scavalchi il davanzale mentre il chiavistello comincia a cedere. La pioggia ti schiaffeggia la faccia, la scala di ferro è marcia ma regge. Dietro di te la porta dell'officina scricchiola.",
 "«Un attimo, sono in mutande!» Tenerli a bada dura tre secondi: qualcuno ride, poi un calcio alla porta ti fa capire che hanno finito di aspettare. Il legno si piega e non hai fatto altro che perdere il vantaggio.",
 "Due colpi silenziati bucano il legno e dall'altra parte qualcuno grida: hai colpito qualcosa. La risposta è una spallata che strappa la porta dai cardini. Ora sanno che sei armato e sei in trappola.",
 "Spingi il banco contro l'uscio e ti colleghi alle moto per bloccarne l'avviamento. Il trucco funziona a metà: le moto restano ferme, ma i Claws si mettono a sfondare la porta a spallate."
];
OUT.d1 = [
 "Ti tuffi dalla finestra e atterri sulla scala con un colpo sordo. Scendi a due gradini alla volta con la schiena che brucia per un graffio di manganello. Dietro di te gli stivali riempiono l'officina, ma tu sei già nel vicolo.",
 "Il banco si rovescia con un fragore di schede e viti: il primo Claw cade tra i cavi, il secondo ci inciampa sopra. Ne approfitti per scavalcare la finestra e sparire nel vicolo.",
 "Il pugno non fa nulla: il Claw sorride e quello col manganello ti afferra per la giacca. Cadi di spalle e un primo sparo manca di poco la tua testa. Adesso è una sparatoria.",
 "Alzi le mani e lasci cadere la pistola. «Bravo ragazzo,» dice il primo. Il manganello ti spegne la luce per un istante, e quando la riaccendi sei in ginocchio con un Claw per lato."
];
OUT.d2 = [
 "Premi la mano sulla spalla e ti butti oltre il davanzale. Il dolore ti accompagna giù per la scala e nel vicolo, dove il sangue si mescola alla pioggia acida. Sei ferito, ma sei fuori.",
 "Dal deck apri il relè del trasformatore: un arco bianco divora il banco. Il Claw con la pistola si piega urlando, l'altro lascia cadere il manganello. Ti butti fuori prima che l'odore di bruciato ti raggiunga.",
 "Spari finché hai munizioni. L'armadio di ferro ti copre a metà, ma il numero conta: il Claw col manganello sbuca sul fianco e il ferro ti arriva sulla nuca.",
 "Ti abbassi dietro il banco e cambi il caricatore. Perdi secondi preziosi: la pioggia batte più forte sul tetto, il cielo sopra Little Kabuki si abbassa, e i Claws sono ancora lì."
];
OUT.s2 = [
 "Ti pieghi e strisci lungo il muro, tra le casse e un cartone bagnato, finché la luce del noodle bar ti copre le spalle. I passi dei Claws, alle tue spalle, sbagliano direzione. Raggiungi la scala della metro senza che nessuno ti veda.",
 "Attraversi il parcheggio, scivoli nell'utilitaria e tagli l'antifurto prima che la sirena parta. Il motore si accende, ma il rumore fa girare tre teste. Ti hanno visto.",
 "Sali la scala laterale con la pistola in mano. Il terzo uomo ti vede a metà rampa e alza la radio: nessuno scende piano da qui. Lo scontro si trasforma in una corsa per le strade.",
 "Ti appiattisci dietro un bidone mentre i Claws frugano il vicolo. Aspettare costa: la pioggia si fa più fitta, le voci più vicine, la tua copertura più sottile. Non hai guadagnato niente."
];
OUT.d3 = [
 "Colleghi il cavo e infili il link della visiera del tiratore. Un flash bianco gli esplode sulle retine e il laser impazzisce. Mentre urla, sgusci dalla portiera libera e sparisci tra le insegne.",
 "Spingi la portiera libera con la spalla e rotoli nell'ombra tra due negozi. I Claws sparano alla lamiera vuota mentre tu sei già lontano, con il cuore in gola.",
 "Rispondi dal finestrino rotto: due colpi silenziati, un goon ferito, e una raffica che trasforma l'abitacolo in un colabrodo. Ti butti fuori sanguinante dal lato libero, nel mezzo del fuoco incrociato.",
 "Resti sotto il cruscotto, con il vetro che ti piove sulla schiena. Il tempo scorre, le voci dei Claws si fanno vicine e il cielo di Little Kabuki vira al verde. Sei ancora incastrato."
];
OUT.d4 = [
 "Strisci nel vicolo di servizio, tra spazzatura bagnata e un condizionatore morto. Dietro di te le torce si perdono sulle vetrine. In fondo, la scala che scende alla metro.",
 "Dal deck spegni i lampioni uno dopo l'altro e la via si inghiotte nel buio. I Claws sparano alle ombre mentre tu ti dirigi, basso, verso la stazione.",
 "Lasci cadere la pistola e alzi le mani. «Mako ne sarà felice,» dice una voce. Qualcuno ti fa inginocchiare e ti lega i polsi.",
 "Vuoi chiudere il conto con tutti. I proiettili ti trovano la spalla, poi la gamba, e il pavimento bagnato ti viene incontro."
];
OUT.s4 = [
 "Il cavo si infila nelle plugs e il mondo si fa azzurro. Scansioni il perimetro: quattro Claws, la telecamera sul retro e la sua finestra morta di sei secondi. Prima di staccarti lasci un loop pronto, che si attiverà con un ping.",
 "Ti infili nei file dell'asta e leggi il tuo nome accanto a quello di Teo. Sei così assorbito che non vedi il watchdog che ti si avvicina alle spalle: il Wisp si sveglia.",
 "Ripassi il piano a occhi chiusi mentre il convoglio corre. Ogni fermata che passa è un minuto in meno prima dell'asta, e la pioggia fuori dai finestrini si fa più acida. Non hai fatto niente di utile.",
 "Dalla risponde al secondo squillo, con la voce rotta. Parla troppo e dice poco, e mentre ascolti, il tuo deck, ancora acceso, lascia un ping troppo rumoroso: un watchdog nel nodo del magazzino lo nota."
];
OUT.d5 = [
 "Stacchi il cavo e respiri. Il mal di testa passa in due fermate. Hai perso qualche minuto ma sei di nuovo lucido, e scendi alla stazione del Molo 9.",
 "Con un picco di carico falso saturi il watchdog, che si spegne in un fruscio di errori. Il Wisp torna docile e puoi staccarti senza aver lasciato tracce. Scendi alla stazione con la testa libera.",
 "Scendi alla stazione senza un piano, con il naso che sanguina e il deck stretto al fianco. Non hai né loop né mappa: dovrai improvvisare davanti al portone, e il cielo sopra il porto ha già un colore sbagliato.",
 "Insisti sui file di Teo. Il watchdog ti rimanda un'altra ondata di feedback e il sangue ti scende dal naso. Quando alzi lo sguardo, la metro è già a una fermata dalla tua."
];
OUT.s5 = [
 "Sali su un container basso e dalla cima osservi il retro del magazzino: il portone, la telecamera, il lucchetto e la sentinella col sigaro. Ora sai dove passare e quando.",
 "Attraversi lo spazio aperto a testa bassa. Il fascio di una torcia ti sfiora i piedi e la voce di un Claw ti inchioda: ti ha visto, a pochi passi.",
 "Sulla scala antincendio il ferro marcio geme sotto le suole. Un TONG sordo, e la sentinella smette di fumare: ti ha sentito.",
 "Ascolti il porto per qualche minuto. Il tempo passa, il cielo si fa più basso e l'acido comincia a bruciare sulla lamiera. Non hai guadagnato niente."
];
OUT.d6 = [
 "Infili il cavo nelle plugs e chiudi il canale della sua radio con una statica bianca. Il Claw la scuote, bestemmia, e torna al suo posto convinto di avere un guasto.",
 "Alzi le mani e balbetti qualcosa su un magazzino sbagliato. Il Claw ti squadra, incerto, poi sputa e si volta: non vale la pena di svegliare Mako per un ragazzino.",
 "Un colpo silenziato lo prende alla spalla, un secondo lo ferma per sempre. Il corpo cade in una pozzanghera. Lo trascini in una fessura tra i container, con il sangue che ti sporca i guanti. Humanity -1.",
 "Scappi tra le pile di container. Il Claw grida, la radio gracchia e dietro di te si apre il caos: il pollice è arrivato sul tasto."
];
OUT.d7 = [
 "Spegni la rete radio del porto con un solo comando. Il caos si disperde in voci che non sanno più dove andare. Sgusci tra due pile e riemergi vicino al retro del magazzino.",
 "Ti cali sotto il molo, tra pali viscidi e onde. Le torce passano sopra di te. Quando il porto si calma risali dal lato giusto, a pochi passi dal retro.",
 "Ti pianti tra due container e spari al primo che arriva. Il secondo ti trova alle spalle.",
 "Corri alla stazione e salti sul primo treno. Il convoglio parte con un lamento di ferro e lascia il Molo 9, con tutto quello che c'era dentro, alle tue spalle."
];
OUT.s6 = [
 "Con un pensiero sfiori il ping, o ne cuci uno al volo: l'occhio della telecamera si ferma e mostra venti secondi di pioggia vuota. Poi un cavetto nel contatto, due secondi di handshake truccato, e la serratura cede senza lasciare traccia.",
 "Ti metti al lavoro con cacciavite e pinza sotto l'occhio della telecamera. La serratura cede, ma ogni secondo è registrato: chi guarderà i filmati vedrà tutto.",
 "Esci dall'ombra e lo prendi alle spalle. Il manganello cade, crepita, si spegne. Il corpo scivola dietro il bidone. Il portone è libero, il sangue no. Humanity -1.",
 "Aspetti che il manganello si allontani. Il fascio gira, torna, gira ancora. L'asta si avvicina e la pioggia non si ferma: ogni minuto fermo qui è un minuto perso."
];
