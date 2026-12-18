import { Component, computed, signal } from '@angular/core';

export type ServiceCategory = 'all' | 'web-visibility' | 'ai-automation' | 'support-training';

export interface ServiceOffering {
  id: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  title: string;
  description: string;
  deliverables: readonly string[];
  price: number;
  billingNote: string;
}

@Component({
  selector: 'app-services-page',
  standalone: true,
  templateUrl: './services-page.component.html',
})
export class ServicesPageComponent {
  readonly selectedCategory = signal<ServiceCategory>('all');

  readonly services: readonly ServiceOffering[] = [
    // Web e Visibilità (10)
    {
      id: 'sv-presenza-google-menu',
      category: 'web-visibility',
      categoryLabel: 'Web e Visibilità',
      title: 'Presenza Google + menu digitale QR',
      description: 'Ti fai trovare su Google Maps e i clienti vedono menu o listino dal telefono, inquadrando un QR.',
      deliverables: [
        'Scheda Google Business completa: foto, orari, categorie, descrizione',
        'Menu o listino digitale online, sempre modificabile',
        'QR code pronto da stampare per tavoli, vetrina e volantini',
      ],
      price: 99,
      billingNote: 'pagamento unico',
    },
    {
      id: 'sv-sito-one-page',
      category: 'web-visibility',
      categoryLabel: 'Web e Visibilità',
      title: 'Sito one-page',
      description: 'Una pagina curata con tutto quello che serve: chi sei, cosa fai, foto, mappa e pulsante WhatsApp.',
      deliverables: [
        'Una pagina con fino a 6 sezioni',
        'Pulsanti per chiamata e WhatsApp',
        'Mappa, orari e modulo contatti',
      ],
      price: 149,
      billingNote: 'poi €15 al mese',
    },
    {
      id: 'sv-sito-vetrina-5',
      category: 'web-visibility',
      categoryLabel: 'Web e Visibilità',
      title: 'Sito vetrina fino a 5 pagine',
      description: "Il sito classico per presentare l'attività: home, chi siamo, servizi, galleria e contatti.",
      deliverables: [
        'Fino a 5 pagine',
        'Testi rivisti da noi in chiave SEO',
        'Galleria foto e mappa',
      ],
      price: 290,
      billingNote: 'poi €15 al mese',
    },
    {
      id: 'sv-sito-vetrina-8',
      category: 'web-visibility',
      categoryLabel: 'Web e Visibilità',
      title: 'Sito vetrina fino a 8 pagine con blog',
      description: "Per chi vuole più pagine, un blog per le novità e la versione in un'altra lingua.",
      deliverables: [
        'Fino a 8 pagine',
        'Blog o pagina news che aggiorni da solo',
        'Versione in una seconda lingua',
      ],
      price: 450,
      billingNote: 'poi €25 al mese',
    },
    {
      id: 'sv-rifacimento-sito',
      category: 'web-visibility',
      categoryLabel: 'Web e Visibilità',
      title: 'Rifacimento di un sito esistente',
      description: 'Il tuo sito con una grafica nuova, più veloce e leggibile da telefono. Contenuti uguali.',
      deliverables: [
        'Nuova grafica fino a 5 pagine',
        'Stessi contenuti, riordinati',
        'Velocità e versione mobile migliorate',
      ],
      price: 199,
      billingNote: 'pagamento unico',
    },
    {
      id: 'sv-ordini-online',
      category: 'web-visibility',
      categoryLabel: 'Web e Visibilità',
      title: 'Ordini e prenotazioni online',
      description: 'I clienti ordinano asporto e consegna o prenotano un tavolo dal sito. Tu ricevi tutto in tempo reale.',
      deliverables: [
        'Menu con carrello, ritiro o consegna',
        'Prenotazione tavoli o appuntamenti',
        'Avviso a ogni ordine via email o WhatsApp',
      ],
      price: 390,
      billingNote: 'poi €25 al mese',
    },
    {
      id: 'sv-ecommerce-50',
      category: 'web-visibility',
      categoryLabel: 'Web e Visibilità',
      title: 'E-commerce fino a 50 prodotti',
      description: 'Negozio online completo per iniziare a vendere: catalogo, carrello, pagamenti e spedizioni.',
      deliverables: [
        'Fino a 50 prodotti caricati da noi',
        'Pagamenti con carta e PayPal',
        'Spedizioni e ritiro in negozio',
      ],
      price: 550,
      billingNote: 'poi €25 al mese',
    },
    {
      id: 'sv-ecommerce-300',
      category: 'web-visibility',
      categoryLabel: 'Web e Visibilità',
      title: 'E-commerce fino a 300 prodotti',
      description: 'Per cataloghi più grandi: filtri, varianti di taglia e colore, codici sconto e più lingue.',
      deliverables: [
        'Fino a 300 prodotti, importati anche da Excel',
        'Varianti (taglia, colore) e filtri',
        'Codici sconto e recupero carrelli abbandonati',
      ],
      price: 750,
      billingNote: 'poi €39 al mese',
    },
    {
      id: 'sv-google-business',
      category: 'web-visibility',
      categoryLabel: 'Web e Visibilità',
      title: 'Scheda Google Business ottimizzata',
      description: 'La tua attività su Google Maps con foto, orari, servizi e parole giuste per farti trovare.',
      deliverables: [
        'Creazione o sistemazione della scheda',
        'Categorie, servizi e descrizione ottimizzati',
        'Caricamento foto',
      ],
      price: 59,
      billingNote: 'pagamento unico',
    },
    {
      id: 'sv-seo-locale',
      category: 'web-visibility',
      categoryLabel: 'Web e Visibilità',
      title: 'SEO locale di avvio',
      description: 'Per comparire nelle ricerche della tua zona, tipo "pizzeria Ancona".',
      deliverables: [
        'Controllo tecnico del sito',
        'Titoli e testi ottimizzati per la tua zona',
        'Scheda Google sistemata',
      ],
      price: 149,
      billingNote: 'pagamento unico',
    },

    // AI e Automazioni (8)
    {
      id: 'sv-chatbot-sito',
      category: 'ai-automation',
      categoryLabel: 'AI e Automazioni',
      title: 'Chatbot AI sul tuo sito',
      description: 'Risponde a orari, prezzi e domande frequenti, giorno e notte, con le informazioni della tua attività.',
      deliverables: [
        'Chatbot addestrato sulle tue informazioni',
        'Raccoglie contatti e richieste di preventivo',
        'Passa la conversazione a te su WhatsApp quando serve',
      ],
      price: 190,
      billingNote: 'poi €15 al mese',
    },
    {
      id: 'sv-assistente-whatsapp',
      category: 'ai-automation',
      categoryLabel: 'AI e Automazioni',
      title: 'Assistente AI su WhatsApp',
      description: 'Risponde ai clienti sul tuo numero WhatsApp Business, prende ordini e prenotazioni.',
      deliverables: [
        'Collegamento a WhatsApp Business',
        'Risposte con le informazioni della tua attività',
        'Prenotazioni e ordini guidati',
      ],
      price: 290,
      billingNote: 'poi €19 al mese',
    },
    {
      id: 'sv-agente-ai',
      category: 'ai-automation',
      categoryLabel: 'AI e Automazioni',
      title: 'Agente AI di categoria',
      description: 'Un agente già pronto per il tuo settore (prenotazioni, preventivi, customer care…), configurato sui tuoi dati.',
      deliverables: [
        "Scegli l'agente dalla pagina Agenti AI",
        'Configurazione sui tuoi dati e sul tuo tono',
        'Collegamento a sito, WhatsApp o email',
      ],
      price: 250,
      billingNote: 'poi €15 al mese',
    },
    {
      id: 'sv-ai-documenti',
      category: 'ai-automation',
      categoryLabel: 'AI e Automazioni',
      title: 'AI sui documenti aziendali',
      description: "Carichi manuali, procedure, listini e contratti: il team fa domande e l'AI risponde citando il documento.",
      deliverables: [
        'Caricamento dei documenti (PDF, Word, Excel)',
        'Risposte con il riferimento al documento',
        'Accesso solo per il tuo team, con password',
      ],
      price: 650,
      billingNote: 'poi €39 al mese',
    },
    {
      id: 'sv-automazione',
      category: 'ai-automation',
      categoryLabel: 'AI e Automazioni',
      title: 'Automazione di un processo',
      description: 'Un lavoro ripetitivo che si fa da solo. Per esempio: le fatture in arrivo per email finiscono in una cartella e in un foglio Excel.',
      deliverables: [
        'Analisi del processo da automatizzare',
        "Un'automazione completa e testata",
        'Avvisi se qualcosa non va',
      ],
      price: 149,
      billingNote: 'pagamento unico',
    },
    {
      id: 'sv-pacchetto-3-automazioni',
      category: 'ai-automation',
      categoryLabel: 'AI e Automazioni',
      title: 'Pacchetto 3 automazioni',
      description: 'Tre automazioni a scelta: email, documenti, notifiche, fatture, promemoria ai clienti.',
      deliverables: [
        'Tre automazioni complete e testate',
        'Collegamento tra i tuoi programmi',
        'Avvisi in caso di errore',
      ],
      price: 349,
      billingNote: 'pagamento unico',
    },
    {
      id: 'sv-dashboard',
      category: 'ai-automation',
      categoryLabel: 'AI e Automazioni',
      title: 'Dashboard aziendale',
      description: 'Incassi, ordini, clienti e magazzino in una sola schermata, aggiornati da soli.',
      deliverables: [
        'Fino a 8 grafici e indicatori',
        'Collegamento a Excel, Google Sheets o gestionale',
        'Accesso da computer e telefono',
      ],
      price: 390,
      billingNote: 'poi €15 al mese',
    },
    {
      id: 'sv-gestionale',
      category: 'ai-automation',
      categoryLabel: 'AI e Automazioni',
      title: 'Gestionale su misura',
      description: 'Un software fatto per il tuo modo di lavorare: clienti, ordini, magazzino, appuntamenti o progetti.',
      deliverables: [
        'Fino a 4 sezioni (es. clienti, ordini, magazzino, fornitori)',
        'Utenti con permessi diversi',
        'Esportazione in Excel e PDF',
      ],
      price: 750,
      billingNote: 'poi €39 al mese',
    },

    // Assistenza e Formazione (9)
    {
      id: 'sv-setup-pc',
      category: 'support-training',
      categoryLabel: 'Assistenza e Formazione',
      title: 'Configurazione PC o Mac nuovo',
      description: 'Ti consegniamo il computer pronto: dati spostati, programmi, email e stampanti già funzionanti.',
      deliverables: [
        'Primo avvio e aggiornamenti',
        'Trasferimento dati dal vecchio computer',
        'Installazione dei programmi che usi',
      ],
      price: 49,
      billingNote: 'pagamento unico',
    },
    {
      id: 'sv-rete-wifi',
      category: 'support-training',
      categoryLabel: 'Assistenza e Formazione',
      title: 'Configurazione rete e Wi-Fi',
      description: 'Wi-Fi stabile in tutto il locale, rete separata per i clienti e password sicure.',
      deliverables: [
        'Configurazione router e fino a 3 access point',
        'Wi-Fi ospiti separato da quello di lavoro',
        'Password e firmware aggiornati',
      ],
      price: 49,
      billingNote: 'pagamento unico',
    },
    {
      id: 'sv-nas-backup',
      category: 'support-training',
      categoryLabel: 'Assistenza e Formazione',
      title: 'Configurazione NAS e backup automatici',
      description: "I file dell'ufficio in un posto solo, con copie automatiche ogni giorno.",
      deliverables: [
        'Installazione dischi e sistema del NAS',
        'Cartelle condivise e utenti',
        'Backup automatico di PC e cartelle',
      ],
      price: 79,
      billingNote: 'pagamento unico',
    },
    {
      id: 'sv-stampante-rete',
      category: 'support-training',
      categoryLabel: 'Assistenza e Formazione',
      title: 'Installazione stampante in rete',
      description: "La stampante collegata in rete e pronta su tutti i computer dell'ufficio.",
      deliverables: [
        'Collegamento in rete o Wi-Fi',
        'Installazione su fino a 5 computer',
        'Scansione su email o cartella',
      ],
      price: 25,
      billingNote: 'pagamento unico',
    },
    {
      id: 'sv-rimozione-virus',
      category: 'support-training',
      categoryLabel: 'Assistenza e Formazione',
      title: 'Rimozione virus e messa in sicurezza',
      description: 'Computer lento o con pubblicità strane? Lo puliamo e lo proteggiamo.',
      deliverables: [
        'Rimozione di virus e programmi indesiderati',
        'Aggiornamenti di sistema',
        'Protezione configurata',
      ],
      price: 29,
      billingNote: 'pagamento unico',
    },
    {
      id: 'sv-assistenza-1h',
      category: 'support-training',
      categoryLabel: 'Assistenza e Formazione',
      title: 'Assistenza da remoto, 1 ora',
      description: 'Un tecnico si collega al tuo computer e risolve il problema mentre guardi.',
      deliverables: [
        "Un'ora di assistenza da remoto",
        'Computer, email, stampanti, programmi',
        'Riepilogo di quello che abbiamo fatto',
      ],
      price: 19,
      billingNote: 'pagamento unico',
    },
    {
      id: 'sv-assistenza-5h',
      category: 'support-training',
      categoryLabel: 'Assistenza e Formazione',
      title: 'Pacchetto assistenza 5 ore',
      description: 'Cinque ore da usare quando servono, anche a blocchi di 15 minuti.',
      deliverables: [
        '5 ore di assistenza da remoto',
        'Uso a blocchi da 15 minuti',
        'Priorità nelle risposte',
      ],
      price: 89,
      billingNote: 'pagamento unico',
    },
    {
      id: 'sv-analisi-progetto',
      category: 'support-training',
      categoryLabel: 'Assistenza e Formazione',
      title: 'Analisi e progetto',
      description: "Un'ora insieme per capire cosa ti serve, poi un documento con soluzione, tempi e prezzo.",
      deliverables: [
        "Incontro di un'ora, in sede o in videochiamata",
        'Documento con la soluzione consigliata',
        'Preventivo dettagliato',
      ],
      price: 79,
      billingNote: 'pagamento unico',
    },
    {
      id: 'sv-formazione-team',
      category: 'support-training',
      categoryLabel: 'Assistenza e Formazione',
      title: 'Formazione del personale (mezza giornata)',
      description: "Quattro ore per insegnare al team a usare sito, gestionale, AI o strumenti d'ufficio.",
      deliverables: [
        '4 ore di formazione',
        'Fino a 6 persone',
        'Guida scritta da tenere',
      ],
      price: 79,
      billingNote: 'pagamento unico',
    },
  ];

  readonly categories = computed(() => [
    { id: 'all' as const, label: `Tutti (${this.services.length})` },
    {
      id: 'web-visibility' as const,
      label: `Web e Visibilità (${this.services.filter((s) => s.category === 'web-visibility').length})`,
    },
    {
      id: 'ai-automation' as const,
      label: `AI e Automazioni (${this.services.filter((s) => s.category === 'ai-automation').length})`,
    },
    {
      id: 'support-training' as const,
      label: `Assistenza e Formazione (${this.services.filter((s) => s.category === 'support-training').length})`,
    },
  ]);

  readonly filteredServices = computed(() => {
    const category = this.selectedCategory();
    if (category === 'all') return this.services;
    return this.services.filter((service) => service.category === category);
  });

  setCategory(category: ServiceCategory): void {
    this.selectedCategory.set(category);
  }
}
