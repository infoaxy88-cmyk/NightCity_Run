Object.assign(ENDINGS, {
e1: { kind: "good", t: "La verità di Halcyon-2", time: "06:00", loc: "Alba su Downtown",
 txt: `All'alba, ogni schermo di Night City mostra la stessa pagina: Halcyon-2, i contratti, le firme, i nomi. La Meridian Ostrander Group perde in un'ora un quinto del suo valore, e due dei suoi dirigenti vengono arrestati prima di mezzogiorno.\n\nTeo ti abbraccia sul tetto, la prima volta da mesi che lo vedi sorridere davvero. Rina stringe la mano a entrambi e se ne va senza dire dove. Ti lascia una cosa sola: un biglietto con un indirizzo a Pacifica.\n\nLa città non è cambiata. Ma, per una notte, ha guardato tutta nella stessa direzione.\n\nIl terzo capitolo è chiuso. Il quarto ha già una pista: Pacifica, e chi ha tenuto in vita Halcyon da prima della Meridian.` },
e2: { kind: "mid", t: "Il disco spezzato", time: "05:30", loc: "Tetto, Downtown",
 txt: `Teo tiene i due pezzi del disco in mano come se fossero ossa. «Se resta in giro, qualcuno lo userà,» dice. «Meglio che sia finito.»\n\nLa Meridian sopravvive, ma senza prove nessuno può toccarla. Rina sparisce per sempre, e Teo e tu vi ritrovate in un bar di Little Kabuki a bere caffè, senza una parola di troppo.\n\nÈ una vittoria piccola e strana. Il segreto di Halcyon-2 resterà tuo.` },
e3: { kind: "mid", t: "Il prezzo di Mako", time: "05:40", loc: "Tetto, Downtown",
 txt: `L'elicottero di Mako sale nella pioggia con il disco a bordo. Ti ha lasciato una busta con cinquantamila eddies e un nuovo contatto in rubrica.\n\n«Il tuo nome ora vale qualcosa, Nox,» ha detto. «Non sprecarlo.»\n\nTeo non ti guarda. Rina ride, piano, e ti saluta con una mano. Sei più ricca, e più legata a Mako che mai.` },
e4: { kind: "mid", t: "Il fantasma di Night City", time: "05:20", loc: "Strade di Downtown",
 txt: `Corri per la scala antincendio con il cuore che martella. Quando ti fermi, a due isolati dal tetto, senti sirene, elicotteri, e un silenzio improvviso dal punto in cui hai gettato il disco.\n\nIl giorno dopo la Meridian smentisce tutto. Teo e Rina sono spariti. Tu ti prepari a lasciare la città, con il nome falso che hai usato per entrare.\n\nNight City dimentica in fretta.` },
e5: { kind: "bad", t: "Flatline sul tetto", time: "04:05", loc: "Tetto, Downtown",
 txt: `Il colpo del cecchino ti prende alla nuca, un colpo secco e pulito. Il disco rotola sul tetto e si ferma davanti ai piedi di Teo.\n\nLa pioggia acida ti brucia gli occhi per l'ultima volta. Rina corre verso di te, ma è troppo tardi. Sull'edificio di fronte, le luci della torre Ostrander si spengono una dopo l'altra.\n\nNessuno saprà mai che cosa avevi in mano.` }
});

