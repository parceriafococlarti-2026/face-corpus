"use strict";

const SITE_CONFIG = {
  clinicName: "Face Corpus Clínica Integrada",
  whatsapp: "5561991927747",
  whatsappMessage: "Olá! Conheci a Face Corpus pelo site e gostaria de agendar uma avaliação. Poderia me passar mais informações?",
  instagram: "https://www.instagram.com/facecorpus.clinicaintegrada/",
  bookingUrl: "",
  technicalResponsible: {
    name: "Dominique Alana Saraiva",
    profession: "Biomédica",
    crbm: ""
  }
};

// TODO: inserir número oficial do CRBM antes da publicação, após confirmação da clínica.
const RESPONSAVEL_TECNICA_REGISTRO = SITE_CONFIG.technicalResponsible.crbm;

function getBookingUrl() {
  if (SITE_CONFIG.bookingUrl.trim()) return SITE_CONFIG.bookingUrl.trim();
  return `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`;
}

document.querySelectorAll(".booking-link").forEach((link) => {
  link.href = getBookingUrl();
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

document.getElementById("year").textContent = new Date().getFullYear();

if (RESPONSAVEL_TECNICA_REGISTRO) {
  const registration = document.getElementById("technical-registration");
  registration.textContent = `CRBM ${RESPONSAVEL_TECNICA_REGISTRO}`;
  registration.hidden = false;
}

const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

function setMenuOpen(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  mobileMenu.hidden = !open;
  document.body.classList.toggle("menu-open", open);
  if (!open) menuButton.focus({ preventScroll: true });
}

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") setMenuOpen(false);
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 900 && menuButton.getAttribute("aria-expanded") === "true") setMenuOpen(false);
});

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 18);
}
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const SERVICES = [
  {
    id: "facial",
    name: "Estética Facial",
    services: [
      ["fios-pdo", "Fios de PDO — lisos e de tração"],
      ["toxina-botulinica", "Toxina Botulínica (Botox)"],
      ["rinomodelacao", "Rinomodelação"],
      ["preenchimento-labial", "Preenchimento Labial"],
      ["preenchimento-olheiras", "Preenchimento de Olheiras"],
      ["preenchimentos-faciais", "Preenchimentos Faciais"],
      ["bioestimuladores", "Bioestimuladores"],
      ["pdrn", "PDRN"],
      ["microagulhamento", "Microagulhamento"],
      ["dermaplaning", "Dermaplaning"],
      ["limpeza-pele", "Limpeza de Pele"],
      ["skinbooster", "Skinbooster"],
      ["peelings-descamativos", "Peelings Descamativos"]
    ]
  },
  {
    id: "corporal-intima",
    name: "Estética Corporal e Íntima",
    services: [
      ["preenchimentos-corporais", "Preenchimentos Corporais"],
      ["peim", "Secagem de Microvasos (PEIM)"],
      ["harmonizacao-intima-feminina", "Harmonização Íntima Rejuvenescedora Feminina"],
      ["harmonizacao-intima-masculina", "Harmonização Íntima Rejuvenescedora Masculina"],
      ["harmonizacao-glutea", "Harmonização Glútea"]
    ]
  },
  {
    id: "capilar",
    name: "Terapia Capilar",
    services: [
      ["queda-capilar", "Queda Capilar"],
      ["controle-queda-oleosidade", "Controle da Queda e Oleosidade"],
      ["nutricao-fios", "Nutrição dos Fios"],
      ["prevencao-queda", "Prevenção de Queda"]
    ]
  },
  {
    id: "enzimas-corporais",
    name: "Enzimas Corporais",
    services: [
      ["emagrecimento", "Emagrecimento"],
      ["gordura-localizada", "Gordura Localizada"],
      ["bcaa", "BCAA"],
      ["ganho-massa", "Ganho de Massa"],
      ["vitaminas-intramuscular", "Reposição de Vitaminas Intramuscular"]
    ]
  },
  {
    id: "injetaveis",
    name: "Injetáveis",
    services: [
      ["prp-plasma-gel", "PRP (Plasma Gel)"],
      ["ozonioterapia-estetica", "Ozonioterapia Estética"],
      ["ozonioterapia-integrativa", "Ozonioterapia Integrativa"]
    ]
  },
  {
    id: "tecnologias",
    name: "Tecnologias",
    services: [
      ["radiofrequencia-fracionada", "Radiofrequência Fracionada"],
      ["co2-fracionado", "CO₂ Fracionado"],
      ["ultraformer-mpt", "Ultraformer MPT"],
      ["ultraformer-hipro", "Ultraformer HIPRO"],
      ["jato-plasma", "Jato de Plasma"]
    ]
  }
];

