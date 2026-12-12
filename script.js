// Where enquiries go. Change this to your real inbox.
const CONTACT_EMAIL = "hello@zenvok.com";

// Sticky nav border + mobile menu
const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav-toggle");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
document.querySelectorAll(".nav-links a").forEach(a =>
  a.addEventListener("click", () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", false); })
);

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    io.unobserve(e.target);
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal, .perf-chart").forEach(el => io.observe(el));

// Hero pipeline log: lines appear one by one
const lines = document.querySelectorAll("#runLog li");
lines.forEach((li, i) => setTimeout(() => li.classList.add("on"), 700 + i * 380));

// Contact form → opens the visitor's mail app with the enquiry filled in
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");
form.addEventListener("submit", e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll("[required]").forEach(f => {
    const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle("invalid", bad);
    if (bad) ok = false;
  });
  if (!ok) { note.textContent = "Please add your name and a valid email."; return; }
  const d = Object.fromEntries(new FormData(form));
  const subject = `QA consultation: ${d.need}`;
  const body = `Name: ${d.name}\nEmail: ${d.email}\nCompany: ${d.company || "-"}\nNeed: ${d.need}\n\n${d.message || ""}`;
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  note.textContent = "Opening your email app…";
});

document.getElementById("year").textContent = new Date().getFullYear();