Object.assign(INTROS, {
i1: { t: "Quattro mesi dopo", time: "22:00", loc: "Officina, Little Kabuki",
 txt: `Quattro mesi dopo la notte del ponte, il segnale che avevi mandato su ogni schermo è stato dimenticato dai più. Non da te. Rina è sparita, Sable Ridge è stata assorbita da un gruppo più grande, e Teo lavora ancora con te, di nascosto.\n\nHai speso quei mesi ad allenarti: un deck più potente, un coprocessore neurale nuovo, riflessi più veloci. Teo non ha voluto riposare: ha continuato a seguire una pista, la firma sul file di Halcyon.\n\nStanotte l'ha trovata.`, to: "c1" },
i2: { t: "Il libro paga", time: "22:00", loc: "Officina, Little Kabuki",
 txt: `Per quattro mesi hai lavorato per Sable Ridge, poi per chi l'ha rilevata. Rina non si è più fatta vedere, ma i bonifici sono arrivati puntuali. Con quei soldi hai comprato un deck migliore, un coprocessore neurale e settimane di allenamento.\n\nDi Teo non hai più saputo nulla dalla notte del furgone. Nessuno ti ha chiesto di ricordarlo. Tu l'hai ricordato lo stesso, e hai continuato a cercare il secondo nome sul file Halcyon.\n\nStanotte l'hai trovato.`, to: "c1" },
i3: { t: "Il runner di Mako", time: "22:00", loc: "Officina, Little Kabuki",
 txt: `Per quattro mesi sei stata il runner di Mako Ibuki. Hai imparato a entrare dove non dovresti, a uscirne senza lasciare tracce, e a non fare domande. In cambio, Mako ti ha dato un deck da fascia alta e un coprocessore neurale.\n\nMa nelle notti libere hai continuato a cercare il secondo nome sul file Halcyon, senza dirlo a nessuno. Teo, liberato quella notte, ti scrive di rado: ha scelto di non lavorare per nessuno.\n\nStanotte l'hai trovato.`, to: "c1" },
i4: { t: "Un'altra città", time: "22:00", loc: "Officina, Little Kabuki",
 txt: `Quattro mesi fa hai lasciato Teo nelle mani di Sable Ridge. Da allora non hai smesso di pensarci. Hai lavorato, risparmiato, studiato. Hai comprato un deck di fascia alta, un coprocessore neurale e un nuovo cuore freddo.\n\nNon hai mai trovato Teo. Ma hai trovato il file con cui lo avevano comprato, e la firma di una seconda azienda.\n\nStanotte hai il nome.`, to: "c1" }
});

START.push(
 { t: "Il segnale su Night City", sub: "Finale ideale del Capitolo 2. Parti da zero Acid Rain.", intro: "i1", acid: 0 },
 { t: "La protezione di Rina", sub: "Lavori per Sable Ridge. Parti al 10%.", intro: "i2", acid: 10, path: "teoPreso" },
 { t: "Il runner di Mako", sub: "Lavori per Mako Ibuki. Parti al 10%.", intro: "i3", acid: 10 },
 { t: "Teo è perso", sub: "Hai perso Teo. Parti al 15%.", intro: "i4", acid: 15, path: "teoPreso" }
);

TYPHOON = `Il cielo sopra Downtown vira al verde, poi al nero. La pioggia acida scende ormai in lamine e il vento sbatte le facciate di vetro della Torre Ostrander come tamburi. Le sirene d'allerta coprono ogni altra voce, e le strade si allagano di un liquido che corrode le suole.\n\nNon c'è più tempo per Teo, per Rina, per la Meridian. Devi lasciare l'avventura e metterti in salvo, adesso, prima che la città ti inghiotta.`;

