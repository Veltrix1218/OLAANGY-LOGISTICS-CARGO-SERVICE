/* ==========================================================================
   OLAANGY LOGISTICS — SITE SCRIPT
   Save as script.js and link it as:  <script src="script.js"></script>
   (your original file pointed to "scrip.js" — that typo was bug #7. Fix the
   filename in your <script> tag, not just here.)
   ========================================================================== */

// ===== CONFIG =====
// Your original HTML used two different WhatsApp numbers
// (2347015853394 in the hero, 2348033531264 everywhere else).
// Pick the real one and set it ONCE here — every WhatsApp link below reads from this.
const WHATSAPP_NUMBER = "2348033531264";

document.addEventListener("DOMContentLoaded", function () {

  /* ========================================================================
     HAMBURGER MENU
     ======================================================================== */
  const hamburger = document.getElementById("hamburger");
  const mobileNav = document.querySelector(".mobile-nav");

  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", function () {
      const isOpen = mobileNav.classList.toggle("active");
      hamburger.classList.toggle("active");
      hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close menu automatically when a nav link is tapped
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("active");
        hamburger.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  } else {
    console.warn("Hamburger menu: expected #hamburger and .mobile-nav in the HTML — one of them is missing.");
  }

  /* ========================================================================
     STICKY HEADER SHADOW ON SCROLL (small premium touch)
     ======================================================================== */
  const header = document.getElementById("header");
  if (header) {
    window.addEventListener("scroll", function () {
      header.classList.toggle("scrolled", window.scrollY > 10);
    }, { passive: true });
  }

  /* ========================================================================
     QUOTE FORM -> WHATSAPP REDIRECT
     Requires: <form id="shippingform"> (matches your original id, lowercase)
     and each input/select must have a "name" attribute matching the keys below.
     If a field has no "name" attribute, FormData silently skips it —
     that was bug #16 in your original markup.
     ======================================================================== */
  const shippingForm = document.getElementById("shippingform");

  if (shippingForm) {
    shippingForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Basic native validation before we build the WhatsApp message
      if (!shippingForm.checkValidity()) {
        shippingForm.reportValidity();
        return;
      }

      const data = Object.fromEntries(new FormData(shippingForm).entries());

      const lines = [
        "Hello Olaangy Logistics, I'd like a shipping quote:",
        "",
        `Name: ${data.name || "-"}`,
        `Email: ${data.email || "-"}`,
        `Phone: ${data.tel || "-"}`,
        `Pickup Address: ${data.pickup || "-"}`,
        `Destination Country: ${data.destination || "-"}`,
        `Shipment Type: ${data.shipment || "-"}`,
        `Weight: ${data.weight || "-"}`,
        `Dimensions: ${data.dimensions || "-"}`,
        `Preferred Date: ${data.date || "-"}`,
        `Preferred Time: ${data.time || "-"}`,
        `Message: ${data.message || "-"}`
      ];

      const message = encodeURIComponent(lines.join("\n"));
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
    });
  } else {
    console.warn('Quote form: no element with id="shippingform" found — WhatsApp redirect will not run.');
  }

  /* ========================================================================
     NEWSLETTER FORM (placeholder — wire this to Mailchimp, a Google Sheet,
     or your own backend before launch; right now it just confirms on-screen)
     ======================================================================== */
  const newsletterForm = document.querySelector(".newsletter-box form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      const status =
        newsletterForm.querySelector(".newsletter-status") ||
        (function () {
          const p = document.createElement("p");
          p.className = "newsletter-status";
          newsletterForm.appendChild(p);
          return p;
        })();
      status.textContent = "Thanks — you're on the list.";
      if (emailInput) emailInput.value = "";
    });
  }

  /* ========================================================================
     FAQ ACCORDION — closes other open answers when a new one is opened
     ======================================================================== */
  const faqDetails = document.querySelectorAll(".faq-container details");
  faqDetails.forEach(function (el) {
    el.addEventListener("toggle", function () {
      if (el.open) {
        faqDetails.forEach(function (other) {
          if (other !== el) other.open = false;
        });
      }
    });
  });

  /* ========================================================================
     SCROLL REVEAL — add class="reveal" to any element in the HTML you want
     to fade/slide in on scroll. Pairs with the .reveal / .reveal.in CSS.
     ======================================================================== */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // No IntersectionObserver support (very old browser) — just show everything
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  }

});
