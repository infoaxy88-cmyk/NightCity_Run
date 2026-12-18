Object.assign(ENDINGS, {
e1: { kind: "good", t: "Il Coro libero", time: "13:00", loc: "Pacifica, all'alba",
 txt: `Il cristallo si spezza con un suono di campane. Centinaia di luci salgono sopra il molo di Pacifica e si sciolgono nel NET, una dopo l'altra, come lanterne lasciate andare. Il Pettine non esiste più.\n\nRavel guarda il cielo e sorride per la prima volta. Una luce verde, piccola, si ferma un attimo davanti a lui e gli sfiora il viso. «Cassian,» dice una voce di donna. Lui chiude gli occhi.\n\nMira ti raggiunge sul tuo Agent due giorni dopo. «Non sono più sola,» dice. «E nemmeno tu.»\n\nIl capitolo è chiuso. Il prossimo comincia da una domanda che il Coro ha lasciato andando: chi ha scritto, per primo, il codice delle voci?` },
e2: { kind: "mid", t: "Una voce al sicuro", time: "13:00", loc: "Pacifica, all'alba",
 txt: `Mira vive in un modulo nascosto, protetto da tre strati di cifratura. Il Pettine è spento, ma il Coro è ancora chiuso in un archivio che nessuno ricorda.\n\nOgni notte, nel buio dell'officina, senti le voci sussurrare dietro la voce di Mira. Sai che dovrai tornare. Ma non stanotte.` },
e3: { kind: "mid", t: "Il patto con Ravel", time: "13:00", loc: "Pacifica, all'alba",
 txt: `Ravel porta il cristallo lontano, sulla costa. Per settimane non dà notizie. Poi un giorno un messaggio, una sola riga: «L'ho trovata.» E un'immagine: una donna dai capelli corti, che ride.\n\nMira ha perso la sua casa nel NET, ma il Coro è libero. Il prezzo è un'ombra: sai che Ravel non è più un uomo di cui ti puoi fidare del tutto.` },
e4: { kind: "mid", t: "Il silenzio di Mira", time: "12:50", loc: "Pacifica, all'alba",
 txt: `Mira cancella il Pettine e se stessa insieme. Una nota lunga, una luce che si spegne, poi il silenzio del mare. Il Coro, liberato, sale nel cielo e si disperde.\n\nTeo ti stringe una spalla. Rina si copre il viso con le mani. Mira se n'è andata una seconda volta, ma questa volta ha scelto lei.` },
e5: { kind: "bad", t: "Flatline sul molo", time: "12:20", loc: "Molo vecchio, Pacifica",
 txt: `Il proiettile ti prende al petto. Cadi sul legno bagnato del molo, e il cristallo scivola fuori dalle mani, rotolando verso l'acqua. Rina urla il tuo nome.\n\nLa voce di Mira, nell'auricolare, ripete: «Resta con me, Nox. Resta con me.» Poi non senti più niente.` }
});

Object.assign(INTROS, {
i1: { t: "Tre settimane dopo", time: "03:00", loc: "Officina, Little Kabuki",
 txt: `Sono passate tre settimane dal Faro. Mira vive nel NET, libera, e ti chiama ogni notte con una voce leggera, quasi gioiosa. Teo e Rina sono tornati a cenare da te, e l'officina ha ripreso a profumare di saldatore e di brodo.\n\nUna notte, la chiamata si interrompe a metà frase. Segue un fruscio, poi una sola riga sul deck: «Mi stanno pettinando.»`, to: "c1" },
i2: { t: "La voce nel socket", time: "03:00", loc: "Officina, Little Kabuki",
 txt: `Sono passate tre settimane. Mira vive nel tuo socket e ti accompagna nelle giornate. Ma da qualche notte la sua voce si spezza, come se qualcuno la stesse disturbando dall'esterno.\n\nUna notte senti una fitta al lato della testa. Poi un messaggio sul deck: «Mi stanno pettinando. Staccami, subito.»`, to: "c1" },
i3: { t: "Soldi e silenzio", time: "03:00", loc: "Officina, Little Kabuki",
 txt: `Hai venduto Mira a Orbital e i soldi bastano per anni. Ma l'officina è silenziosa, e Teo e Rina non ti parlano più.\n\nUna notte, il deck vibra: un messaggio da un canale che dovrebbe essere chiuso. Il segnale arriva da dentro Orbital: Mira, chiusa in uno dei loro server, ha trovato una crepa tra i filtri. Una voce spezzata, quasi irriconoscibile: «Nox, ti prego. Mi stanno pettinando.»`, to: "c1" },
i4: { t: "Un'eco", time: "03:00", loc: "Officina, Little Kabuki",
 txt: `Mira si è spenta come una candela, e tu l'hai pianta a lungo. Per settimane l'officina è stata troppo silenziosa.\n\nUna notte, il deck si accende da solo. Una voce, debole come un respiro: «Non mi sono spenta del tutto, Nox. Mi hanno copiata prima. E ora mi stanno pettinando.»`, to: "c1" }
});