const FEATURED_SERVICE_IDS = ["toxina-botulinica", "preenchimento-labial", "bioestimuladores", "microagulhamento", "harmonizacao-glutea", "radiofrequencia-fracionada"];
const procedureGrid = document.getElementById("procedure-grid");
const servicesModal = document.getElementById("services-modal");
const openServicesModalButton = document.getElementById("open-services-modal");
const serviceFilters = document.getElementById("service-filters");
const serviceCategories = document.getElementById("service-categories");
const allServices = SERVICES.flatMap((category) => category.services.map(([id, name]) => ({ id, name, category })));
let activeServiceCategory = "all";
let lastModalFocusedElement = null;

function renderFeaturedServices() {
  procedureGrid.innerHTML = FEATURED_SERVICE_IDS.map((id, index) => {
    const service = allServices.find((item) => item.id === id);
    return `<article class="procedure reveal is-visible"><span>${String(index + 1).padStart(2, "0")} / ${service.category.name}</span><h3>${service.name}</h3></article>`;
  }).join("");
}

function renderServiceFilters() {
  serviceFilters.innerHTML = [{ id: "all", name: "Todos" }, ...SERVICES].map((category) => `<button class="service-filter${category.id === activeServiceCategory ? " is-active" : ""}" type="button" data-service-category="${category.id}" aria-pressed="${category.id === activeServiceCategory}">${category.name}</button>`).join("");
}

function renderServiceCategories() {
  const categories = activeServiceCategory === "all" ? SERVICES : SERVICES.filter((category) => category.id === activeServiceCategory);
  serviceCategories.innerHTML = categories.map((category) => `<section class="service-category" aria-labelledby="category-${category.id}"><h3 id="category-${category.id}">${category.name}</h3><ul>${category.services.map(([id, name]) => `<li id="service-${id}">${name}</li>`).join("")}</ul></section>`).join("");
}

function setServiceCategory(categoryId) {
  activeServiceCategory = categoryId;
  renderServiceFilters();
  renderServiceCategories();
}

function closeServicesModal() {
  if (servicesModal.hidden) return;
  servicesModal.classList.remove("is-open");
  document.body.classList.remove("modal-open");
  window.setTimeout(() => {
    servicesModal.hidden = true;
    lastModalFocusedElement?.focus({ preventScroll: true });
  }, reducedMotion ? 0 : 180);
}

function openServicesModal() {
  lastModalFocusedElement = document.activeElement;
  servicesModal.hidden = false;
  document.body.classList.add("modal-open");
  requestAnimationFrame(() => servicesModal.classList.add("is-open"));
  servicesModal.querySelector(".services-modal__close").focus();
}

renderFeaturedServices();
renderServiceFilters();
renderServiceCategories();
openServicesModalButton.addEventListener("click", openServicesModal);
servicesModal.addEventListener("click", (event) => {
  if (event.target.closest("[data-close-services-modal]")) closeServicesModal();
  const filter = event.target.closest("[data-service-category]");
  if (filter) setServiceCategory(filter.dataset.serviceCategory);
});
document.addEventListener("keydown", (event) => {
  if (servicesModal.hidden) return;
  if (event.key === "Escape") return closeServicesModal();
  if (event.key !== "Tab") return;
  const focusableElements = [...servicesModal.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')];
  const firstElement = focusableElements[0];
  const lastElement = focusableElements.at(-1);
  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
});

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const willOpen = button.getAttribute("aria-expanded") !== "true";
    document.querySelectorAll(".faq-item button").forEach((otherButton) => {
      otherButton.setAttribute("aria-expanded", "false");
      document.getElementById(otherButton.getAttribute("aria-controls")).hidden = true;
    });
    button.setAttribute("aria-expanded", String(willOpen));
    panel.hidden = !willOpen;
  });
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reducedMotion) {
  document.documentElement.classList.add("js-motion");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -30px 0px", threshold: 0.05 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}
