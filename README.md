# Coach Abitudini

Uno strumento gratuito che rilegge le tue partite di chess.com e ti dice **quale abitudine hai saltato**, non quale mossa avrebbe giocato il computer.

**[Apri il Coach](https://locodeiv.github.io/coach-abitudini/)**: funziona dal browser, su telefono e PC. Non c'è niente da installare.

## L'idea

Nasce da **Building Habits**, la serie YouTube di [ChessBrah](https://www.youtube.com/@chessbrah). Il concetto è semplice: ai livelli bassi non si perde perché mancano tattiche brillanti o aperture a memoria. Si perde perché si lasciano pezzi in presa, si sviluppa tardi e si gioca di fretta.

Quindi si scelgono poche regole, si applicano **in ogni partita** e se ne aggiungono altre solo quando le prime sono diventate automatiche.

I motori di analisi fanno il contrario: indicano la mossa migliore, spesso impossibile da trovare per un principiante. Questo Coach prova a rispondere a una domanda più utile: **qual è la sola cosa da fare meglio nella prossima partita?**

## Le abitudini che controlla

Sono quelle del primo livello, fino a circa 700 Elo:

- Non lasciare pezzi in presa
- Prendere i pezzi gratis
- Arroccare appena possibile
- Raggiungere la posizione ideale: pedoni al centro, pezzi fuori, torri collegate
- Sviluppare prima di attaccare
- Cambiare i pezzi quando il cambio è alla pari
- Portare il Re verso il centro nel finale
- Non usare le premosse
- Giocare fino alla fine

## Cosa trovi dentro

| Sezione | A cosa serve |
| --- | --- |
| **Partite** | Le ultime 20 partite, con le abitudini rispettate e quelle saltate |
| **Esercizi** | 5 posizioni al giorno prese dai tuoi errori, da rigiocare. Quelle sbagliate tornano il giorno dopo |
| **Andamento** | Quanti pezzi lasci in presa a partita. È il numero da guardare, al posto dell'Elo |
| **Programma** | Due settimane guidate: un video breve, una partita e una regola al giorno |

## Come si usa

1. Apri il Coach e scrivi il tuo nome utente di chess.com.
2. Gioca una partita con tempo lungo, meglio 15+10.
3. Leggi solo il riquadro **"Una sola cosa per la prossima partita"**.
4. Fai i 5 esercizi del giorno.

Sul telefono puoi scegliere "Aggiungi a schermata Home" dal menu del browser e aprirlo come un'app.

## I tuoi dati

Non servono registrazione né password. Le partite arrivano dall'API pubblica di chess.com e l'analisi avviene nel browser. Nome utente e progressi restano salvati sul dispositivo, quindi telefono e PC non si sincronizzano.

## Limiti

- Il controllo delle mosse è volutamente semplice e ogni tanto segnala come errore una mossa giusta.
- Le regole sono pensate per principianti. Più in alto servono anche le eccezioni.
- Le partite nuove possono comparire con qualche minuto di ritardo.

## Dettagli tecnici

Un solo file `index.html`, in HTML e JavaScript senza librerie. Per provarlo in locale basta aprirlo nel browser.

## Crediti

- Metodo: Building Habits di ChessBrah. Questo è un progetto personale **non affiliato** a ChessBrah, Chess.com o Lichess: per imparare il metodo, guarda i loro video.
- Pezzi: basati sul set di Colin M.L. Burnett, da Wikimedia Commons.
