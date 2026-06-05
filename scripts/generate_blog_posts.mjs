import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const blogDir = path.join(root, "blog");
const assetDir = path.join(root, "assets", "blog");
const date = "2026-06-04";
const site = "https://tricoloretv.com";
const trialUrl =
  "https://wa.me/447933247115?text=Ciao%20Team%20Tricolore%20TV%2C%20sono%20interessato%20alla%20prova%20gratuita%20di%2024%20ore.%20Potete%20darmi%20accesso%3F%20Grazie!";
const googleAnalytics = `    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-R6KPD3V7N2"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'G-R6KPD3V7N2');
    </script>`;

const posts = [
  {
    slug: "cos-e-iptv-come-funziona-2026",
    h1: "Cos'è l'IPTV e Come Funziona nel 2026",
    seoTitle: "Cos'è l'IPTV? Guida 2026 - Tricolore TV",
    meta:
      "Cos'è l'IPTV e come funziona nel 2026: guida chiara su canali live, VOD, app, dispositivi, connessione, vantaggi e scelta del servizio.",
    kicker: "Guida 2026",
    focus: "capire che cos'è l'IPTV, come funziona nel 2026 e come usarla in modo semplice su dispositivi moderni",
    audience: "chi si avvicina per la prima volta alla TV via internet",
    scenario: "guardare canali live, sport, film e serie TV senza dipendere da una singola presa antenna",
    primaryImage: "family-watching-tv.svg",
  },
  {
    slug: "iptv-vs-tv-tradizionale-differenze",
    h1: "IPTV vs TV Tradizionale: Quali Sono le Differenze?",
    seoTitle: "IPTV vs TV Tradizionale: Differenze",
    meta:
      "IPTV vs TV tradizionale: scopri differenze, vantaggi, limiti, qualita video, dispositivi, costi e quando conviene scegliere la TV online.",
    kicker: "Confronto",
    focus: "confrontare IPTV e TV tradizionale in modo pratico, considerando qualita, flessibilita, costi e dispositivi",
    audience: "chi vuole capire se passare alla TV via internet",
    scenario: "scegliere tra un servizio televisivo classico e una soluzione piu flessibile basata sulla connessione",
    primaryImage: "streaming-comparison.svg",
  },
  {
    slug: "iptv-vantaggi-svantaggi",
    h1: "IPTV: Vantaggi e Svantaggi da Conoscere",
    seoTitle: "IPTV: Vantaggi e Svantaggi",
    meta:
      "Vantaggi e svantaggi IPTV: flessibilita, qualita, dispositivi, cataloghi VOD, stabilita, connessione e criteri per scegliere con attenzione.",
    kicker: "Pro e contro",
    focus: "valutare pro e contro dell'IPTV prima di scegliere un piano",
    audience: "utenti che vogliono decidere con maggiore consapevolezza",
    scenario: "capire se l'IPTV e adatta alla propria casa, alla connessione disponibile e alle abitudini di visione",
    primaryImage: "iptv-interface.svg",
  },
  {
    slug: "come-scegliere-miglior-servizio-iptv",
    h1: "Come Scegliere il Miglior Servizio IPTV",
    seoTitle: "Come Scegliere il Miglior IPTV",
    meta:
      "Come scegliere il miglior servizio IPTV: valuta canali, VOD, qualita 4K, supporto, dispositivi, stabilita, prova gratuita e trasparenza.",
    kicker: "Scelta servizio",
    focus: "scegliere un servizio IPTV affidabile senza farsi guidare solo dal prezzo",
    audience: "chi confronta diversi fornitori IPTV in Italia",
    scenario: "evitare servizi poco chiari e puntare su stabilita, supporto, compatibilita e contenuti organizzati",
    primaryImage: "smart-tv-screenshot.svg",
  },
  {
    slug: "iptv-hd-full-hd-4k-differenze",
    h1: "IPTV in HD, Full HD e 4K: Quali Differenze?",
    seoTitle: "IPTV HD, Full HD e 4K: Differenze",
    meta:
      "Differenze tra IPTV HD, Full HD e 4K: risoluzione, banda internet, dispositivi, stabilita e consigli per guardare meglio canali e VOD.",
    kicker: "Qualita video",
    focus: "capire cosa cambia tra HD, Full HD e 4K nella visione IPTV",
    audience: "chi vuole migliorare la qualita video su TV, box o app",
    scenario: "scegliere la qualita piu adatta alla propria connessione e al proprio schermo",
    primaryImage: "quality-4k.svg",
  },
  {
    slug: "iptv-per-principianti-guida-completa",
    h1: "IPTV per Principianti: Guida Completa",
    seoTitle: "IPTV per Principianti: Guida",
    meta:
      "Guida IPTV per principianti: cosa serve, come funziona, quali dispositivi usare, come configurare l'app e cosa controllare prima di iniziare.",
    kicker: "Principianti",
    focus: "spiegare l'IPTV con parole semplici, dalla scelta del dispositivo alla prima configurazione",
    audience: "chi non ha mai usato un servizio IPTV",
    scenario: "iniziare senza confusione, sapendo cosa preparare e quali errori evitare",
    primaryImage: "family-watching-tv.svg",
  },
  {
    slug: "come-iniziare-usare-iptv-italia",
    h1: "Come Iniziare a Usare l'IPTV in Italia",
    seoTitle: "Come Iniziare con l'IPTV in Italia",
    meta:
      "Come iniziare a usare IPTV in Italia: scegli dispositivo, connessione, app, piano, credenziali e supporto per guardare canali e VOD.",
    kicker: "Primi passi",
    focus: "accompagnare un utente italiano dalla scelta del piano alla visione dei primi contenuti",
    audience: "chi vuole attivare un servizio IPTV in Italia",
    scenario: "preparare dispositivo, app e connessione prima di ricevere le credenziali",
    primaryImage: "devices-setup.svg",
  },
  {
    slug: "tutto-quello-che-devi-sapere-iptv",
    h1: "Tutto Quello che Devi Sapere sull'IPTV",
    seoTitle: "Tutto sull'IPTV: Guida Completa",
    meta:
      "Tutto sull'IPTV: funzionamento, dispositivi, canali live, VOD, EPG, qualita 4K, connessione, supporto e consigli di scelta.",
    kicker: "Panoramica",
    focus: "riunire in un'unica guida i concetti essenziali per capire e valutare l'IPTV",
    audience: "chi vuole una panoramica completa prima di scegliere",
    scenario: "passare da informazioni sparse a una visione chiara di funzioni, vantaggi e requisiti",
    primaryImage: "iptv-interface.svg",
  },
  {
    slug: "iptv-domande-piu-frequenti",
    h1: "IPTV: Le Domande Più Frequenti",
    seoTitle: "IPTV: Domande Frequenti",
    meta:
      "Domande frequenti IPTV: risposte su legalita, dispositivi, connessione, VOD, EPG, 4K, prova gratuita, supporto e attivazione.",
    kicker: "FAQ IPTV",
    focus: "rispondere in modo diretto alle domande piu comuni prima di provare un servizio IPTV",
    audience: "utenti che cercano risposte rapide e pratiche",
    scenario: "chiarire dubbi su configurazione, qualita, dispositivi, connessione e supporto",
    primaryImage: "smart-tv-screenshot.svg",
  },
  {
    slug: "iptv-e-streaming-differenza",
    h1: "IPTV e Streaming: Qual è la Differenza?",
    seoTitle: "IPTV e Streaming: Differenze",
    meta:
      "IPTV e streaming non sono la stessa cosa: scopri differenze tra canali live, VOD, app, qualita, dispositivi e modalita di visione.",
    kicker: "Differenze",
    focus: "distinguere IPTV, streaming on demand e servizi live in modo semplice",
    audience: "chi usa gia piattaforme streaming ma vuole capire l'IPTV",
    scenario: "capire quando serve un catalogo on demand e quando e utile una TV live via internet",
    primaryImage: "streaming-comparison.svg",
  },
  {
    slug: "migliore-iptv-italia-2026",
    h1: "Migliore IPTV Italia nel 2026",
    seoTitle: "Migliore IPTV Italia 2026",
    meta:
      "Migliore IPTV Italia nel 2026: criteri per scegliere un servizio stabile, con canali live, sport, VOD, 4K, supporto e prova gratuita.",
    kicker: "Migliore IPTV",
    focus: "capire come individuare la migliore IPTV in Italia nel 2026 valutando stabilita, qualita video, contenuti e supporto",
    audience: "chi confronta diversi servizi IPTV prima di abbonarsi",
    scenario: "scegliere un servizio IPTV affidabile per guardare canali italiani, sport, film e serie TV con continuita",
    primaryImage: "iptv-interface.svg",
  },
  {
    slug: "iptv-italia-guida-completa",
    h1: "IPTV Italia: Guida Completa",
    seoTitle: "IPTV Italia: Guida Completa",
    meta:
      "IPTV Italia: guida completa su funzionamento, canali live, VOD, EPG, dispositivi, qualita 4K, supporto e consigli per iniziare.",
    kicker: "Guida Italia",
    focus: "spiegare tutto quello che serve per usare l'IPTV in Italia in modo ordinato e consapevole",
    audience: "utenti italiani che vogliono capire IPTV, dispositivi e piani disponibili",
    scenario: "passare da una ricerca generica a una scelta concreta basata su esigenze reali e dispositivi disponibili",
    primaryImage: "family-watching-tv.svg",
  },
  {
    slug: "iptv-smart-tv-samsung",
    h1: "IPTV per Smart TV Samsung",
    seoTitle: "IPTV per Smart TV Samsung",
    meta:
      "IPTV per Smart TV Samsung: guida a compatibilita, app, configurazione, connessione, qualita video, EPG, VOD e supporto.",
    kicker: "Samsung TV",
    focus: "configurare e usare l'IPTV su Smart TV Samsung con attenzione ad app, rete, qualita e compatibilita",
    audience: "chi possiede una Smart TV Samsung e vuole usare IPTV senza complicazioni",
    scenario: "installare un'app compatibile, inserire credenziali e guardare contenuti live o VOD direttamente dalla TV",
    primaryImage: "smart-tv-screenshot.svg",
  },
  {
    slug: "iptv-smart-tv-lg",
    h1: "IPTV per Smart TV LG",
    seoTitle: "IPTV per Smart TV LG",
    meta:
      "IPTV per Smart TV LG: scopri app compatibili, configurazione, rete, qualita HD e 4K, VOD, EPG e supporto per iniziare.",
    kicker: "LG Smart TV",
    focus: "usare IPTV su Smart TV LG valutando app disponibili, compatibilita, connessione e configurazione iniziale",
    audience: "utenti con TV LG che vogliono guardare IPTV sullo schermo principale di casa",
    scenario: "preparare webOS, app compatibile e rete domestica per una visione piu stabile",
    primaryImage: "smart-tv-screenshot.svg",
  },
  {
    slug: "iptv-fire-tv-stick",
    h1: "IPTV per Fire TV Stick",
    seoTitle: "IPTV per Fire TV Stick",
    meta:
      "IPTV per Fire TV Stick: guida a installazione, app compatibili, configurazione, rete Wi-Fi, qualita 4K, VOD, EPG e supporto.",
    kicker: "Fire TV Stick",
    focus: "configurare IPTV su Fire TV Stick e capire come ottenere una visione stabile su TV non sempre recenti",
    audience: "chi usa una Fire TV Stick per trasformare una TV in un dispositivo smart",
    scenario: "installare l'app corretta, gestire la rete Wi-Fi e guardare contenuti IPTV con telecomando e interfaccia semplice",
    primaryImage: "devices-setup.svg",
  },
  {
    slug: "iptv-4k-tutto-quello-che-devi-sapere",
    h1: "IPTV 4K: Tutto Quello che Devi Sapere",
    seoTitle: "IPTV 4K: Guida Completa",
    meta:
      "IPTV 4K: guida completa su risoluzione, banda internet, dispositivi, Smart TV, stabilita, VOD, sport live e qualita video.",
    kicker: "IPTV 4K",
    focus: "capire cosa serve davvero per guardare IPTV in 4K senza confondere risoluzione, bitrate e stabilita",
    audience: "chi vuole la massima qualita video su Smart TV, box o Fire Stick",
    scenario: "verificare connessione, dispositivo, app e contenuti disponibili prima di aspettarsi il 4K su ogni canale",
    primaryImage: "quality-4k.svg",
  },
  {
    slug: "iptv-android-tv",
    h1: "IPTV per Android TV",
    seoTitle: "IPTV per Android TV",
    meta:
      "IPTV per Android TV: guida a dispositivi, app, configurazione, account, connessione, qualita video, VOD, EPG e supporto.",
    kicker: "Android TV",
    focus: "usare IPTV su Android TV, Google TV e box compatibili con app aggiornate e configurazione ordinata",
    audience: "utenti che preferiscono dispositivi Android TV o box esterni",
    scenario: "gestire installazione app, credenziali, telecomando, categorie e qualita video in modo pratico",
    primaryImage: "devices-setup.svg",
  },
  {
    slug: "iptv-famiglie-italiane",
    h1: "IPTV per Famiglie Italiane",
    seoTitle: "IPTV per Famiglie Italiane",
    meta:
      "IPTV per famiglie italiane: canali live, film, serie, sport, dispositivi, qualita, VOD, supporto e consigli per la casa.",
    kicker: "Famiglia",
    focus: "valutare l'IPTV per una famiglia italiana con esigenze diverse tra sport, film, serie, intrattenimento e dispositivi",
    audience: "famiglie che vogliono un'esperienza TV piu flessibile in casa",
    scenario: "organizzare canali, VOD e dispositivi in modo semplice per genitori, ragazzi e ospiti",
    primaryImage: "family-watching-tv.svg",
  },
  {
    slug: "iptv-premium-cosa-cercare",
    h1: "IPTV Premium: Cosa Cercare",
    seoTitle: "IPTV Premium: Cosa Cercare",
    meta:
      "IPTV premium: cosa cercare in un servizio affidabile tra stabilita, canali, VOD, 4K, supporto, prova gratuita e trasparenza.",
    kicker: "IPTV Premium",
    focus: "capire quali elementi distinguono un servizio IPTV premium da una proposta generica o poco chiara",
    audience: "chi cerca qualita, supporto e stabilita invece di scegliere solo in base al prezzo",
    scenario: "confrontare piani e fornitori valutando esperienza utente, assistenza, compatibilita e chiarezza",
    primaryImage: "iptv-interface.svg",
  },
  {
    slug: "guida-definitiva-iptv-italia",
    h1: "Guida Definitiva all'IPTV in Italia",
    seoTitle: "Guida Definitiva IPTV Italia",
    meta:
      "Guida definitiva all'IPTV in Italia: funzionamento, dispositivi, canali, streaming, 4K, VOD, EPG, supporto e scelta del servizio.",
    kicker: "Guida definitiva",
    focus: "riunire in una guida definitiva i passaggi per capire, scegliere e usare IPTV in Italia",
    audience: "chi vuole una risorsa completa prima di provare Tricolore TV o confrontare altri servizi",
    scenario: "partire dalle basi e arrivare a criteri pratici per scegliere piani, dispositivi e configurazione",
    primaryImage: "streaming-comparison.svg",
  },
];

