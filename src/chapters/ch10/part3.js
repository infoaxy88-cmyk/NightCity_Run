Object.assign(ENDINGS, {
e1: { kind: "good", t: "Il Coro e la città", time: "12:00", loc: "Pacifica, all'alba",
 txt: `Il modulo si apre e tutte le voci salgono nel cielo di Pacifica, come uccelli di luce. Marta è l'ultima: si ferma un istante davanti a Voss, gli sfiora il viso e dice una sola parola, che il vento porta via.\n\nVoigt viene arrestata prima di sera, con i registri di Ravel e le firme di trent'anni di Orbital. Memoria sparisce da Night City come un'insegna spenta.\n\nQualche giorno dopo, Teo ti restituisce il vecchio deck con i log di ogni lavoro. Lo bruciate insieme, nell'officina, mentre Rina prepara il brodo. Mira, dal NET, vi manda una canzone.\n\nIl tuo arco si chiude qui. Night City continua a piovere, ma per una volta la pioggia sembra lavare qualcosa.` },
e2: { kind: "mid", t: "La custode", time: "12:00", loc: "Pacifica, all'alba",
 txt: `Marta vive in una scatola di piombo, nascosta dove nessuno la cercherà. Voss resta con lei, a Pacifica, e ti scrive ogni settimana. Orbital è in crisi, ma Memoria non è morta del tutto.\n\nSai che un giorno qualcuno tornerà a cercarla. Per ora sei tu, la sua custode.` },
e3: { kind: "mid", t: "Il contratto di Voigt", time: "12:00", loc: "Pacifica, all'alba",
 txt: `Voigt mantiene la parola: Teo e Rina sono al sicuro, e tu ricevi più eddies di quanti ne vedrai in dieci vite. Memoria parte tre mesi dopo, con grandi insegne luminose.\n\nNegli spot, la voce di Marta dice: «Non perdere mai nessuno.» Spegni la televisione e non ne parli più.` },
e4: { kind: "mid", t: "La pace di Marta", time: "11:50", loc: "Pacifica, all'alba",
 txt: `Marta e Voss si tengono per mano. Sul molo, il modulo si spegne senza rumore, come una candela che ha finito la cera. Voss resta ancora un poco, poi cammina verso il mare con il bastone.\n\nMemoria muore con lei. Voigt resta senza niente in mano. Ma nessuno ricorderà mai la voce di una donna che, per trent'anni, ha cantato sotto un pavimento.` },
e5: { kind: "bad", t: "Flatline sulla scogliera", time: "11:40", loc: "Scogliera, Pacifica",
 txt: `Il proiettile ti prende al fianco. Cadi in ginocchio sul bordo della scogliera, e il modulo scivola dalle tue dita, rotolando verso il mare. Rina grida il tuo nome.\n\nMarta canta, piano, una nenia. Poi il rumore delle onde copre ogni altra cosa.` }
});

Object.assign(INTROS, {
i1: { t: "La domanda del Coro", time: "03:00", loc: "Officina, Little Kabuki",
 txt: `Il Coro è libero, e le voci sono sparse nel NET come lucciole. Mira ti chiama ogni sera, serena. Ma una domanda, lasciata dal Coro, ti resta nella testa: chi ha scritto, per primo, il codice delle voci?\n\nUna notte, sul deck, compare un messaggio scritto a mano, in una grafia antica.`, to: "c1" },
i2: { t: "Il Coro chiuso", time: "03:00", loc: "Officina, Little Kabuki",
 txt: `Mira vive al sicuro, ma il Coro è ancora chiuso in un archivio che nessuno ricorda. Ogni notte senti le voci sussurrare dietro la sua. E una sera, tra i sussurri, senti una domanda: chi ha scritto, per primo, il codice delle voci?\n\nIl deck si accende. Un messaggio, scritto a mano, in una grafia antica.`, to: "c1" },
i3: { t: "Il messaggio di Ravel", time: "03:00", loc: "Officina, Little Kabuki",
 txt: `Ravel ha trovato Elia e il Coro è libero, ma il prezzo è stato un'ombra tra voi. Per settimane non hai avuto notizie. Poi una sera, il deck si accende: un messaggio scritto a mano, in una grafia antica.\n\nSotto, una riga di Ravel: «Voigt non ha mollato.»`, to: "c1" },
i4: { t: "L'ultima voce", time: "03:00", loc: "Officina, Little Kabuki",
 txt: `Mira si è spenta per salvare il Coro, e tu l'hai pianta per giorni. Le voci sono libere, ma una è rimasta: una voce antica, che ti parla in sogno.\n\nUna notte, sul deck, compare un messaggio scritto a mano, in una grafia antica. Lo stesso che sentivi nei sogni.`, to: "c1" }
});

