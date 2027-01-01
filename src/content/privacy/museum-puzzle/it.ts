import type { PrivacyPolicy } from "../../policy";

export const it: PrivacyPolicy = {
  title: "Informativa sulla privacy",
  updated: "1 gennaio 2027",
  intro:
    "Questa informativa spiega che cosa fa dei tuoi dati il gioco Puzzle del Museo, creato da SaturnWave. Vale per la versione attuale del gioco su Android e, quando vi sarà pubblicato, su iPhone e iPad.",
  sections: [
    {
      heading: "In breve",
      paragraphs: [
        "Il gioco tiene la tua partita sul telefono e, finché il salvataggio cloud è attivo, una copia dei tuoi progressi e del tuo portafoglio in un account sui server di Unity Gaming Services. Gli acquisti passano da Google Play o dall'App Store e vengono verificati dal nostro codice server presso Unity. Su Android la pubblicità arriva da AdMob, un servizio di Google, e uno spot si apre solo quando lo chiedi tu; per avere uno spot pronto, Google riceve, tra le altre cose, il tuo indirizzo IP e l'ID pubblicità del tuo telefono. Se lo permetti, il gioco invia ad Aptabase brevi statistiche senza alcun ID. Il gioco non ti chiede mai nome, indirizzo email o password.",
      ],
    },
    {
      heading: "Chi è il titolare",
      paragraphs: [
        "Il titolare del trattamento dei dati descritti qui è SaturnWave (Arcan Caglayan), Edmonton, Alberta, Canada. Puoi scriverci a saturnwave.apps@gmail.com.",
      ],
    },
    {
      heading: "Che cosa resta sul tuo telefono",
      paragraphs: [
        "Il gioco tiene sul tuo telefono i tuoi progressi, il tuo portafoglio (monete, vite e booster, comprese le monete acquistate), le tue impostazioni e i registri dei tentativi di livello che giochi.",
        "Il registro di un tentativo contiene il numero del livello, le mosse, l'esito e i booster usati. Non contiene alcun nome né informazioni sul tuo telefono, solo un identificativo casuale che il gioco ha assegnato a questo telefono. I registri dei tentativi non lasciano mai il telefono.",
      ],
    },
    {
      heading: "Il salvataggio cloud e il tuo account giocatore",
      paragraphs: [
        "Il gioco ti apre un account giocatore invisibile. Non chiede nome, indirizzo email o password; un ID giocatore casuale identifica l'account. I tuoi progressi, il tuo portafoglio e l'elenco dei tuoi acquisti sono conservati in questo account sui server di Unity Gaming Services, che Unity Technologies gestisce per nostro conto.",
        "Senza Internet il gioco funziona allo stesso modo; il salvataggio si sincronizza quando torni online. Le tue impostazioni, la tua scelta sulle statistiche e i registri dei tuoi tentativi non fanno parte del salvataggio cloud. Puoi disattivarlo con l'interruttore Salvataggio cloud in Impostazioni > Account e salvataggio cloud; allora il gioco non si collega a nessun account e non sincronizza nulla.",
      ],
    },
    {
      heading: "Google Play Games e Game Center",
      paragraphs: [
        "Se Google Play Games (Game Center su iPhone e iPad) è attivo sul tuo telefono, il tuo account può esservi collegato, così il tuo salvataggio ritorna su un telefono nuovo. Per questo Google o Apple conferma a Unity il tuo ID giocatore in questo gioco; nome, indirizzo email ed elenco degli amici non arrivano mai al gioco.",
      ],
    },
    {
      heading: "Acquisti",
      paragraphs: [
        "Gli acquisti li gestiscono Google Play o l'App Store; i dati della tua carta e di pagamento non arrivano mai né al gioco né a noi.",
        "Per capire se un acquisto è reale, il gioco invia la registrazione d'acquisto fornita dallo store (il prodotto, il numero d'ordine e la registrazione firmata dello store) al nostro codice server presso Unity. Il server la verifica con Google Play o Apple e conserva l'esito nel tuo account. Gli acquisti rimborsati vengono segnati in questo elenco. Per prevenire le frodi, una traccia anonima dei tuoi acquisti viene conservata per 36 mesi, anche dopo che hai eliminato i tuoi dati.",
      ],
    },
    {
      heading: "Pubblicità",
      paragraphs: [
        "Su Android il gioco mostra la pubblicità di AdMob, un servizio di Google; le versioni uscite prima del 2027 non ne mostrano. Uno spot si apre solo quando lo chiedi tu, per mosse in più o per monete, e il gioco resta lo stesso se non ne guardi mai uno. Su iPhone e iPad il gioco non mostra pubblicità.",
        "Perché uno spot sia pronto quando lo chiedi, il gioco ne richiede uno a Google quando inizi un livello e quando apri il negozio del gioco. Google riceve allora il tuo indirizzo IP (che può indicare la tua posizione approssimativa), l'ID pubblicità del tuo telefono, l'ID che Google dà ai nostri giochi su questo telefono, informazioni sul telefono e sul gioco, l'apertura del gioco, i tuoi tocchi e gli spot che guardi, oltre a dati di diagnostica su come funziona l'app. Google li usa per mostrare e misurare la pubblicità, per prevenire le frodi e, dove è consentito, per scegliere la pubblicità in base ai tuoi interessi. Come Google usa i dati di app come questa: https://policies.google.com/technologies/partner-sites",
        "Decidi tu se la pubblicità viene scelta in base ai tuoi interessi. Nello Spazio economico europeo, nel Regno Unito e in Svizzera il modulo di Google te lo chiede prima di caricare qualsiasi pubblicità; Impostazioni > Scelte sulla pubblicità lo riapre. Negli Stati degli USA la cui legge ti dà il diritto di rifiutare la pubblicità personalizzata, Impostazioni > Scelte sulla pubblicità apre il modulo di Google previsto per questo. A ogni avvio il gioco chiede a Google se il modulo è necessario dove ti trovi; con questa domanda Google riceve il tuo indirizzo IP e informazioni sul telefono e sul gioco, ma non l'ID pubblicità. In Turchia e in Canada, e quando il tuo Paese non è noto, la pubblicità personalizzata è disattivata finché non la attivi nelle Impostazioni; negli altri Paesi all'inizio è attiva, e puoi disattivarla quando vuoi nelle Impostazioni. Google Play dice al gioco qual è il Paese del tuo account; il gioco non lo invia da nessuna parte. Puoi reimpostare o eliminare l'ID pubblicità nelle impostazioni del telefono.",
      ],
    },
    {
      heading: "Che cosa riceve Unity",
      paragraphs: [
        "La libreria degli acquisti del gioco è di Unity. A ogni tentativo di acquisto Unity riceve il prodotto, il prezzo, la ricevuta dello store, il modello e la lingua del tuo telefono e, su iPhone e iPad, l'identificativo dell'app che Apple dà al tuo dispositivo; Unity li usa per i suoi registri contabili, per i suoi obblighi di legge e per prevenire le frodi.",
        "Finché il salvataggio cloud è attivo, la stessa libreria chiede a Unity le proprie impostazioni quando il gioco si collega a Unity (con l'ID che Unity dà a questa installazione e la versione del gioco) e, a ogni accesso al tuo account, invia a Unity un avviso di accesso: il tuo codice giocatore, gli ID che Unity dà a questa installazione, il modello del telefono, la versione del sistema, la lingua e le impostazioni regionali, la dimensione della memoria e l'ora in cui il telefono è stato acceso, la versione del gioco, quando è stato installato e se viene da uno store. Nessun ID pubblicità viene inviato. Questi invii non si possono disattivare; con il salvataggio cloud disattivato si invia solo ciò che accompagna i tentativi di acquisto. A ciò che Unity fa con questi dati si applica l'informativa sulla privacy di Unity: https://unity.com/legal/privacy-policy",
      ],
    },
    {
      heading: "Statistiche di gioco (solo se le permetti)",
      paragraphs: [
        "Il gioco ti chiede una volta se può contare come viene giocato. Se lo permetti, invia ad Aptabase, un servizio di analisi, brevi note: l'apertura del gioco, il livello che giochi, se hai vinto e quante mosse restavano, il dipinto e la sala completati, l'apertura del negozio del gioco e che cosa vi hai comprato (senza dati di pagamento). Ogni nota contiene la sua ora e un numero casuale valido solo per quella sessione, con la versione del gioco, il sistema operativo e la lingua del tuo telefono. Aptabase le conta nell'Unione europea; dall'indirizzo IP della tua connessione ricava la tua posizione approssimativa (Paese e regione), e non conserva il tuo indirizzo IP.",
        "Le note non contengono nome, indirizzo email, ID pubblicità né alcun ID che riconosca il tuo telefono, e non vengono mai usate per la pubblicità. Se dici di no, il gioco funziona allo stesso modo. Puoi cambiare idea quando vuoi con l'interruttore Statistiche di gioco nelle Impostazioni.",
      ],
    },
    {
      heading: "Backup, reinstallazione e telefoni nuovi",
      paragraphs: [
        "Se il backup del tuo telefono è attivo, Android può includere i file del gioco e la sessione del tuo account di gioco nel proprio backup, nel tuo account Google. Quel backup segue le condizioni di Google.",
        "Se disinstalli e reinstalli il gioco o cambi telefono, progressi e monete tornano solo in due modi: dal salvataggio cloud se il tuo account è collegato a Google Play Games o Game Center, altrimenti dal backup del telefono (se il backup è attivo ed è stato fatto). Senza nessuno dei due, il gioco ricomincia da capo e il vecchio salvataggio non si trova più. I rimborsi si chiedono a Google Play o ad Apple.",
      ],
    },
    {
      heading: "Eliminare i tuoi dati",
      paragraphs: [
        "Nel gioco: Impostazioni > Account e salvataggio cloud > Elimina i miei dati cancella subito il tuo account e il tuo salvataggio nel cloud; scegli tu se eliminare anche i progressi sul telefono. I registri dei tentativi si possono eliminare in Impostazioni > Privacy e dati. Disinstallando il gioco si eliminano dal telefono tutti i suoi dati.",
        "Se non hai più il gioco, scrivi a saturnwave.apps@gmail.com indicando il tuo codice giocatore (si trova in Impostazioni > Account e salvataggio cloud) ed elimineremo il tuo account e il tuo salvataggio cloud. Resta solo, per 36 mesi, la traccia anonima degli acquisti descritta sopra.",
        "Ciò che Google ha ricevuto per la pubblicità è conservato da Google secondo le proprie norme. Puoi reimpostare o eliminare l'ID pubblicità del tuo telefono nelle impostazioni del telefono.",
      ],
    },
    {
      heading: "Servizi che usiamo",
      paragraphs: [
        "Unity Technologies (Unity Gaming Services: l'account giocatore, il salvataggio cloud, le impostazioni e il nostro codice server; la libreria degli acquisti), Google (Google Play, Google Play Games, AdMob per la pubblicità su Android), Apple (App Store, Game Center) e Aptabase (statistiche di gioco, solo con il tuo permesso). Unity, Google e gli store possono trattare dati fuori dal tuo Paese, anche negli Stati Uniti; Aptabase tratta le statistiche nell'Unione europea. Non vendiamo i tuoi dati per denaro. Alcune leggi, come quelle di alcuni Stati degli USA, considerano vendita o condivisione di dati anche la trasmissione di un ID pubblicità per la pubblicità personalizzata; puoi disattivare la pubblicità personalizzata come descritto nella sezione Pubblicità. Non condividiamo i tuoi dati con nessun altro.",
      ],
    },
    {
      heading: "Base giuridica e i tuoi diritti",
      paragraphs: [
        "Dove si applica il GDPR o una legge simile: l'account giocatore, il salvataggio cloud e la verifica degli acquisti sono necessari per fornirti il gioco che hai richiesto; la traccia anonima degli acquisti serve a prevenire le frodi e ad adempiere ai nostri obblighi di legge; le statistiche di gioco vengono inviate solo con il tuo consenso, che puoi revocare in qualsiasi momento.",
        "Pubblicità: nello Spazio economico europeo, nel Regno Unito e in Svizzera la pubblicità viene richiesta solo dopo la tua scelta nel modulo di Google. La pubblicità personalizzata viene mostrata lì, in Turchia e in Canada solo con il tuo consenso, che puoi revocare in qualsiasi momento. L'altra pubblicità si basa sul nostro legittimo interesse a mantenere il gioco gratuito.",
        "Puoi chiederci una copia dei tuoi dati, chiederci di correggerli o eliminarli, oppure opporti al loro uso, scrivendo a saturnwave.apps@gmail.com. Puoi anche presentare un reclamo alla tua autorità per la protezione dei dati.",
      ],
    },
    {
      heading: "Bambini",
      paragraphs: [
        "Il gioco non è rivolto ai bambini sotto i 13 anni e non raccogliamo consapevolmente i loro dati personali. Se ritieni che un bambino sotto i 13 anni ci abbia fornito dati, scrivici e li elimineremo. Il gioco chiede a Google solo pubblicità classificata al massimo PG (si consiglia la guida dei genitori).",
      ],
    },
    {
      heading: "Modifiche",
      paragraphs: [
        "Se al gioco verranno aggiunti altri servizi, questa informativa sarà aggiornata prima del loro arrivo e il gioco chiederà i consensi di cui hanno bisogno. La data in alto indica l'ultima modifica.",
      ],
    },
  ],
};