const imageAssets = {
  "family-watching-tv.svg": {
    title: "Famiglia che guarda IPTV su una Smart TV",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675"><defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#050505"/><stop offset=".48" stop-color="#0b1810"/><stop offset="1" stop-color="#280707"/></linearGradient><linearGradient id="it" x1="0" x2="1"><stop stop-color="#00c853"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#e53935"/></linearGradient></defs><rect width="1200" height="675" fill="url(#g)"/><path d="M0 570c210-110 380-120 590-55 195 60 380 48 610-78v238H0z" fill="url(#it)" opacity=".26"/><rect x="365" y="105" width="470" height="270" rx="22" fill="#070707" stroke="#f7f7f7" stroke-width="10"/><rect x="395" y="135" width="410" height="210" rx="14" fill="#111"/><path d="M418 318h365" stroke="#00c853" stroke-width="8"/><circle cx="465" cy="188" r="23" fill="#00c853"/><rect x="510" y="170" width="235" height="20" rx="10" fill="#fff" opacity=".9"/><rect x="510" y="213" width="190" height="16" rx="8" fill="#9e9e9e"/><rect x="430" y="255" width="92" height="46" rx="8" fill="#1c2b22" stroke="#00c853"/><rect x="545" y="255" width="92" height="46" rx="8" fill="#211a1a" stroke="#fff"/><rect x="660" y="255" width="92" height="46" rx="8" fill="#2d1616" stroke="#e53935"/><path d="M555 375h90l28 78H527z" fill="#202020"/><ellipse cx="600" cy="470" rx="190" ry="26" fill="#000" opacity=".35"/><circle cx="355" cy="510" r="48" fill="#b98b68"/><circle cx="600" cy="505" r="54" fill="#c99a72"/><circle cx="840" cy="515" r="46" fill="#a87556"/><path d="M270 640c18-80 62-120 130-120s112 40 130 120" fill="#111" stroke="#00c853" stroke-width="6"/><path d="M505 645c21-92 70-138 147-138s127 46 148 138" fill="#151515" stroke="#fff" stroke-width="6"/><path d="M765 640c18-78 61-117 128-117s109 39 127 117" fill="#111" stroke="#e53935" stroke-width="6"/><text x="74" y="112" fill="#fff" font-family="Montserrat,Arial" font-size="58" font-weight="800">IPTV Italia</text><text x="76" y="166" fill="#9e9e9e" font-family="Inter,Arial" font-size="26">Canali, sport, film e serie TV in salotto</text></svg>`,
  },
  "iptv-interface.svg": {
    title: "Interfaccia IPTV con canali live e VOD",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675"><defs><linearGradient id="bg" x1="0" x2="1"><stop stop-color="#050505"/><stop offset="1" stop-color="#121212"/></linearGradient><linearGradient id="card" x1="0" x2="1"><stop stop-color="#122318"/><stop offset="1" stop-color="#201010"/></linearGradient></defs><rect width="1200" height="675" fill="url(#bg)"/><rect x="68" y="70" width="1064" height="535" rx="28" fill="#0b0b0b" stroke="#222" stroke-width="3"/><rect x="95" y="105" width="240" height="465" rx="18" fill="#101010"/><text x="125" y="152" fill="#fff" font-family="Montserrat,Arial" font-size="30" font-weight="800">TRICOLORE TV</text><text x="125" y="190" fill="#9e9e9e" font-family="Inter,Arial" font-size="18">Categorie</text><rect x="122" y="220" width="176" height="38" rx="10" fill="#00c853"/><rect x="122" y="278" width="176" height="38" rx="10" fill="#181818"/><rect x="122" y="336" width="176" height="38" rx="10" fill="#181818"/><rect x="122" y="394" width="176" height="38" rx="10" fill="#181818"/><text x="146" y="245" fill="#fff" font-family="Inter,Arial" font-size="17" font-weight="700">Canali Live</text><text x="146" y="303" fill="#fff" font-family="Inter,Arial" font-size="17">Sport</text><text x="146" y="361" fill="#fff" font-family="Inter,Arial" font-size="17">Film</text><text x="146" y="419" fill="#fff" font-family="Inter,Arial" font-size="17">Serie TV</text><rect x="370" y="108" width="710" height="170" rx="20" fill="url(#card)"/><circle cx="430" cy="170" r="32" fill="#00c853"/><text x="482" y="163" fill="#fff" font-family="Montserrat,Arial" font-size="30" font-weight="800">Guida TV EPG</text><text x="482" y="202" fill="#cfcfcf" font-family="Inter,Arial" font-size="21">Programmi live, orari e categorie sempre ordinate.</text><g fill="#171717" stroke="#333"><rect x="370" y="320" width="160" height="105" rx="14"/><rect x="550" y="320" width="160" height="105" rx="14"/><rect x="730" y="320" width="160" height="105" rx="14"/><rect x="910" y="320" width="160" height="105" rx="14"/><rect x="370" y="455" width="160" height="105" rx="14"/><rect x="550" y="455" width="160" height="105" rx="14"/><rect x="730" y="455" width="160" height="105" rx="14"/><rect x="910" y="455" width="160" height="105" rx="14"/></g><g fill="#fff" font-family="Inter,Arial" font-size="17"><text x="394" y="381">News HD</text><text x="574" y="381">Cinema 4K</text><text x="754" y="381">Sport Live</text><text x="934" y="381">Serie TV</text><text x="394" y="516">Bambini</text><text x="574" y="516">Documentari</text><text x="754" y="516">Musica</text><text x="934" y="516">VOD</text></g><path d="M370 295h710" stroke="#00c853" stroke-width="5"/><path d="M370 590h710" stroke="#e53935" stroke-width="5"/></svg>`,
  },
  "smart-tv-screenshot.svg": {
    title: "Screenshot Smart TV con app IPTV",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675"><rect width="1200" height="675" fill="#050505"/><radialGradient id="r" cx=".22" cy=".22"><stop stop-color="#00c853" stop-opacity=".45"/><stop offset=".55" stop-color="#00c853" stop-opacity=".05"/><stop offset="1" stop-color="#050505" stop-opacity="0"/></radialGradient><rect width="1200" height="675" fill="url(#r)"/><rect x="210" y="84" width="780" height="440" rx="32" fill="#060606" stroke="#f7f7f7" stroke-width="12"/><rect x="250" y="124" width="700" height="360" rx="18" fill="#111"/><rect x="280" y="150" width="280" height="154" rx="16" fill="#152219" stroke="#00c853"/><text x="305" y="205" fill="#fff" font-family="Montserrat,Arial" font-size="34" font-weight="800">LIVE TV</text><text x="305" y="248" fill="#d6d6d6" font-family="Inter,Arial" font-size="20">20.000+ canali</text><rect x="590" y="150" width="150" height="154" rx="16" fill="#191919" stroke="#333"/><rect x="770" y="150" width="150" height="154" rx="16" fill="#201111" stroke="#e53935"/><rect x="280" y="333" width="150" height="120" rx="14" fill="#191919" stroke="#333"/><rect x="460" y="333" width="150" height="120" rx="14" fill="#191919" stroke="#333"/><rect x="640" y="333" width="150" height="120" rx="14" fill="#191919" stroke="#333"/><rect x="820" y="333" width="100" height="120" rx="14" fill="#191919" stroke="#333"/><g fill="#fff" font-family="Inter,Arial" font-size="18"><text x="614" y="232">Sport</text><text x="794" y="232">Film 4K</text><text x="305" y="399">EPG</text><text x="482" y="399">VOD</text><text x="662" y="399">Serie</text><text x="840" y="399">App</text></g><path d="M535 524h130l38 82H497z" fill="#222"/><rect x="405" y="603" width="390" height="22" rx="11" fill="#111"/><text x="82" y="600" fill="#fff" font-family="Montserrat,Arial" font-size="44" font-weight="800">Smart TV pronta per IPTV</text><text x="84" y="638" fill="#9e9e9e" font-family="Inter,Arial" font-size="21">Configura l'app, inserisci le credenziali e guarda i contenuti.</text></svg>`,
  },
  "streaming-comparison.svg": {
    title: "Grafica di confronto tra IPTV e streaming",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675"><rect width="1200" height="675" fill="#050505"/><rect x="80" y="92" width="480" height="492" rx="28" fill="#101010" stroke="#00c853" stroke-width="5"/><rect x="640" y="92" width="480" height="492" rx="28" fill="#101010" stroke="#e53935" stroke-width="5"/><text x="135" y="165" fill="#fff" font-family="Montserrat,Arial" font-size="48" font-weight="800">IPTV</text><text x="695" y="165" fill="#fff" font-family="Montserrat,Arial" font-size="48" font-weight="800">Streaming</text><g font-family="Inter,Arial" font-size="26"><text x="135" y="240" fill="#d8d8d8">Canali live + VOD</text><text x="135" y="306" fill="#d8d8d8">Guida TV EPG</text><text x="135" y="372" fill="#d8d8d8">Esperienza simile alla TV</text><text x="135" y="438" fill="#d8d8d8">Multi-dispositivo</text><text x="695" y="240" fill="#d8d8d8">Cataloghi on demand</text><text x="695" y="306" fill="#d8d8d8">App separate</text><text x="695" y="372" fill="#d8d8d8">Contenuti per piattaforma</text><text x="695" y="438" fill="#d8d8d8">Abbonamenti diversi</text></g><g fill="none" stroke-width="8" stroke-linecap="round"><path d="m105 235 18 18 34-42" stroke="#00c853"/><path d="m105 301 18 18 34-42" stroke="#00c853"/><path d="m105 367 18 18 34-42" stroke="#00c853"/><path d="m105 433 18 18 34-42" stroke="#00c853"/><path d="m665 235 18 18 34-42" stroke="#e53935"/><path d="m665 301 18 18 34-42" stroke="#e53935"/><path d="m665 367 18 18 34-42" stroke="#e53935"/><path d="m665 433 18 18 34-42" stroke="#e53935"/></g><path d="M588 170v340" stroke="#fff" stroke-opacity=".18" stroke-width="4"/><text x="390" y="640" fill="#fff" font-family="Montserrat,Arial" font-size="34" font-weight="800">Due modi diversi di guardare contenuti online</text></svg>`,
  },
  "devices-setup.svg": {
    title: "Dispositivi compatibili con IPTV",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675"><rect width="1200" height="675" fill="#050505"/><circle cx="600" cy="338" r="245" fill="#00c853" opacity=".08"/><rect x="118" y="130" width="315" height="190" rx="22" fill="#101010" stroke="#fff" stroke-width="6"/><rect x="160" y="170" width="230" height="110" rx="14" fill="#111" stroke="#00c853"/><text x="175" y="365" fill="#fff" font-family="Montserrat,Arial" font-size="32" font-weight="800">Smart TV</text><rect x="500" y="110" width="190" height="360" rx="30" fill="#101010" stroke="#fff" stroke-width="6"/><rect x="528" y="155" width="134" height="250" rx="18" fill="#111" stroke="#00c853"/><text x="525" y="520" fill="#fff" font-family="Montserrat,Arial" font-size="32" font-weight="800">Mobile</text><rect x="765" y="185" width="300" height="190" rx="22" fill="#101010" stroke="#fff" stroke-width="6"/><rect x="800" y="220" width="230" height="90" rx="14" fill="#111" stroke="#e53935"/><path d="M740 440h360l-52 92H792z" fill="#101010" stroke="#fff" stroke-width="6"/><text x="810" y="580" fill="#fff" font-family="Montserrat,Arial" font-size="32" font-weight="800">PC / Laptop</text><path d="M433 225h67M690 292h75" stroke="#00c853" stroke-width="8" stroke-linecap="round" stroke-dasharray="16 18"/><text x="90" y="62" fill="#fff" font-family="Montserrat,Arial" font-size="44" font-weight="800">Dispositivi IPTV compatibili</text><text x="92" y="96" fill="#9e9e9e" font-family="Inter,Arial" font-size="21">Smart TV, smartphone, tablet, PC, Fire Stick e box Android.</text></svg>`,
  },
  "quality-4k.svg": {
    title: "Differenze tra HD Full HD e 4K",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675"><rect width="1200" height="675" fill="#050505"/><rect x="92" y="130" width="280" height="360" rx="24" fill="#101010" stroke="#333" stroke-width="4"/><rect x="460" y="95" width="300" height="430" rx="24" fill="#101010" stroke="#00c853" stroke-width="5"/><rect x="835" y="62" width="315" height="500" rx="24" fill="#101010" stroke="#e53935" stroke-width="5"/><text x="155" y="330" fill="#fff" font-family="Montserrat,Arial" font-size="64" font-weight="800">HD</text><text x="512" y="330" fill="#fff" font-family="Montserrat,Arial" font-size="58" font-weight="800">FHD</text><text x="930" y="330" fill="#fff" font-family="Montserrat,Arial" font-size="76" font-weight="800">4K</text><g fill="#9e9e9e" font-family="Inter,Arial" font-size="23"><text x="132" y="545">Buona qualita</text><text x="498" y="580">Dettaglio superiore</text><text x="900" y="617">Massima definizione</text></g><path d="M120 462h220M490 492h240M865 532h255" stroke="#00c853" stroke-width="7" stroke-linecap="round"/><text x="82" y="72" fill="#fff" font-family="Montserrat,Arial" font-size="44" font-weight="800">Qualita IPTV: HD, Full HD e 4K</text><text x="84" y="108" fill="#9e9e9e" font-family="Inter,Arial" font-size="21">La resa dipende da contenuto, schermo e stabilita della connessione.</text></svg>`,
  },
};

