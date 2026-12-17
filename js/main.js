"use strict";

// Datos confirmados del negocio y enlaces centralizados según la guía v1.1.
const BUSINESS = Object.freeze({
  name: "Kitty Beauty",
  whatsapp: {
    number: "50671675469",
    display: "+506 7167-5469",
    messages: {
      general: "Hola, quiero reservar una cita en Kitty Beauty.",
      hands: "Hola, quiero reservar uñas de manos.",
      feet: "Hola, quiero reservar uñas de pies.",
      smoothing: "Hola, quiero reservar un alisado.",
      home: "Hola, quiero consultar por el servicio a domicilio."
    }
  },
  social: {
    instagram: "https://instagram.com/kittybeauty06",
    tiktok: "https://www.tiktok.com/@kittybeauty063"
  },
  prices: {
    hands: "₡7.000",
    feet: "₡5.000",
    smoothing: "₡30.000"
  },
  schedule: {
    days: "Todos los días",
    display: "9:00 a. m. a 6:00 p. m.",
    opens: "09:00",
    closes: "18:00"
  },
  bookingNotice: "Cita previa obligatoria. Solicitá tu cita con al menos tres días de anticipación.",
  location: {
    name: "Guararí, Heredia, Costa Rica",
    reference: "Cancha de fútbol La Cuenca Norte",
    plusCode: "XVMM+QX5 San Francisco, Heredia",
    mapQuery: "XVMM+QX5 San Francisco, Heredia"
  },
  serviceArea: ["Heredia", "San José"]
});

const whatsappUrl = (kind = "general") => {
  const message = BUSINESS.whatsapp.messages[kind] || BUSINESS.whatsapp.messages.general;
  return `https://wa.me/${BUSINESS.whatsapp.number}?text=${encodeURIComponent(message)}`;
};

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = whatsappUrl(link.dataset.whatsapp);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

document.querySelectorAll("[data-social]").forEach((link) => {
  const network = link.dataset.social;
  if (BUSINESS.social[network]) link.href = BUSINESS.social[network];
});

document.querySelectorAll('[data-value="prices.hands"]').forEach((element) => { element.textContent = BUSINESS.prices.hands; });
document.querySelectorAll('[data-value="prices.feet"]').forEach((element) => { element.textContent = BUSINESS.prices.feet; });
document.querySelectorAll('[data-value="prices.smoothing"]').forEach((element) => { element.textContent = BUSINESS.prices.smoothing; });
document.querySelectorAll("[data-phone]").forEach((link) => {
  link.href = `https://wa.me/${BUSINESS.whatsapp.number}`;
  link.textContent = BUSINESS.whatsapp.display;
});
document.querySelectorAll("[data-current-year]").forEach((element) => { element.textContent = String(new Date().getFullYear()); });
document.querySelectorAll("[data-booking-notice]").forEach((element) => { element.textContent = BUSINESS.bookingNotice; });
document.querySelectorAll("[data-schedule='days']").forEach((element) => { element.textContent = BUSINESS.schedule.days; });
document.querySelectorAll("[data-schedule='display']").forEach((element) => { element.textContent = BUSINESS.schedule.display; });
document.querySelectorAll("[data-location='name']").forEach((element) => { element.textContent = BUSINESS.location.name; });
document.querySelectorAll("[data-location='reference']").forEach((element) => { element.textContent = BUSINESS.location.reference; });
document.querySelectorAll("[data-location='plusCode']").forEach((element) => { element.textContent = BUSINESS.location.plusCode; });
document.querySelectorAll("[data-map-link]").forEach((link) => {
  link.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BUSINESS.location.mapQuery)}`;
});

// Metadatos de LocalBusiness creados desde la misma fuente de datos del sitio.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BUSINESS.name,
  telephone: `+${BUSINESS.whatsapp.number}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Guararí, Heredia",
    addressCountry: "CR"
  },
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: BUSINESS.schedule.opens,
    closes: BUSINESS.schedule.closes
  }],
  areaServed: BUSINESS.serviceArea,
  sameAs: Object.values(BUSINESS.social)
};
const schemaScript = document.createElement("script");
schemaScript.type = "application/ld+json";
schemaScript.textContent = JSON.stringify(structuredData);
document.head.append(schemaScript);

// Menú móvil: apertura, cierre por enlace o Escape y retorno del foco.
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");
const menuClose = document.querySelector(".menu-close");

function setMenuOpen(open) {
  navigation.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  document.body.classList.toggle("menu-open", open);
  if (open) menuClose.focus();
  else menuToggle.focus();
}

menuToggle.addEventListener("click", () => setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true"));
menuClose.addEventListener("click", () => setMenuOpen(false));
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (menuToggle.getAttribute("aria-expanded") === "true") setMenuOpen(false);
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") setMenuOpen(false);
  if (event.key === "Tab" && menuToggle.getAttribute("aria-expanded") === "true") {
    const menuControls = [...navigation.querySelectorAll("a[href], button:not([disabled])")];
    const first = menuControls[0];
    const last = menuControls[menuControls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

// Filtros accesibles de galería.
const filterButtons = [...document.querySelectorAll(".filter-button")];
const galleryItems = [...document.querySelectorAll(".gallery-item")];
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    galleryItems.forEach((item) => {
      item.hidden = filter !== "all" && item.dataset.category !== filter;
    });
  });
});

// El diálogo nativo mantiene el foco; cerrarlo devuelve el foco a la foto activadora.
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxCaption = lightbox.querySelector(".lightbox-caption");
const lightboxClose = lightbox.querySelector(".lightbox-close");
let lightboxTrigger = null;
galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    lightboxTrigger = item;
    const image = item.querySelector("img");
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = item.dataset.caption;
    lightbox.showModal();
    lightboxClose.focus();
  });
});
lightboxClose.addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("close", () => {
  lightboxImage.removeAttribute("src");
  if (lightboxTrigger) lightboxTrigger.focus();
});

// Carga del mapa solo cuando la sección se aproxima al área visible.
const mapContainer = document.querySelector("[data-map-container]");
const mapObserver = new IntersectionObserver((entries, observer) => {
  if (!entries.some((entry) => entry.isIntersecting)) return;
  const map = document.createElement("iframe");
  map.title = `Mapa de ubicación de ${BUSINESS.name} en ${BUSINESS.location.name}`;
  map.loading = "lazy";
  map.referrerPolicy = "no-referrer-when-downgrade";
  map.src = `https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.location.mapQuery)}&output=embed`;
  mapContainer.replaceChildren(map);
  observer.disconnect();
}, { rootMargin: "160px" });
mapObserver.observe(mapContainer);

// Aparición discreta de elementos, desactivada con reducción de movimiento.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reduceMotion) {
  document.body.classList.add("js-motion-enabled");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));
}
