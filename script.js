const SHOP_WHATSAPP = "919867299142";
const form = document.getElementById("enquiry-form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const message = [
    "Hello Dasilas Cake Shop, I would like to enquire about a cake.",
    `Name: ${data.get("name")}`,
    `Contact number: ${data.get("mobile")}`,
    `Occasion: ${data.get("occasion")}`,
    `Required date: ${data.get("date") || "Not specified"}`,
    `Cake requirements: ${data.get("details") || "Please share available options."}`
  ].join("\n");
  window.open(`https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