const contextImages = [
  {
    src: "family-watching-tv.svg",
    alt: "Famiglia che guarda contenuti IPTV su una Smart TV",
    caption: "L'IPTV porta canali live, film e serie TV sullo schermo principale di casa.",
  },
  {
    src: "iptv-interface.svg",
    alt: "Interfaccia IPTV con canali live, EPG e contenuti VOD",
    caption: "Una buona interfaccia IPTV organizza canali, VOD e guida TV in modo chiaro.",
  },
  {
    src: "smart-tv-screenshot.svg",
    alt: "Schermata Smart TV con app IPTV configurata",
    caption: "Smart TV, Fire Stick e box Android sono tra i dispositivi piu usati per l'IPTV.",
  },
  {
    src: "streaming-comparison.svg",
    alt: "Grafica comparativa tra IPTV e streaming tradizionale",
    caption: "IPTV e streaming condividono internet, ma non sempre offrono la stessa esperienza.",
  },
];

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function fitMeta(meta) {
  const extra =
    " Guida aggiornata Tricolore TV con consigli pratici su dispositivi, qualita video, app e supporto IPTV in Italia.";
  const words = `${meta}${extra}`.replace(/\s+/g, " ").trim().split(" ");
  let output = "";
  for (const word of words) {
    const next = output ? `${output} ${word}` : word;
    if (next.length > 156) break;
    output = next;
  }
  output = output.replace(/[,:;]$/, "");
  if (!/[.!?]$/.test(output)) output += ".";
  if (output.length < 150) {
    output = `${output.replace(/\.$/, "")} Guida IPTV Italia.`;
  }
  if (output.length > 160) {
    output = `${output.slice(0, 157).replace(/\s+\S*$/, "")}.`;
  }
  output = output.replace(/\s+(con|su|e|di|per|tra)\.$/, ".");
  if (output.length < 150) {
    output = `${output.replace(/\.$/, "")} Consigli pratici inclusi.`;
  }
  if (output.length > 160) {
    output = `${output.slice(0, 157).replace(/\s+\S*$/, "")}.`;
  }
  while (output.length < 150) {
    output = `${output.replace(/\.$/, "")} Guida.`;
  }
  if (output.length > 160) {
    output = `${output.slice(0, 157).replace(/\s+\S*$/, "")}.`;
  }
  return output;
}

