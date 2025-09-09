
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

const menuBtn = document.getElementById("menu-button");
const navLinks = document.querySelector(".nav-links");

menuBtn?.addEventListener("click", () => {
  const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
  const next = !isOpen;

  menuBtn.setAttribute("aria-expanded", String(next));
  navLinks.classList.toggle("active", next);
});


const form = document.getElementById("contact-form");

form?.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = form.nome.value.trim();
  const email = form.email.value.trim();

  if (!nome || !email) {
    alert("Per favore, compila tutti i campi richiesti.");
    return;
  }

  alert("Grazie per avermi contattato! Risponderò al più presto.");
  form.reset(); 
});
