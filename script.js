/* =========================================================
   Aurora Studio — script.js
   ========================================================= */
(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme (light / dark), remembered between visits ---------- */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) root.dataset.theme = savedTheme;
  else if (window.matchMedia("(prefers-color-scheme: dark)").matches) root.dataset.theme = "dark";

  $("#themeToggle").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  /* ---------- Mobile menu ---------- */
  const burger = $("#burger");
  const navLinks = $("#navLinks");
  const toggleMenu = (open) => {
    burger.classList.toggle("is-open", open);
    navLinks.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
  };
  burger.addEventListener("click", () => toggleMenu(!navLinks.classList.contains("is-open")));
  $$("a", navLinks).forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

  /* ---------- Scroll effects: nav, progress bar, back-to-top, active link ---------- */
  const nav = $("#nav");
  const progress = $("#progress");
  const toTop = $("#toTop");
  const sections = $$("main section[id]");

  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle("is-scrolled", y > 20);
    toTop.classList.toggle("is-visible", y > 600);
    progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;

    let current = "";
    sections.forEach((s) => { if (y >= s.offsetTop - 120) current = s.id; });
    $$("a", navLinks).forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${current}`));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Reveal on scroll (staggered) ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const siblings = $$(".reveal", entry.target.parentElement);
        entry.target.style.transitionDelay = `${Math.min(siblings.indexOf(entry.target), 5) * 90}ms`;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  $$(".reveal").forEach((el) => revealObserver.observe(el));

  /* ---------- Typing effect in hero ---------- */
  const typed = $("#typed");
  const words = ["robots", "games", "gadgets", "the future"];
  let wordIndex = 0, charIndex = words[0].length, deleting = true;

  const type = () => {
    const word = words[wordIndex];
    typed.textContent = word.slice(0, charIndex);
    let delay = deleting ? 60 : 110;

    if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 300;
    } else if (!deleting && charIndex === words[wordIndex].length) {
      deleting = true;
      delay = 2000;
    }
    charIndex += deleting ? -1 : 1;
    setTimeout(type, delay);
  };
  if (!reduceMotion) setTimeout(type, 2000);

  /* ---------- Animated counters ---------- */
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = +el.dataset.count;
        const duration = 1800;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );
  $$("[data-count]").forEach((el) => counterObserver.observe(el));

  /* ---------- 3D tilt on hero card ---------- */
  const tilt = $("#tilt");
  if (tilt && !reduceMotion && window.matchMedia("(hover: hover)").matches) {
    const hero = $(".hero");
    hero.addEventListener("mousemove", (e) => {
      const r = tilt.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      tilt.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
    });
    hero.addEventListener("mouseleave", () => (tilt.style.transform = ""));
  }

  /* ---------- Magnetic buttons ---------- */
  $$(".btn--magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    btn.addEventListener("mouseleave", () => (btn.style.transform = ""));
  });

  /* ---------- Ripple effect on every button ---------- */
  $$(".btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const r = btn.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
      btn.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  });

  /* ---------- Portfolio filter ---------- */
  $$(".filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const f = btn.dataset.filter;
      $$(".project").forEach((p) => {
        const show = f === "all" || p.dataset.cat === f;
        p.classList.toggle("is-hidden", !show);
        if (show) {
          p.animate(
            [{ opacity: 0, transform: "scale(0.94)" }, { opacity: 1, transform: "scale(1)" }],
            { duration: 450, easing: "cubic-bezier(0.22,1,0.36,1)" }
          );
        }
      });
    });
  });

  $$(".project").forEach((p) =>
    p.addEventListener("click", () => showToast(`🛠️ Kids build the ${p.querySelector("h3").textContent} in our classes!`))
  );

  /* ---------- Pricing toggle ---------- */
  const billing = $("#billingToggle");
  billing.addEventListener("click", () => {
    const yearly = billing.getAttribute("aria-checked") !== "true";
    billing.setAttribute("aria-checked", yearly);
    $$(".plan__price span").forEach((el) => {
      el.classList.add("flip");
      setTimeout(() => {
        el.textContent = yearly ? el.dataset.yearly : el.dataset.monthly;
        el.classList.remove("flip");
      }, 200);
    });
  });

  /* ---------- Booking form → WhatsApp ---------- */
  const form = $("#contactForm");
  const status = $("#formStatus");
  const waLink = $("#waLink");
  const WHATSAPP = "254187393872"; // 0187 393 872 in international format

  // "Choose plan" buttons pre-select the plan in the form
  $$("[data-plan]").forEach((b) =>
    b.addEventListener("click", () => { $("#service").value = `${b.dataset.plan} plan`; })
  );

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    $$("[required]", form).forEach((field) => {
      const wrap = field.closest(".field");
      wrap.classList.remove("has-error");
      void wrap.offsetWidth; // restart shake animation
      if (!field.value.trim()) { wrap.classList.add("has-error"); valid = false; }
    });

    if (!valid) {
      waLink.hidden = true;
      status.textContent = "Please fill in your name, your child's age and what you're interested in.";
      return;
    }

    const lines = [
      "Hello Jubilant Robots! I'd like to book:",
      `- ${$("#service").value}`,
      `- Parent: ${$("#name").value.trim()}`,
      `- Child's age: ${$("#age").value.trim()}`,
    ];
    const extra = $("#message").value.trim();
    if (extra) lines.push(`- Note: ${extra}`);

    waLink.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
    waLink.hidden = false;
    status.textContent = "Your booking is ready. Tap the green button to send it on WhatsApp.";
    waLink.focus();
  });

  $$("input, textarea, select", form).forEach((f) =>
    f.addEventListener("input", () => { f.closest(".field").classList.remove("has-error"); waLink.hidden = true; status.textContent = ""; })
  );

  /* ---------- Toast helper ---------- */
  const toast = $("#toast");
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3500);
  }

  /* ---------- Footer year ---------- */
  $("#year").textContent = new Date().getFullYear();
})();
