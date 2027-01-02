# Chess Habits Tool

Uno strumento gratuito che rilegge le tue partite di chess.com e ti dice **quale abitudine hai saltato**, in base al tuo livello, da 0 a 2000.

**[Apri il tool](https://locodeiv.github.io/chess-habits-tool/)**: funziona dal browser, su telefono e PC. Non c'è niente da installare.

## L'idea

Nasce da **Building Habits**, la serie YouTube del GM Aman Hambleton sul canale [ChessBrah](https://www.youtube.com/@chessbrah). Il concetto è semplice: si scelgono poche regole adatte al proprio livello, si applicano **in ogni partita** e se ne aggiungono altre solo quando le prime sono diventate automatiche.

I motori di analisi indicano la mossa migliore, spesso impossibile da trovare da soli. Questo tool prova a rispondere a una domanda più utile: **qual è la sola cosa da fare meglio nella prossima partita?**

## I quattro livelli

Il livello si sceglie da solo, in base al punteggio della cadenza che giochi di più. Puoi anche cambiarlo a mano.

| Livello | Cosa conta | Cosa controlla il tool, oltre ai livelli prima |
| --- | --- | --- |
| **0-700** | Poche regole, niente tattiche | Pezzi in presa, pezzi gratis, arrocco, sviluppo, attacchi prematuri, cambi, Re nel finale, premosse |
| **700-1100** | Le tattiche semplici | Tattiche brevi mancate o concesse, pedoni verso il centro, Torri dietro ai pedoni passati |
| **1100-1550** | Gioco attivo e aperture | Apertura giocata, con il link a chess.com |
| **1550-2000** | Strutture, finali, sacrifici ragionati | Cambi giusti in base al materiale, pedoni deboli, Torri sulle colonne |

Alcune regole valgono solo ai livelli bassi e poi spariscono, per esempio "cambia sempre i pezzi". Altre, come "gioca attivo", non si possono misurare in automatico: il tool le elenca e le lascia a te.

## Cosa trovi dentro

| Sezione | A cosa serve |
| --- | --- |
| **Partite** | Le ultime 20 partite, con le abitudini rispettate e quelle saltate |
| **Esercizi** | Il riscaldamento prima di giocare, i tuoi errori da rigiocare, tattiche, aperture, gambetti e finali |
| **Andamento** | Il grafico del tuo Elo, quanti pezzi lasci in presa a partita, il numero che dipende da te, e in quale fase sbagli di più: apertura, mediogioco o finale. Con almeno 4 sconfitte dice anche **come perdi** più spesso: un pezzo in presa, un matto non visto o il tempo |
| **Programma** | Il compito di oggi in cima, poi regole, video, lezioni di Lichess e due settimane guidate per ogni livello |

## Come si usa

1. Apri il tool e scrivi il tuo nome utente di chess.com.
2. Gioca una partita con tempo lungo, meglio 15+10.
3. Leggi la riga in alto (toccala per i dettagli): **un solo obiettivo per 5 partite**, scelto dai tuoi errori più frequenti. Sotto c'è la domanda da farti mentre giochi, per esempio "Cosa può prendere?". Con almeno 4 partite buone su 5 si passa al prossimo, altrimenti si ripete. Le partite bullet non contano.
4. Prima di giocare fai il **Riscaldamento di oggi**, in Esercizi. Quando hai tempo, **I tuoi errori**.
5. Dopo una partita tocca **Rivedi la partita**: ti porta al momento più importante, provi tu una mossa migliore, poi vedi il perché e una domanda da ricordare. Basta questo.
6. Se vuoi guardare di più, scorri la partita dall'inizio: i punti sulla linea sono le mosse da rivedere. Sugli errori la risposta resta coperta, così **prima provi tu** con **Rigioca questa mossa**. Poi puoi scoprirla.

**Tutta la partita** è una scacchiera da scorrere mossa per mossa. Ogni tua mossa è giudicata con le regole del tuo livello, e Stockfish controlla i consigli: se una mossa regolare perde molto, te lo dice. Un **assistente**, il cavallo, spiega in una o due frasi il principio dietro ogni tua mossa (centro, sviluppo, cambio, RPM) o perché è un errore. Se lasci un pezzo in presa, dice quale e chi lo attacca. Lo fa anche mentre rigiochi. Commenta anche le mosse dell'avversario: cosa fanno e cosa minacciano. La **mossa suggerita** segue le regole del livello e, fino a 1550, il sistema dei Quattro Cavalli (e4, Cf3, Cc3, Ac4, arrocco, d3). È una simulazione delle regole pubblicate, non mosse scelte da ChessBrah.

**Voce:** tocca l'altoparlante nel fumetto per farti leggere il commento alle tue mosse e a quelle dell'avversario, tocca di nuovo per spegnerla. È ciano quando è accesa, grigio con una croce quando è spenta. Usa la voce italiana del dispositivo, che ricorda la tua scelta: se manca, il pulsante non compare. Su iPhone l'app chiede di farsi sentire anche in silenzioso, ma dipende dalla versione di iOS. Con la voce accesa la musica di altre app può fermarsi.

**Rigioca questa mossa** ti fa continuare la partita vera contro un avversario del tuo livello ma attento: può sbagliare, ma non fa errori clamorosi. Vale per tutte le partite che continui. Nella **Partita di abitudini** invece sbaglia come un giocatore del tuo punteggio: è tarato su partite vere intorno a 600, agli altri livelli è una stima. Sul telefono tocchi il pezzo e poi la casella; dal computer puoi anche trascinarlo col mouse. Puoi annullare una mossa o chiedere un suggerimento, e se cambi scheda la partita ti aspetta.
La scacchiera ha colori e segni come su chess.com e sul telefono arriva ai bordi. Le **caselle gialle** sono la mossa giocata, la **freccia arancione** è la mossa consigliata e la **freccia rossa** è la risposta dell'avversario.

### Dopo la partita

**Rivedi la partita**, il tasto giallo in Partite: il momento che ti è costato di più. Cerca circa 15 secondi, poi riprovi la mossa. Se i problemi erano iniziati prima, parte da lì. Se l'avversario ha giocato un gambetto comune e la tua risposta non era fra quelle buone, ne dice il nome, ti fa provare la risposta semplice e con **Allenati** ti porta alle posizioni su quel gambetto. Alla fine puoi toccare **Continua la partita** e giocare da lì contro un avversario attento. Se il motivo dell'errore non è chiaro te lo dice, senza inventarlo.

**La lezione della partita**, in Partite, sopra il cursore delle mosse: fino a 3 momenti in cui si poteva giocare meglio, anche senza errori gravi. Prima provi tu, poi vedi la mossa consigliata, il perché, cosa cercare e cosa evitare la prossima volta. Le spiegazioni seguono il tuo livello: fino a 1100 idee semplici e solo ciò che si perde o si prende subito, dopo anche linee di qualche mossa. Se il motivo non è chiaro, il momento non viene mostrato. Se nella partita c'erano tatticismi di base (attacco doppio, inchiodatura, infilata, attacco di scoperta, difensore inchiodato o da togliere, matto in una), vengono per primi: quello che hai mancato e quello che hai permesso a lui, oppure uno che hai trovato, da ripassare. Poi puoi provare 2 posizioni simili. Se nella partita ci sono errori in rosso, restano la prima cosa da sistemare. Se hai perso, dopo la lezione o l'analisi compare anche **Il momento che ha deciso**: un tocco e vai a quella mossa.

**Le sue partite**, accanto a "Tutta la partita": apre le ultime 20 partite del tuo avversario, viste dalla sua parte, con due frasi su come gioca e quanti pezzi lascia in presa rispetto a te. **Contro di te** confronta la vostra partita con le sue ultime 10 della stessa cadenza e dice se ha giocato meglio o peggio del solito: ci mette circa un minuto, intanto puoi guardare le altre. **Torna alle mie** ti riporta dove eri. Per guardare un altro giocatore, apri la riga col tuo nome utente e tocca **Guarda le partite di un altro giocatore**. Obiettivo, Andamento ed esercizi restano sempre i tuoi. Usalo dopo la partita, non mentre giochi.

### Gli esercizi

Le righe della scheda Esercizi, nell'ordine in cui le trovi.

**Riscaldamento di oggi**: circa 10 minuti prima di giocare. Una lezione di apertura, 2 gambetti, Sicura o no? e un finale di Re. Alla fine di ogni parte il tasto giallo ti porta alla successiva. Se ti fermi, tocca la riga e riprendi da lì.

**I tuoi errori**: 5 posizioni al giorno prese dalle tue partite, da rigiocare. Prima di muovere rispondi a una domanda: cosa può prendere lui? Quelle sbagliate tornano il giorno dopo.

**Tattica del giorno**: 3 posizioni brevi. Finite quelle, con **Ancora una** ne fai quante vuoi. Le posizioni sono circa 1.500, dentro l'app: funzionano anche senza connessione. Il menu in alto cambia il livello delle sole tattiche. Una parte dal tuo errore più frequente nelle ultime partite, una è una mossa posizionale (fino a 1550), le altre sono tattiche. Fino a 700 trovi pezzi gratis, pezzi da salvare, matto in una mossa, attacco doppio, inchiodatura e infilata, che preparano al livello dopo. Salendo arrivano matto in due, attacco di scoperta e difensori da togliere. Se sbagli, la risposta resta coperta finché non la chiedi e la posizione torna un altro giorno.

**Sicura o no?**: 10 mosse giocate davvero in partite vere, cambi compresi. La freccia mostra la mossa e tu dici con un tocco se è sicura o se lascia qualcosa. Poi vedi chi può prendere e perché. Quelle sbagliate tornano dal giorno dopo.

**Partita di abitudini**: una partita dalla prima mossa contro un avversario del tuo livello, una volta col Bianco e una col Nero. Lui gioca le aperture più comuni a quel livello, prese da partite vere. Il cavallo commenta ogni mossa e ti avvisa se salti un'abitudine: un pezzo in presa, l'arrocco rimandato, un cambio alla pari non fatto. Alla mossa 10 vedi quali habits hai rispettato e quali no, poi puoi fermarti o continuare fino alla fine.

**Aperture e gambetti**: tocca **Apri** per vedere le lezioni e **Contro i gambetti**.

- **Italiana**: una lezione sulla nostra apertura col Bianco, in 8 mosse. Cavallo, Alfiere, arrocco, d3, cosa fare quando un Alfiere blocca il tuo Cavallo e il pedone che sembra gratis ma non lo è. Alla fine puoi continuare la partita da lì.
- **Matto del barbiere**: una lezione in 9 mosse. Impari a fermare il matto, a rispondere quando l'avversario porta fuori la Donna alla seconda mossa, e provi tu la punizione dell'errore più comune. Alla fine puoi continuare la partita da lì.
- **Contro il Fried Liver**: una lezione col Nero in 9 mosse, per quando l'avversario porta Alfiere e Cavallo contro f7. Impari a fermare l'idea, a rispondere se arriva lo stesso e a uscirne bene. L'errore più comune lo punisci tu. Alla fine puoi continuare la partita da lì.
- **Gambetto di Re** e **Gambetto di Donna**: due lezioni col Nero in 9 mosse, sui due gambetti che si incontrano di più. Giochi le risposte più semplici contro le mosse più comuni, vedi gli errori da punire, e alla fine continui la partita da una posizione sana.
- **Contro i gambetti**: 149 posizioni per difenderti quando l'avversario ti offre un pedone in apertura. In alcune scegli come rispondere, in altre punisci un errore visto in partite vere. Si parte dai più comuni, Gambetto di Donna e Gambetto di Re. Ne fai quante vuoi, e quelle sbagliate tornano dal giorno dopo.

**Finali**: tocca **Apri**. **Le basi** sono 7 mosse su quando muovere il Re e quando spingere. Con **Gioca un finale di Re** parti da una posizione vera, a volte da una tua partita, contro un avversario che non regala niente. Se sbagli, l'app dice se serviva il Re o un pedone: tocca Annulla e riprova. Ci sono anche i matti da dare in 3 minuti, con la Donna o con la Torre.

**Scacchiera libera**: muovi tu il Bianco e il Nero, e dopo ogni mossa vedi se era la migliore, buona o un errore. La mossa giusta resta coperta: tocca **Cosa era meglio** per la mossa appena fatta, **Mossa migliore** per quella da fare. Con le frecce torni indietro e provi un'altra strada. Da una partita, **Studia** apre la stessa scacchiera in quel punto, con tutte le mosse: utile per ristudiare un gambetto.

## Installarlo come app

- **iPhone:** apri il link in Safari o Chrome, tocca Condividi e poi "Aggiungi alla schermata Home". In Chrome il pulsante Condividi sta accanto all'indirizzo.
- **Android:** apri il link in Chrome, poi menu con i tre puntini e "Aggiungi a schermata Home" o "Installa app".

Si apre a tutto schermo con la sua icona e si aggiorna da solo. Serve la connessione per caricare le partite.

## I tuoi dati

Non servono registrazione né password. Le partite arrivano dall'API pubblica di chess.com e l'analisi avviene nel browser. Nome utente e progressi restano salvati sul dispositivo. Per portarli su un altro usa **Copia i progressi**, sotto il nome utente.

## Limiti

- Il controllo delle mosse vede fino a due mosse avanti: ogni tanto segnala come errore una mossa giusta, o ne perde uno.
- Dal livello 700 in su l'analisi è più lunga: su un telefono può richiedere diversi secondi a partita.
- Piani, sacrifici posizionali e combinazioni lunghe restano al tuo giudizio.
- Alcune soglie, come "arrocco entro la mossa 10", e i programmi di 14 giorni sono scelte di questo progetto, non di ChessBrah.

## Dettagli tecnici

Tutto il tool è in `index.html`, HTML e JavaScript senza librerie: per provarlo in locale basta aprirlo nel browser. `manifest.webmanifest`, `sw.js` e le icone servono solo a installarlo come app.

## Fonti e crediti

- Metodo: [Building Habits V2](https://www.youtube.com/playlist?list=PLUjxDD7HNNThwCNW3f36RZcMxPwQIjYae) di ChessBrah. Questo è un progetto personale **non affiliato** a ChessBrah, Chess.com o Lichess: per imparare il metodo, guarda i loro video.
- Regole per livello: i quattro regolamenti della serie originale, raccolti negli [appunti di lavantien](https://www.chess.com/blog/lavantien/my-study-notes-extracted-from-chessbrahs-building-habits-and-bullet-habits-series) su chess.com e da [The Chess Journal](https://www.chessjournal.com/chessbrah-habits/).
- Tattiche: [raccolta pubblica di Lichess](https://database.lichess.org/#puzzles), licenza CC0, ricontrollate con Stockfish. Le posizioni posizionali e quelle con un pezzo da salvare vengono dalle [partite vere dello stesso archivio](https://database.lichess.org/#standard_games).
- Lezioni interattive: [Lichess Practice](https://lichess.org/practice).
- Carattere: Inter, caricato da Google Fonts.
- Motore dell'analisi completa: [Stockfish.js](https://github.com/nmrugg/stockfish.js) 10, licenza GPL, versione WebAssembly [di Niklas Fiekas](https://github.com/niklasf/stockfish.js), caricata da cdnjs e controllata con la sua impronta. Gira nel browser e, dopo il primo uso, anche senza connessione.
- Pezzi: basati sul set di Colin M.L. Burnett, da Wikimedia Commons.
