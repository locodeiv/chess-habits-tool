# Chess Habits Tool: regole per chi lavora sul codice

Rispondi in italiano, con testi brevi e semplici. Spiega le modifiche senza gergo tecnico.

## Cos'è

App web gratuita che rilegge le partite di chess.com e le giudica con le abitudini di Building Habits (ChessBrah), in base al livello, da 0 a 2000. Si usa soprattutto dal telefono. Deve restare **funzionale e semplice**.

## File

- `index.html`: tutta l'app, HTML, CSS e JavaScript senza librerie né passaggi di build.
- `sw.js`, `manifest.webmanifest`, `icon*.png`: installazione come app. Se cambi le icone, aumenta `?v=` e il nome della copia in `sw.js`.
- `README.md`: guida per chi usa l'app. Aggiornala quando cambia una funzione.

GitHub Pages pubblica da `main`: ciò che arriva lì va online in un paio di minuti.

## Scelte già fatte, da non cambiare senza richiesta

- Poche cose sullo schermo. Niente blocchi grandi o rumorosi, niente testi lunghi.
- Colori: nero `#101014`, giallo `#fce300`, ciano `#4de8f4`, rosso `#ff5470`. Forme morbide, stile Apple.
- Scacchiera più simile possibile a chess.com: caselle verde `#739552` e crema `#ebecd0`, evidenziazione gialla, coordinate dentro le caselle, puntini e cerchi per le mosse possibili, a tutta larghezza sul telefono. I pezzi restano di Burnett: quelli di chess.com sono protetti.
- Andamento: una frase "Dove sbagli di più" (apertura, mediogioco, finale), calcolata sugli errori rispetto alle mosse giocate in ogni fase. Niente percentuali.
- Andamento, "Come perdi" (`causa`, `comePerdi`): una riga sulle sconfitte delle ultime 20 partite, con i numeri ("4 sconfitte su 8"). Cerca l'errore dopo cui i pezzi non sono più tornati pari, oppure il tempo. Se una causa non è chiara non la conta, e con poche sconfitte la riga non compare. Se è un pezzo in presa, il tasto sotto apre Sicura o no?.
- Frecce come chess.com: arancione = mossa consigliata, rosso = risposta dell'avversario, caselle gialle = mossa giocata. Il Cavallo va a L.
- Menu in alto, fisso, con quattro schede. Obiettivo di 5 partite in una riga sola, con sotto in piccolo la domanda da farsi mentre si gioca ("Chiediti: cosa può prendere?").
- Sul telefono i pezzi si muovono solo toccando: strisciare sulla scacchiera fa scorrere la pagina. Si trascinano solo col mouse.
- Due tocchi veloci non ingrandiscono mai la pagina (`touch-action` su tutto). Lo zoom con due dita resta. I campi di testo stanno a 16 px o più, altrimenti l'iPhone ingrandisce da solo.
- Barra delle mosse: linea sottile, cursore tondo, punti solo sulle mosse da rivedere.
- La partita si apre sempre dalla prima mossa.
- Sugli errori la risposta resta coperta finché non viene chiesta.
- L'assistente (fumetto del cavallo) spiega il principio della mossa in una o due frasi, e loda solo se il motore conferma.
- Se una mossa lascia un pezzo in presa, l'assistente dice quale pezzo e chi lo attacca. Mai solo "può prenderti qualcosa".
- La Donna mossa presto che chiude i propri pezzi (per esempio De2) non è una buona mossa: si suggerisce di difendere sviluppando un pezzo. Vale fino a 1550.
- Fino a 1550, in apertura, lezione e Rivedi non consigliano di portare fuori la Donna con i pezzi ancora a casa, se non per prendere (`adatta`). L'errore "più costoso" a fine lezione si misura col motore (`costo`), non con la gravità della regola.
- Ogni mossa consigliata al posto di una tua che si poteva migliorare ha il suo "Perché" (`spiega`), tranne quando ripeterebbe il fumetto o non c'è un motivo chiaro. Mai consigliare la stessa mossa già giocata.
- Voce: un pulsante altoparlante nel fumetto, spento all'inizio, ciano se acceso. La scelta resta sul dispositivo (`coach.voce`, esclusa da "Copia i progressi"). Il testo resta sempre visibile.
- L'assistente commenta anche le mosse dell'avversario: cosa fa e cosa minaccia. Se l'avversario ha sbagliato lo dice, ma non svela come approfittarne; mentre si rigioca non lo dice.
- La voce legge giudizio e principio delle proprie mosse e il commento a quelle dell'avversario, con le mosse per intero ("Cavallo in f3"), e solo a controllo del motore finito. Si ferma cambiando mossa, scheda o uscendo. Solo voci italiane già sul dispositivo, mai in rete: se mancano, il pulsante è nascosto. Niente volume o velocità. Deve provare a farsi sentire anche con l'iPhone in silenzioso.
- Tattica del giorno: una sola riga in Esercizi, 3 posizioni brevi. Una dall'errore più frequente delle ultime partite, una posizionale, le altre tattiche del livello. Dopo le 3, "Ancora una" senza limiti. Il livello delle tattiche si sceglie a parte e non cambia quello dell'app.
- Le righe in cima a Esercizi si usano subito, anche mentre l'app cerca le posizioni nelle partite nuove (`cerco`). Se si apre un esercizio, la ricerca aspetta e poi riprende.
- Partita di abitudini: una riga in Esercizi. Dalla prima mossa contro l'avversario simulato, Bianco e Nero a turno. L'avversario gioca le aperture più usate al suo livello, mai mosse iniziali a caso: sotto i 700 niente Siciliana. Bilancio alla mossa 10 e alla fine: habits rispettati e no, senza voti.
- Sicura o no?: una riga in Esercizi. 10 mosse da giudicare con un tocco, cambi compresi, circa metà sicure e metà no. Alla fine niente punteggio, solo quante tornano nei giorni dopo. La spiegazione dice sempre cosa succede se riprendi: mai "resta in presa" per un pezzo difeso. Esito sopra la scacchiera (✓ Giusto ciano, ✗ Sbagliato rosso), nessun segno sulla scacchiera, tasti subito sotto e sempre nello stesso punto: non si deve scorrere per toccarli.
- Scacchiera libera (`studio`, `tavoloL`): l'ultima riga di Esercizi, e il tasto "Studia" accanto a "Rigioca questa mossa", che porta dietro tutta la partita. Si muovono tutti e due i colori. Giudica il motore, non le regole del livello: qui i gambetti si studiano. La mossa migliore resta coperta finché non viene chiesta. Negli errori seri il perché è la punizione letta dal motore (`percheL`), mai un motivo di posizione. Niente "RPM" come motivo. Le lezioni di apertura sono a parte (`LEZIONI`).
- Le sue partite (`OS`, `ospite`, `comeGioca`): tasto accanto a "Tutta la partita", oppure un nome scritto a mano sotto il proprio. Si vedono dalla parte dell'altro, con le regole del livello di chi usa l'app, e poche frasi su come gioca, senza contare i bullet. Non deve mai toccare nome salvato, obiettivo, Andamento ed esercizi propri. "Torna alle mie" riporta alla stessa partita e alla stessa mossa. "Contro di te" (`contro`): solo con un tocco, perché il motore lavora circa un minuto; confronta con 10 sue partite della stessa cadenza e, se la differenza non è chiara, dice "più o meno come al solito". Niente percentuali: "4 mosse buone su 10".
- Ordine delle righe in Esercizi: Riscaldamento di oggi, I tuoi errori, Tattica del giorno, Sicura o no?, Partita di abitudini, Aperture e gambetti, Finali, Scacchiera libera. Solo righe: ogni esercizio si apre da solo sullo schermo. Una cosa nuova va dentro una riga che c'è già, se possibile.
- I tuoi errori (`rigaE`, `errAp`): i 5 esercizi dalle proprie partite. Mentre l'app cerca le posizioni lo dice la riga stessa.
- Riscaldamento di oggi (`rigaC`, `caldoOggi`, `apriC`): la prima riga di Esercizi, circa 10 minuti prima di giocare. Quattro parti in ordine: una lezione di apertura (la mai vista o la più vecchia), 2 posizioni di Contro i gambetti (saltate se la lezione era già su un gambetto), Sicura o no?, un finale di Re (la prima volta "Le basi"). Un tocco apre la parte che manca, e alla fine di ognuna il tasto giallo porta alla successiva (`poiC`), mai ad altri esercizi uguali; vale anche se l'esercizio è stato fatto dalla sua riga, e per il mediogioco vale anche la Tattica del giorno. Niente serie di giorni né punteggi.
- Finali (`rigaF`, `FINRE`, `BASI`, `apriRe`, `giudRe`, `difendeRe`): una riga in Esercizi che si apre sul posto, con "Le basi" (7 mosse), "Gioca un finale di Re" e i matti in 3 minuti. Prima i finali delle proprie partite, se il risultato è chiaro, poi quelli di `FINRE`, da partite vere del livello. L'avversario non regala mai il risultato: se è pari sceglie come una persona, ma mai una mossa che perde. Le persone al livello buttano un finale vinto nel 6% delle mosse e ne perdono uno pari nel 14%. Dopo un errore si dice se serviva il Re o un pedone, mai la mossa. Se il motore non è sicuro, non si giudica. Niente barra della posizione: direbbe "un po' meglio" di un finale già perso.
- Aperture e gambetti (`LEZIONI`, `giudA`, `rigaA`): lezioni e "Contro i gambetti" raccolte in una sola riga in Esercizi, che si apre e si chiude sul posto. All'inizio è chiusa; tornando da una lezione resta aperta. Nascono dalle difficoltà viste in partite vere, non dai gambetti rari. Un'idea, poche mosse da giocare, l'errore da evitare provato dalla parte di chi lo punisce, poi "Continua la partita". Ogni mossa possibile in ogni posizione va controllata con Stockfish: mai bocciare una mossa buona ("Va bene anche questa") né approvare un errore, e il motivo deve essere vero. Domande di una riga anche a 320 px, così scacchiera e tasti non si spostano. L'Italiana viene per prima: è l'apertura principale col Bianco. "Contro il Fried Liver" è dalla parte di chi si difende: nelle partite vere contro Cg5 si giocava De7, perdendo f7. "Gambetto di Re" (`re`) e "Gambetto di Donna" (`gdonna`) sono i più frequenti al livello (13.418 partite dell'archivio Lichess, giocatori 850-1150): insegnano a continuare, mentre "Contro i gambetti" resta per allenarsi su posizioni singole. "Matto del barbiere" è la chiave `donna`: non cambiarla, ci sono i progressi. Prossime in lista: Scozzese, Caro-Kann.
- Contro i gambetti (`GAMBETTI`, `apriG`): dentro Aperture e gambetti. Ci si difende dai gambetti, non si impara a giocarli. Prima i più comuni al livello: Donna e Re, poi Viennese, Danese e gli altri. Due tipi: come rispondere (tutte le mosse buone valgono, la prima è la più semplice) e come punire, da partite vere. Non conta per la Tattica del giorno.
- Una tattica non può avere come risposta mostrata una mossa contraria agli habits, per esempio la Donna che chiude i propri pezzi (De7, De2). Se è l'unica soluzione la posizione si toglie; se ci sono altre mosse buone, si mostra quella più adatta.
- La lezione della partita: una riga in Partite, subito sopra il cursore delle mosse: deve vedersi anche dopo "Analizza tutta la partita". Fino a 3 momenti senza errore grave, prima i temi di posizione. Prima si prova, poi mossa, perché, "Cerca" ed "Evita" (una frase ciascuno). Segue il livello (`VISTA`): fino a 1100 niente varianti lunghe né matti lontani, si spiega il concetto di posizione. Il perché dice solo cose controllate sulla scacchiera (`motivo`): se il motivo non è chiaro, il momento si salta, mai inventarlo. I primi posti sono dei tatticismi di base, al massimo due (`cercaTattica`, `tema`): uno mancato e uno concesso; se non ce ne sono, uno trovato da ripassare. Contano anche i colpi giocati davvero, non solo la mossa preferita dal motore. Ha un nome, guadagna in 2 mosse al massimo ed è controllato dal motore; alla fine 2 posizioni simili, se ce ne sono di adatte al livello. Con errori in rosso la lezione finale resta quella. Stessa disposizione di Sicura o no?.
- Tattica del giorno, 5 esercizi, Sicura o no? e lezione hanno la stessa disposizione: esito sopra la scacchiera, tasti subito sotto e sempre nello stesso punto, testi sotto i tasti.
- Rivedi la partita (`apriR`, `cercaChiave`, `colpa`): il tasto giallo in Partite, l'unico in evidenza; lezione, momento che ha deciso e analisi restano sotto, più piccoli. Tre passi: il momento che è costato di più, la prova, poi il perché con una domanda da portare via e "Continua la partita". Un solo momento, preceduto da un altro solo se serve (`avvio`): la risposta a un gambetto che non era fra quelle buone (`gambettoDi`, dalle posizioni di `GAMBETTI`), oppure l'errore di poche mosse prima da cui non ci si è più ripresi. Usa la schermata della lezione. Il perché dice solo cose controllate: prima i motivi concreti, uno di posizione solo se non c'è altro. Accetta ogni mossa che evita l'errore (margine 10). "Il momento che ha deciso" indica la stessa mossa (`momento`).
- Se le regole del livello non trovano errori, al posto del conteggio si legge "Nessun errore semplice" e si rimanda a Rivedi la partita: il conteggio pieno faceva credere a una partita perfetta.
- Una partita persa non deve sembrare perfetta: se non ci sono errori semplici, la riga della lezione dice che qualcosa è sfuggito. Dopo la lezione o l'analisi compare "Il momento che ha deciso" (`decisiva`), solo nelle sconfitte e solo se il motore lo conferma.
- Sotto i 700 anche mosse posizionali e tatticismi di base (attacco doppio, inchiodatura, infilata), perché preparano fino a 1100. Nelle correzioni delle partite compaiono solo quelli con un nome, come "si può fare meglio", senza entrare in obiettivi e abitudini. In partita restano vietati gambetti e sacrifici.
- Niente account, notifiche, punteggi o pubblicità.