function footer(prefix = "../") {
  return `
    <footer class="site-footer" id="contatti">
      <div>
        <a class="brand" href="${prefix}index.html">
          <span class="tv-logo" aria-hidden="true"></span>
          <span>
            <strong>TRICOLORE TV</strong>
            <em>La tua TV, sempre.</em>
          </span>
        </a>
        <p>Il miglior servizio IPTV per guardare canali italiani e internazionali, film, serie TV e tanto altro.</p>
        <div class="socials" aria-label="Social Tricolore TV"><a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v4h4v-4h3.2l.8-4h-4V9c0-.7.3-1 1-1Z"/></svg></a><a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r=".9"/></svg></a><a href="https://wa.me/447933247115" target="_blank" rel="noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 19.5 6.6 16A8 8 0 1 1 9 18.1l-3.5 1.4Z"/><path d="M9.3 8.7c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.4.5c.8 1.4 1.9 2.4 3.4 3.1l.6-.7c.2-.2.5-.3.8-.1l1.5.7c.3.1.4.3.4.6v.4c0 .5-.4 1-1 1.2-2 .6-5.8-1-7.8-4.1-1-1.5-1.2-2.8-.8-3.8Z"/></svg></a><a href="#" aria-label="Telegram"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 4 3.7 10.8c-1 .4-.9 1.8.2 2.1l4.4 1.3 1.7 5.2c.3.9 1.4 1.1 2 .4l2.4-2.5 4.7 3.4c.8.6 1.9.1 2.1-.9L23 5.4c.2-1-1-1.8-2-.4Z"/><path d="m8.4 14.2 9.7-6.1-7.5 8.5"/></svg></a></div>
      </div>
      <div>
        <h3>Link rapidi</h3>
        <a href="${prefix}blog.html">Blog</a>
        <a href="${prefix}canali.html">Canali</a>
        <a href="${prefix}prezzi.html">Prezzi</a>
        <a href="${prefix}come-funziona.html">Come funziona</a>
        <a href="${prefix}faq.html">FAQ</a>
      </div>
      <div>
        <h3>Informazioni</h3>
        <a href="${prefix}termini-di-servizio.html">Termini di servizio</a>
        <a href="${prefix}privacy-policy.html">Privacy Policy</a>
        <a href="${prefix}reso-rimborso.html">Reso e rimborso</a>
        <a href="${prefix}stato-servizio.html">Stato del servizio</a>
      </div>
      <div>
        <h3>Assistenza 24/7</h3>
        <p>Siamo sempre qui per te!</p>
        <a class="contact-link" data-icon="WA" href="https://wa.me/447933247115" target="_blank" rel="noreferrer">WhatsApp: +44 7933 247115</a>
        <a class="contact-link" data-icon="@" href="mailto:support@tricoloretv.com">support@tricoloretv.com</a>
      </div>
    </footer>

    <div class="copyright"><span>© 2026 Tricolore TV. Tutti i diritti riservati.</span><span>Made with <span class="heart" aria-label="amore">♥</span> in Italy 🇮🇹</span></div>`;
}

