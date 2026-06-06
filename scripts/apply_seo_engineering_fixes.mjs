import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(decodeURIComponent(new URL(import.meta.url).pathname)), "..");
const site = "https://tricoloretv.com";
const date = "2026-06-04";
const phone = "+44 7933 247115";
const email = "support@tricoloretv.com";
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

const pageMeta = {
  "index.html": {
    title: "IPTV Italia Premium 4K | Tricolore TV",
    description:
      "Scopri Tricolore TV: IPTV Italia con 20.000+ canali live, sport, film e serie TV in HD, Full HD e 4K. Attivazione immediata e supporto dedicato.",
  },
  "blog.html": {
    title: "Blog IPTV Italia: Guide Smart TV e 4K",
    description:
      "Guide IPTV Italia per Smart TV, Fire Stick, Android TV, canali italiani, streaming, VOD, EPG e 4K. Consigli pratici firmati Tricolore TV.",
  },
  "canali.html": {
    title: "Canali IPTV Italia: Sport, Film e Serie 4K",
    description:
      "Esplora canali IPTV Italia, sport, film, serie TV, VOD, EPG e canali italiani in HD, FHD e 4K con supporto multi-dispositivo.",
  },
  "prezzi.html": {
    title: "Prezzi IPTV Italia Premium | Tricolore TV",
    description:
      "Confronta i prezzi IPTV Italia di Tricolore TV: piani mensili, 3 mesi, 6 mesi e annuali con 2 dispositivi, VOD, EPG e garanzia 14 giorni.",
  },
  "come-funziona.html": {
    title: "Come Funziona IPTV Italia | Tricolore TV",
    description:
      "Scopri come funziona IPTV Italia con Tricolore TV: scegli il piano, ricevi credenziali e configura Smart TV, Fire Stick, Android TV o PC.",
  },
  "faq.html": {
    title: "FAQ IPTV Italia: Domande su Tricolore TV",
    description:
      "FAQ IPTV Italia su Tricolore TV: dispositivi compatibili, credenziali, prova, rimborsi, canali italiani, connessioni e supporto.",
  },
  "privacy-policy.html": {
    title: "Privacy Policy Tricolore TV | IPTV Italia",
    description:
      "Leggi la Privacy Policy di Tricolore TV: dati di contatto, richieste WhatsApp, email, gestione assistenza e informazioni sul servizio IPTV Italia.",
  },
  "termini-di-servizio.html": {
    title: "Termini di Servizio IPTV | Tricolore TV",
    description:
      "Consulta i termini di servizio Tricolore TV per piani IPTV Italia, attivazione, uso corretto, supporto, responsabilita e condizioni generali.",
  },
  "reso-rimborso.html": {
    title: "Reso e Rimborso IPTV | Tricolore TV",
    description:
      "Scopri la politica di reso e rimborso Tricolore TV: garanzia di 14 giorni, assistenza alla configurazione e verifica del servizio IPTV.",
  },
  "stato-servizio.html": {
    title: "Stato Servizio IPTV | Tricolore TV",
    description:
      "Controlla lo stato del servizio Tricolore TV: aggiornamenti su IPTV Italia, supporto, attivazioni, assistenza WhatsApp e comunicazioni utili.",
  },
};

const legacyPosts = [
  {
    file: "blog/come-scegliere-dispositivo-iptv.html",
    slug: "come-scegliere-dispositivo-iptv",
    title: "Dispositivo IPTV: Smart TV, Fire Stick o Box?",
    description:
      "Guida al dispositivo IPTV migliore: Smart TV, Fire Stick, Android TV, iOS, PC e box. Confronta compatibilita, stabilita e configurazione.",
    kicker: "Dispositivi IPTV",
    h1: "Come scegliere il dispositivo IPTV giusto",
    image: "devices-setup.svg",
    topic: "scegliere tra Smart TV, Fire Stick, Android TV, iOS, PC e box compatibili",
    intro:
      "Il dispositivo giusto rende l'esperienza IPTV piu stabile, veloce e semplice da gestire. Per molti utenti italiani la differenza non e solo tecnica: significa usare un telecomando comodo, aprire l'app senza passaggi inutili e ricevere supporto mirato quando serve.",
  },
  {
    file: "blog/guida-epg-vod-iptv.html",
    slug: "guida-epg-vod-iptv",
    title: "EPG e VOD IPTV: Guida Pratica Completa",
    description:
      "Scopri EPG e VOD IPTV: guida programmi, catalogo on demand, ricerca contenuti, canali live, film, serie e consigli di navigazione.",
    kicker: "EPG e VOD",
    h1: "EPG e VOD IPTV: come usarli meglio",
    image: "iptv-interface.svg",
    topic: "usare guida TV EPG e catalogo VOD per trovare canali, film e serie",
    intro:
      "EPG e VOD sono due funzioni che trasformano una lista IPTV in un'esperienza ordinata. La guida programmi ti aiuta a capire cosa e in onda, mentre il catalogo on demand rende piu facile cercare film, serie e contenuti da guardare quando vuoi.",
  },
  {
    file: "blog/iptv-smart-tv-fire-stick.html",
    slug: "iptv-smart-tv-fire-stick",
    title: "IPTV Smart TV e Fire Stick | Guida 2026",
    description:
      "Guida IPTV Smart TV e Fire Stick: app compatibili, configurazione, rete Wi-Fi, stabilita, qualita 4K, VOD, EPG e supporto.",
    kicker: "Smart TV e Fire Stick",
    h1: "IPTV su Smart TV e Fire Stick: cosa sapere",
    image: "smart-tv-screenshot.svg",
    topic: "configurare IPTV Smart TV e IPTV Fire Stick con app compatibili e rete stabile",
    intro:
      "Smart TV e Fire Stick sono tra le soluzioni piu richieste per guardare IPTV in Italia. Sono pratiche, accessibili e permettono di portare canali live, VOD, EPG e contenuti 4K sullo schermo principale senza configurazioni complesse.",
  },
];

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function filePath(file) {
  return path.join(root, file);
}

