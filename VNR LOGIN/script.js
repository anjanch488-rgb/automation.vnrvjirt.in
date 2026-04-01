const form = document.getElementById("loginForm");
const overlay = document.getElementById("prankOverlay");
const closeOverlay = document.getElementById("closeOverlay");

function openOverlay() {
  overlay.dataset.open = "true";
  overlay.setAttribute("aria-hidden", "false");
  closeOverlay?.focus();
}

function close() {
  overlay.dataset.open = "false";
  overlay.setAttribute("aria-hidden", "true");
}

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  openOverlay();
});

closeOverlay?.addEventListener("click", close);

overlay?.addEventListener("click", (e) => {
  if (e.target === overlay) close();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") close();
});

document.querySelectorAll("[data-noop='true']").forEach((a) => {
  a.addEventListener("click", (e) => e.preventDefault());
});

