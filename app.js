(function () {
  const CFG = PORTFOLIO_CONFIG;

  // === 1. PROGRESS BAR ===
  window.addEventListener("scroll", () => {
    const doc = document.documentElement;
    const scrolled = (doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100;
    const bar = document.getElementById("scrollProgress");
    if (bar) bar.style.width = `${Math.min(100, Math.max(0, scrolled))}%`;
  }, { passive: true });

  // === 2. PARTICELLARE INTERATTIVO (BRACE ORO / NEVE STILE EMPORIO) ===
  let particleMode = "embers"; // embers | snow

  function initAmbientCanvas() {
    const canvas = document.getElementById("ambientCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w, h, particles;
    let mouse = { x: -999, y: -999 };

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.min(75, Math.floor(w / 18));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.4 + 0.8,
        vx: (Math.random() - 0.5) * 0.45,
        vy: Math.random() * 0.65 + 0.25,
        phase: Math.random() * Math.PI * 2,
        gold: Math.random() > 0.3
      }));
    }

    resize();
    window.addEventListener("resize", resize);

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += 0.02;

        if (particleMode === "snow") {
          p.y += p.vy * 1.35;
          p.x += Math.sin(p.phase) * 0.65;
        } else {
          p.y -= p.vy * 0.55;
          p.x += Math.cos(p.phase) * 0.35;
        }

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 0) {
          p.x += (dx / dist) * 1.4;
          p.y += (dy / dist) * 1.4;
        }

        if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; }
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x > w + 10) p.x = -10;
        if (p.x < -10) p.x = w + 10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, particleMode === "snow" ? p.r * 1.2 : p.r, 0, Math.PI * 2);
        if (particleMode === "snow") {
          ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
        } else {
          ctx.fillStyle = p.gold ? "rgba(245, 158, 11, 0.52)" : "rgba(255, 255, 255, 0.22)";
        }
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  // === 3. 3D TILT & SPOTLIGHT SULLE CARD ===
  function bindTiltCards() {
    document.querySelectorAll(".tilt-card").forEach(card => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);

        const rotateY = ((x / rect.width) - 0.5) * 6;
        const rotateX = (0.5 - (y / rect.height)) * 6;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
      });
    });
  }

  // === 4. CONTATORI HERO ===
  function animateCounters() {
    document.querySelectorAll("[data-counter]").forEach(el => {
      const target = Number(el.dataset.counter);
      const suffix = el.dataset.suffix || "";
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 30));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = `${current}${suffix}`;
      }, 28);
    });
  }

  // === 5. RENDER DELLE 3 ARCHITETTURE INTERATTIVE DISTINTE ===
  let activeTplIndex = 0;
  let viewportMode = "desktop";

  let mockArtisanIssue = 0;
  let mockBeautyTreatment = 0;
  let mockStoreCat = "Tutti";
  let mockStoreSearch = "";
  let mockStoreCartCount = 2;
  let mockStoreCartTotal = 16.0;

  const ARTISAN_ISSUES = [
    { label: "🔥 Caldaia in blocco", eta: "Intervento in giornata · Uscita trasparente" },
    { label: "🚗 Tagliando / Gomme", eta: "Preventivo rapido con foto libretto su WhatsApp" },
    { label: "🚪 Serranda / Guasto urgente", eta: "Pronto intervento provincia di Ferrara" }
  ];

  const BEAUTY_TREATMENTS = [
    { name: "Trattamento Viso Rigenerante", time: "50 min", price: "45 €" },
    { name: "Manicure & Semipermanente", time: "45 min", price: "30 €" },
    { name: "Seduta Osteopatica / Massaggio", time: "60 min", price: "55 €" }
  ];

  const STORE_ITEMS = [
    { name: "Margherita Verace 48h", cat: "Classiche", price: 6.5, badge: "Più richiesta" },
    { name: "Emiliana Mortadella & Pistacchio", cat: "Speciali", price: 10.5, badge: "Novità" },
    { name: "Box Fritti & Dolci Casa (12 pz)", cat: "Sfizi & Dolci", price: 9.5, badge: "-20% Promo" }
  ];

  function getSimulatedSiteHTML(index) {
    // MODELLO 1: ARTIGIANI & OFFICINE
    if (index === 0) {
      const issue = ARTISAN_ISSUES[mockArtisanIssue];
      return {
        domain: "www.rossi-impianti-ferrara.it",
        html: `
          <div class="sim-artisan">
            <div class="sim-art-header">
              <span class="sim-art-logo">⚙️ ROSSI IMPIANTI & SERVICE</span>
              <span class="sim-art-live">● OPERATIVI ORA</span>
            </div>
            <div class="sim-art-hero">
              <div>
                <span style="font-size:0.66rem;font-weight:800;color:#FB923C;letter-spacing:0.1em;">FERRARA · BONDENO · CENTO</span>
                <h4>Assistenza Caldaie, Clima e Pronto Intervento Casa.</h4>
                <div style="font-size:0.74rem;color:#94A3B8;margin-bottom:8px;">Clicca sul tuo problema per simulare la richiesta:</div>
                <div class="sim-art-pills">
                  ${ARTISAN_ISSUES.map((it, i) => `
                    <button type="button" class="sim-art-pill ${i === mockArtisanIssue ? "active" : ""}" onclick="window._simArt(${i})">${it.label}</button>
                  `).join("")}
                </div>
                <div class="sim-art-status-box">
                  <strong>Selezionato:</strong> ${issue.label}<br>
                  <span style="color:#FDBA74;">${issue.eta}</span>
                </div>
                <div class="sim-art-cta-row">
                  <button type="button" class="sim-btn-orange">📞 Chiama: 0532 000000</button>
                  <button type="button" class="sim-btn-wa-mini">💬 WhatsApp Rapido</button>
                </div>
              </div>
              <div>
                <svg viewBox="0 0 220 200" style="width:100%;border-radius:14px;background:#0F172A;border:1px solid #334155;">
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stop-color="#F97316" stop-opacity="0.35"/>
                      <stop offset="100%" stop-color="#0F172A" stop-opacity="0.1"/>
                    </linearGradient>
                  </defs>
                  <rect width="220" height="200" fill="url(#g1)"/>
                  <circle cx="110" cy="86" r="44" fill="none" stroke="#F97316" stroke-width="2.5" stroke-dasharray="6 4"/>
                  <text x="110" y="93" text-anchor="middle" fill="#FFF" font-size="28">🛠️</text>
                  <rect x="24" y="148" width="172" height="32" rx="8" fill="#1E293B"/>
                  <text x="110" y="168" text-anchor="middle" fill="#FDE68A" font-size="11" font-weight="bold">4.9 ★ · 118 Recensioni Google</text>
                </svg>
              </div>
            </div>
            <div class="sim-social-footer" style="background:#0F172A;color:#CBD5E1;">
              <span>Seguici & Contattaci:</span>
              <div class="sim-social-icons">
                <span class="sim-soc-chip">💬 WhatsApp</span>
                <span class="sim-soc-chip">📘 Facebook</span>
                <span class="sim-soc-chip">📸 Instagram</span>
                <span class="sim-soc-chip">📍 Google Maps</span>
              </div>
            </div>
          </div>
        `
      };
    }

    // MODELLO 2: ESTETICA, SALONI & STUDI MEDICI
    if (index === 1) {
      const tr = BEAUTY_TREATMENTS[mockBeautyTreatment];
      return {
        domain: "www.atelierdelbenessere.it",
        html: `
          <div class="sim-beauty">
            <div class="sim-beau-nav">
              <span class="sim-beau-logo">ATELIER BENESSERE</span>
              <span style="font-size:0.72rem;font-weight:700;color:#78716C;">Trattamenti · Studio · Prenota</span>
            </div>
            <div class="sim-beau-hero">
              <div>
                <span style="font-size:0.65rem;font-weight:800;letter-spacing:0.12em;color:#9D5C63;">ESTETICA & CURA DELLA PERSONA</span>
                <h4>Prenditi il tuo tempo. Prenota il tuo percorso su misura.</h4>
                <p style="font-size:0.78rem;color:#57534E;margin-bottom:12px;">
                  Clicca un trattamento qui sotto per vedere la prenotazione rapida:
                </p>
                <div style="background:#9D5C63;color:#FFF;padding:9px 14px;border-radius:999px;font-size:0.76rem;font-weight:700;display:inline-block;">
                  ✨ Prenota: ${tr.name} (${tr.price})
                </div>
              </div>
              <div class="sim-beau-arch">
                <div style="font-size:2rem;margin-bottom:4px;">🌿</div>
                <div style="font-family:'Cormorant Garamond',serif;font-weight:700;font-size:1.05rem;">5.0 ★ su Google</div>
                <div style="font-size:0.7rem;color:#57534E;">Ambiente riservato · Su appuntamento</div>
              </div>
            </div>
            <div class="sim-beau-menu">
              ${BEAUTY_TREATMENTS.map((item, i) => `
                <div class="sim-beau-item ${i === mockBeautyTreatment ? "selected" : ""}" onclick="window._simBeauty(${i})">
                  <div>
                    <strong style="font-size:0.82rem;">${item.name}</strong>
                    <div style="font-size:0.7rem;color:#78716C;">Durata: ${item.time}</div>
                  </div>
                  <strong style="color:#9D5C63;font-size:0.86rem;">${item.price}</strong>
                </div>
              `).join("")}
            </div>
            <div class="sim-social-footer" style="background:#F3EAE4;color:#44403C;">
              <span>I nostri canali:</span>
              <div class="sim-social-icons">
                <span class="sim-soc-chip">📸 Instagram</span>
                <span class="sim-soc-chip">🎵 TikTok</span>
                <span class="sim-soc-chip">📘 Facebook</span>
                <span class="sim-soc-chip">💬 WhatsApp</span>
              </div>
            </div>
          </div>
        `
      };
    }

    // MODELLO 3: STOREFRONT & CATALOGO WHATSAPP
    const filtered = STORE_ITEMS.filter(item => {
      const okCat = mockStoreCat === "Tutti" || item.cat === mockStoreCat;
      const okSearch = !mockStoreSearch || item.name.toLowerCase().includes(mockStoreSearch.toLowerCase());
      return okCat && okSearch;
    });

    return {
      domain: "www.forno-pizzeria-store.it",
      html: `
        <div class="sim-store">
          <div class="sim-store-ann">🔥 Ordina dal catalogo e invia su WhatsApp · Zero commissioni</div>
          <div class="sim-store-header">
            <strong style="font-family:'Syne',sans-serif;color:#C84B31;font-size:0.86rem;">BOTTEGA & FORNO</strong>
            <input type="text" class="sim-store-search" placeholder="🔍 Cerca articolo..." value="${mockStoreSearch}" oninput="window._simSearch(this.value)">
            <span class="sim-store-cart-pill">🛍️ ${mockStoreCartCount} · €${mockStoreCartTotal.toFixed(2).replace(".", ",")}</span>
          </div>
          <div class="sim-store-cats">
            ${["Tutti", "Classiche", "Speciali", "Sfizi & Dolci"].map(c => `
              <button type="button" class="sim-cat-btn ${mockStoreCat === c ? "active" : ""}" onclick="window._simCat('${c}')">${c}</button>
            `).join("")}
          </div>
          <div class="sim-store-grid">
            ${filtered.map(prod => `
              <div class="sim-prod-card">
                <div>
                  <span class="sim-prod-badge">${prod.badge}</span>
                  <div style="font-weight:800;font-size:0.82rem;margin-bottom:4px;">${prod.name}</div>
                  <div style="font-size:0.7rem;color:#78716C;">${prod.cat}</div>
                </div>
                <div>
                  <div style="font-weight:800;color:#C84B31;font-size:0.9rem;margin-top:8px;">€${prod.price.toFixed(2).replace(".", ",")}</div>
                  <button type="button" class="sim-add-mini" onclick="window._simAdd(${prod.price})">+ Aggiungi all'ordine</button>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="sim-social-footer" style="background:#F2EEE8;color:#292524;">
            <span>Ordini & Social:</span>
            <div class="sim-social-icons">
              <span class="sim-soc-chip">💬 Ordina WhatsApp</span>
              <span class="sim-soc-chip">📸 Instagram</span>
              <span class="sim-soc-chip">📘 Facebook</span>
              <span class="sim-soc-chip">🎵 TikTok</span>
            </div>
          </div>
        </div>
      `
    };
  }

  window._simArt = (i) => { mockArtisanIssue = i; renderDeviceOnly(); };
  window._simBeauty = (i) => { mockBeautyTreatment = i; renderDeviceOnly(); };
  window._simCat = (c) => { mockStoreCat = c; renderDeviceOnly(); };
  window._simSearch = (v) => { mockStoreSearch = v; renderDeviceOnly(); };
  window._simAdd = (price) => {
    mockStoreCartCount += 1;
    mockStoreCartTotal += price;
    renderDeviceOnly();
  };

  function renderDeviceOnly() {
    const sim = getSimulatedSiteHTML(activeTplIndex);
    const urlEl = document.getElementById("simUrlText");
    const vpEl = document.getElementById("simViewportMount");
    if (urlEl) urlEl.textContent = `🔒 ${sim.domain}`;
    if (vpEl) vpEl.innerHTML = sim.html;
  }

  function renderShowcase() {
    const tabsMount = document.getElementById("templateTabsMount");
    const stageMount = document.getElementById("showcaseStageMount");
    if (!tabsMount || !stageMount) return;

    tabsMount.innerHTML = CFG.templates.map((t, idx) => `
      <button class="tpl-tab ${idx === activeTplIndex ? "active" : ""}" data-idx="${idx}">
        ${t.tabLabel}
      </button>
    `).join("");

    tabsMount.querySelectorAll(".tpl-tab").forEach(btn => {
      btn.onclick = () => {
        activeTplIndex = Number(btn.dataset.idx);
        renderShowcase();
      };
    });

    const tpl = CFG.templates[activeTplIndex];
    const sim = getSimulatedSiteHTML(activeTplIndex);
    const waText = encodeURIComponent(`Ciao ${CFG.owner.fullName}! Ho provato il "${tpl.title}" sul tuo sito e vorrei ricevere un'anteprima gratuita per la mia attività.`);
    const waLink = `https://wa.me/${CFG.owner.whatsappNumber}?text=${waText}`;

    stageMount.innerHTML = `
      <div class="device-stage-wrapper">
        <div class="device-frame ${viewportMode === "mobile" ? "mobile-mode" : ""}" id="activeDeviceFrame">
          <div class="device-topbar">
            <div class="window-dots"><span></span><span></span><span></span></div>
            <div class="url-bar" id="simUrlText">🔒 ${sim.domain}</div>
          </div>
          <div class="sim-viewport" id="simViewportMount">${sim.html}</div>
        </div>
      </div>

      <div class="tilt-card template-info-panel">
        <span class="tpl-badge">${tpl.badge} · ${tpl.delivery}</span>
        <h3 class="tpl-title">${tpl.title}</h3>
        <p class="tpl-target">${tpl.target}</p>
        <p class="tpl-desc">${tpl.description}</p>

        <ul class="tpl-features">
          ${tpl.features.map(f => `<li>${f}</li>`).join("")}
        </ul>

        <div class="tpl-price-box">
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:2px;">
              <span style="text-decoration:line-through;color:#71717A;font-size:1.05rem;font-weight:700;">${tpl.originalPrice}</span>
              <span style="background:rgba(16,185,129,0.16);color:#34D399;font-size:0.68rem;font-weight:800;padding:3px 8px;border-radius:999px;">${tpl.promoTag}</span>
            </div>
            <div class="tpl-price-amount">${tpl.price}</div>
            <div class="tpl-price-sub">${tpl.priceNote}</div>
          </div>
          <div style="text-align:right;font-size:0.78rem;color:#6EE7B7;font-weight:700;">
            ✓ Tutti i Social inclusi<br>✓ Dominio .it tuo
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:12px;">
          <a href="${waLink}" target="_blank" class="btn btn-gold" style="flex:1;">
            📲 Chiedi Anteprima Gratuita
          </a>
          ${tpl.demoUrl !== "#contatti" ? `
            <a href="${tpl.demoUrl}" target="_blank" class="btn btn-glass">Apri Demo ↗</a>
          ` : ""}
        </div>
      </div>
    `;

    bindTiltCards();
  }

  // === 6. ROI CALCULATOR ===
  function initRoiCalculator() {
    const ticketSlider = document.getElementById("roiTicketSlider");
    const clientsSlider = document.getElementById("roiClientsSlider");
    if (!ticketSlider || !clientsSlider) return;

    function updateRoi() {
      const avgTicket = Number(ticketSlider.value);
      const extraClients = Number(clientsSlider.value);
      document.getElementById("roiTicketVal").textContent = `${avgTicket} €`;
      document.getElementById("roiClientsVal").textContent = `${extraClients} clienti/mese`;
      const yearlyGain = avgTicket * extraClients * 12;
      document.getElementById("roiYearlyTotal").textContent = `+${yearlyGain.toLocaleString("it-IT")} € / anno`;
      document.getElementById("roiSubNote").textContent =
        `Bastano ${extraClients} clienti in più al mese da ${avgTicket} € per ripagarti il sito al primo mese e risparmiare oltre 600 €/anno di canoni d'agenzia.`;
    }
    ticketSlider.oninput = updateRoi;
    clientsSlider.oninput = updateRoi;
    updateRoi();
  }

  // === 7. INIT ===
  document.addEventListener("DOMContentLoaded", () => {
    initAmbientCanvas();

    const fxBtn = document.getElementById("fxToggleBtn");
    if (fxBtn) {
      fxBtn.onclick = () => {
        particleMode = particleMode === "embers" ? "snow" : "embers";
        fxBtn.textContent = particleMode === "snow" ? "✨ Effetto Brace Oro" : "❄️ Effetto Neve Live";
      };
    }

    document.querySelectorAll("[data-brand-name]").forEach(el => el.textContent = CFG.owner.brandName);
    document.querySelectorAll("[data-brand-tag]").forEach(el => el.textContent = CFG.owner.brandTag);
    document.getElementById("heroAvailability").textContent = CFG.owner.availabilityText;
    document.getElementById("heroKicker").textContent = CFG.hero.kicker;
    document.getElementById("heroTitleTop").textContent = CFG.hero.titleTop;
    document.getElementById("heroTitleHighlight").textContent = CFG.hero.titleHighlight;
    document.getElementById("heroSubtitle").textContent = CFG.hero.subtitle;

    const directWaMsg = encodeURIComponent(`Ciao ${CFG.owner.fullName}! Ho visto il tuo sito e vorrei ricevere un'anteprima gratuita per la mia attività.`);
    document.querySelectorAll("[data-wa-direct]").forEach(el => {
      el.href = `https://wa.me/${CFG.owner.whatsappNumber}?text=${directWaMsg}`;
    });

    const statsMount = document.getElementById("heroStatsMount");
    if (statsMount) {
      statsMount.innerHTML = CFG.hero.stats.map(s => `
        <div>
          <div class="stat-value" data-counter="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</div>
          <div class="stat-label">${s.label}</div>
        </div>
      `).join("");
      animateCounters();
    }

    document.querySelectorAll(".vp-btn").forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll(".vp-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        viewportMode = btn.dataset.vp;
        const frame = document.getElementById("activeDeviceFrame");
        if (frame) frame.classList.toggle("mobile-mode", viewportMode === "mobile");
      };
    });

    renderShowcase();
    initRoiCalculator();

    // Hub Social
    const socialHub = document.getElementById("socialHubMount");
    if (socialHub) {
      socialHub.innerHTML = CFG.socialIntegrations.map(s => `
        <div class="tilt-card social-hub-card reveal">
          <div class="social-hub-icon">${s.icon}</div>
          <h3>${s.name}</h3>
          <p>${s.desc}</p>
        </div>
      `).join("");
    }

    // Steps
    const stepsMount = document.getElementById("stepsGridMount");
    if (stepsMount) {
      stepsMount.innerHTML = CFG.steps.map(st => `
        <div class="tilt-card step-card reveal">
          <div class="step-num">${st.num}</div>
          <h3>${st.title}</h3>
          <p>${st.desc}</p>
        </div>
      `).join("");
    }

    // FAQs
    const faqMount = document.getElementById("faqListMount");
    if (faqMount) {
      faqMount.innerHTML = CFG.faqs.map(f => `
        <div class="faq-item reveal">
          <button class="faq-question" type="button">
            <span>${f.q}</span>
            <span class="faq-icon">+</span>
          </button>
          <div class="faq-answer">${f.a}</div>
        </div>
      `).join("");
      faqMount.querySelectorAll(".faq-question").forEach(qBtn => {
        qBtn.onclick = () => qBtn.parentElement.classList.toggle("open");
      });
    }

    // Quick Form WhatsApp
    const quickBtn = document.getElementById("quickWaSubmit");
    if (quickBtn) {
      quickBtn.onclick = () => {
        const bizName = document.getElementById("quickBizName").value.trim() || "la mia attività";
        const sector = document.getElementById("quickSector").value;
        const socials = document.getElementById("quickSocialsInput").value.trim();
        let msg = `Ciao ${CFG.owner.fullName}! Sono il titolare di *${bizName}* (${sector}). Vorrei ricevere senza impegno un'anteprima del sito web.`;
        if (socials) msg += `\nSocial/Contatti da collegare: ${socials}`;
        window.open(`https://wa.me/${CFG.owner.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
      };
    }

    // Footer & I tuoi Social
    const footerInfo = document.getElementById("footerOwnerInfo");
    if (footerInfo) {
      footerInfo.textContent = `${CFG.owner.fullName} — Sviluppo Web & Soluzioni Digitali · ${CFG.owner.location}`;
    }
    const footerSoc = document.getElementById("footerSocialsMount");
    if (footerSoc) {
      footerSoc.innerHTML = CFG.owner.socials.map(sc => `
        <a href="${sc.url}" target="_blank" class="footer-soc-link">${sc.icon} ${sc.name}</a>
      `).join("");
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    bindTiltCards();
  });
})();