START.push(
 { t: "Il Coro libero", sub: "Finale ideale del Capitolo 9. Parti da zero Acid Rain.", intro: "i1", acid: 0 },
 { t: "Una voce al sicuro", sub: "Mira è nascosta e il Coro è chiuso. Parti al 10%.", intro: "i2", acid: 10 },
 { t: "Il patto con Ravel", sub: "Hai affidato il cristallo a Ravel. Parti al 10%.", intro: "i3", acid: 10 },
 { t: "Il silenzio di Mira", sub: "Mira si è spenta. Parti al 15%.", intro: "i4", acid: 15, path: "miraSpenta" }
);

TYPHOON = `Il cielo sopra Pacifica si fa verde, poi nero. Le palme si piegano, le ville si spengono una dopo l'altra, e la pioggia acida scende in lenzuoli sulla scogliera dell'Istituto Aster. Le sirene d'allerta coprono ogni altra voce.\n\nNon c'è più tempo per Marta, per Voss, per Voigt. Devi lasciare l'avventura e metterti in salvo, adesso, prima che il mare ti inghiotta.`;

// Percorso "Il silenzio di Mira": Mira si e' cancellata per liberare il Coro. Resta Marta a guidare Nox; di Mira restano solo ricordi.
PATHS.miraSpenta = {
  c5: { cs: "Una delle porte si apre da sola e una voce antica, quella di Marta, ti fa cenno: «Qui, Nox. Passa dal mio nodo.»" },
  m3: { ch: { 2: ["Apri altri scaffali e cerca le registrazioni di chi hai perso", "Trovi una vecchia registrazione di Mira, e una di Teo: voci archiviate, ricordi di com'erano. Mira non c'è più, ma la sua voce resta qui. Il deck scotta."] } },
  c7: { cs: "Dal fondo del corridoio arriva la voce di Marta: «Non ascoltarla, Nox. Ho scelto.»" },
  c10: { txt: "La pioggia si dirada, il cielo si apre. Su Pacifica c'è finalmente una luce chiara, come dopo un lungo temporale. La Matrice, ora in un piccolo modulo, è tra le tue mani.\n\nDentro, Marta ti guarda con un volto che somiglia a quello di una donna di trent'anni fa. «Decidi tu, Nox,» dice. «Ho aspettato abbastanza. Qualunque cosa sceglierai, sarà giusta.»\n\nTeo, Rina, Ravel e Voss aspettano. Tra loro manca una voce, e lo sentite tutti. Sul mare, il sole comincia a salire." },
  e1: { txt: "Il modulo si apre e tutte le voci salgono nel cielo di Pacifica, come uccelli di luce. Marta è l'ultima: si ferma un istante davanti a Voss, gli sfiora il viso e dice una sola parola, che il vento porta via.\n\nVoigt viene arrestata prima di sera, con i registri di Ravel e le firme di trent'anni di Orbital. Memoria sparisce da Night City come un'insegna spenta.\n\nQualche giorno dopo, Teo ti restituisce il vecchio deck con i log di ogni lavoro. Lo bruciate insieme, nell'officina, mentre Rina prepara il brodo. Nel NET, tra le voci libere, ne riconosci una che canta come cantava Mira. Non è lei: è un'eco che ha scelto di restare.\n\nIl tuo arco si chiude qui. Night City continua a piovere, ma per una volta la pioggia sembra lavare qualcosa." }
};