// Percorso in cui Teo e' rimasto nelle mani di Rina/Sable Ridge (finali "La protezione di Rina" e "Teo è perso" del Capitolo 2).
// Le varianti toccano solo i testi: destinazioni e Acid Rain restano quelli della scena base.
PATHS.teoPreso = {
  c1: { ch: { 2: ["Prova a rintracciare Teo tra i contatti di Sable Ridge", "Nessuno risponde: il numero di Teo non esiste più. Ma un vecchio contatto di Sable Ridge, in cambio di un favore, ti gira i turni dei guardiani della Meridian. Di Teo non sa dirti nulla."] } },
  c4: { ch: { 0: ["Inserisci il codice dei turni procurato da Sable Ridge e premi il piano 40", "Il pannello accetta il codice e si illumina. L'ascensore sale con un ronzio quasi musicale."] } },
  c6: { cs: "La postazione si accende da sola: sul tuo deck gira ancora uno script che Teo ci aveva nascosto mesi fa, e ti apre la strada." },
  d7: { cs: "Rina ti passa una chiave fisica: «Apre la sala di controllo. Se stanotte va bene, Teo lo rivedi.» In un attimo sei nell'archivio." },
  c7: { ch: { 1: ["Invia una copia a un giornalista e una a una redazione straniera", "Spedisci i file con due canali diversi. Nel NET, l'archivio si accende come un albero di Natale: l'allarme è partito."] } },
  m5: { t: "Il messaggio di Rina",
    txt: "Sul tetto del palazzo accanto alla torre, il tuo Agent squilla: Rina, con la voce rotta dal vento. «Ti vedo. Sei in vantaggio. Ti aspetto con qualcuno che ti manca, ma non siamo soli.»\n\nSotto di te, le squadre della Meridian stanno ancora cercando. Davanti, due scale e una passerella.",
    ch: { 0: ["Prendi la scala che Rina ti indica", "Scendi sul lato est. La scala è bagnata, ma nessuno sa che sei lì."], 1: ["Chiama Rina e chiedile cosa intende per «non siamo soli»", "Rina ti spiega: un cecchino, forse due. Teo è con lei, sotto scorta. La sua voce trema. Hai perso un minuto."] },
    cs: "Rina accende una luce segnale su un tetto lontano: il percorso più sicuro è tracciato per te." },
  c10: { txt: "Sul tetto di un palazzo di fronte alla torre ti aspettano Rina, con un impermeabile grigio, e due uomini di Sable Ridge che tengono per le braccia Teo, in una giacca troppo grande per lui. Dietro di loro, il cielo comincia a farsi verde.\n\nIn mano hai il disco con le prove di Halcyon-2. Rina lo vuole per cancellare il passato, e ti offre Teo in cambio. Qualcuno, dalla torre, sta ancora salendo.\n\nÈ ora di scegliere cosa farne.",
    ch: { 1: ["Scambia il disco con Teo", "Rina fa un cenno e gli uomini lasciano andare Teo. Lui prende il disco con mani tremanti. «Grazie,» sussurra. Poi lo spezza in due, lentamente, e ti guarda negli occhi."], 3: ["Distruggi il disco e sparisci dalla città", "Getti il disco nel vuoto. Mentre ricade, ti volti e corri verso la scala. Alle tue spalle senti Teo gridare il tuo nome e Rina ordinare di non sparare."] },
    cs: "Il disco si accende da solo: lo script di Teo, ancora nel tuo deck, ha aperto un canale di trasmissione. Basta il tuo consenso e tutto va in onda." },
  e1: { txt: "All'alba, ogni schermo di Night City mostra la stessa pagina: Halcyon-2, i contratti, le firme, i nomi. La Meridian Ostrander Group perde in un'ora un quinto del suo valore, e due dei suoi dirigenti vengono arrestati prima di mezzogiorno.\n\nRina, davanti al segnale che va in onda, lascia andare Teo con un cenno. Lui ti abbraccia sul tetto, la prima volta da mesi che lo vedi sorridere davvero. Rina vi stringe la mano e se ne va senza dire dove. Ti lascia una cosa sola: un biglietto con un indirizzo a Pacifica.\n\nLa città non è cambiata. Ma, per una notte, ha guardato tutta nella stessa direzione.\n\nIl terzo capitolo è chiuso. Il quarto ha già una pista: Pacifica, e chi ha tenuto in vita Halcyon da prima della Meridian." },
  e2: { txt: "Teo, appena liberato, tiene i due pezzi del disco in mano come se fossero ossa. «Se resta in giro, qualcuno lo userà,» dice. «Meglio che sia finito.»\n\nLa Meridian sopravvive, ma senza prove nessuno può toccarla. Rina sparisce per sempre, e Teo e tu vi ritrovate in un bar di Little Kabuki a bere caffè, senza una parola di troppo.\n\nÈ una vittoria piccola e strana. Il segreto di Halcyon-2 resterà tuo." },
  e4: { txt: "Corri per la scala antincendio con il cuore che martella. Quando ti fermi, a due isolati dal tetto, senti sirene, elicotteri, e un silenzio improvviso dal punto in cui hai gettato il disco.\n\nIl giorno dopo la Meridian smentisce tutto. Di Teo e di Rina non c'è più traccia. Tu ti prepari a lasciare la città, con il nome falso che hai usato per entrare.\n\nNight City dimentica in fretta." }
};