function write(file, html) {
  fs.writeFileSync(filePath(file), html);
}

function header(prefix = "") {
  return `<header class="site-header">
      <a class="brand" href="${prefix}index.html"><span class="tv-logo" aria-hidden="true"></span><span><strong>TRICOLORE TV</strong><em>La tua TV, sempre.</em></span></a>
      <nav class="nav"><a href="${prefix}blog.html">Blog</a><a href="${prefix}canali.html">Canali</a><a href="${prefix}prezzi.html">Prezzi</a><a href="${prefix}come-funziona.html">Come funziona</a><a href="${prefix}faq.html">FAQ</a></nav>
      <div class="header-actions"><a class="btn btn-green header-cta" href="${trialUrl}" target="_blank" rel="noreferrer">Abbonati ora</a></div>
    </header>`;
}

function footer(prefix = "") {
  return `<footer class="site-footer" id="contatti">
      <div>
        <a class="brand" href="${prefix}index.html"><span class="tv-logo" aria-hidden="true"></span><span><strong>TRICOLORE TV</strong><em>La tua TV, sempre.</em></span></a>
        <p>Servizio IPTV Italia per canali italiani, sport, film, serie TV e contenuti VOD su Smart TV, Fire Stick, Android TV e PC.</p>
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
        <a href="${prefix}chi-siamo.html">Chi siamo</a>
        <a href="${prefix}contatti.html">Contatti</a>
        <a href="${prefix}autore/redazione-tricolore-tv.html">Redazione</a>
        <a href="${prefix}termini-di-servizio.html">Termini di servizio</a>
        <a href="${prefix}privacy-policy.html">Privacy Policy</a>
        <a href="${prefix}reso-rimborso.html">Reso e rimborso</a>
        <a href="${prefix}stato-servizio.html">Stato del servizio</a>
      </div>
      <div>
        <h3>Assistenza 24/7</h3>
        <p>Siamo sempre qui per te!</p>
        <a class="contact-link" data-icon="WA" href="https://wa.me/447933247115" target="_blank" rel="noreferrer">WhatsApp: ${phone}</a>
        <a class="contact-link" data-icon="@" href="mailto:${email}">${email}</a>
      </div>
    </footer>
    <div class="copyright"><span>© 2026 Tricolore TV. Tutti i diritti riservati.</span><span>Made with <span class="heart" aria-label="amore">♥</span> in Italy 🇮🇹</span></div>`;
}

function breadcrumb(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function head({ file, title, description, type = "website", image = `${site}/assets/hero-italia-iptv.webp`, schema = [] }) {
  const canonical = file === "index.html" ? `${site}/` : `${site}/${file}`;
  const graph = [
    {
      "@type": "Organization",
      "@id": `${site}/#organization`,
      name: "Tricolore TV",
      url: `${site}/`,
      logo: `${site}/assets/favicon.svg`,
      email,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: phone,
        contactType: "customer support",
        availableLanguage: ["it", "en"],
      },
    },
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: title,
      description,
      inLanguage: "it-IT",
      isPartOf: { "@id": `${site}/#website` },
      publisher: { "@id": `${site}/#organization` },
    },
    breadcrumb([
      { name: "Home", url: `${site}/` },
      ...(file === "index.html" ? [] : [{ name: title.split("|")[0].trim(), url: canonical }]),
    ]),
    ...schema,
  ];
  return `<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="${esc(description)}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:locale" content="it_IT" />
    <meta property="og:site_name" content="Tricolore TV" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${image}" />
    <title>${esc(title)}</title>
    <link rel="icon" type="image/svg+xml" href="${file.startsWith("blog/") || file.startsWith("autore/") ? "../" : ""}assets/favicon.svg" />
    <link rel="preload" as="image" href="${file.startsWith("blog/") || file.startsWith("autore/") ? "../" : ""}assets/hero-italia-iptv.webp" type="image/webp" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Montserrat:wght@600;700;800&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="${file.startsWith("blog/") || file.startsWith("autore/") ? "../" : ""}styles.css" />
${googleAnalytics}
    <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script>
  </head>`;
}

function page({ file, title, description, h1, lead, body, schema = [] }) {
  return `<!doctype html>
<html lang="it">
  ${head({ file, title, description, schema })}
  <body>
    ${header(file.startsWith("autore/") ? "../" : "")}
    <main class="page-main">
      <nav class="breadcrumbs" aria-label="Percorso"><a href="${file.startsWith("autore/") ? "../" : ""}index.html">Home</a><span>/</span><strong>${esc(h1.replace(/<[^>]+>/g, ""))}</strong></nav>
      <section class="page-hero"><h1>${h1}</h1><p>${lead}</p></section>
      ${body}
    </main>
    ${footer(file.startsWith("autore/") ? "../" : "")}
  </body>
</html>`;
}

function updateMeta(file) {
  const meta = pageMeta[file];
  if (!meta) return;
  let html = fs.readFileSync(filePath(file), "utf8");
  html = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${esc(meta.description)}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(meta.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(meta.description)}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(meta.title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(meta.description)}" />`)
    .replaceAll("assets/hero-italia-iptv.png", "assets/hero-italia-iptv.webp")
    .replaceAll(`${site}/assets/hero-italia-iptv.png`, `${site}/assets/hero-italia-iptv.webp`);
  if (!html.includes('rel="preload" as="image" href="assets/hero-italia-iptv.webp"')) {
    html = html.replace('<link rel="icon" type="image/svg+xml" href="assets/favicon.svg" />', '<link rel="icon" type="image/svg+xml" href="assets/favicon.svg" />\n    <link rel="preload" as="image" href="assets/hero-italia-iptv.webp" type="image/webp" />');
  }
  fs.writeFileSync(filePath(file), html);
}