function header() {
  return `<header class="site-header">
      <a class="brand" href="../index.html"><span class="tv-logo" aria-hidden="true"></span><span><strong>TRICOLORE TV</strong><em>La tua TV, sempre.</em></span></a>
      <nav class="nav"><a href="../blog.html">Blog</a><a href="../canali.html">Canali</a><a href="../prezzi.html">Prezzi</a><a href="../come-funziona.html">Come funziona</a><a href="../faq.html">FAQ</a></nav>
      <div class="header-actions"><a class="btn btn-green header-cta" href="${trialUrl}" target="_blank" rel="noreferrer">Abbonati ora</a></div>
    </header>`;
}

function slugLink(post) {
  return `${site}/blog/${post.slug}.html`;
}

function relatedPosts(current) {
  const currentIndex = posts.findIndex((post) => post.slug === current.slug);
  const ordered = posts
    .slice(currentIndex + 1)
    .concat(posts.slice(0, currentIndex))
    .filter((post) => post.slug !== current.slug);
  return ordered
    .slice(0, 4)
    .map(
      (post) =>
        `<li><a href="${post.slug}.html">${esc(post.h1)}</a><span>${esc(post.kicker)}</span></li>`,
    )
    .join("\n");
}

function faqFor(post) {
  return [
    {
      q: `Cos'è l'IPTV in parole semplici?`,
      a: `L'IPTV e un modo di guardare contenuti televisivi tramite internet. Invece di dipendere solo da antenna o satellite, l'utente usa una connessione, un'app compatibile e credenziali fornite dal servizio.`,
    },
    {
      q: `Quale connessione serve per usare l'IPTV?`,
      a: `Serve una connessione stabile. Per contenuti HD e Full HD e consigliabile una rete affidabile; per il 4K servono piu banda, un dispositivo compatibile e un segnale Wi-Fi o cavo ben gestito.`,
    },
    {
      q: `Posso usare l'IPTV su Smart TV?`,
      a: `Si, l'IPTV puo funzionare su Smart TV compatibili, Fire Stick, Android TV, box, smartphone, tablet e computer. La configurazione dipende dall'app e dal dispositivo scelto.`,
    },
    {
      q: `IPTV e streaming sono la stessa cosa?`,
      a: `No. Entrambi usano internet, ma l'IPTV e spesso organizzata intorno a canali live, guida TV e VOD, mentre lo streaming classico e piu legato a singole piattaforme on demand.`,
    },
    {
      q: `Come scelgo un servizio IPTV affidabile?`,
      a: `Valuta stabilita, supporto, qualita video, dispositivi compatibili, chiarezza dei piani, prova gratuita e assistenza. Il prezzo e importante, ma non dovrebbe essere l'unico criterio.`,
    },
    {
      q: `Tricolore TV offre una prova gratuita?`,
      a: `Puoi contattare Tricolore TV su WhatsApp e richiedere una prova gratuita di 24 ore per verificare compatibilita, qualita e facilita di utilizzo prima di scegliere un piano.`,
    },
  ];
}