## Principi scacchistici

- Contano le abitudini del livello, non la mossa migliore del motore. Stockfish serve da controllo: nessun consiglio deve perdere materiale.
- Fino a 1550: e4, Cf3, Cc3, Ac4, arrocco, d3. Col Nero e5 contro e4, d5 contro d4. Cambi alla pari sempre, pezzi gratis sempre, niente gambetti.
- RPM = mossa di pedone a caso, quando non c'è niente di urgente.
- Quando si continua una partita (Rigioca, Gioca da qui, Continua la partita) l'avversario è del livello dell'utente ma attento (`solido`): sceglie come una persona (`scegliU`), senza gli errori clamorosi. Non deve sembrare un 2000. Gli avversari veri intorno a 600 perdono in media 4,2 punti a mossa, con il 4% di errori oltre 25 (400 mosse); lui circa 3, e nessuno oltre 25 su 239 posizioni. Se lo cambi, rimisuralo.
- L'avversario simulato (`scegliU`, `caldo`), ora solo nella Partita di abitudini, è tarato su partite vere intorno a 600. Se cambi motore o numero di nodi, va ricontrollato. Le prime mosse vengono da partite vere (`APERTURE`, `USUALI`): nelle prime 10 la perdita media deve restare intorno a 6 punti di probabilità di vittoria. Dopo la 10 (`UMANO`) il confronto si fa con partite rapid di chess.com intorno a 600, non con Lichess: le persone lasciano un pezzo nel 4% circa delle mosse e trovano una mossa buona nel 65%. L'avversario deve stare lì o poco sopra, anche quando è sotto: meglio un po' troppo forte che troppo scarso.

