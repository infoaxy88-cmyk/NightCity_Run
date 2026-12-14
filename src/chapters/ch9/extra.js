Object.assign(SCENES, {
m1: { t: "Il mercato delle voci", time: "05:50", loc: "Mercato Notturno, Japantown",
 txt: `Prima della Corporate Zone, il mercato notturno di Japantown è un labirinto di bancarelle sotto tende di plastica. Un vecchio venditore espone vecchi registratori a nastro, microfoni, cuffie. «Voci,» dice. «Compro e vendo voci.»\n\nQuando ti vede, solleva un registratore. «Questo parla di un Pettine. Lo vuoi ascoltare?»`,
 ch: [["Ascolta il nastro fino in fondo", "c3", 0, "Il nastro contiene una voce di donna: «Il Pettine non spegne i fantasmi. Li impara.» Poi un clic."],
      ["Compra il registratore e va' via", "c3", 5, "Il venditore sorride. «Un'ottima scelta,» dice. Ma il suo sguardo ti segue, un po' troppo a lungo."],
      ["Chiedigli chi gli ha dato il nastro", "d2", 5, "Il vecchio si irrigidisce. «Un uomo in grigio. Ha pagato e se n'è andato.»"],
      ["Gira intorno alle bancarelle e osserva", "m1", 5, "Osservi. Il tempo scorre tra i banchi, e un uomo in giacca grigia ti guarda da lontano."]],
 cs: ["Il venditore ti porge un auricolare. «Per lei,» dice. «Dal Coro.» E si volta, come se non avesse detto nulla.", "c3", -15],
 cf: ["Un tendone crolla con un rumore sordo. Nel trambusto, due uomini si fanno largo verso di te.", "d3", 10] },

m2: { t: "La galleria dei ritratti", time: "07:25", loc: "Torre Orbital, galleria",
 txt: `Un piano di rappresentanza, con una galleria di ritratti di dipendenti storici di Orbital. Sotto ogni ritratto, una targa: nome, anni di servizio. L'ultima cornice è vuota, e sulla targa c'è scritto: «Ilse Maru».\n\nSul pavimento, impronte fresche di scarpe bagnate.`,
 ch: [["Segui le impronte fino a un ufficio chiuso", "c5", 0, "Le impronte finiscono davanti a una porta socchiusa. Dentro, una scrivania in disordine e una finestra aperta."],
      ["Leggi le targhe e cerca un nome utile", "c5", -5, "Trovi una targa vecchia: «Ravel, C. – Direzione Red Team – 12 anni». Sotto, un biglietto: «Non dimenticarla.»"],
      ["Scatta una foto della cornice vuota", "d5", 5, "Il deck scatta, ma il flash scatena un allarme silenzioso. Un guardiano risponde con un cenno."],
      ["Resta immobile in mezzo alla galleria", "m2", 5, "Resti ferma. Le immagini ti guardano da mille angoli."]],
 cs: ["Una cornice si apre come una porta. Dietro, una scala stretta che sale direttamente al piano 52.", "c5", -20],
 cf: ["Le luci della galleria si spengono tutte insieme. Una voce metallica ripete: «Ospite non registrato.»", "d5", 10] },

m3: { t: "La stanza dei ritratti vivi", time: "09:40", loc: "NET, archivio Orbital",
 txt: `Un archivio nel NET dove ogni scaffale conserva una voce, ordinata per anno. Una voce di bambina ride in un angolo. Una voce anziana recita una filastrocca. Una voce di uomo grida un nome.\n\nIn fondo, uno scaffale vuoto con una sola etichetta: «Elia».`,
 ch: [["Prendi la voce di Elia e portala con te", "c7", 0, "La voce di Elia è una risata breve, che ricorda un sorso d'acqua. La metti nel deck con cura."],
      ["Ascolta la voce senza portarla via", "c7", -5, "Elia dice solo: «Cassian, ricordami com'ero.» Poi tace."],
      ["Cerca altre voci nell'archivio", "d7", 5, "Trovi la voce di tua madre. Il ricordo ti travolge e il deck ti scotta le mani."],
      ["Chiudi l'archivio e riemergi", "m3", 5, "Esci dal NET. Il tempo che hai perso ti pesa addosso."]],
 cs: ["Lo scaffale di Elia si apre e dietro compare Mira. «Sono qui,» dice, con un sorriso. «Aiuto io.»", "c7", -15],
 cf: ["Una sirena riempie l'archivio. Le voci si zittiscono tutte insieme.", "d7", 10] },

m4: { t: "La scala antincendio", time: "11:00", loc: "Torre Orbital, scala",
 txt: `La scala antincendio della Torre è un cilindro di cemento grezzo, con una luce rossa ogni tre piani. Sotto di te, il rimbombo di passi pesanti. Sopra, il battito delle pale degli elicotteri.\n\nUn guardiano giace contro il muro, con una mano sul cuore. Respira, ma non parla.`,
 ch: [["Aiuta il guardiano e prosegui", "c9", 0, "Gli sistemi il braccio. Lui ti guarda e mormora: «Il tetto. Presto.»"],
      ["Passa oltre e sali di corsa", "c9", -5, "Sali due gradini alla volta. Alle tue spalle, il guardiano chiude gli occhi."],
      ["Fermati a leggere il suo badge", "d8", 5, "Il badge dice: «Voigt, A. – Personale di sicurezza». Un'altra bugia della Torre."],
      ["Torna al piano di sotto", "m4", 5, "Torni indietro. Il guardiano si lamenta e il tempo ti scivola tra le dita."]],
 cs: ["Il guardiano ti porge la sua radio: «Canale sette. Ti dice dove sono gli elicotteri.»", "c9", -15],
 cf: ["Una porta si spalanca, e un cecchino ti punta il mirino sul petto.", "d8", 10] },

m5: { t: "Il lungomare", time: "11:50", loc: "Pacifica, lungomare",
 txt: `Il furgone corre lungo il lungomare di Pacifica, con il mare grigio a destra e le ville a sinistra. Teo guida in silenzio, Dalla ti stringe la mano. Ravel, sul sedile posteriore, ha il cristallo in grembo.\n\nIl cristallo canta, piano, una melodia che non riconosci. È il Coro. Sta aspettando la tua decisione.`,
 ch: [["Ascolta il Coro e lascialo parlare", "c10", 0, "Il Coro ti parla con cento voci insieme: «Liberaci, ma non da sole. Vogliamo andare con lei.»"],
      ["Chiedi consiglio a Ravel", "c10", 5, "Ravel risponde: «Io ho già deciso, Nox. Lasciami cercare Elia e il resto lo decidi tu.»"],
      ["Spegni il cristallo per un attimo", "d8", 5, "Il cristallo si spegne. Le voci si lamentano, e il furgone sbanda."],
      ["Fermati sul ciglio della strada", "m5", 5, "Il furgone si ferma. Il motore ansima, il mare si increspa."]],
 cs: ["Il mare davanti al furgone si apre in un fascio di luce: il Coro indica la strada del vecchio molo.", "c10", -20],
 cf: ["Un colpo di fucile spezza il lunotto posteriore. Dalla grida.", "d8", 10] }
});
(function () {
  const map = { c3: "m1", c5: "m2", c7: "m3", c9: "m4", c10: "m5" };
  Object.keys(SCENES).forEach((id) => {
    if (/^m\d/.test(id)) return;
    const sc = SCENES[id];
    const fix = (e) => { if (map[e[1]] && e[1] !== id) e[1] = map[e[1]]; };
    sc.ch.forEach(fix); fix(sc.cs); fix(sc.cf);
  });
})();
