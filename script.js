/**
 * Westwood Classic Barbers — Premium interactions
 * Smooth scroll, slide-out mobile menu, scroll spy, reveal animations, booking demo
 */

(function () {
  "use strict";

  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  const navBackdrop = document.getElementById("nav-backdrop");
  const navAnchors = document.querySelectorAll("[data-nav]");
  const bookButtons = document.querySelectorAll(".btn-book");
  const yearEl = document.getElementById("year");
  const revealElements = document.querySelectorAll(".reveal");

  const BOOKING_ALERT =
    "Booking demo — replace this with a real booking link.";

  const SECTIONS = ["hero", "services", "why-us", "gallery", "reviews", "contact"];

  // ---------- Footer year ----------
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---------- Sticky header shrink on scroll ----------
  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // ---------- Smooth scroll with header offset ----------
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      closeMobileMenu();

      const offset = header ? header.offsetHeight + 16 : 16;
      const top =
        target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top: top, behavior: "smooth" });
    });
  });

  // ---------- Mobile menu (slide-out drawer + backdrop) ----------
  function openMobileMenu() {
    navLinks.classList.add("is-open");
    navToggle.classList.add("is-active");
    navBackdrop.classList.add("is-visible");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close menu");
    document.body.classList.add("menu-open");
    document.body.style.overflow = "hidden";
  }

  function closeMobileMenu() {
    navLinks.classList.remove("is-open");
    navToggle.classList.remove("is-active");
    navBackdrop.classList.remove("is-visible");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("menu-open");
    document.body.style.overflow = "";
  }

  function toggleMobileMenu() {
    if (navLinks.classList.contains("is-open")) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  if (navToggle) {
    navToggle.addEventListener("click", toggleMobileMenu);
  }

  if (navBackdrop) {
    navBackdrop.addEventListener("click", closeMobileMenu);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMobileMenu();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) closeMobileMenu();
  });

  // ---------- Active nav link on scroll (scroll spy) ----------
  function setActiveNav() {
    if (!navAnchors.length) return;

    const scrollPos = window.scrollY + (header ? header.offsetHeight + 80 : 100);
    let current = "";

    SECTIONS.forEach(function (id) {
      const section = document.getElementById(id);
      if (section && section.offsetTop <= scrollPos) {
        current = id;
      }
    });

    navAnchors.forEach(function (link) {
      const href = link.getAttribute("href");
      const id = href ? href.replace("#", "") : "";
      link.classList.toggle("is-active", id === current);
    });
  }

  window.addEventListener("scroll", setActiveNav, { passive: true });
  setActiveNav();

  // ---------- Booking demo alert ----------
  bookButtons.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      alert(BOOKING_ALERT);
    });
  });

  // ---------- Scroll reveal (Intersection Observer) ----------
  if ("IntersectionObserver" in window && revealElements.length) {
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -6% 0px",
        threshold: 0.08,
      }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
