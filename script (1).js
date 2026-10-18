
// ==========================================
// JAVASCRIPT WEBSITE MASJID AT-TAQWA BATAM
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
  // 1. MENU NAVIGASI MOBILE
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");

  if (menuBtn && navLinks) {
    const menuIcon = menuBtn.querySelector("i");

    menuBtn.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("active");

      menuBtn.setAttribute("aria-expanded", isOpen);
      menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu" : "Buka menu"
      );

      if (menuIcon) {
        menuIcon.classList.toggle("fa-bars", !isOpen);
        menuIcon.classList.toggle("fa-xmark", isOpen);
      }
    });

    // Tutup menu setelah tautan diklik
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Buka menu");

        if (menuIcon) {
          menuIcon.classList.remove("fa-xmark");
          menuIcon.classList.add("fa-bars");
        }
      });
    });

    // Tutup menu dengan tombol Escape
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        navLinks.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");

        if (menuIcon) {
          menuIcon.classList.remove("fa-xmark");
          menuIcon.classList.add("fa-bars");
        }
      }
    });
  }

  // 2. JAM DIGITAL REAL-TIME
  const currentTime = document.getElementById("currentTime");
  const currentDate = document.getElementById("currentDate");

  function updateClock() {
    const now = new Date();

    const timeOptions = {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    };

    const dateOptions = {
      timeZone: "Asia/Jakarta",
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    };

    if (currentTime) {
      currentTime.textContent = new Intl.DateTimeFormat(
        "id-ID",
        timeOptions
      ).format(now);
    }

    if (currentDate) {
      currentDate.textContent = new Intl.DateTimeFormat(
        "id-ID",
        dateOptions
      ).format(now);
    }
  }

  // Perbarui jam setiap detik
  updateClock();
  setInterval(updateClock, 1000);

  // 3. TAHUN OTOMATIS PADA FOOTER
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 4. ANIMASI SCROLL HALUS
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        event.preventDefault();

        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // 5. EFEK HEADER SAAT HALAMAN DIGULIR
  const header = document.querySelector(".header");

  function updateHeader() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 30);
    }
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

});

// ==========================================
// MODAL TATA TERTIB MASJID
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
  const modalTriggers = document.querySelectorAll(".rules-trigger");
  const modals = document.querySelectorAll(".rules-modal");

  let lastFocusedElement = null;

  function openModal(modal) {
    if (!modal) return;

    lastFocusedElement = document.activeElement;

    modals.forEach(function (item) {
      item.classList.remove("show");
      item.setAttribute("aria-hidden", "true");
    });

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const closeButton = modal.querySelector(".modal-close");

    if (closeButton) {
      closeButton.focus();
    }
  }

  function closeModal(modal) {
    if (!modal) return;

    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");

    const anotherModalOpen = Array.from(modals).some(function (item) {
      return item.classList.contains("show");
    });

    if (!anotherModalOpen) {
      document.body.classList.remove("modal-open");

      if (lastFocusedElement) {
        lastFocusedElement.focus();
      }
    }
  }

  // Buka modal melalui kartu
  modalTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const modalId = trigger.getAttribute("data-modal");
      const modal = document.getElementById(modalId);

      openModal(modal);
    });
  });

  // Tombol tutup dan tombol selesai
  modals.forEach(function (modal) {
    const closeButtons = modal.querySelectorAll(
      ".modal-close, .modal-done"
    );

    closeButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        closeModal(modal);
      });
    });

    // Tutup ketika area gelap di luar kotak diklik
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeModal(modal);
      }
    });
  });

  // Tutup modal dengan Escape
  document.addEventListener("keydown", function (event) {
    const activeModal = document.querySelector(".rules-modal.show");

    if (!activeModal) return;

    if (event.key === "Escape") {
      closeModal(activeModal);
    }

    // Jaga fokus keyboard tetap di dalam modal
    if (event.key === "Tab") {
      const focusableElements = activeModal.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), ' +
        'select:not([disabled]), textarea:not([disabled]), ' +
        '[tabindex]:not([tabindex="-1"])'
      );

      const focusable = Array.from(focusableElements).filter(
        function (element) {
          return element.getClientRects().length > 0;
        }
      );

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    }
  });
});

// ==========================================
// ANIMASI ELEMEN SAAT SCROLL
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Pilih bagian utama yang dianimasikan
  const sections = document.querySelectorAll(
    "main > section:not(.hero)"
  );

  const animatedElements = [];

  sections.forEach(function (section) {
    const heading = section.querySelector(".section-heading");

    if (heading) {
      heading.classList.add("js-scroll");
      animatedElements.push(heading);
    }

    const content = section.querySelectorAll(
      ".program-card, .rules-trigger, " +
      ".about-copy, .prayer-panel, .contact-panel"
    );

    content.forEach(function (element, index) {
      element.classList.add("js-scroll");
      element.style.setProperty(
        "--scroll-delay",
        Math.min(index % 3, 2) * 100 + "ms"
      );

      animatedElements.push(element);
    });

    const images = section.querySelectorAll(
      ".about-image-wrap, .hero-visual"
    );

    images.forEach(function (image) {
      image.classList.add("js-scroll-image");
      animatedElements.push(image);
    });
  });

  // Jangan sembunyikan elemen jika animasi dinonaktifkan
  if (reduceMotion || !("IntersectionObserver" in window)) {
    animatedElements.forEach(function (element) {
      element.classList.add("is-visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  animatedElements.forEach(function (element) {
    observer.observe(element);
  });
});
