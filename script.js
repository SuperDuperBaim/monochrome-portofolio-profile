/*
   MONOCHROME PORTFOLIO SCRIPTS
   Interactivity and Smooth Animations
*/

document.addEventListener("DOMContentLoaded", () => {
  // --- Initialize Lenis Smooth Scroll ---
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: "vertical",
    gestureDirection: "vertical",
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // --- Loading Screen ---
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    gsap.to(loader, {
      opacity: 0,
      duration: 1,
      delay: 1,
      onComplete: () => {
        loader.style.display = "none";
        initAnimations(); // Start other animations after loader
      },
    });
  });

  // --- Custom Cursor ---
  const cursor = document.querySelector(".cursor");
  const follower = document.querySelector(".cursor-follower");

  document.addEventListener("mousemove", (e) => {
    gsap.to(cursor, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.1,
    });
    gsap.to(follower, {
      x: e.clientX - 16,
      y: e.clientY - 16,
      duration: 0.3,
    });
  });

  // Hover effect on links/buttons
  const hoverElements = document.querySelectorAll(
    "a, button, .project-card, .filter-btn",
  );
  hoverElements.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursor.style.transform = "scale(2)";
      follower.style.background = "var(--accent-color)";
      follower.style.opacity = "0.1";
      follower.style.transform = "scale(1.5)";
    });
    el.addEventListener("mouseleave", () => {
      cursor.style.transform = "scale(1)";
      follower.style.background = "transparent";
      follower.style.opacity = "1";
      follower.style.transform = "scale(1)";
    });
  });

  // --- Theme Toggle ---
  const themeToggle = document.getElementById("theme-toggle");
  const body = document.body;

  // Check for saved theme
  if (localStorage.getItem("theme") === "dark") {
    body.setAttribute("data-theme", "dark");
  }

  themeToggle.addEventListener("click", () => {
    if (body.getAttribute("data-theme") === "dark") {
      body.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
    } else {
      body.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    }
  });

  // --- Navbar Scroll Effect ---
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // --- GSAP Animations ---
  function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // Hero Reveal
    const heroTl = gsap.timeline();
    heroTl
      .from(".reveal-text", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out",
      })
      .from(
        ".profile-img-container",
        {
          scale: 0,
          opacity: 0,
          duration: 1,
          ease: "back.out(1.7)",
        },
        "-=0.5",
      );

    // Scroll Reveal Sections
    const reveals = document.querySelectorAll(".scroll-reveal");
    reveals.forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    });

    // Parallax Image Effect
    gsap.to(".parallax-img img", {
      scrollTrigger: {
        trigger: ".parallax-img",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
      y: "-20%",
      ease: "none",
    });
  }

  // --- Portfolio Filtering ---
  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active button
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      portfolioItems.forEach((item) => {
        if (filterValue === "all" || item.classList.contains(filterValue)) {
          gsap.to(item, {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            display: "block",
          });
        } else {
          gsap.to(item, {
            scale: 0.8,
            opacity: 0,
            duration: 0.5,
            display: "none",
          });
        }
      });
    });
  });

  // --- Contact Form Handling ---
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector(".btn-submit");

      // Add success class for animation
      btn.classList.add("form-success");

      // Reset after 3 seconds
      setTimeout(() => {
        btn.classList.remove("form-success");
        contactForm.reset();
      }, 3000);
    });
  }

  // --- Modal Logic ---
  const modal = document.getElementById("project-modal");
  const modalBody = modal.querySelector(".modal-body");
  const closeBtn = modal.querySelector(".close-modal");
  const projectCards = document.querySelectorAll(".project-card");

  const projectData = {
    modal1: {
      title: "Minimal eCommerce",
      desc: "A high-end monochrome store design for minimalist products.",
      tech: "HTML, CSS, JS",
      img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
    },
    modal2: {
      title: "Task Management",
      desc: "Productivity app focused on clean interface and user flow.",
      tech: "React, GSAP",
      img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=800",
    },
    modal3: {
      title: "Brand Identity",
      desc: "Visual identity design for a modern technology startup.",
      tech: "Adobe Suite",
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
    },
  };

  projectCards.forEach((card) => {
    card.addEventListener("click", () => {
      const modalId = card.getAttribute("data-modal");
      const data = projectData[modalId];

      modalBody.innerHTML = `
                <img src="${data.img}" alt="${data.title}" style="width:100%; margin-bottom: 2rem;">
                <h2>${data.title}</h2>
                <p style="margin: 1rem 0; color: var(--gray-500);">${data.desc}</p>
                <p><strong>Stack:</strong> ${data.tech}</p>
            `;

      modal.style.display = "flex";
      gsap.from(".modal-content", {
        scale: 0.8,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
      });
      lenis.stop(); // Stop scroll when modal is open
    });
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    lenis.start();
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
      lenis.start();
    }
  });
});