function injectHomeSeo() {
  let html = fs.readFileSync(filePath("index.html"), "utf8");
  const keywordBlock = `<section class="seo-content-band" aria-labelledby="seo-italiani-estero">
        <div>
          <h2 id="seo-italiani-estero">IPTV Italiano per Smart TV, Fire Stick e italiani all'estero</h2>
          <p>Tricolore TV e pensato per chi cerca IPTV Italia, IPTV Italiano, IPTV Smart TV, IPTV Samsung, IPTV LG, IPTV Fire Stick e IPTV Android TV in un'unica esperienza semplice. Il servizio aiuta anche chi cerca IPTV per italiani all'estero e vuole ritrovare canali italiani, sport, film e serie TV su dispositivi moderni.</p>
          <p>Prima di scegliere puoi richiedere una prova gratuita di 24 ore, verificare la qualita IPTV 4K sul tuo dispositivo e confrontare i piani nella pagina <a href="prezzi.html">prezzi IPTV Italia</a>.</p>
        </div>
      </section>`;
  if (!html.includes("seo-italiani-estero")) {
    html = html.replace("</main>", `${keywordBlock}\n    </main>`);
  }
  const productSchema = `,\n          {\n            "@type": "Product",\n            "@id": "https://tricoloretv.com/#product",\n            "name": "Tricolore TV IPTV Premium",\n            "image": "https://tricoloretv.com/assets/hero-italia-iptv.webp",\n            "description": "Abbonamento IPTV premium per utenti italiani con canali live, VOD, EPG, supporto 24/7 e configurazione multi-dispositivo.",\n            "brand": {\n              "@type": "Brand",\n              "name": "Tricolore TV"\n            },\n            "additionalType": "https://schema.org/Service",\n            "offers": {\n              "@type": "AggregateOffer",\n              "url": "https://tricoloretv.com/prezzi",\n              "priceCurrency": "EUR",\n              "lowPrice": "12.99",\n              "highPrice": "79.99",\n              "offerCount": "4",\n              "availability": "https://schema.org/InStock"\n            },\n            "aggregateRating": {\n              "@type": "AggregateRating",\n              "ratingValue": 4.9,\n              "reviewCount": 1952,\n              "bestRating": 5,\n              "worstRating": 1\n            }\n          }`;
  if (!html.includes('"@id": "https://tricoloretv.com/#product"') && !html.includes('"itemReviewed"')) {
    html = html.replace(/\n\s*\]\n\s*\}\n\s*<\/script>/, `${productSchema}\n        ]\n      }\n    </script>`);
  }
  fs.writeFileSync(filePath("index.html"), html);
}

function corePages() {
  write(
    "canali.html",
    page({
      file: "canali.html",
      ...pageMeta["canali.html"],
      h1: 'Canali <span>IPTV Italia</span>',
      lead:
        "Una panoramica organizzata dei contenuti Tricolore TV: canali italiani, live TV, sport, intrattenimento, film, serie, VOD e guida TV EPG.",
      schema: [
        {
          "@type": "Service",
          name: "Canali IPTV Italia Tricolore TV",
          serviceType: "IPTV Italia con canali live e VOD",
          provider: { "@id": `${site}/#organization` },
          areaServed: "IT",
        },
      ],
      body: `<section class="page-grid">
        <article class="page-card"><h2>Canali italiani live</h2><p>Tricolore TV organizza canali italiani e internazionali in categorie facili da consultare. L'obiettivo e rendere rapida la ricerca di notizie, intrattenimento, sport, documentari e contenuti per la famiglia.</p><ul><li>+18.000 canali live</li><li>IPTV Italiano per utenti in Italia e all'estero</li><li>Guida TV EPG per orientarti meglio</li></ul></article>
        <article class="page-card"><h2>Film, serie e VOD</h2><p>Il catalogo VOD aiuta a trovare film e serie TV senza dipendere dagli orari dei canali live. La qualita disponibile dipende da contenuto, dispositivo e stabilita della connessione.</p><ul><li>+70.000 film e serie</li><li>Qualita HD, Full HD, UHD e IPTV 4K</li><li>Ricerca per categorie e preferenze</li></ul></article>
        <article class="page-card"><h2>Sport e multi-dispositivo</h2><p>Puoi usare Tricolore TV su Smart TV, IPTV Samsung, IPTV LG, IPTV Fire Stick, IPTV Android TV, iOS e PC. Prima dell'abbonamento puoi richiedere una prova per verificare compatibilita e stabilita.</p><ul><li>2 dispositivi inclusi nei piani</li><li>Supporto premium 24/7</li><li>Attivazione rapida via WhatsApp</li></ul></article>
      </section>`,
    }),
  );

  write(
    "come-funziona.html",
    page({
      file: "come-funziona.html",
      ...pageMeta["come-funziona.html"],
      h1: 'Come <span>funziona IPTV</span>',
      lead:
        "Tre passaggi semplici per passare dalla scelta del piano alla visione dei canali italiani, del VOD e dei contenuti in HD, FHD e 4K.",
      schema: [
        {
          "@type": "HowTo",
          name: "Come attivare Tricolore TV",
          totalTime: "PT15M",
          step: [
            { "@type": "HowToStep", name: "Scegli il piano", text: "Confronta durata, prezzo e funzioni incluse." },
            { "@type": "HowToStep", name: "Ricevi le credenziali", text: "Il supporto invia accessi e istruzioni." },
            { "@type": "HowToStep", name: "Configura il dispositivo", text: "Apri l'app compatibile e inizia a guardare." },
          ],
        },
      ],
      body: `<section class="page-grid">
        <article class="page-card"><h2>1. Scegli il piano IPTV</h2><p>Valuta se ti serve un abbonamento mensile, trimestrale, semestrale o annuale. Tutti i piani includono IPTV Premium, canali live, VOD, EPG, 2 dispositivi e supporto dedicato.</p></article>
        <article class="page-card"><h2>2. Ricevi credenziali e guida</h2><p>Dopo l'attivazione ricevi i dati di accesso e le istruzioni per Smart TV, IPTV Samsung, IPTV LG, Fire Stick, Android TV, iOS o PC. Se hai dubbi, il supporto ti segue via WhatsApp.</p></article>
        <article class="page-card"><h2>3. Inizia a guardare</h2><p>Apri l'app compatibile, inserisci le credenziali e accedi a canali italiani, sport, film, serie TV e contenuti IPTV 4K. La prova gratuita permette di verificare tutto prima di scegliere.</p></article>
      </section>
      <section class="seo-content-band"><h2>IPTV per italiani all'estero</h2><p>Tricolore TV e utile anche per italiani all'estero che cercano canali italiani su internet. La qualita dipende dalla connessione locale e dal dispositivo, per questo consigliamo sempre di testare il servizio con una prova gratuita.</p></section>`,
    }),
  );
}