## Attenzione

- Le posizioni di `TATTICHE`, `GAMBETTI`, `FINRE` e `SICURE` sono controllate una per una con Stockfish: se ne aggiungi, controllale allo stesso modo. Devono venire da partite vere, mai simulate: quelle simulate sembrano improbabili. Niente link alle partite di origine.
- Al motore non vanno mai mandate posizioni senza mosse legali: si blocca.
- Chess.com può rispondere con copie vecchie di parecchi minuti, anche per l'elenco dei mesi: il mese in corso si chiede sempre (`fetchGames`), anche se non è nell'elenco.
- Il PGN incollato dal telefono arriva in forme diverse (virgolette curve, righe unite, solo il link): `parsePgn` le accetta o dice cosa manca. Dopo "Analizza PGN" la partita deve comparire subito sullo schermo, e gli errori accanto al pulsante.
- Ogni testo che arriva da chess.com o da un PGN passa da `esc()`.
- I progressi stanno in `localStorage` con chiavi `coach.*`: non cambiarne il formato senza convertire i dati vecchi.
- Il repository è pubblico: niente nomi utente, avversari, link a partite o dati personali nel codice e negli esempi.

## Prima di pubblicare

Prova a 375 px, 320 px e su PC: apertura di una partita, scorrimento, "Rigioca questa mossa", un esercizio, Andamento e Programma. Nessun errore in console.
