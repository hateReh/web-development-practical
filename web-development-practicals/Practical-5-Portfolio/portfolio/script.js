// ==========================================================
// Practical 5 - Portfolio JavaScript
// Features: mobile menu, active nav link, typing effect,
// "Say hello" button, contact form (opens email app),
// back-to-top button and automatic footer year.
// ==========================================================

// ---------- 1. Mobile menu (hamburger) ----------
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", open);
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuToggle.addEventListener("click", function () {
  setMenu(!navLinks.classList.contains("open"));
});

// Close the menu after a link is tapped
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () { setMenu(false); });
});


// ---------- 2. Highlight the nav link of the section being viewed ----------
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      navAnchors.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });   // a section counts when it crosses the middle of the screen

sections.forEach(function (section) { sectionObserver.observe(section); });


// ---------- 3. Typing effect for the hero role ----------
const typedRole = document.getElementById("typedRole");
const roles = ["CSE student", "future full stack developer", "AI enthusiast", "sports and music fan"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = roles[roleIndex];

  if (!deleting) {
    charIndex++;
    typedRole.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {      // finished typing: wait, then delete
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
  } else {
    charIndex--;
    typedRole.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {                   // finished deleting: next word
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 40 : 80);
}

// Skip the animation if the visitor prefers reduced motion
if (!reduceMotion) { typeLoop(); }


// ---------- 4. "Say hello" button (the interactive feature) ----------
const helloBtn = document.getElementById("helloBtn");
const helloMessage = document.getElementById("helloMessage");

// Pick a greeting that matches the visitor's local time
function timeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

helloBtn.addEventListener("click", function () {
  // Clicking again hides the message
  if (!helloMessage.hidden) {
    helloMessage.hidden = true;
    helloBtn.textContent = "Say hello";
    return;
  }
  helloMessage.textContent =
    timeGreeting() + "! Thanks for visiting my portfolio. Scroll down to see my projects, or use the contact form to get in touch.";
  helloMessage.hidden = false;
  helloBtn.textContent = "Hide message";
});


// ---------- 5. Contact form: validate, then open the visitor's email app ----------
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nameField = document.getElementById("cName");
  const emailField = document.getElementById("cEmail");
  const messageField = document.getElementById("cMessage");
  const fields = [nameField, emailField, messageField];

  // Clear old error styles
  fields.forEach(function (f) { f.classList.remove("invalid"); });
  formStatus.classList.remove("error");

  // Simple checks
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value.trim());
  if (nameField.value.trim() === "") nameField.classList.add("invalid");
  if (!emailOk) emailField.classList.add("invalid");
  if (messageField.value.trim() === "") messageField.classList.add("invalid");

  if (contactForm.querySelector(".invalid")) {
    formStatus.textContent = "Please fill in your name, a valid email and a message.";
    formStatus.classList.add("error");
    return;
  }

  // TODO: change this to your real email address
  const myEmail = "YOUR-EMAIL@example.com";
  const subject = encodeURIComponent("Portfolio message from " + nameField.value.trim());
  const body = encodeURIComponent(messageField.value.trim() + "\n\nFrom: " + nameField.value.trim() + " (" + emailField.value.trim() + ")");

  formStatus.textContent = "Opening your email app...";
  window.location.href = "mailto:" + myEmail + "?subject=" + subject + "&body=" + body;
  contactForm.reset();
});


// ---------- 6. Back-to-top button ----------
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", function () {
  toTop.classList.toggle("show", window.scrollY > 600);
});


// ---------- 7. Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();


// ---------- 8. Add photo button ----------
// The visitor picks an image, we shrink it, show it and remember it in this browser.
const photo = document.getElementById("profilePhoto");
const photoBtn = document.getElementById("photoBtn");
const photoInput = document.getElementById("photoInput");
const PHOTO_KEY = "portfolio-photo";

// Show the photo again if it was added earlier
try {
  const savedPhoto = localStorage.getItem(PHOTO_KEY);
  if (savedPhoto) { photo.src = savedPhoto; photoBtn.textContent = "Change photo"; }
} catch (e) { /* storage not available - ignore */ }

// Button opens the file picker
photoBtn.addEventListener("click", function () { photoInput.click(); });

photoInput.addEventListener("change", function () {
  const file = photoInput.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) { photoBtn.textContent = "Please choose an image"; return; }

  const reader = new FileReader();
  reader.onload = function () {
    const img = new Image();
    img.onload = function () {
      // Shrink big photos to max 800px so they save easily
      const scale = Math.min(1, 800 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      const result = canvas.toDataURL("image/jpeg", 0.85);

      photo.src = result;
      photoBtn.textContent = "Change photo";
      try { localStorage.setItem(PHOTO_KEY, result); } catch (e) { /* still shown even if not saved */ }
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
});
