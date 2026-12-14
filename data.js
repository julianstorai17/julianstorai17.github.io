/* ============================================================
   JULIAN STORAI — data.js
   Qui ci sono TUTTI i contenuti che cambiano. Le pagine si costruiscono da sole.

   ─── AGGIUNGERE UN LAVORO ───────────────────────────────────
   Copia un blocco { ... } dentro PROGETTI e cambia i campi:
   - slug:     nome breve senza spazi, diventa l'indirizzo (progetto.html#slug)
   - titolo:   il nome del lavoro
   - cat:      uno o più settori tra 'social', 'brand', 'editoria', 'illustrazione'
               es. ['social', 'brand'] → il lavoro compare in entrambi i settori
   - anno:     '2026' oppure { it: 'In corso', en: 'Ongoing' }
   - cliente:  nome del cliente (facoltativo)
   - luogo:    facoltativo
   - account:  il profilo Instagram di riferimento (del cliente o del progetto)
   - post:     il link a un post specifico (facoltativo)
   - testo:    i paragrafi del lavoro; il primo è l'apertura in grande
   - attivita: le voci di "Cosa ho fatto" (facoltativo). Ogni voce è
               { titolo: { it, en }, testo: { it, en }, img: ['foto.jpg'] }
               Se la lista è vuota la sezione non compare.
   - img:      foto caricate nella cartella principale del sito: la prima è la copertina.
               Nella pagina del lavoro le foto si vedono intere, senza tagli.
   I testi vanno sempre in due lingue: { it: '...', en: '...' }
   ============================================================ */

var CATEGORIE = [
  { id: 'social', it: 'Social Media Management', en: 'Social Media Management',
    testo: { it: 'Piano editoriale, contenuti, copy, video e gestione dei profili.', en: 'Editorial plan, content, copy, video and profile management.' } },
  { id: 'brand', it: 'Brand Identity', en: 'Brand Identity',
    testo: { it: 'Logo, sistema visivo, tono di voce e linee guida.', en: 'Logo, visual system, tone of voice and guidelines.' } },
  { id: 'editoria', it: 'Editoria', en: 'Editorial',
    testo: { it: 'Riviste, libri e presentazioni: griglie e impaginazione.', en: 'Magazines, books and decks: grids and layout.' } },
  { id: 'illustrazione', it: 'Illustrazione', en: 'Illustration',
    testo: { it: 'Illustrazioni per merch, poster e progetti su misura.', en: 'Illustration for merch, posters and custom projects.' } }
];

var PERCORSO = [
  { anno: null, titolo: { it: 'Liceo, indirizzo grafico', en: 'High school, graphic design' }, testo: { it: 'Dove ho iniziato a disegnare e a impaginare.', en: 'Where I started drawing and laying out pages.' } },
  { anno: null, titolo: { it: 'Istituto Modartech', en: 'Istituto Modartech' }, sotto: 'Communication Design', testo: { it: 'Il percorso che sto concludendo: identità, editoria, art direction, video.', en: "The course I'm completing: identity, editorial, art direction, video." } },
  { anno: '2024', titolo: { it: 'Boars & Beers', en: 'Boars & Beers' }, sotto: { it: 'Prima edizione', en: 'First edition' }, testo: { it: 'Il torneo 3x3 a Vaiano: organizzazione, identità, social e video.', en: 'The 3x3 tournament in Vaiano: organisation, identity, social and video.' } },
  { anno: null, titolo: { it: 'Sottoporta, Bolgheri', en: 'Sottoporta, Bolgheri' }, sotto: 'Social Media Management', testo: { it: 'La comunicazione del ristorante e delle cantine con cui collabora.', en: 'Communication for the restaurant and the wineries it works with.' } },
  { anno: '2026', titolo: { it: 'Indole', en: 'Indole' }, sotto: 'Brand Identity', testo: { it: "L'identità completa di un servizio per la presenza digitale.", en: 'The full identity of a digital-presence service.' } },
  { anno: { it: 'Oggi', en: 'Now' }, ora: true, titolo: { it: 'Freelance', en: 'Freelance' }, testo: { it: 'Sto concludendo Modartech e seguo i miei clienti: ristoranti, sport, piccoli brand.', en: "I'm completing Modartech and working with my own clients: restaurants, sport, small brands." } }
];

