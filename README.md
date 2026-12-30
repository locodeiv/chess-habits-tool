# Chess Habits Tool

Uno strumento gratuito che rilegge le tue partite di chess.com e ti dice **quale abitudine hai saltato**, in base al tuo livello, da 0 a 2000.

**[Apri il tool](https://locodeiv.github.io/chess-habits-tool/)**: funziona dal browser, su telefono e PC. Non c'è niente da installare.

## L'idea

Nasce da **Building Habits**, la serie YouTube del GM Aman Hambleton sul canale [ChessBrah](https://www.youtube.com/@chessbrah). Il concetto è semplice: si scelgono poche regole adatte al proprio livello, si applicano **in ogni partita** e se ne aggiungono altre solo quando le prime sono diventate automatiche.

I motori di analisi indicano la mossa migliore, spesso impossibile da trovare da soli. Questo tool prova a rispondere a una domanda più utile: **qual è la sola cosa da fare meglio nella prossima partita?**

## I quattro livelli

Il livello si sceglie da solo, in base al punteggio della tua ultima partita. Puoi anche cambiarlo a mano.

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
| **Esercizi** | 5 posizioni al giorno prese dai tuoi errori, da rigiocare. Prima di muovere rispondi a una domanda: cosa può prendere lui? Quelle sbagliate tornano il giorno dopo. In più, un finale da giocare contro il motore |
| **Andamento** | Il grafico del tuo Elo e quanti pezzi lasci in presa a partita, il numero che dipende da te |
| **Programma** | Il compito di oggi in cima, poi regole, video, lezioni di Lichess e due settimane guidate per ogni livello |

## Come si usa

1. Apri il tool e scrivi il tuo nome utente di chess.com.
2. Gioca una partita con tempo lungo, meglio 15+10.
3. Leggi la riga in alto (toccala per i dettagli): **un solo obiettivo per 5 partite**, scelto dai tuoi errori più frequenti. Con almeno 4 partite buone su 5 si passa al prossimo, altrimenti si ripete.
4. Fai i 5 esercizi del giorno.
5. Se un errore non ti è chiaro, **Rigiocala** ti fa giocare 5 mosse da quella posizione e le giudica con le regole del tuo livello, non con la mossa perfetta. I pezzi si trascinano o si toccano, e **Suggerimento** propone una mossa adatta al tuo livello e controllata da Stockfish. **Chiedi al motore** mostra la mossa di Stockfish e come può continuare. **Tutta la partita** è una scacchiera da scorrere mossa per mossa: ogni tua mossa è giudicata con le regole del tuo livello, anche quando un attacco piacerebbe al motore. Per ogni tua mossa vedi anche la **mossa suggerita**: segue le regole del livello e, fino a 1550, il sistema dei Quattro Cavalli (e4, Cf3, Cc3, Ac4, arrocco, d3). È una simulazione delle regole pubblicate, non mosse scelte da ChessBrah. **Gioca da qui** ti fa riprendere la partita da quella posizione contro Stockfish, che sbaglia più o meno come un giocatore del tuo punteggio: è tarato su partite vere intorno a 600, agli altri livelli è una stima. Una barra mostra chi sta meglio in ogni posizione, e un pulsante fa analizzare al motore tutta la partita.

Sulla scacchiera le **caselle gialle** sono la mossa giocata, la **freccia arancione** è la mossa consigliata e la **freccia rossa** è la risposta dell'avversario.

## Installarlo come app

- **iPhone:** apri il link in Safari o Chrome, tocca Condividi e poi "Aggiungi alla schermata Home". In Chrome il pulsante Condividi sta accanto all'indirizzo.
- **Android:** apri il link in Chrome, poi menu con i tre puntini e "Aggiungi a schermata Home" o "Installa app".

Si apre a tutto schermo con la sua icona e si aggiorna da solo. Serve la connessione per caricare le partite.

## I tuoi dati

Non servono registrazione né password. Le partite arrivano dall'API pubblica di chess.com e l'analisi avviene nel browser. Nome utente e progressi restano salvati sul dispositivo, quindi telefono e PC non si sincronizzano.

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
- Lezioni interattive: [Lichess Practice](https://lichess.org/practice).
- Carattere: Inter, caricato da Google Fonts.
- Motore dell'analisi completa: [Stockfish.js](https://github.com/nmrugg/stockfish.js) 10, licenza GPL, caricato da cdnjs. Gira nel browser.
- Pezzi: basati sul set di Colin M.L. Burnett, da Wikimedia Commons.