function paragraphSet(post, sectionTitle, index) {
  const phrases = [
    `Quando si parla di ${post.focus}, il punto piu importante e capire che l'IPTV non e soltanto una lista di canali. E un ecosistema che unisce connessione internet, app compatibile, credenziali, categorie, guida TV e contenuti on demand. Per ${post.audience}, questa differenza e decisiva per evitare aspettative sbagliate e scegliere un servizio coerente con le proprie abitudini.`,
    `Nel contesto italiano, ${post.scenario} richiede attenzione a tre elementi: stabilita della rete, qualita del dispositivo e assistenza disponibile quando qualcosa non e chiaro. Una Smart TV recente puo essere molto comoda, ma anche Fire Stick, Android TV, tablet e PC possono offrire un'esperienza fluida se configurati correttamente.`,
    `La scelta migliore non nasce da una singola promessa, ma da un equilibrio tra contenuti, qualita video, supporto e trasparenza. Un servizio IPTV premium dovrebbe spiegare cosa include, quali dispositivi supporta, come avviene l'attivazione e cosa fare se EPG, VOD o canali live non vengono caricati subito.`,
  ];
  return `
        <h2 id="section-${index}">${sectionTitle}</h2>
        <p>${phrases[0]}</p>
        <h3>${index % 2 === 0 ? "Cosa controllare prima di iniziare" : "Perche conta nella pratica"}</h3>
        <p>${phrases[1]}</p>
        <p>${phrases[2]}</p>`;
}

function imageFigure(image, featured = false) {
  return `<figure class="${featured ? "article-featured" : "article-figure"}">
          <img src="../assets/blog/${image.src}" alt="${esc(image.alt || image.title)}" loading="${featured ? "eager" : "lazy"}" />
          <figcaption>${esc(image.caption || image.title)}</figcaption>
        </figure>`;
}