var PROGETTI = [
  {
    slug: "boars-and-beers", cat: ["social", "brand"], anno: "2024 →",
    titolo: "Boars & Beers",
    luogo: "Vaiano (PO)",
    account: "https://www.instagram.com/boarsandbeers3x3/",
    testo: {
      it: ["Perché il basket di livello deve restare nelle grandi città? Dal 2024 porto a Vaiano un torneo 3x3 che mette insieme atleti forti e una comunità piccola. Oggi fa parte dei circuiti Toscana B3 e 3x3 Italia.",
             "Ho seguito tutto, dagli sponsor alla fattibilità ai rapporti con il territorio, fino all'identità del torneo. Ogni edizione ha un tema che cambia grafica, contenuti e allestimento, nel 2026 “Welcome to the 90’s”, ma poggia su una base fissa.",
             "Instagram e TikTok sono il cuore del progetto: li gestisco io, dall'idea al montaggio. La serie di poster Dunk, Layup, Treys racconta tre gesti iconici con un solo linguaggio: il design."],
      en: ["Why should high-level basketball stay in big cities? Since 2024 I've brought a 3x3 tournament to Vaiano, bringing strong athletes and a small community together. Today it's part of the Toscana B3 and 3x3 Italia circuits.",
             "I handled everything, from sponsors and feasibility to local relations, through to the tournament's identity. Each edition has a theme that changes graphics, content and set-up, in 2026 “Welcome to the 90’s”, built on a fixed base.",
             "Instagram and TikTok are the heart of the project: I run them myself, from idea to edit. The Dunk, Layup, Treys poster series tells three iconic moves in a single language: design."]
    },
    attivita: [],   // le voci di "Cosa ho fatto": in arrivo
    img: ["dunk-1.jpg", "dunk-2.jpg", "dunk-3.jpg"]
  },
  {
    slug: "sottoporta", cat: ["social"], anno: { it: 'In corso', en: 'Ongoing' },
    titolo: "Sottoporta",
    cliente: "Sottoporta",
    luogo: "Bolgheri (LI)",
    account: "https://www.instagram.com/sottoporta_bolgheri/",
    testo: {
      it: ["Seguo la comunicazione di Sottoporta, ristorante a Bolgheri, e delle cantine con cui collabora.", "Un piano editoriale mensile da 8 post, testi e caption, risposte alle recensioni, descrizioni dei vini e una serie video a episodi con i produttori."],
      en: ["I run communication for Sottoporta, a restaurant in Bolgheri, and the wineries it works with.", "A monthly editorial plan of 8 posts, copy and captions, replies to reviews, wine descriptions and an episodic video series with the producers."]
    },
    attivita: [],   // le voci di "Cosa ho fatto": in arrivo
    img: []
  },
  {
    slug: "indole", cat: ["brand"], anno: "2026",
    titolo: "Indole",
    account: "https://www.instagram.com/indoledgtl/",
    testo: {
      it: ["Indole aiuta aziende, professionisti e artigiani a far vedere online il valore che hanno già. Serviva un'identità seria come un'agenzia, ma semplice per chi di marketing non sa nulla.",
             "L'idea: il brand non impone un'immagine, ascolta il cliente e porta in luce quello che ha. Da qui il messaggio, \"Il tuo valore, trattato con rispetto\", e tre parole per il tono: chiaro, semplice, sicuro.",
             "Il sistema: logotipo tipografico con pittogramma, palette 60/30/10 di blu, bianco e arancione, regole d'uso per il digitale, mockup per caroselli, copertine reel e biglietto da visita. Concept e tono sviluppati con il titolare."],
      en: ["Indole helps businesses, professionals and craftspeople show online the value they already have. It needed an identity as trustworthy as an agency, yet plain for people who know nothing about marketing.",
             "The idea: the brand doesn't impose an image, it listens and brings out what's already there. From this came the message, \"Your value, treated with respect\", and three words for the tone: clear, simple, confident.",
             "The system: a typographic logotype with pictogram, a 60/30/10 palette of blue, white and orange, usage rules for digital, mockups for carousels, reel covers and business cards. Concept and tone developed with the founder."]
    },
    attivita: [],   // le voci di "Cosa ho fatto": in arrivo
    img: []
  },
  {
    slug: "perfect-magazine", cat: ["editoria"], anno: "2026",
    titolo: "Perfect Magazine — Issue 001",
    account: "https://www.instagram.com/justorai_/",
    post: "https://www.instagram.com/justorai_/p/DXcAHf6DKZK/",
    testo: {
      it: ["Tipografia come architettura: la pagina diventa spazio tridimensionale.", "Perfect non è solo una rivista di moda, è un manifesto. Questo redesign vuole restituire proprio quella tensione tra ordine e caos."],
      en: ["Typography as architecture: the page becomes a three-dimensional space.", "Perfect isn't just a fashion magazine, it's a manifesto. This redesign aims to bring back exactly that tension between order and chaos."]
    },
    attivita: [],   // le voci di "Cosa ho fatto": in arrivo
    img: ["perfect-1.jpg", "perfect-2.jpg"]
  },
  {
    slug: "la-metamorfosi", cat: ["editoria"], anno: "2025",
    titolo: "La Metamorfosi",
    account: "https://www.instagram.com/justorai_/",
    post: "https://www.instagram.com/justorai_/p/DQE9eDfjKzE/",
    testo: {
      it: ["Una metamorfosi visiva che segue la metamorfosi del protagonista.", "Quattro incarnazioni dello stesso libro, ognuna con un diverso grado di essenzialità, preziosità e intensità materica. Non semplici copertine, ma quattro stati dell'essere."],
      en: ["A visual metamorphosis that follows the metamorphosis of the protagonist.", "Four incarnations of the same book, each with a different degree of essentiality, preciousness and material intensity. Not just covers, but four states of being."]
    },
    attivita: [],   // le voci di "Cosa ho fatto": in arrivo
    img: ["metamorfosi-1.jpg", "metamorfosi-2.jpg", "metamorfosi-3.jpg"]
  },
  {
    slug: "contrada-pievania", cat: ["illustrazione"], anno: "2026",
    titolo: "Contrada Pievania — Felpe",
    cliente: "Contrada Pievania",
    account: "https://www.instagram.com/contrada_pievania/",
    post: "https://www.instagram.com/contrada_pievania/p/DTGNLomjPgU/",
    testo: {
      it: ["L'illustrazione per le nuove felpe della contrada: la chiesa, il cavallo, lo stemma e gli anni delle vittorie, dal 1961 al 2014, in un'unica composizione."],
      en: ["The illustration for the contrada's new hoodies: the church, the horse, the crest and the winning years, from 1961 to 2014, in a single composition."]
    },
    attivita: [],   // le voci di "Cosa ho fatto": in arrivo
    img: ["pievania-1.jpg", "pievania-2.jpg"]
  }
];