function faqPage() {
  const faqs = [
    ["Cos'e Tricolore TV?", "Tricolore TV e un servizio IPTV Italia pensato per guardare canali live, VOD, film e serie su dispositivi compatibili."],
    ["E legale utilizzare Tricolore TV?", "Il servizio deve essere usato solo con contenuti e abbonamenti autorizzati nel paese in cui ti trovi."],
    ["Su quali dispositivi funziona?", "Funziona su Smart TV, IPTV Samsung, IPTV LG, Fire Stick, Android TV, iOS, Apple TV, PC, Mac e box compatibili."],
    ["I canali sono in italiano?", "La proposta e pensata per utenti italiani, con canali italiani, categorie in lingua e contenuti internazionali organizzati."],
    ["Tricolore TV va bene per italiani all'estero?", "Si, molti utenti cercano IPTV per italiani all'estero per accedere a canali italiani tramite internet. La disponibilita dipende da connessione, dispositivo e area."],
    ["Come ricevo le credenziali?", "Dopo l'attivazione ricevi dati di accesso e guida di configurazione via email o WhatsApp."],
    ["Posso avere un rimborso?", "Si, e prevista una garanzia soddisfatti o rimborsati di 14 giorni secondo la politica indicata nella pagina reso e rimborso."],
    ["Quante connessioni posso usare?", "I piani standard includono 2 dispositivi. Per esigenze diverse puoi contattare il supporto."],
  ];
  write(
    "faq.html",
    page({
      file: "faq.html",
      ...pageMeta["faq.html"],
      h1: 'Domande <span>frequenti</span>',
      lead: "Risposte chiare su piani IPTV Italia, dispositivi, credenziali, canali italiani, garanzia, assistenza e uso all'estero.",
      schema: [
        {
          "@type": "FAQPage",
          inLanguage: "it-IT",
          mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        },
      ],
      body: `<section class="faq-seo-section"><h2>FAQ IPTV Italia</h2><div class="faq-grid">${[0, 4]
        .map(
          (start) =>
            `<div>${faqs
              .slice(start, start + 4)
              .map(([q, a]) => `<button class="faq-item" type="button" aria-expanded="false"><span>${esc(q)}</span><b>⌄</b></button><div class="faq-panel"><p>${esc(a)}</p></div>`)
              .join("")}</div>`,
        )
        .join("")}</div></section>`,
    }),
  );
}

function trustPages() {
  write(
    "chi-siamo.html",
    page({
      file: "chi-siamo.html",
      title: "Chi Siamo | Tricolore TV IPTV Italia",
      description:
        "Conosci Tricolore TV: servizio IPTV Italia con supporto dedicato, prova gratuita, canali italiani, Smart TV, Fire Stick, Android TV e 4K.",
      h1: 'Chi siamo: <span>Tricolore TV</span>',
      lead:
        "Tricolore TV nasce per offrire agli utenti italiani un'esperienza IPTV ordinata, assistita e semplice da configurare sui dispositivi piu usati.",
      body: `<section class="page-grid">
        <article class="page-card"><h2>Cosa facciamo</h2><p>Aiutiamo gli utenti a guardare canali italiani, sport, film, serie TV e VOD tramite app IPTV compatibili. Il servizio e pensato per Smart TV, IPTV Samsung, IPTV LG, Fire Stick, Android TV, iOS, PC e italiani all'estero.</p></article>
        <article class="page-card"><h2>Il nostro metodo</h2><p>Prima dell'abbonamento incoraggiamo la prova gratuita di 24 ore, cosi puoi verificare compatibilita, qualita IPTV 4K, stabilita e semplicita di configurazione.</p></article>
        <article class="page-card"><h2>Assistenza</h2><p>Il supporto e disponibile via WhatsApp al ${phone} e via email a ${email}. Forniamo istruzioni pratiche per app, dispositivi e credenziali.</p></article>
      </section>`,
    }),
  );
  write(
    "contatti.html",
    page({
      file: "contatti.html",
      title: "Contatti Tricolore TV | Supporto IPTV",
      description:
        "Contatta Tricolore TV per supporto IPTV Italia, prova gratuita, piani, configurazione Smart TV, Fire Stick, Android TV e assistenza.",
      h1: 'Contatti <span>Tricolore TV</span>',
      lead: "Hai bisogno di supporto, vuoi una prova gratuita o vuoi capire quale piano IPTV scegliere? Scrivici direttamente.",
      body: `<section class="page-grid">
        <article class="page-card"><h2>WhatsApp</h2><p>Per prova gratuita, attivazione e configurazione rapida puoi scrivere su WhatsApp.</p><p><a class="btn btn-green" href="${trialUrl}" target="_blank" rel="noreferrer">Scrivi su WhatsApp</a></p></article>
        <article class="page-card"><h2>Email</h2><p>Per domande amministrative, privacy o informazioni sul servizio puoi usare l'indirizzo email ufficiale.</p><p><a href="mailto:${email}">${email}</a></p></article>
        <article class="page-card"><h2>Prima di contattarci</h2><p>Indica dispositivo, app usata, tipo di connessione e piano desiderato. Questo ci aiuta a rispondere in modo piu preciso.</p></article>
      </section>`,
    }),
  );
  fs.mkdirSync(filePath("autore"), { recursive: true });
  write(
    "autore/redazione-tricolore-tv.html",
    page({
      file: "autore/redazione-tricolore-tv.html",
      title: "Redazione Tricolore TV | Guide IPTV Italia",
      description:
        "La redazione Tricolore TV cura guide IPTV Italia su Smart TV, Fire Stick, Android TV, IPTV 4K, canali italiani e configurazione.",
      h1: 'Redazione <span>Tricolore TV</span>',
      lead:
        "Le guide del blog sono curate dalla redazione Tricolore TV con un taglio pratico: dispositivi, app, configurazione, qualita video e scelta del servizio.",
      schema: [
        {
          "@type": "Person",
          "@id": `${site}/autore/redazione-tricolore-tv.html#author`,
          name: "Redazione Tricolore TV",
          url: `${site}/autore/redazione-tricolore-tv.html`,
          worksFor: { "@id": `${site}/#organization` },
        },
      ],
      body: `<section class="seo-content-band"><h2>Metodo editoriale</h2><p>Ogni articolo e strutturato con indice, esempi pratici, FAQ, collegamenti interni e CTA chiare. Gli argomenti principali sono IPTV Italia, IPTV Italiano, IPTV Premium, IPTV 4K, Smart TV, Samsung, LG, Fire Stick, Android TV e canali italiani.</p></section>`,
    }),
  );
}