function sectionsFor(post) {
  return [
    "Come funziona davvero l'IPTV",
    "Dispositivi, app e configurazione",
    "Qualita video, HD, Full HD e 4K",
    "VOD, EPG e canali live",
    "Connessione, stabilita e supporto",
    "Come scegliere senza confusione",
  ].map((title, index) => paragraphSet(post, title, index + 1));
}

function extraDepth(post) {
  return `
        <h2 id="consigli-finali">Consigli pratici prima di scegliere</h2>
        <p>Prima di attivare un piano, conviene fare una piccola verifica domestica: controlla la velocita reale della connessione, avvicina il dispositivo al router, aggiorna l'app e valuta se preferisci usare Wi-Fi o cavo. Questi dettagli sembrano secondari, ma spesso fanno la differenza tra una visione stabile e una esperienza interrotta da caricamenti o ritardi.</p>
        <p>Un altro aspetto importante e il supporto. Per ${post.audience}, avere qualcuno che spiega come inserire le credenziali, quale app usare e come risolvere i problemi piu comuni riduce molto la frustrazione iniziale. Tricolore TV punta proprio su un percorso semplice: prova gratuita, attivazione rapida, istruzioni chiare e assistenza quando serve.</p>
        <p>Infine, ricorda che l'IPTV funziona meglio quando il servizio e scelto in base alle tue abitudini reali. Se guardi soprattutto sport e canali live, dai priorita a stabilita ed EPG. Se preferisci film e serie, controlla catalogo VOD e qualita video. Se usi piu dispositivi, verifica compatibilita e limiti del piano prima di iniziare.</p>`;
}

function ctaBlock() {
  return `<div class="article-cta">
          <h2>Vuoi provare Tricolore TV?</h2>
          <p>Richiedi una prova gratuita di 24 ore e verifica qualita, compatibilita e stabilita sul tuo dispositivo prima di scegliere il piano IPTV piu adatto.</p>
          <a class="btn btn-green" href="${trialUrl}" target="_blank" rel="noreferrer">Richiedi prova gratuita</a>
        </div>`;
}

function buildPost(post, index) {
  const faq = faqFor(post);
  const related = relatedPosts(post);
  const seoDescription = fitMeta(post.meta);
  const primary = contextImages.find((img) => img.src === post.primaryImage) || contextImages[0];
  const sections = sectionsFor(post);
  const images = contextImages.map((img) => imageFigure(img)).join("\n");
  const faqHtml = faq
    .map(
      (item) => `
          <article>
            <h3>${esc(item.q)}</h3>
            <p>${esc(item.a)}</p>
          </article>`,
    )
    .join("\n");
  const toc = [
    "Come funziona davvero l'IPTV",
    "Dispositivi, app e configurazione",
    "Qualita video, HD, Full HD e 4K",
    "VOD, EPG e canali live",
    "Connessione, stabilita e supporto",
    "Come scegliere senza confusione",
  ]
    .map((title, i) => `<li><a href="#section-${i + 1}">${title}</a></li>`)
    .join("\n");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.h1,
        description: seoDescription,
        image: `${site}/assets/blog/${post.primaryImage}`,
        datePublished: date,
        dateModified: date,
        inLanguage: "it-IT",
        author: { "@type": "Organization", name: "Tricolore TV" },
        publisher: { "@type": "Organization", name: "Tricolore TV", url: `${site}/` },
        mainEntityOfPage: slugLink(post),
      },
      {
        "@type": "FAQPage",
        inLanguage: "it-IT",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return `<!doctype html>
<html lang="it">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="${esc(seoDescription)}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${slugLink(post)}" />
    <meta property="og:type" content="article" />
    <meta property="og:locale" content="it_IT" />
    <meta property="og:site_name" content="Tricolore TV" />
    <meta property="og:title" content="${esc(post.seoTitle)}" />
    <meta property="og:description" content="${esc(seoDescription)}" />
    <meta property="og:url" content="${slugLink(post)}" />
    <meta property="og:image" content="${site}/assets/blog/${post.primaryImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(post.seoTitle)}" />
    <meta name="twitter:description" content="${esc(seoDescription)}" />
    <meta name="twitter:image" content="${site}/assets/blog/${post.primaryImage}" />
    <title>${esc(post.seoTitle)}</title>
    <link rel="icon" type="image/svg+xml" href="../assets/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Montserrat:wght@600;700;800&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="../styles.css" />
${googleAnalytics}
    <script type="application/ld+json">
${JSON.stringify(schema, null, 6)}
    </script>
  </head>
  <body>
    ${header()}
    <main class="article-page seo-article">
      <nav class="breadcrumbs" aria-label="Percorso"><a href="../index.html">Home</a><span>/</span><a href="../blog.html">Blog</a><span>/</span><strong>${esc(post.kicker)}</strong></nav>
      <article>
        <p class="article-kicker">${esc(post.kicker)}</p>
        <h1>${esc(post.h1)}</h1>
        <p class="article-lead">Questa guida spiega ${post.focus}. L'obiettivo e darti una visione pratica, aggiornata e utile per usare l'IPTV in Italia con maggiore consapevolezza, evitando confusione tra canali live, streaming, VOD, qualita video, app e dispositivi compatibili.</p>
        ${imageFigure({ ...primary, alt: primary.alt || primary.title }, true)}
        <nav class="toc-box" aria-label="Indice articolo">
          <h2>Indice</h2>
          <ol>
            ${toc}
            <li><a href="#faq-articolo">Domande frequenti</a></li>
          </ol>
        </nav>
        <p>Nel 2026 l'IPTV e diventata una delle modalita piu discusse per accedere a contenuti televisivi tramite internet. Per molti utenti italiani significa poter riunire canali live, eventi sportivi, film, serie TV, guida programmi e contenuti on demand in un'unica esperienza piu flessibile rispetto alla TV tradizionale. Tuttavia, per ottenere buoni risultati, servono una connessione stabile, un dispositivo adatto e un servizio chiaro nelle condizioni.</p>
        ${sections[0]}
        ${imageFigure(contextImages[1])}
        ${sections[1]}
        ${imageFigure(contextImages[2])}
        ${sections[2]}
        ${imageFigure(contextImages[3])}
        ${sections[3]}
        ${imageFigure(contextImages[0])}
        ${sections[4]}
        ${sections[5]}
        ${extraDepth(post)}
        <section class="related-posts">
          <h2>Guide correlate</h2>
          <ul>
            ${related}
          </ul>
        </section>
        ${ctaBlock()}
        <section class="faq-section" id="faq-articolo">
          <h2>Domande frequenti</h2>
          ${faqHtml}
        </section>
      </article>
    </main>

    ${footer("../")}
  </body>
</html>`;
}

