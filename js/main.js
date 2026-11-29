/* =========================================================
   NEXORA — Interactions & Dynamic Animations
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none)").matches;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  /* ---------------------------------------------------------
     DATA
  --------------------------------------------------------- */
  const USERS = [
    { name: "Charles Leclerc", email: "charles@nexora.io", role: "Admin", status: "Active", last: "2 min ago", h: 4, deals: 12, projects: 5 },
    { name: "Mitchell Kent", email: "mitchell@nexora.io", role: "Admin", status: "Active", last: "8 min ago", h: 210, deals: 9, projects: 4 },
    { name: "Lucien Kriegel", email: "lucien@klaro.com", role: "Editor", status: "Active", last: "21 min ago", h: 32, deals: 7, projects: 3 },
    { name: "Elena Petrova", email: "elena@synthflow.ai", role: "Editor", status: "Away", last: "1 h ago", h: 300, deals: 5, projects: 6 },
    { name: "Marcus Lee", email: "marcus@shook.co", role: "Viewer", status: "Active", last: "1 h ago", h: 160, deals: 2, projects: 1 },
    { name: "Sofia Romero", email: "sofia@strise.com", role: "Editor", status: "Active", last: "3 h ago", h: 340, deals: 11, projects: 4 },
    { name: "Daniel Hoffmann", email: "daniel@zero.dev", role: "Viewer", status: "Offline", last: "Yesterday", h: 90, deals: 1, projects: 2 },
    { name: "Ryan Patel", email: "ryan@faculty.ai", role: "Editor", status: "Active", last: "Yesterday", h: 260, deals: 6, projects: 3 },
    { name: "Aiko Tanaka", email: "aiko@shuttle.cloud", role: "Admin", status: "Away", last: "2 days ago", h: 120, deals: 14, projects: 7 },
    { name: "Noah Williams", email: "noah@dmpsych.org", role: "Viewer", status: "Offline", last: "3 days ago", h: 50, deals: 0, projects: 1 },
    { name: "Lena Rodriguez", email: "lena@growthlab.io", role: "Editor", status: "Active", last: "4 days ago", h: 15, deals: 8, projects: 2 },
    { name: "Ethan Parker", email: "ethan@saasly.com", role: "Viewer", status: "Active", last: "1 week ago", h: 190, deals: 3, projects: 1 },
  ];

  const TESTIMONIALS = [
    { name: "Adam Mark", role: "Project Manager at Klaro", h: 28, quote: "We finally have one place to manage our entire team. From user access and roles to projects and activity, everything is visible and easy to control. It has made managing our growing team significantly simpler." },
    { name: "Lucien Kriegel", role: "Project Manager at Klaro", h: 32, quote: "Managing user permissions used to be a constant headache. Now we can add members, assign roles and update access in seconds — and nobody waits on IT anymore." },
    { name: "Ethan Parker", role: "Product Manager, SaaS Startup", h: 190, quote: "The activity overview gives our team exactly the visibility we needed without adding more complexity to the workflow. It just feels calm." },
    { name: "Lena Rodriguez", role: "Growth Lead, SaaS company", h: 15, quote: "We have much better visibility into who is working on what. It keeps our projects organized and our team accountable — every single week." },
    { name: "Marcus Lee", role: "Head of Product", h: 160, quote: "Adding new team members and setting their permissions now takes minutes instead of hours. It's become part of our everyday workflow." },
    { name: "Daniel Hoffmann", role: "Design Operator", h: 90, quote: "The dashboard gives us a clear picture of users, projects and account activity without switching between different tools." },
    { name: "Ryan Patel", role: "SaaS Founder", h: 260, quote: "Simple to use, easy to scale and it actually saves us time. It took over most of our day-to-day administration." },
  ];

  /* ---------------------------------------------------------
     HELPERS
  --------------------------------------------------------- */
  const initials = (n) => n.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  const avatar = (u, cls = "") => `<span class="av ${cls}" style="--h:${u.h}">${initials(u.name)}</span>`;
  const icon = (id) => `<svg><use href="#i-${id}"/></svg>`;

  function splitWords(el) {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span");
            w.className = "w";
            w.innerHTML = `<span style="--i:${i++}">${part}</span>`;
            frag.appendChild(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && child.tagName !== "BR") walk(child);
      });
    };
    walk(el);
  }
  $$("[data-split], [data-split-lines]").forEach(splitWords);

  let toastTimer;
  function toast(msg) {
    $("#toastText").textContent = msg;
    const t = $("#toast");
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-show"), 2800);
  }

  function animateNumber(el, to, { duration = 1600, decimals = 0, from = 0 } = {}) {
    const start = performance.now();
    const step = (now) => {
      const p = clamp((now - start) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      const v = from + (to - from) * eased;
      el.textContent = decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString("en-US");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------------------------------------------------------
     AUDIO MICRO-FEEDBACK (Web Audio API Synthesizer)
  --------------------------------------------------------- */
  let audioCtx = null;
  let soundEnabled = localStorage.getItem("nexora-sound") === "1";
  const soundBtn = $("#soundBtn");
  if (soundBtn) {
    soundBtn.classList.toggle("is-on", soundEnabled);
    soundBtn.title = `Sound effects: ${soundEnabled ? "On" : "Off"}`;
    soundBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      localStorage.setItem("nexora-sound", soundEnabled ? "1" : "0");
      soundBtn.classList.toggle("is-on", soundEnabled);
      soundBtn.title = `Sound effects: ${soundEnabled ? "On" : "Off"}`;
      if (soundEnabled) {
        initAudio();
        playSound("chime");
        toast("Sound effects: On");
      } else {
        toast("Sound effects: Muted");
      }
    });
  }

  function initAudio() {
    if (!audioCtx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioCtor) audioCtx = new AudioCtor();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  }

  function playSound(type = "click") {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "click") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.045);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        osc.start(now);
        osc.stop(now + 0.045);
      } else if (type === "pop") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(780, now + 0.08);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === "chime") {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.type = "sine";
          o.frequency.setValueAtTime(freq, now + i * 0.06);
          g.gain.setValueAtTime(0.07, now + i * 0.06);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.35);
          o.connect(g);
          g.connect(audioCtx.destination);
          o.start(now + i * 0.06);
          o.stop(now + i * 0.06 + 0.35);
        });
      }
    } catch {}
  }

  /* ---------------------------------------------------------
     CONFETTI ENGINE
  --------------------------------------------------------- */
  const confettiCanvas = $("#confetti");
  const confettiParts = [];
  const confettiCtx = confettiCanvas?.getContext("2d");
  let confettiRunning = false;

  function fireConfetti(x = innerWidth / 2, y = innerHeight / 2, count = 45) {
    if (reduceMotion || !confettiCanvas || !confettiCtx) return;
    confettiCanvas.width = innerWidth;
    confettiCanvas.height = innerHeight;
    const colors = ["#f5f4f2", "#f3a35c", "#4ade80", "#60a5fa", "#ffffff"];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 3;
      confettiParts.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        r: Math.random() * 4 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: Math.random() * 0.02 + 0.012,
        rot: Math.random() * 360,
        vrot: Math.random() * 10 - 5
      });
    }
    if (!confettiRunning) {
      confettiRunning = true;
      requestAnimationFrame(renderConfetti);
    }
  }

  function renderConfetti() {
    if (!confettiCtx || !confettiCanvas) return;
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    for (let i = confettiParts.length - 1; i >= 0; i--) {
      const p = confettiParts[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.alpha -= p.decay;
      p.rot += p.vrot;
      if (p.alpha <= 0) {
        confettiParts.splice(i, 1);
        continue;
      }
      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rot * Math.PI) / 180);
      confettiCtx.globalAlpha = p.alpha;
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.r, -p.r, p.r * 2, p.r * 2);
      confettiCtx.restore();
    }
    if (confettiParts.length > 0) {
      requestAnimationFrame(renderConfetti);
    } else {
      confettiRunning = false;
    }
  }

  /* ---------------------------------------------------------
     PRELOADER
  --------------------------------------------------------- */
  (function preloader() {
    const imgs = $$("img");
    const bar = $("#preloaderBar");
    let loaded = 0;
    const total = imgs.length;
    const minTime = reduceMotion ? 0 : 1100;
    const t0 = performance.now();
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      bar.style.width = "100%";
      const wait = Math.max(0, minTime - (performance.now() - t0));
      setTimeout(() => {
        $("#preloader").classList.add("is-done");
        document.body.classList.remove("is-loading");
        document.body.classList.add("is-ready");
        $$(".hero [data-count]").forEach((el) => setTimeout(() => animateNumber(el, +el.dataset.count, { duration: 2200 }), 1200));
      }, wait + 250);
    };
    const tick = () => {
      loaded++;
      bar.style.width = `${(loaded / total) * 100}%`;
      if (loaded >= total) finish();
    };
    imgs.forEach((img) => {
      if (img.complete) tick();
      else { img.addEventListener("load", tick, { once: true }); img.addEventListener("error", tick, { once: true }); }
    });
    setTimeout(finish, 4500);
  })();

  /* ---------------------------------------------------------
     REVEAL ON SCROLL + COUNTERS
  --------------------------------------------------------- */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      $$("[data-count]", e.target).forEach(countUp);
      if (e.target.matches("[data-count]")) countUp(e.target);
      revealObs.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal, [data-split-lines], .footer__word").forEach((el) => revealObs.observe(el));

  function countUp(el) {
    if (el.dataset.counted || el.closest(".hero")) return;
    el.dataset.counted = "1";
    animateNumber(el, parseFloat(el.dataset.count), { decimals: +(el.dataset.decimals || 0), duration: 1800 });
  }
  $$(".stats [data-count]").forEach((el) => revealObs.observe(el));

  /* ---------------------------------------------------------
     NAV
  --------------------------------------------------------- */
  const nav = $("#nav");
  const navLinks = $$("#navLinks a");
  const pill = $("#navPill");
  let lastY = 0;

  function movePill(a) {
    if (!a) { pill.style.opacity = 0; return; }
    pill.style.opacity = 1;
    pill.style.width = `${a.offsetWidth}px`;
    pill.style.transform = `translateX(${a.offsetLeft}px)`;
  }
  navLinks.forEach((a) => a.addEventListener("mouseenter", () => movePill(a)));
  $("#navLinks").addEventListener("mouseleave", () => movePill($("#navLinks a.is-current")));

  const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  const sectionObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === `#${e.target.id}`));
      movePill($("#navLinks a.is-current"));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => sectionObs.observe(s));

  // Mobile menu
  const burger = $("#burger");
  const mobileMenu = $("#mobileMenu");
  const toggleMenu = (force) => {
    const open = force ?? !mobileMenu.classList.contains("is-open");
    mobileMenu.classList.toggle("is-open", open);
    burger.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    playSound(open ? "click" : "pop");
  };
  burger.addEventListener("click", () => toggleMenu());
  $$("#mobileMenu a, #mobileMenu button").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

  /* ---------------------------------------------------------
     SCROLL-DRIVEN EFFECTS & BACK-TO-TOP RING
  --------------------------------------------------------- */
  const progress = $("#scrollProgress");
  const backTopFill = $("#backTopFill");
  const heroBg = $("#heroBg");
  const heroContent = $(".hero__content");
  const parallaxEls = $$("[data-parallax]");
  let scrollY = window.scrollY;
  let smoothY = scrollY;

  window.addEventListener("scroll", () => {
    scrollY = window.scrollY;
    const doc = document.documentElement;
    const p = scrollY / (doc.scrollHeight - innerHeight || 1);
    progress.style.transform = `scaleX(${p})`;
    if (backTopFill) backTopFill.style.strokeDashoffset = Math.max(0, 100 - (p * 100));
    nav.classList.toggle("is-scrolled", scrollY > 40);
    if (!mobileMenu.classList.contains("is-open")) nav.classList.toggle("is-hidden", scrollY > lastY && scrollY > innerHeight * 0.9);
    lastY = scrollY;
  }, { passive: true });

  function frame() {
    smoothY = lerp(smoothY, scrollY, 0.12);
    if (!reduceMotion) {
      const vh = innerHeight;
      if (smoothY < vh * 1.2) {
        const p = smoothY / vh;
        heroBg.style.transform = `translate3d(0, ${smoothY * 0.35}px, 0) scale(${1 + p * 0.12})`;
        heroContent.style.transform = `translate3d(0, ${smoothY * 0.5}px, 0)`;
        heroContent.style.opacity = clamp(1 - p * 1.3, 0, 1);
      }
      parallaxEls.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const center = r.top + r.height / 2 - vh / 2;
        el.style.transform = `translate3d(0, ${center * -parseFloat(el.dataset.parallax)}px, 0)`;
      });
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------------------------------------------------------
     CURSOR GLOW + TRAILING RING + MAGNETIC BUTTONS
  --------------------------------------------------------- */
  if (!isTouch && !reduceMotion) {
    const glow = $("#cursorGlow");
    const dot = $("#cursorDot");
    const ring = $("#cursorRing");
    let mx = innerWidth / 2, my = innerHeight / 2;
    let gx = mx, gy = my;
    let rx = mx, ry = my;

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      if (dot) dot.style.transform = `translate(${mx}px, ${my}px)`;
    });

    (function loop() {
      gx = lerp(gx, mx, 0.1); gy = lerp(gy, my, 0.1);
      rx = lerp(rx, mx, 0.22); ry = lerp(ry, my, 0.22);
      if (glow) glow.style.transform = `translate(${gx - 220}px, ${gy - 220}px)`;
      if (ring) ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(loop);
    })();

    // Expand ring on interactive elements
    const hoverTargets = "a, button, input, .step, .deal, .tcard, .plan, .metric, .role, .switch";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(hoverTargets)) ring?.classList.add("is-hover");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(hoverTargets)) ring?.classList.remove("is-hover");
    });
    document.addEventListener("mousedown", () => ring?.classList.add("is-active"));
    document.addEventListener("mouseup", () => ring?.classList.remove("is-active"));

    $$(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });
  }

  /* ---------------------------------------------------------
     HERO PARTICLES (drifting snow / dust)
  --------------------------------------------------------- */
  (function particles() {
    const c = $("#particles");
    if (!c || reduceMotion) return;
    const ctx = c.getContext("2d");
    let w, h, dpr, parts = [];
    let visible = true;
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = c.offsetWidth; h = c.offsetHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 16000);
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.6 + 0.3,
        vx: Math.random() * 0.3 - 0.1, vy: Math.random() * 0.35 + 0.08,
        o: Math.random() * 0.5 + 0.15, t: Math.random() * Math.PI * 2,
      }));
    };
    resize();
    window.addEventListener("resize", resize);
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(c);
    let mouseX = 0;
    window.addEventListener("mousemove", (e) => (mouseX = (e.clientX / innerWidth - 0.5) * 0.6));
    (function draw() {
      if (visible) {
        ctx.clearRect(0, 0, w, h);
        parts.forEach((p) => {
          p.t += 0.01;
          p.x += p.vx + Math.sin(p.t) * 0.15 + mouseX;
          p.y += p.vy;
          if (p.y > h) { p.y = -5; p.x = Math.random() * w; }
          if (p.x > w) p.x = 0; if (p.x < 0) p.x = w;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${p.o})`;
          ctx.fill();
        });
      }
      requestAnimationFrame(draw);
    })();
  })();

  /* ---------------------------------------------------------
     HOW IT WORKS — interactive steps
  --------------------------------------------------------- */
  (function howItWorks() {
    const stepsWrap = $("#steps");
    const steps = $$(".step", stepsWrap);
    const panel = $("#howPanel");
    const DURATION = 5200;
    let current = 0, timer, typingTimer, inView = false;
    stepsWrap.style.setProperty("--step-dur", `${DURATION}ms`);

    const charles = USERS[0];
    const head = (title, ic = "user") => `<div class="gp__head"><div class="gp__head-left">${icon(ic)}<span>${title}</span></div>${icon("dots")}</div>`;

    const views = [
      () => `${head("Invite Members", "mail")}
        <div class="gp__body gp__anim">
          <p class="gp__label">Invite by email</p>
          <div class="invite"><div class="invite__input">${icon("mail")}<span id="typeTarget"></span><i class="caret"></i></div><button class="btn btn--light btn--sm" id="inviteBtn">Invite</button></div>
          <p class="gp__label">Pending invites</p>
          <div class="invite-list" id="inviteList">
            <div class="metric"><div class="metric__l">${avatar(USERS[3])}<div>Elena Petrova<small>elena@synthflow.ai</small></div></div><span class="badge badge--amber">Pending</span></div>
            <div class="metric"><div class="metric__l">${avatar(USERS[4])}<div>Marcus Lee<small>marcus@shook.co</small></div></div><span class="badge badge--green">Joined</span></div>
          </div>
        </div>`,
      () => `${head("User Details")}
        <div class="gp__body gp__anim">
          <div class="profile">${avatar(charles, "av--xl")}<div><strong>${charles.name}</strong><small>${icon("mail")}${charles.email}</small></div></div>
          <p class="gp__label">Choose a role</p>
          <div class="roles" id="roles">
            <button class="role is-on"><strong>Admin</strong><span>Full access</span></button>
            <button class="role"><strong>Editor</strong><span>Edit content</span></button>
            <button class="role"><strong>Viewer</strong><span>Read only</span></button>
          </div>
          <div class="metric"><div class="metric__l"><span class="metric__ic">${icon("lock")}</span><div>Permissions<small id="permCount">24 of 24 enabled</small></div></div><a href="#product">View</a></div>
        </div>`,
      () => `${head("User Details")}
        <div class="gp__body gp__anim">
          <div class="profile">${avatar(charles, "av--xl")}<div><strong>${charles.name}</strong><small>${icon("mail")}${charles.email}</small><div class="badges"><span class="badge badge--light">Admin</span><span class="badge badge--green">Active</span></div></div></div>
          <p class="gp__label">Weekly activity</p>
          <div class="mini-chart">${[40, 65, 50, 80, 58, 92, 70].map((v, i) => `<i style="height:${v}%;animation-delay:${i * 0.06}s"></i>`).join("")}</div>
          <div class="metric"><div class="metric__l"><span class="metric__ic">${icon("chart")}</span><div>Owned Deals<small>12 active deals</small></div></div><a href="#product">View Details</a></div>
        </div>`,
      () => `${head("Access Control", "lock")}
        <div class="gp__body gp__anim">
          <div class="profile">${avatar(charles, "av--xl")}<div><strong>${charles.name}</strong><small>${icon("mail")}${charles.email}</small></div></div>
          <div class="toggle-row"><div>Workspace access<small>Login & dashboard</small></div><button class="switch is-on"><i></i></button></div>
          <div class="toggle-row"><div>Billing<small>Invoices & plans</small></div><button class="switch"><i></i></button></div>
          <div class="toggle-row"><div>Export data<small>CSV & API</small></div><button class="switch is-on"><i></i></button></div>
          <div class="toggle-row"><div>Suspend account<small>Temporarily block</small></div><button class="switch"><i></i></button></div>
        </div>`,
    ];

    function typeEmail() {
      const target = $("#typeTarget");
      if (!target) return;
      const text = "sofia@strise.com";
      let i = 0;
      clearInterval(typingTimer);
      typingTimer = setInterval(() => {
        target.textContent = text.slice(0, ++i);
        if (i >= text.length) {
          clearInterval(typingTimer);
          setTimeout(() => addInvite(text), 500);
        }
      }, 70);
    }
    function addInvite(email) {
      const list = $("#inviteList");
      if (!list || !email) return;
      const t = $("#typeTarget");
      if (t) t.textContent = "";
      const name = email.split("@")[0].replace(/^\w/, (c) => c.toUpperCase());
      list.insertAdjacentHTML("afterbegin", `<div class="metric"><div class="metric__l">${avatar({ name, h: Math.random() * 360 | 0 })}<div>${name}<small>${email}</small></div></div><span class="badge badge--amber">Sent</span></div>`);
      if (list.children.length > 3) list.lastElementChild.remove();
      playSound("pop");
    }

    let roleTimer;
    function cycleRoles() {
      const roles = $$("#roles .role");
      if (!roles.length) return;
      const perms = ["24 of 24 enabled", "16 of 24 enabled", "6 of 24 enabled"];
      const set = (idx) => {
        roles.forEach((r, k) => r.classList.toggle("is-on", k === idx));
        $("#permCount").textContent = perms[idx];
      };
      roles.forEach((r, k) => r.addEventListener("click", () => {
        clearInterval(roleTimer);
        set(k);
        playSound("click");
      }));
      let k = 0;
      clearInterval(roleTimer);
      roleTimer = setInterval(() => { k = (k + 1) % 3; set(k); }, 1500);
    }

    function render(i) {
      clearInterval(typingTimer); clearInterval(roleTimer);
      panel.innerHTML = views[i]();
      if (i === 0) {
        setTimeout(typeEmail, 500);
        $("#inviteBtn").addEventListener("click", () => addInvite($("#typeTarget").textContent || "new.member@team.com"));
      }
      if (i === 1) cycleRoles();
      $$(".switch", panel).forEach((s) => s.addEventListener("click", () => {
        s.classList.toggle("is-on");
        playSound("pop");
      }));
    }

    function go(i, user = false) {
      current = i;
      steps.forEach((s, k) => {
        s.classList.toggle("is-active", k === i);
        s.classList.toggle("is-done", k < i);
        const bar = $(".step__progress i", s);
        bar.style.animation = "none"; bar.offsetHeight; bar.style.animation = "";
      });
      render(i);
      schedule(user ? DURATION * 1.6 : DURATION);
    }
    function schedule(ms) {
      clearTimeout(timer);
      if (!inView) return;
      timer = setTimeout(() => go((current + 1) % steps.length), ms);
    }

    steps.forEach((s, k) => s.addEventListener("click", () => {
      playSound("click");
      go(k, true);
    }));
    const visual = $("#howVisual");
    visual.addEventListener("mouseenter", () => { stepsWrap.classList.add("is-paused"); clearTimeout(timer); });
    visual.addEventListener("mouseleave", () => { stepsWrap.classList.remove("is-paused"); schedule(DURATION / 2); });

    new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (inView) go(current); else clearTimeout(timer);
    }, { threshold: 0.35 }).observe($("#how"));

    render(0);
  })();

  /* ---------------------------------------------------------
     FEATURES — interactive dashboard
  --------------------------------------------------------- */
  (function dashboard() {
    const tabs = $$("#featureTabs .tab");
    const indicator = $("#tabsIndicator");
    const view = $("#appView");
    const detail = $("#appDetail");
    const title = $("#appTitle");
    const search = $("#userSearch");
    const sideIcons = $$(".app__icon[data-tab-link]");
    let tab = 0, selected = 0, roleFilter = "All", query = "", feedTimer;

    const todos = [
      { text: "Review quarterly sales reports", tag: "Finance", date: "Mar 14, 2026", done: true },
      { text: "Prepare client presentation", tag: "Clients", date: "Mar 16, 2026", done: false },
      { text: "Update team on pipeline changes", tag: "Team", date: "Mar 18, 2026", done: false },
      { text: "Schedule follow-up calls", tag: "Sales", date: "Mar 20, 2026", done: false },
    ];

    const deals = {
      Lead: [
        { t: "Acme rebrand", c: "Acme Inc.", v: 12400, p: 20, u: 2 },
        { t: "Onboarding suite", c: "Strise", v: 8600, p: 15, u: 5 },
        { t: "Analytics add-on", c: "Faculty", v: 4200, p: 30, u: 7 },
      ],
      "In progress": [
        { t: "Enterprise rollout", c: "Synthflow", v: 48000, p: 60, u: 0 },
        { t: "SSO integration", c: "Zero", v: 15500, p: 72, u: 1 },
      ],
      Won: [
        { t: "Annual renewal", c: "Shook", v: 22000, p: 100, u: 8 },
        { t: "Team expansion", c: "Shuttle Cloud", v: 9800, p: 100, u: 3 },
      ],
    };

    const perms = [
      { name: "View dashboard", a: true, e: true, v: true },
      { name: "Invite members", a: true, e: true, v: false },
      { name: "Edit projects", a: true, e: true, v: false },
      { name: "Manage billing", a: true, e: false, v: false },
      { name: "Export data", a: true, e: false, v: false },
      { name: "Delete workspace", a: true, e: false, v: false },
    ];

    const titles = ["Manage Users", "Activity Monitoring", "Projects & Deals", "Access & Account Control"];

    /* ---- detail panel ---- */
    function renderDetail() {
      const u = USERS[selected];
      const done = todos.filter((t) => t.done).length;
      detail.innerHTML = `
        <div class="detail__head"><span>User Details</span><button aria-label="More">${icon("dots")}</button></div>
        <div class="detail__body gp__anim">
          <div class="profile">${avatar(u, "av--xl")}<div><strong>${u.name}</strong><small>${icon("mail")}${u.email}</small>
            <div class="badges"><span class="badge badge--light">${u.role}</span><span class="badge ${u.status === "Active" ? "badge--green" : u.status === "Away" ? "badge--amber" : ""}">${u.status}</span></div></div></div>
          <p class="gp__label">User Metrics</p>
          <div class="metric"><div class="metric__l"><span class="metric__ic">${icon("chart")}</span><div>Owned Deals<small>${u.deals} active deals</small></div></div><a href="#" data-goto="2">View Details</a></div>
          <div class="metric"><div class="metric__l"><span class="metric__ic">${icon("folder")}</span><div>Active Projects<small>${u.projects} projects</small></div></div><a href="#" data-goto="2">View Projects</a></div>
          <div class="todo__meta"><span>To-Do Lists</span><span id="todoCount">${done}/${todos.length} completed</span></div>
          <div class="todo" id="todoList">${todos.map(todoHTML).join("")}</div>
          <form class="todo__add" id="todoAdd"><input placeholder="Add a task…" maxlength="60" /><button aria-label="Add task">${icon("plus")}</button></form>
        </div>`;
      bindTodos();
      $$("[data-goto]", detail).forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); setTab(+a.dataset.goto); }));
    }
    const todoHTML = (t, i) => `<button class="todo__item ${t.done ? "is-done" : ""}" data-i="${i}"><span class="todo__check">${icon("check")}</span><span class="todo__text">${t.text}<small><span class="badge">${t.tag}</span>${t.date}</small></span></button>`;
    function bindTodos() {
      const list = $("#todoList");
      list.addEventListener("click", (e) => {
        const item = e.target.closest(".todo__item");
        if (!item) return;
        const t = todos[+item.dataset.i];
        t.done = !t.done;
        item.classList.toggle("is-done", t.done);
        $("#todoCount").textContent = `${todos.filter((x) => x.done).length}/${todos.length} completed`;
        playSound("pop");
      });
      $("#todoAdd").addEventListener("submit", (e) => {
        e.preventDefault();
        const input = $("input", e.target);
        const v = input.value.trim();
        if (!v) return;
        todos.unshift({ text: v, tag: "New", date: "Today", done: false });
        list.innerHTML = todos.map(todoHTML).join("");
        $("#todoCount").textContent = `${todos.filter((x) => x.done).length}/${todos.length} completed`;
        input.value = "";
        playSound("chime");
        toast("Task added");
      });
    }

    /* ---- views ---- */
    function usersView() {
      const list = USERS.map((u, i) => ({ ...u, i })).filter((u) =>
        (roleFilter === "All" || u.role === roleFilter) &&
        (u.name + u.email + u.role).toLowerCase().includes(query.toLowerCase())
      );
      const count = (r) => (r === "All" ? USERS.length : USERS.filter((u) => u.role === r).length);
      return `
        <div class="filters">${["All", "Admin", "Editor", "Viewer"].map((r) => `<button class="filter ${r === roleFilter ? "is-active" : ""}" data-role="${r}">${r} (${count(r)})</button>`).join("")}</div>
        <p class="view-sub">Showing <strong>${list.length}</strong> members · click a row to see details</p>
        ${list.length ? `<table class="table"><thead><tr><th>User</th><th>Email</th><th>Role</th><th>Last login</th></tr></thead><tbody>
          ${list.map((u, k) => `<tr data-user="${u.i}" style="--i:${k}" class="${u.i === selected ? "is-selected" : ""}">
            <td class="name">${avatar(u)}<span><span class="dot ${u.status === "Offline" ? "dot--off" : u.status === "Away" ? "dot--amber" : ""}"></span>${u.name}</span></td>
            <td class="muted">${u.email}</td><td><span class="badge ${u.role === "Admin" ? "badge--light" : ""}">${u.role}</span></td><td class="muted">${u.last}</td></tr>`).join("")}
        </tbody></table>` : `<div class="empty">No users match “${query}”</div>`}`;
    }

    const FEED = [
      ["Charles Leclerc", "closed the deal", "Synthflow Enterprise"],
      ["Elena Petrova", "updated role of", "Marcus Lee"],
      ["Sofia Romero", "created project", "Q3 Launch"],
      ["Ryan Patel", "logged in from", "Berlin, DE"],
      ["Aiko Tanaka", "exported report", "Weekly KPIs"],
      ["Lucien Kriegel", "invited", "noah@dmpsych.org"],
      ["Mitchell Kent", "completed task", "Client presentation"],
      ["Lena Rodriguez", "moved deal to", "Won"],
    ];
    const feedItem = (f, time, isNew = false) => {
      const u = USERS.find((x) => x.name === f[0]) || USERS[0];
      return `<div class="feed__item ${isNew ? "is-new" : ""}">${avatar(u)}<p><b>${f[0]}</b> ${f[1]} <b>${f[2]}</b></p><time>${time}</time></div>`;
    };
    function activityView() {
      const pts = [30, 45, 38, 62, 55, 78, 66, 88, 74, 96, 84, 102];
      const W = 600, H = 120, max = 110;
      const coords = pts.map((v, i) => [(i / (pts.length - 1)) * W, H - (v / max) * H]);
      const d = coords.map((c, i) => {
        if (!i) return `M${c[0]},${c[1]}`;
        const p = coords[i - 1], cx = (p[0] + c[0]) / 2;
        return `C${cx},${p[1]} ${cx},${c[1]} ${c[0]},${c[1]}`;
      }).join(" ");
      return `
        <div class="kpis">
          <div class="kpi"><span>Active today</span><strong data-anim="128">0</strong><em>▲ 12%</em></div>
          <div class="kpi"><span>Sessions</span><strong data-anim="3420">0</strong><em>▲ 8%</em></div>
          <div class="kpi"><span>Avg. time</span><strong><span data-anim="42">0</span>m</strong><em>▲ 4%</em></div>
        </div>
        <div class="chart-card" id="chartCard">
          <div class="chart-card__head"><b>Team engagement</b><span>Last 12 weeks</span></div>
          <svg class="line-chart" id="lineChart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
            <defs><linearGradient id="gradA" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
            <path class="a" d="${d} L${W},${H} L0,${H} Z"/><path class="l" d="${d}"/>
          </svg>
          <div class="chart-guide" id="chartGuide"></div>
          <div class="chart-tooltip" id="chartTooltip">Week 12 · 102k sessions</div>
        </div>
        <p class="gp__label">Live activity</p>
        <div class="feed" id="feed">${FEED.slice(0, 5).map((f, i) => feedItem(f, `${(i + 1) * 4} min ago`)).join("")}</div>`;
    }

    function projectsView() {
      return `<div class="kanban">${Object.entries(deals).map(([col, items]) => `
        <div class="kanban__col" data-col="${col}">
          <h5><b>${col}</b><span>$${(items.reduce((s, d) => s + d.v, 0) / 1000).toFixed(1)}k</span></h5>
          ${items.map((d, i) => `<div class="deal" draggable="true" data-col="${col}" data-i="${i}" style="animation-delay:${i * 0.06}s">
            <strong>${d.t}</strong><small>${d.c} · $${d.v.toLocaleString("en-US")}</small>
            <div class="progress"><i style="width:${d.p}%"></i></div>
            <div class="deal__foot">${avatar(USERS[d.u])}<small>${d.p}%</small></div></div>`).join("")}
        </div>`).join("")}</div>
        <p class="view-sub" style="margin-top:12px">Tip: drag deals between columns.</p>`;
    }

    function accessView() {
      return `<p class="view-sub">Toggle permissions per role — changes apply instantly.</p>
        <table class="table perm-table"><thead><tr><th>Permission</th><th>Admin</th><th>Editor</th><th>Viewer</th></tr></thead><tbody>
        ${perms.map((p, i) => `<tr style="--i:${i}"><td>${p.name}</td>${["a", "e", "v"].map((r) => `<td><button class="switch ${p[r] ? "is-on" : ""}" data-p="${i}" data-r="${r}" aria-label="${p.name}"><i></i></button></td>`).join("")}</tr>`).join("")}
        </tbody></table>
        <div class="toggle-row" style="margin-top:18px"><div>Require 2FA for all members<small>Recommended for teams over 10 people</small></div><button class="switch is-on" data-solo><i></i></button></div>
        <div class="toggle-row"><div>Auto-suspend inactive accounts<small>After 30 days without login</small></div><button class="switch" data-solo><i></i></button></div>`;
    }

    const VIEWS = [usersView, activityView, projectsView, accessView];

    function renderView(animate = true) {
      clearInterval(feedTimer);
      view.innerHTML = `<div class="${animate ? "view-anim" : ""}">${VIEWS[tab]()}</div>`;
      bindView();
    }

    function bindView() {
      if (tab === 0) {
        $$(".filter", view).forEach((b) => b.addEventListener("click", () => {
          roleFilter = b.dataset.role;
          playSound("click");
          renderView(false);
        }));
        $$("tr[data-user]", view).forEach((tr) => tr.addEventListener("click", () => {
          selected = +tr.dataset.user;
          playSound("click");
          $$("tr[data-user]", view).forEach((r) => r.classList.toggle("is-selected", r === tr));
          renderDetail();
          if (innerWidth <= 1080) toast(`${USERS[selected].name} · ${USERS[selected].role}`);
        }));
      }
      if (tab === 1) {
        $$("[data-anim]", view).forEach((el) => animateNumber(el, +el.dataset.anim, { duration: 1400 }));

        // Interactive chart hover
        const chart = $("#lineChart");
        const tooltip = $("#chartTooltip");
        const guide = $("#chartGuide");
        const pts = [30, 45, 38, 62, 55, 78, 66, 88, 74, 96, 84, 102];
        if (chart && tooltip && guide) {
          chart.addEventListener("mousemove", (e) => {
            const r = chart.getBoundingClientRect();
            const x = clamp(e.clientX - r.left, 0, r.width);
            const pct = x / r.width;
            const idx = Math.min(Math.floor(pct * pts.length), pts.length - 1);
            tooltip.textContent = `Week ${idx + 1} · ${pts[idx]}k active sessions`;
            tooltip.style.left = `${x}px`;
            tooltip.classList.add("is-active");
            guide.style.left = `${x}px`;
            guide.classList.add("is-active");
          });
          chart.addEventListener("mouseleave", () => {
            tooltip.classList.remove("is-active");
            guide.classList.remove("is-active");
          });
        }

        let k = 5;
        feedTimer = setInterval(() => {
          const feed = $("#feed");
          if (!feed) return clearInterval(feedTimer);
          feed.insertAdjacentHTML("afterbegin", feedItem(FEED[k++ % FEED.length], "just now", true));
          if (feed.children.length > 6) feed.lastElementChild.remove();
          const bell = $("#bell");
          bell.classList.remove("is-shake"); bell.offsetWidth; bell.classList.add("is-shake");
        }, 3200);
      }
      if (tab === 2) bindKanban();
      if (tab === 3) {
        $$(".switch", view).forEach((s) => s.addEventListener("click", () => {
          s.classList.toggle("is-on");
          playSound("pop");
          if (s.dataset.p !== undefined) {
            const p = perms[+s.dataset.p];
            p[s.dataset.r] = s.classList.contains("is-on");
            toast(`${p.name} ${p[s.dataset.r] ? "enabled" : "disabled"} for ${{ a: "Admin", e: "Editor", v: "Viewer" }[s.dataset.r]}`);
          }
        }));
      }
    }

    function bindKanban() {
      let drag = null;
      $$(".deal", view).forEach((d) => {
        d.addEventListener("dragstart", (e) => { drag = d; d.classList.add("is-dragging"); e.dataTransfer.effectAllowed = "move"; });
        d.addEventListener("dragend", () => d.classList.remove("is-dragging"));
      });
      $$(".kanban__col", view).forEach((col) => {
        col.addEventListener("dragover", (e) => { e.preventDefault(); col.classList.add("is-over"); });
        col.addEventListener("dragleave", () => col.classList.remove("is-over"));
        col.addEventListener("drop", (e) => {
          e.preventDefault();
          col.classList.remove("is-over");
          if (!drag) return;
          const from = drag.dataset.col, to = col.dataset.col;
          if (from === to) return;
          const [item] = deals[from].splice(+drag.dataset.i, 1);
          if (to === "Won") {
            item.p = 100;
            fireConfetti(e.clientX, e.clientY, 35);
            playSound("chime");
          } else if (to === "In progress") {
            item.p = Math.max(item.p, 50);
            playSound("pop");
          } else {
            item.p = Math.min(item.p, 30);
            playSound("pop");
          }
          deals[to].push(item);
          renderView(false);
          toast(`“${item.t}” moved to ${to}`);
        });
      });
    }

    function setTab(i) {
      tab = i;
      tabs.forEach((t, k) => t.classList.toggle("is-active", k === i));
      sideIcons.forEach((t) => t.classList.toggle("is-active", +t.dataset.tabLink === i));
      indicator.style.transform = `translateX(${i * 100}%)`;
      tabs[i]?.scrollIntoView?.({ behavior: "smooth", inline: "center", block: "nearest" });
      title.textContent = titles[i];
      $(".app__search").style.visibility = i === 0 ? "visible" : "hidden";
      playSound("click");
      renderView();
    }

    tabs.forEach((t, k) => t.addEventListener("click", () => setTab(k)));
    sideIcons.forEach((t) => t.addEventListener("click", () => setTab(+t.dataset.tabLink)));
    search.addEventListener("input", () => { query = search.value; renderView(false); });
    $("#bell").addEventListener("click", () => {
      playSound("pop");
      toast("You have 3 new notifications");
    });

    // 3D tilt of the app on mouse move
    const app = $("#app");
    const showcase = $("#showcase");
    if (!isTouch && !reduceMotion) {
      showcase.addEventListener("mousemove", (e) => {
        const r = showcase.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        app.style.transform = `perspective(1600px) rotateY(${x * 3.5}deg) rotateX(${-y * 3.5}deg)`;
      });
      showcase.addEventListener("mouseleave", () => (app.style.transform = ""));
      app.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)";
    }

    renderView(false);
    renderDetail();
  })();

  /* ---------------------------------------------------------
     PRICING — billing toggle + tilt cards + confetti
  --------------------------------------------------------- */
  (function pricing() {
    const sw = $("#billingSwitch");
    const labels = $$(".billing__label");
    let yearly = false;
    const set = (y) => {
      yearly = y;
      sw.setAttribute("aria-checked", String(y));
      labels.forEach((l) => l.classList.toggle("is-active", (l.dataset.billing === "yearly") === y));
      if (yearly) {
        fireConfetti(innerWidth / 2, 420, 50);
        playSound("chime");
      } else {
        playSound("pop");
      }
      $$(".plan .amount").forEach((el) => {
        const to = +el.dataset[y ? "yearly" : "monthly"];
        const from = +el.textContent;
        el.classList.remove("is-flip"); el.offsetWidth; el.classList.add("is-flip");
        animateNumber(el, to, { from, duration: 600 });
      });
    };
    sw.addEventListener("click", () => set(!yearly));
    labels.forEach((l) => l.addEventListener("click", () => set(l.dataset.billing === "yearly")));

    if (isTouch || reduceMotion) return;
    $$(".tilt").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
        card.style.transform = `rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 10}deg) translateY(-6px)`;
      });
      card.addEventListener("mouseleave", () => (card.style.transform = ""));
    });
  })();

  /* ---------------------------------------------------------
     TESTIMONIALS (Slider + Touch Swipe)
  --------------------------------------------------------- */
  (function testimonials() {
    const quote = $("#testiQuote");
    const author = $("#testiAuthor");
    const dotsWrap = $("#testiDots");
    let idx = 0, timer;

    dotsWrap.innerHTML = TESTIMONIALS.map((_, i) => `<button aria-label="Testimonial ${i + 1}" class="${i ? "" : "is-active"}"></button>`).join("");
    const dots = $$("button", dotsWrap);

    function show(i) {
      idx = (i + TESTIMONIALS.length) % TESTIMONIALS.length;
      const t = TESTIMONIALS[idx];
      quote.classList.add("is-out"); author.classList.add("is-out");
      setTimeout(() => {
        quote.textContent = t.quote;
        author.innerHTML = `${avatar(t, "av--lg")}<div><strong>${t.name}</strong><span>${t.role}</span></div>`;
        quote.classList.remove("is-out"); author.classList.remove("is-out");
      }, 420);
      dots.forEach((d, k) => d.classList.toggle("is-active", k === idx));
      restart();
    }
    function restart() { clearInterval(timer); timer = setInterval(() => show(idx + 1), 6500); }

    $("#testiNext").addEventListener("click", () => { playSound("click"); show(idx + 1); });
    $("#testiPrev").addEventListener("click", () => { playSound("click"); show(idx - 1); });
    dots.forEach((d, k) => d.addEventListener("click", () => { playSound("click"); show(k); }));

    // Touch swipe gesture support on mobile
    let touchStartX = 0, touchStartY = 0;
    const testiMain = $(".testi__main");
    if (testiMain) {
      testiMain.addEventListener("touchstart", (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });
      testiMain.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          playSound("click");
          if (dx < 0) show(idx + 1);
          else show(idx - 1);
        }
      }, { passive: true });
    }

    // card wall (duplicated for seamless loop)
    const card = (t, i) => `<div class="tcard" data-t="${i}"><div class="tcard__head">${avatar(t)}<div><strong>${t.name}</strong><span>${t.role}</span></div></div><p>${t.quote.length > 140 ? t.quote.slice(0, 137) + "…" : t.quote}</p></div>`;
    const a = TESTIMONIALS.slice(1).filter((_, i) => i % 2 === 0).map((t) => card(t, TESTIMONIALS.indexOf(t))).join("");
    const b = TESTIMONIALS.slice(1).filter((_, i) => i % 2 === 1).concat(TESTIMONIALS[0]).map((t) => card(t, TESTIMONIALS.indexOf(t))).join("");
    $("#col1").innerHTML = a + a;
    $("#col2").innerHTML = b + b;
    $$(".tcard").forEach((c) => c.addEventListener("click", () => {
      playSound("click");
      show(+c.dataset.t);
    }));

    restart();
  })();

  /* ---------------------------------------------------------
     MODAL (waitlist / login / demo)
  --------------------------------------------------------- */
  (function modal() {
    const modal = $("#modal");
    const form = $("#waitlistForm");
    const submit = $("#modalSubmit");
    const copy = {
      waitlist: ["Join the waitlist", "Be the first to get access to Nexora and receive early-bird pricing.", "Join waitlist"],
      login: ["Welcome back", "Nexora is in private beta. Leave your email and we'll send you a magic link.", "Send magic link"],
      demo: ["Book a demo", "Pick a time with our team and see Nexora in action — 20 minutes, no pressure.", "Request demo"],
    };
    let lastFocus;

    function open(type = "waitlist", plan) {
      const [t, p, b] = copy[type] || copy.waitlist;
      $("#modalTitle").textContent = plan ? `Start with ${plan}` : t;
      $("#modalText").textContent = plan ? `Reserve your ${plan} plan seat and lock in launch pricing.` : p;
      $("span", submit).textContent = b;
      modal.classList.remove("is-success");
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      playSound("pop");
      lastFocus = document.activeElement;
      setTimeout(() => $("input", form).focus(), 350);
    }
    function close() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      playSound("click");
      lastFocus?.focus?.();
    }

    $$("[data-open-modal]").forEach((el) => el.addEventListener("click", (e) => {
      e.preventDefault();
      open(el.dataset.openModal, el.dataset.plan);
    }));
    $$("[data-close-modal]").forEach((el) => el.addEventListener("click", close));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("is-open")) close(); });

    $$("#teamSize button").forEach((b) => b.addEventListener("click", () => {
      $$("#teamSize button").forEach((x) => x.classList.toggle("is-active", x === b));
      playSound("click");
    }));

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    form.addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("is-invalid"));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameIn = form.elements["name"], emailIn = form.elements["email"];
      const name = nameIn.value.trim();
      const email = emailIn.value.trim();
      let ok = true;
      const nameF = nameIn.closest(".field"), emailF = emailIn.closest(".field");
      nameF.classList.remove("is-invalid"); emailF.classList.remove("is-invalid");
      void nameF.offsetWidth;
      if (name.length < 2) { nameF.classList.add("is-invalid"); ok = false; }
      if (!emailRe.test(email)) { emailF.classList.add("is-invalid"); ok = false; }
      if (!ok) {
        playSound("pop");
        return;
      }

      submit.classList.add("is-loading");
      submit.disabled = true;
      playSound("click");
      setTimeout(() => {
        submit.classList.remove("is-loading");
        submit.disabled = false;
        const list = JSON.parse(localStorage.getItem("nexora-waitlist") || "[]");
        list.push({ name, email, size: $("#teamSize .is-active").textContent, at: new Date().toISOString() });
        localStorage.setItem("nexora-waitlist", JSON.stringify(list));
        $("#successText").textContent = `Thanks ${name.split(" ")[0]}! We'll email ${email} as soon as your spot is ready.`;
        modal.classList.add("is-success");
        form.reset();
        fireConfetti(innerWidth / 2, innerHeight / 2, 60);
        playSound("chime");
        const counter = $(".hero [data-count]");
        if (counter) counter.textContent = (parseInt(counter.textContent.replace(/,/g, ""), 10) + 1).toLocaleString("en-US");
      }, 1200);
    });
  })();

  /* ---------------------------------------------------------
     FOOTER & INTERACTIVE PIANO WAVE ON "NEXORA"
  --------------------------------------------------------- */
  const footerWord = $("#footerWord");
  const footerLetters = $$("#footerWord span");
  footerLetters.forEach((s, i) => (s.style.transitionDelay = `${i * 0.08}s`));
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    setTimeout(() => footerLetters.forEach((s) => (s.style.transitionDelay = "")), 2200);
    o.disconnect();
  }, { threshold: 0.15 }).observe(footerWord);

  if (footerWord && footerLetters.length && !isTouch && !reduceMotion) {
    footerWord.addEventListener("mousemove", (e) => {
      const mouseX = e.clientX;
      footerLetters.forEach((span) => {
        const sr = span.getBoundingClientRect();
        const spanCenterX = sr.left + sr.width / 2;
        const dist = Math.abs(mouseX - spanCenterX);
        const maxDist = 200;
        if (dist < maxDist) {
          const factor = 1 - (dist / maxDist);
          const lift = factor * -26;
          const rotate = (mouseX > spanCenterX ? -1 : 1) * factor * 5;
          span.style.transform = `translateY(${lift}px) rotate(${rotate}deg)`;
        } else {
          span.style.transform = "";
        }
      });
    });
    footerWord.addEventListener("mouseleave", () => {
      footerLetters.forEach((span) => (span.style.transform = ""));
    });
  }

  $("#year").textContent = new Date().getFullYear();
  $("#newsForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, input = $("input", f);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())) {
      f.classList.remove("is-error"); void f.offsetWidth; f.classList.add("is-error");
      playSound("pop");
      return;
    }
    input.value = "";
    fireConfetti(innerWidth / 2, innerHeight - 120, 30);
    playSound("chime");
    toast("Subscribed — welcome aboard!");
  });
})();
