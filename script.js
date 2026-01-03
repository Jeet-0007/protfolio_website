/* =============================================
   PORTFOLIO WEBSITE - JavaScript
   Author: Jeet Dey
   Features: Theme Toggle, Smooth Scroll, Form Validation, Animations
============================================= */

// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // =============================================
  // ELEMENT SELECTORS
  // =============================================
  const navbar = document.getElementById("navbar");
  const navMenu = document.getElementById("nav-menu");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("theme-toggle");
  const backToTop = document.getElementById("back-to-top");
  const contactForm = document.getElementById("contact-form");
  const skillProgressBars = document.querySelectorAll(".skill-progress");
  const fadeElements = document.querySelectorAll(".fade-in");

  // =============================================
  // THEME TOGGLE (Light/Dark Mode)
  // =============================================
  function initTheme() {
    // Check for saved theme preference or system preference
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      document.documentElement.setAttribute("data-theme", "dark");
      updateThemeIcon(true);
    }
  }

  function updateThemeIcon(isDark) {
    const icon = themeToggle.querySelector("i");
    icon.className = isDark ? "fas fa-sun" : "fas fa-moon";
  }

  function toggleTheme() {
    const isDark =
      document.documentElement.getAttribute("data-theme") === "dark";

    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
      updateThemeIcon(false);
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
      updateThemeIcon(true);
    }

    // Add animation class
    themeToggle.classList.add("animate");
    setTimeout(() => themeToggle.classList.remove("animate"), 300);
  }

  themeToggle.addEventListener("click", toggleTheme);
  initTheme();

  // =============================================
  // MOBILE NAVIGATION TOGGLE
  // =============================================
  function toggleMobileMenu() {
    navMenu.classList.toggle("active");
    navToggle.classList.toggle("active");
    document.body.style.overflow = navMenu.classList.contains("active")
      ? "hidden"
      : "";
  }

  navToggle.addEventListener("click", toggleMobileMenu);

  // Close mobile menu when clicking on a nav link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("active")) {
        toggleMobileMenu();
      }
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener("click", (e) => {
    if (
      navMenu.classList.contains("active") &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      toggleMobileMenu();
    }
  });

  // =============================================
  // STICKY NAVBAR & SCROLL EFFECTS
  // =============================================
  let lastScroll = 0;

  function handleScroll() {
    const currentScroll = window.pageYOffset;

    // Add/remove scrolled class for navbar styling
    if (currentScroll > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Show/hide back to top button
    if (currentScroll > 500) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }

    lastScroll = currentScroll;
  }

  window.addEventListener("scroll", handleScroll);

  // Back to top button click
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // =============================================
  // ACTIVE NAV LINK ON SCROLL
  // =============================================
  function updateActiveNavLink() {
    const sections = document.querySelectorAll("section[id]");
    const scrollY = window.pageYOffset;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavLink);

  // =============================================
  // SMOOTH SCROLLING FOR ANCHOR LINKS
  // =============================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const navHeight = navbar.offsetHeight;
        const targetPosition = targetElement.offsetTop - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // =============================================
  // SCROLL REVEAL ANIMATIONS (Fade In)
  // =============================================
  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    const revealPoint = 150;

    fadeElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;

      if (elementTop < windowHeight - revealPoint) {
        element.classList.add("visible");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // Initial check

  // =============================================
  // SKILL PROGRESS BAR ANIMATION
  // =============================================
  function animateSkillBars() {
    const skillsSection = document.getElementById("skills");
    const sectionTop = skillsSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (sectionTop < windowHeight - 100) {
      skillProgressBars.forEach((bar) => {
        const progress = bar.getAttribute("data-progress");
        bar.style.width = `${progress}%`;
      });
      // Remove scroll listener after animation
      window.removeEventListener("scroll", animateSkillBars);
    }
  }

  window.addEventListener("scroll", animateSkillBars);

  // =============================================
  // CONTACT FORM VALIDATION
  // =============================================
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.toLowerCase());
  }

  function showError(inputId, message) {
    const input = document.getElementById(inputId);
    const errorSpan = document.getElementById(`${inputId}-error`);

    input.parentElement.classList.add("error");
    errorSpan.textContent = message;
    errorSpan.classList.add("show");
  }

  function clearError(inputId) {
    const input = document.getElementById(inputId);
    const errorSpan = document.getElementById(`${inputId}-error`);

    input.parentElement.classList.remove("error");
    errorSpan.textContent = "";
    errorSpan.classList.remove("show");
  }

  function validateForm() {
    let isValid = true;

    // Clear all errors first
    ["name", "email", "subject", "message"].forEach(clearError);

    // Validate name
    const name = document.getElementById("name").value.trim();
    if (name.length < 2) {
      showError("name", "Please enter your name (at least 2 characters)");
      isValid = false;
    }

    // Validate email
    const email = document.getElementById("email").value.trim();
    if (!validateEmail(email)) {
      showError("email", "Please enter a valid email address");
      isValid = false;
    }

    // Validate subject
    const subject = document.getElementById("subject").value.trim();
    if (subject.length < 3) {
      showError("subject", "Please enter a subject (at least 3 characters)");
      isValid = false;
    }

    // Validate message
    const message = document.getElementById("message").value.trim();
    if (message.length < 10) {
      showError("message", "Please enter a message (at least 10 characters)");
      isValid = false;
    }

    return isValid;
  }

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (validateForm()) {
      // Show success message
      const successDiv = document.getElementById("form-success");
      successDiv.classList.add("show");

      // Reset form
      contactForm.reset();

      // Hide success message after 5 seconds
      setTimeout(() => {
        successDiv.classList.remove("show");
      }, 5000);
    }
  });

  // Real-time validation on input
  ["name", "email", "subject", "message"].forEach((inputId) => {
    const input = document.getElementById(inputId);
    input.addEventListener("input", () => clearError(inputId));
  });

  // =============================================
  // BUTTON CLICK ANIMATIONS
  // =============================================
  document.querySelectorAll(".btn").forEach((button) => {
    button.addEventListener("click", function (e) {
      // Create ripple effect
      const ripple = document.createElement("span");
      ripple.classList.add("ripple");

      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Add ripple animation CSS dynamically
  const style = document.createElement("style");
  style.textContent = `
        .btn { position: relative; overflow: hidden; }
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.4);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        @keyframes ripple-animation {
            to { transform: scale(4); opacity: 0; }
        }
    `;
  document.head.appendChild(style);

  // =============================================
  // HOVER EFFECTS FOR PROJECT CARDS
  // =============================================
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-15px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });

  // =============================================
  // TYPING EFFECT FOR HERO SUBTITLE (Optional Enhancement)
  // =============================================
  const heroSubtitle = document.querySelector(".hero-subtitle");
  if (heroSubtitle) {
    heroSubtitle.style.opacity = "0";
    setTimeout(() => {
      heroSubtitle.style.transition = "opacity 0.5s ease";
      heroSubtitle.style.opacity = "1";
    }, 800);
  }

  // =============================================
  // PARALLAX EFFECT FOR HERO SHAPES
  // =============================================
  const shapes = document.querySelectorAll(".shape");

  function parallaxEffect(e) {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    shapes.forEach((shape, index) => {
      const speed = (index + 1) * 20;
      const x = (mouseX - 0.5) * speed;
      const y = (mouseY - 0.5) * speed;

      shape.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  document.querySelector(".hero").addEventListener("mousemove", parallaxEffect);

  // =============================================
  // INITIALIZE ON LOAD
  // =============================================
  console.log("Portfolio website loaded successfully! 🚀");
  console.log("Built by Jeet Dey during YCSAS Internship");
});