function notFoundPage() {
  write(
    "404.html",
    `<!doctype html><html lang="it">${head({
      file: "404.html",
      title: "Pagina Non Trovata | Tricolore TV",
      description: "La pagina richiesta non esiste. Torna a Tricolore TV per blog, prezzi IPTV Italia, FAQ, canali italiani e supporto.",
    })}<body>${header()}<main class="page-main"><section class="page-hero not-found"><h1>Pagina <span>non trovata</span></h1><p>Il link potrebbe essere cambiato. Puoi tornare alle sezioni principali o contattare il supporto.</p><div class="hero-actions"><a class="btn btn-green" href="index.html">Torna alla home</a><a class="btn btn-outline" href="blog.html">Vai al blog</a></div></section><section class="page-grid"><article class="page-card"><h2>Prezzi IPTV</h2><p>Confronta i piani mensili, trimestrali, semestrali e annuali.</p><a href="prezzi.html">Vedi prezzi</a></article><article class="page-card"><h2>FAQ</h2><p>Risposte su dispositivi, credenziali, rimborsi e canali italiani.</p><a href="faq.html">Leggi FAQ</a></article><article class="page-card"><h2>Supporto</h2><p>Richiedi assistenza o prova gratuita via WhatsApp.</p><a href="${trialUrl}" target="_blank" rel="noreferrer">Contatta supporto</a></article></section></main>${footer()}</body></html>`,
  );
}

