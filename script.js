const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
function setMenu(open, restoreFocus = false) {
  if (!nav || !menuButton) return;
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  menuButton.textContent = open ? "×" : "☰";
  if (restoreFocus) menuButton.focus();
}
menuButton?.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("click", event => {
  if (nav?.classList.contains("open") && !nav.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav?.classList.contains("open")) setMenu(false, true);
});
window.matchMedia("(min-width: 901px)").addEventListener("change", event => {
  if (event.matches) setMenu(false);
});