function blogIndex() {
  const cards = posts
    .map(
      (post) => `<a class="page-card blog-card-link" href="blog/${post.slug}.html"><article><h2>${esc(post.h1)}</h2><p>${esc(post.meta)}</p><span>Leggi la guida</span></article></a>`,
    )
    .join("\n        ");
  return `<!doctype html>
<html lang="it">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="Guide IPTV Italia aggiornate: configurazione, Smart TV, streaming, qualita 4K, vantaggi, FAQ e consigli per scegliere il servizio." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${site}/blog.html" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="it_IT" />
    <meta property="og:site_name" content="Tricolore TV" />
    <meta property="og:title" content="Blog IPTV Italia | Guide Tricolore TV" />
    <meta property="og:description" content="Guide IPTV per utenti italiani: dispositivi, VOD, EPG, streaming, qualita 4K e configurazione." />
    <meta property="og:url" content="${site}/blog.html" />
    <meta property="og:image" content="${site}/assets/blog/iptv-interface.svg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Blog IPTV Italia | Guide Tricolore TV" />
    <meta name="twitter:description" content="Consigli IPTV per utenti italiani: dispositivi, rete, VOD, EPG, streaming e configurazione." />
    <meta name="twitter:image" content="${site}/assets/blog/iptv-interface.svg" />
    <title>Blog IPTV Italia | Guide Tricolore TV</title>
    <link rel="icon" type="image/svg+xml" href="assets/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Montserrat:wght@600;700;800&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="styles.css" />
${googleAnalytics}
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "Blog Tricolore TV",
        "url": "${site}/blog.html",
        "inLanguage": "it-IT",
        "description": "Guide IPTV per dispositivi, VOD, EPG, streaming e configurazione.",
        "publisher": {
          "@type": "Organization",
          "name": "Tricolore TV",
          "url": "${site}/"
        }
      }
    </script>
  </head>
  <body>
    <header class="site-header">
      <a class="brand" href="index.html"><span class="tv-logo" aria-hidden="true"></span><span><strong>TRICOLORE TV</strong><em>La tua TV, sempre.</em></span></a>
      <nav class="nav"><a href="blog.html">Blog</a><a href="canali.html">Canali</a><a href="prezzi.html">Prezzi</a><a href="come-funziona.html">Come funziona</a><a href="faq.html">FAQ</a></nav>
      <div class="header-actions"><a class="btn btn-green header-cta" href="${trialUrl}" target="_blank" rel="noreferrer">Abbonati ora</a></div>
    </header>
    <main class="page-main">
      <section class="page-hero"><h1>Blog <span>Tricolore TV</span></h1><p>Guide approfondite in italiano per capire IPTV, streaming, qualita video, dispositivi, configurazione e scelta del servizio piu adatto.</p></section>
      <section class="page-grid blog-index-grid">
        ${cards}
      </section>
    </main>

    ${footer("")}
  </body>
</html>`;
}

function updateSitemap() {
  const file = path.join(root, "sitemap.xml");
  let xml = fs.readFileSync(file, "utf8");
  const urls = posts
    .map(
      (post) => `  <url>
    <loc>${slugLink(post)}</loc>
    <lastmod>${date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.72</priority>
  </url>`,
    )
    .join("\n");
  for (const post of posts) {
    xml = xml.replace(new RegExp(`\\n\\s*<url>\\s*\\n\\s*<loc>${slugLink(post).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}<\\/loc>[\\s\\S]*?<\\/url>`, "g"), "");
  }
  xml = xml.replace("</urlset>", `${urls}\n</urlset>`);
  fs.writeFileSync(file, xml);
}

function cleanGeneratedUrls() {
  const generatedFiles = ["blog.html", ...posts.map((post) => `blog/${post.slug}.html`)];
  const cleanPath = (file) => (file === "index.html" ? "/" : `/${file.replace(/\.html$/, "")}`);
  const cleanByFile = new Map(generatedFiles.map((file) => [file, cleanPath(file)]));
  cleanByFile.set("index.html", "/");
  for (const file of generatedFiles) {
    const absoluteFile = path.join(root, file);
    let html = fs.readFileSync(absoluteFile, "utf8");
    html = html.replace(/https:\/\/tricoloretv\.com\/([^"<\s]+?)\.html/g, (_, slug) => `${site}/${slug}`);
    html = html.replace(/(href|src|content)="([^"]+?\.html(?:\?[^"#]*)?(?:#[^"]*)?)"/g, (match, attr, value) => {
      if (value.startsWith("http") && !value.startsWith(`${site}/`)) return match;
      const [baseAndQuery, hash = ""] = value.split("#");
      const [base, query = ""] = baseAndQuery.split("?");
      let target;
      if (base.startsWith(`${site}/`)) target = base.slice(site.length + 1);
      else if (base.startsWith("/")) target = base.slice(1);
      else target = path.normalize(path.join(path.dirname(file), base)).replace(/^\.\//, "");
      const clean = cleanByFile.get(target);
      if (!clean) return match;
      return `${attr}="${clean}${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}"`;
    });
    fs.writeFileSync(absoluteFile, html);
  }
  const sitemapFile = path.join(root, "sitemap.xml");
  let sitemap = fs.readFileSync(sitemapFile, "utf8");
  for (const post of posts) {
    sitemap = sitemap.replaceAll(`${site}/blog/${post.slug}.html`, `${site}/blog/${post.slug}`);
  }
  sitemap = sitemap.replaceAll(`${site}/blog.html`, `${site}/blog`);
  fs.writeFileSync(sitemapFile, sitemap);
}

fs.mkdirSync(blogDir, { recursive: true });
fs.mkdirSync(assetDir, { recursive: true });

for (const [name, asset] of Object.entries(imageAssets)) {
  fs.writeFileSync(path.join(assetDir, name), asset.svg);
}

for (let i = 0; i < posts.length; i += 1) {
  fs.writeFileSync(path.join(blogDir, `${posts[i].slug}.html`), buildPost(posts[i], i));
}

fs.writeFileSync(path.join(root, "blog.html"), blogIndex());
updateSitemap();
cleanGeneratedUrls();

for (const post of posts) {
  const html = fs.readFileSync(path.join(blogDir, `${post.slug}.html`), "utf8");
  const text = html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const words = text.split(/\s+/).filter(Boolean).length;
  console.log(`${post.slug}: ${words} words, title ${post.seoTitle.length}, meta ${fitMeta(post.meta).length}`);
}