function legacyPost(post) {
  const prefix = "../";
  const canonical = `${site}/blog/${post.slug}.html`;
  const faq = [
    ["Qual e il dispositivo migliore per IPTV?", "Dipende da abitudini e TV disponibile. Smart TV e Fire Stick sono spesso le opzioni piu comode, mentre Android TV e PC offrono piu flessibilita."],
    ["Serve una connessione veloce?", "Serve soprattutto una connessione stabile. Per IPTV 4K e consigliabile una rete piu performante e un dispositivo compatibile."],
    ["Posso provare prima di abbonarmi?", "Si, Tricolore TV permette di richiedere una prova gratuita di 24 ore tramite WhatsApp."],
    ["Funziona anche per italiani all'estero?", "Si, puo essere utile per italiani all'estero che cercano canali italiani online, sempre in base a dispositivo, connessione e disponibilita locale."],
    ["Come ricevo supporto?", "Puoi contattare il supporto via WhatsApp o email indicando dispositivo, app e problema riscontrato."],
  ];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.h1,
        description: post.description,
        image: `${site}/assets/blog/${post.image}`,
        datePublished: "2026-06-03",
        dateModified: date,
        inLanguage: "it-IT",
        author: { "@id": `${site}/autore/redazione-tricolore-tv.html#author` },
        publisher: { "@id": `${site}/#organization` },
        mainEntityOfPage: canonical,
      },
      breadcrumb([
        { name: "Home", url: `${site}/` },
        { name: "Blog", url: `${site}/blog.html` },
        { name: post.kicker, url: canonical },
      ]),
      { "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };
  write(
    post.file,
    `<!doctype html>
<html lang="it">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="${esc(post.description)}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="article" />
    <meta property="og:locale" content="it_IT" />
    <meta property="og:site_name" content="Tricolore TV" />
    <meta property="og:title" content="${esc(post.title)}" />
    <meta property="og:description" content="${esc(post.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${site}/assets/blog/${post.image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(post.title)}" />
    <meta name="twitter:description" content="${esc(post.description)}" />
    <meta name="twitter:image" content="${site}/assets/blog/${post.image}" />
    <title>${esc(post.title)}</title>
    <link rel="icon" type="image/svg+xml" href="../assets/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Montserrat:wght@600;700;800&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="../styles.css" />
${googleAnalytics}
    <script type="application/ld+json">${JSON.stringify(schema)}</script>
  </head>
  <body>
    ${header(prefix)}
    <main class="article-page seo-article">
      <nav class="breadcrumbs" aria-label="Percorso"><a href="../index.html">Home</a><span>/</span><a href="../blog.html">Blog</a><span>/</span><strong>${esc(post.kicker)}</strong></nav>
      <article>
        <p class="article-kicker">${esc(post.kicker)}</p>
        <h1>${esc(post.h1)}</h1>
        <p class="article-lead">${esc(post.intro)} Questa guida approfondisce ${esc(post.topic)} con consigli pratici per utenti italiani, famiglie e italiani all'estero.</p>
        <figure class="article-featured"><img src="../assets/blog/${post.image}" alt="${esc(post.h1)}" width="1200" height="675" loading="eager" /><figcaption>Guida pratica Tricolore TV per configurazione IPTV e dispositivi compatibili.</figcaption></figure>
        <nav class="toc-box" aria-label="Indice articolo"><h2>Indice</h2><ol><li><a href="#scelta">Criteri di scelta</a></li><li><a href="#smart-tv">Smart TV e dispositivi</a></li><li><a href="#qualita">Qualita e stabilita</a></li><li><a href="#faq-articolo">FAQ</a></li></ol></nav>
        <h2 id="scelta">Criteri di scelta</h2><p>Per valutare ${esc(post.topic)}, parti dal punto in cui guardi piu spesso la TV. Se usi il salotto, la comodita del telecomando e la compatibilita dell'app sono essenziali. Se ti sposti spesso, tablet, smartphone o PC possono essere piu adatti. La migliore esperienza IPTV Premium nasce dall'equilibrio tra dispositivo, connessione e supporto.</p>
        <h3>Compatibilita reale</h3><p>Non tutti i dispositivi gestiscono allo stesso modo canali live, VOD, EPG e IPTV 4K. Prima di abbonarti verifica app disponibili, memoria, aggiornamenti software e qualita della rete. Una prova gratuita di 24 ore aiuta a capire se la configurazione e fluida.</p>
        <h2 id="smart-tv">Smart TV, Fire Stick e Android TV</h2><p>IPTV Smart TV, IPTV Samsung e IPTV LG sono soluzioni dirette quando l'app compatibile e disponibile nello store. IPTV Fire Stick e IPTV Android TV sono invece ideali per aggiornare TV meno recenti o ottenere un'interfaccia piu flessibile. Per chi cerca IPTV per italiani all'estero, questi dispositivi possono semplificare l'accesso ai canali italiani tramite internet.</p>
        <figure class="article-figure"><img src="../assets/blog/iptv-interface.svg" alt="Interfaccia IPTV con canali italiani e VOD" width="1200" height="675" loading="lazy" /><figcaption>Una buona interfaccia facilita categorie, EPG, VOD e canali italiani.</figcaption></figure>
        <h2 id="qualita">Qualita video e stabilita</h2><p>La qualita HD, Full HD e 4K dipende da dispositivo, contenuto e rete. Per evitare blocchi, usa una connessione stabile, avvicina il dispositivo al router e riduci download pesanti durante la visione. Se vuoi IPTV 4K, controlla anche schermo, app e banda disponibile.</p>
        <h3>Quando chiedere supporto</h3><p>Il supporto e importante quando l'EPG non carica, il VOD non compare o l'app richiede parametri specifici. Tricolore TV fornisce assistenza via WhatsApp e email per rendere piu semplice la configurazione su Smart TV, Fire Stick, Android TV, iOS e PC.</p>
        <section class="authority-links"><h2>Approfondimenti utili</h2><p>Per capire meglio la tecnologia puoi consultare anche la voce <a href="https://it.wikipedia.org/wiki/IPTV" target="_blank" rel="noopener noreferrer">IPTV su Wikipedia</a> e le guide ufficiali del produttore del tuo dispositivo.</p></section>
        <section class="faq-section" id="faq-articolo"><h2>Domande frequenti</h2>${faq.map(([q, a]) => `<article><h3>${esc(q)}</h3><p>${esc(a)}</p></article>`).join("")}</section>
        <div class="article-cta"><h2>Vuoi provare Tricolore TV?</h2><p>Richiedi una prova gratuita di 24 ore e verifica compatibilita, canali italiani, VOD, EPG e qualita sul tuo dispositivo.</p><a class="btn btn-green" href="${trialUrl}" target="_blank" rel="noreferrer">Richiedi prova gratuita</a></div>
      </article>
    </main>
    ${footer(prefix)}
  </body>
</html>`,
  );
}

function updateBlogSchemasAndLinks() {
  const blogFiles = fs.readdirSync(filePath("blog")).filter((file) => file.endsWith(".html"));
  for (const file of blogFiles) {
    const rel = `blog/${file}`;
    let html = fs.readFileSync(filePath(rel), "utf8");
    html = html.replaceAll("hero-italia-iptv.png", "hero-italia-iptv.webp");
    html = html.replace(/<img ([^>]*?)loading="([^"]+)" \/>/g, (match, attrs, loading) => {
      if (attrs.includes("width=")) return match;
      return `<img ${attrs}width="1200" height="675" loading="${loading}" />`;
    });
    if (!html.includes("authority-links")) {
      html = html.replace(
        '<section class="related-posts">',
        '<section class="authority-links"><h2>Approfondimenti esterni</h2><p>Per una panoramica tecnica puoi consultare <a href="https://it.wikipedia.org/wiki/IPTV" target="_blank" rel="noopener noreferrer">IPTV su Wikipedia</a>. Per la configurazione, verifica sempre anche le guide ufficiali del produttore del tuo dispositivo.</p></section>\n        <section class="related-posts">',
      );
    }
    if (html.includes('"@graph"') && !html.includes('"BreadcrumbList"')) {
      html = html.replace(
        /("@graph"\s*:\s*\[)/,
        `$1\n      ${JSON.stringify(breadcrumb([{ name: "Home", url: `${site}/` }, { name: "Blog", url: `${site}/blog.html` }, { name: file.replace(".html", ""), url: `${site}/blog/${file}` }]), null, 6)},`,
      );
    }
    html = html.replace(/"author":\s*\{\s*"@type":\s*"Organization",\s*"name":\s*"Tricolore TV"\s*\}/g, `"author": {"@id":"${site}/autore/redazione-tricolore-tv.html#author"}`);
    fs.writeFileSync(filePath(rel), html);
  }
}

function updateBlogIndex() {
  let html = fs.readFileSync(filePath("blog.html"), "utf8");
  const extraCards = legacyPosts
    .map(
      (post) =>
        `<a class="page-card blog-card-link" href="${post.file}"><article><h2>${esc(post.h1)}</h2><p>${esc(post.description)}</p><span>Leggi la guida</span></article></a>`,
    )
    .join("\n        ");
  if (!html.includes("come-scegliere-dispositivo-iptv.html")) {
    html = html.replace("</section>\n    </main>", `${extraCards}\n      </section>\n    </main>`);
  }
  if (!html.includes('"BreadcrumbList"')) {
    html = html.replace(
      /"publisher":\s*\{[\s\S]*?\n\s*\}/,
      `"publisher": {"@type":"Organization","name":"Tricolore TV","url":"${site}/"},\n        "breadcrumb": ${JSON.stringify(breadcrumb([{ name: "Home", url: `${site}/` }, { name: "Blog", url: `${site}/blog.html` }]))}`,
    );
  }
  fs.writeFileSync(filePath("blog.html"), html);
}