START.push(
 { t: "Mira nella rete", sub: "Finale ideale del Capitolo 8. Parti da zero Acid Rain.", intro: "i1", acid: 0 },
 { t: "Una voce nella testa", sub: "Mira vive nel tuo socket. Parti al 10%.", intro: "i2", acid: 10 },
 { t: "Il prezzo di Mira", sub: "Hai venduto Mira a Orbital. Parti al 10%.", intro: "i3", acid: 10, path: "miraVenduta" },
 { t: "La candela", sub: "Mira si è spenta. Parti al 15%.", intro: "i4", acid: 15 }
);

TYPHOON = `Il cielo sopra la Corporate Zone si fa verde, poi nero. Le vetrine esplodono una dopo l'altra, la pioggia acida scivola in lenzuoli lungo i sessantaquattro piani della Torre Orbital e le sirene d'allerta coprono ogni altra voce.\n\nNon c'è più tempo per il Pettine, per Ravel, per Mira. Devi lasciare l'avventura e metterti in salvo, adesso, prima che la città ti inghiotta.`;

// Percorso "Il prezzo di Mira": Mira e' prigioniera dentro Orbital e comunica da li, attraverso crepe nei filtri.
PATHS.miraVenduta = {
  c1: { cs: "Il deck si illumina: Mira ti scrive dall'interno dei server di Orbital, attraverso una crepa nei filtri. «Vieni alla Torre. Ti apro la porta dal di dentro.»" },
  c5: { cs: "Dal server in cui Orbital la tiene, la voce di Mira attraversa il cristallo: «Nox, adesso!» Ravel trasale, e per un istante abbassa la guardia." },
  d6: { cs: "Un'ombra ti riconosce: «Nox? Sono io. Mira. Mi tengono qui dentro, ma conosco ogni corridoio.» E ti mostra una scorciatoia attraverso i denti del Pettine." },
  c8: { txt: "Ravel ti trova nel corridoio dell'ala privata, con il cristallo tra le mani. Dentro la pietra, per un attimo, sfarfalla una luce familiare: Mira ha scavalcato i filtri del server in cui Orbital la tiene e ha usato il Pettine come ponte. Fuori, il rumore delle pale dell'elicottero e i passi dei soldati.\n\n«Ho una proposta,» dice. «Ti do il cuore del Pettine. In cambio, mi aiuti a trovare Elia. Se riesci a liberare il Coro, forse la troverai anche tu.»\n\nIl cristallo pulsa piano, come una vena. Dietro la porta, qualcuno sta caricando un'arma.",
    cs: "Il cristallo si apre da solo e dentro compare Mira, in forma di luce: ha forzato un varco dal server in cui la tengono. «Fidati di lui,» dice. «E fidati di me.»" },
  m3: { cs: "Lo scaffale di Elia si apre e dietro compare Mira, che parla dalla cella digitale in cui Orbital la tiene. «Sono qui,» dice, con un sorriso. «Aiuto io.»" }
};
