const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll(".faq-item").forEach((item) => {
  item.addEventListener("click", () => {
    const expanded = item.getAttribute("aria-expanded") === "true";

    document.querySelectorAll(".faq-item").forEach((other) => {
      other.setAttribute("aria-expanded", "false");
    });

    item.setAttribute("aria-expanded", String(!expanded));
  });
});

const reviewPages = [
  [
    {
      quote: '"Servizio eccezionale! Canali italiani sempre stabili e qualita top."',
      initials: "MR",
      name: "Marco R.",
      city: "Milano",
    },
    {
      quote: '"Finalmente posso vedere tutte le partite e le serie, senza configurazioni difficili."',
      initials: "GT",
      name: "Giuseppe T.",
      city: "Napoli",
    },
    {
      quote: '"Supporto rapido e disponibile, davvero consigliato al 100%."',
      initials: "FL",
      name: "Francesca L.",
      city: "Roma",
    },
    {
      quote: '"Miglior IPTV provata finora. VOD sempre aggiornato."',
      initials: "AV",
      name: "Antonio V.",
      city: "Torino",
    },
  ],
  [
    {
      quote: '"Attivazione velocissima, tutto funzionava gia pochi minuti dopo il pagamento."',
      initials: "LC",
      name: "Luca C.",
      city: "Bologna",
    },
    {
      quote: '"Ottimo su Smart TV e Fire Stick. La guida era chiara e semplice."',
      initials: "SB",
      name: "Sara B.",
      city: "Firenze",
    },
    {
      quote: '"Qualita stabile anche durante gli eventi sportivi piu importanti."',
      initials: "DP",
      name: "Davide P.",
      city: "Verona",
    },
    {
      quote: '"Assistenza WhatsApp molto gentile, mi hanno seguito passo passo."',
      initials: "EG",
      name: "Elena G.",
      city: "Genova",
    },
  ],
  [
    {
      quote: '"Prezzo ottimo per la quantita di canali e film disponibili."',
      initials: "RF",
      name: "Roberto F.",
      city: "Palermo",
    },
    {
      quote: '"Uso il servizio da mesi, sempre stabile e facile da rinnovare."',
      initials: "CM",
      name: "Chiara M.",
      city: "Catania",
    },
    {
      quote: '"Perfetto per tutta la famiglia, soprattutto per sport e cinema."',
      initials: "AL",
      name: "Andrea L.",
      city: "Padova",
    },
    {
      quote: '"La configurazione su Android TV e stata immediata. Consigliato."',
      initials: "VG",
      name: "Valeria G.",
      city: "Bari",
    },
  ],
];

const reviewCards = document.querySelectorAll(".review-grid figure");
const reviewDots = document.querySelectorAll("[data-review-page]");

function showReviewPage(pageIndex) {
  const page = reviewPages[pageIndex];
  if (!page || reviewCards.length === 0) return;

  reviewCards.forEach((card, index) => {
    const review = page[index];
    if (!review) return;

    card.querySelector("blockquote").textContent = review.quote;
    card.querySelector("figcaption span").textContent = review.initials;
    card.querySelector("figcaption strong").textContent = review.name;
    card.querySelector("figcaption small").textContent = review.city;
  });

  reviewDots.forEach((dot, index) => {
    const isActive = index === pageIndex;
    dot.classList.toggle("active", isActive);
    dot.setAttribute("aria-pressed", String(isActive));
  });
}

reviewDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    showReviewPage(Number(dot.dataset.reviewPage));
  });
});

const countdown = document.querySelector("[data-countdown]");
let remainingSeconds = 2 * 60 * 60 + 45 * 60 + 18;

function updateCountdown() {
  if (!countdown) return;

  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;

  countdown.textContent = `${String(hours).padStart(2, "0")}h:${String(minutes).padStart(2, "0")}m:${String(seconds).padStart(2, "0")}s`;
  remainingSeconds = Math.max(0, remainingSeconds - 1);
}

updateCountdown();
window.setInterval(updateCountdown, 1000);