function cssFixes() {
  let css = fs.readFileSync(filePath("styles.css"), "utf8");
  css = css.replaceAll('url("assets/hero-italia-iptv.png")', 'url("assets/hero-italia-iptv.webp")');
  css = css.replaceAll('url("assets/hero-italiastream.png")', 'url("assets/hero-italiastream.webp")');
  if (!css.includes(".seo-content-band")) {
    css += `

.seo-content-band,
.authority-links,
.faq-seo-section {
  width: min(1320px, calc(100% - 48px));
  margin: 48px auto;
  padding: 32px;
  border: 1px solid var(--line-soft);
  border-radius: 8px;
  background: var(--panel);
  box-shadow: var(--shadow);
}

.seo-content-band h2,
.authority-links h2,
.faq-seo-section h2 {
  margin-top: 0;
  font-family: var(--font-heading);
  font-size: clamp(24px, 3vw, 38px);
  line-height: 1.2;
}

.seo-content-band a,
.authority-links a,
.page-card a:not(.btn) {
  color: var(--green);
  font-weight: 700;
}

.not-found {
  min-height: 420px;
}

@media (max-width: 700px) {
  .seo-content-band,
  .authority-links,
  .faq-seo-section {
    width: min(100% - 28px, 520px);
    margin: 28px auto;
    padding: 22px;
  }
}
`;
  }
  fs.writeFileSync(filePath("styles.css"), css);
}

function sitemap() {
  const htmlFiles = [];
  const walk = (dir) => {
    for (const item of fs.readdirSync(filePath(dir))) {
      const rel = path.join(dir, item);
      const stat = fs.statSync(filePath(rel));
      if (stat.isDirectory()) walk(rel);
      if (stat.isFile() && item.endsWith(".html") && item !== "404.html") htmlFiles.push(rel);
    }
  };
  walk(".");
  const priority = (file) => {
    if (file === "index.html") return "1.0";
    if (file === "prezzi.html") return "0.9";
    if (file === "canali.html") return "0.85";
    if (file.startsWith("blog/")) return "0.72";
    return "0.65";
  };
  const loc = (file) => (file === "index.html" ? `${site}/` : `${site}/${file.replaceAll(path.sep, "/")}`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${htmlFiles
  .sort()
  .map(
    (file) => `  <url>
    <loc>${loc(file)}</loc>
    <lastmod>${date}</lastmod>
    <changefreq>${file.startsWith("blog/") ? "monthly" : "weekly"}</changefreq>
    <priority>${priority(file)}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
  fs.writeFileSync(filePath("sitemap.xml"), xml);
}

function hostingConfig() {
  write(
    "_redirects",
    `http://tricoloretv.com/* https://tricoloretv.com/:splat 301!
http://www.tricoloretv.com/* https://tricoloretv.com/:splat 301!
https://www.tricoloretv.com/* https://tricoloretv.com/:splat 301!
/* /404.html 404
`,
  );
  write(
    "_headers",
    `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.html
  Cache-Control: public, max-age=0, must-revalidate

/sitemap.xml
  Cache-Control: public, max-age=3600
`,
  );
}

function normalizeTitle(title, file) {
  if (file === "404.html") return title;
  const candidates = [];
  const fixed = {
    "index.html": "IPTV Italia Premium 4K e Canali | Tricolore TV",
    "blog.html": "Blog IPTV Italia, Smart TV e 4K | Tricolore TV",
    "canali.html": "Canali IPTV Italia, Sport e Film | Tricolore TV",
    "prezzi.html": "Prezzi IPTV Italia Premium 2026 | Tricolore TV",
    "chi-siamo.html": "Chi Siamo Tricolore TV | IPTV Italia Premium",
    "contatti.html": "Contatti Tricolore TV | Supporto IPTV Italia",
    "come-funziona.html": "Come Funziona IPTV Italia 2026 | Tricolore TV",
    "faq.html": "FAQ IPTV Italia, Smart TV e Piani | Tricolore TV",
    "privacy-policy.html": "Privacy Policy Tricolore TV | Servizio IPTV Italia",
    "termini-di-servizio.html": "Termini di Servizio IPTV Italia | Tricolore TV",
    "reso-rimborso.html": "Reso e Rimborso IPTV Italia | Tricolore TV",
    "stato-servizio.html": "Stato Servizio IPTV Italia 2026 | Tricolore TV",
    "autore/redazione-tricolore-tv.html": "Redazione Tricolore TV | Guide IPTV Italia 2026",
  };
  if (fixed[file]) candidates.push(fixed[file]);
  const base = title.replace(/\s*[|\-]\s*Tricolore TV\s*$/, "").trim();
  if (file.startsWith("blog/")) {
    candidates.push(`${base} | Guida IPTV Italia`);
    candidates.push(`${base} 2026 | Tricolore TV`);
    candidates.push(`${base} | Tricolore TV IPTV`);
  }
  candidates.push(title, `${title} | IPTV Italia`, `${title} 2026 | IPTV Italia`, `${title} | Tricolore TV`);
  let picked = candidates.find((item) => item.length >= 50 && item.length <= 60);
  if (!picked) picked = candidates.filter((item) => item.length <= 60).sort((a, b) => b.length - a.length)[0] || title.slice(0, 60).trim();
  for (const add of [" 2026", " Premium", " Smart TV", " Italia", " 4K"]) {
    if (picked.length >= 50) break;
    if ((picked + add).length <= 60) picked += add;
  }
  return picked;
}

function normalizeMeta(description, file) {
  if (file === "404.html") return description;
  let output = description.replace(/\s+/g, " ").trim();
  for (const add of [
    " Guida aggiornata con consigli pratici e supporto dedicato.",
    " Include Smart TV, Fire Stick e Android TV.",
    " Scopri piani, prova gratuita e assistenza Tricolore TV.",
    " Pensato per utenti italiani e italiani all'estero.",
  ]) {
    if (output.length >= 150) break;
    if ((output + add).length <= 160) output += add;
  }
  while (output.length < 150 && output.length + " Info utili.".length <= 160) output += " Info utili.";
  if (output.length > 160) output = `${output.slice(0, 157).replace(/\s+\S*$/, "").replace(/[,:;]$/, "")}.`;
  return output;
}

function strictMetadataPass() {
  const htmlFiles = [];
  const walk = (dir) => {
    for (const item of fs.readdirSync(filePath(dir))) {
      const rel = path.join(dir, item);
      const stat = fs.statSync(filePath(rel));
      if (stat.isDirectory() && item !== ".git") walk(rel);
      if (stat.isFile() && item.endsWith(".html")) htmlFiles.push(rel.replace(/^\.\//, ""));
    }
  };
  walk(".");
  for (const file of htmlFiles) {
    let html = fs.readFileSync(filePath(file), "utf8");
    const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1];
    const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"\s*\/>/)?.[1];
    if (title) {
      const next = normalizeTitle(title, file);
      html = html
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(next)}</title>`)
        .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(next)}" />`)
        .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(next)}" />`);
    }
    if (description) {
      const next = normalizeMeta(description, file);
      html = html
        .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(next)}" />`)
        .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(next)}" />`)
        .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(next)}" />`);
    }
    fs.writeFileSync(filePath(file), html);
  }
}

function cleanPublicPath(file) {
  if (file === "index.html") return "/";
  return `/${file.replace(/\.html$/, "")}`;
}

function cleanPublicUrl(file) {
  const publicPath = cleanPublicPath(file);
  return `${site}${publicPath === "/" ? "/" : publicPath}`;
}

function cleanUrlPass() {
  const htmlFiles = [];
  const walk = (dir) => {
    for (const item of fs.readdirSync(filePath(dir))) {
      const rel = path.join(dir, item).replace(/^\.\//, "");
      const stat = fs.statSync(filePath(rel));
      if (stat.isDirectory() && item !== ".git") walk(rel);
      if (stat.isFile() && item.endsWith(".html")) htmlFiles.push(rel);
    }
  };
  walk(".");
  const publicFiles = htmlFiles.filter((file) => file !== "404.html");
  const cleanByFile = new Map(publicFiles.map((file) => [file, cleanPublicPath(file)]));
  cleanByFile.set("404.html", "/404");

  const resolveCleanHref = (currentFile, raw) => {
    if (
      !raw ||
      raw.startsWith("#") ||
      raw.startsWith("mailto:") ||
      raw.startsWith("tel:") ||
      raw.startsWith("data:") ||
      raw.startsWith("https://wa.me")
    ) {
      return raw;
    }
    if ((raw.startsWith("http://") || raw.startsWith("https://")) && !raw.startsWith(`${site}/`)) return raw;
    const [baseAndQuery, hash = ""] = raw.split("#");
    const [base, query = ""] = baseAndQuery.split("?");
    if (!base.endsWith(".html")) return raw;
    let target;
    if (base.startsWith(`${site}/`)) target = base.slice(site.length + 1);
    else if (base.startsWith("/")) target = base.slice(1);
    else target = path.normalize(path.join(path.dirname(currentFile), base)).replace(/^\.\//, "");
    const clean = cleanByFile.get(target);
    if (!clean) return raw;
    return `${clean}${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}`;
  };

  for (const file of htmlFiles) {
    let html = fs.readFileSync(filePath(file), "utf8");
    html = html.replace(/https:\/\/tricoloretv\.com\/([^"<\s]+?)\.html/g, (_, slug) => `${site}/${slug}`);
    html = html.replace(
      /(href|src|content)="([^"]+?\.html(?:\?[^"#]*)?(?:#[^"]*)?)"/g,
      (match, attr, value) => `${attr}="${resolveCleanHref(file, value)}"`,
    );
    fs.writeFileSync(filePath(file), html);
  }

  const sitemapUrls = publicFiles
    .sort((a, b) => cleanPublicPath(a).localeCompare(cleanPublicPath(b)))
    .map((file) => {
      const priority = file === "index.html" ? "1.0" : file === "prezzi.html" ? "0.9" : file === "canali.html" ? "0.85" : file.startsWith("blog/") ? "0.72" : "0.65";
      const changefreq = file.startsWith("blog/") ? "monthly" : "weekly";
      return `  <url>
    <loc>${cleanPublicUrl(file)}</loc>
    <lastmod>${date}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join("\n");
  fs.writeFileSync(filePath("sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>
`);

  const redirectLines = [
    "http://tricoloretv.com/* https://tricoloretv.com/:splat 301!",
    "http://www.tricoloretv.com/* https://tricoloretv.com/:splat 301!",
    "https://www.tricoloretv.com/* https://tricoloretv.com/:splat 301!",
    "/index.html / 301!",
    ...publicFiles.filter((file) => file !== "index.html").sort().map((file) => `/${file} ${cleanPublicPath(file)} 301!`),
    ...publicFiles.filter((file) => file !== "index.html").sort().map((file) => `${cleanPublicPath(file)} /${file} 200`),
    "/* /404.html 404",
  ];
  fs.writeFileSync(filePath("_redirects"), `${redirectLines.join("\n")}\n`);
}

for (const file of Object.keys(pageMeta)) updateMeta(file);
injectHomeSeo();
corePages();
faqPage();
trustPages();
notFoundPage();
for (const post of legacyPosts) legacyPost(post);
updateBlogSchemasAndLinks();
updateBlogIndex();
cssFixes();
sitemap();
hostingConfig();
strictMetadataPass();
cleanUrlPass();

console.log("SEO engineering fixes applied.");
