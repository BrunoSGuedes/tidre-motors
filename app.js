/* ==========================================================================
   TIDRE MOTORS — Showroom Digital Conceito (by Conspire)
   1. Estoque real da Tidre Motors (12 veículos verificados)
   2. Hero Showroom Interativo com parallax + sombra 1/4
   3. Filtros em tempo real (busca, categoria, câmbio, orçamento máximo, ordenação)
   4. Simulador de financiamento (Tabela Price) com envio direto pro WhatsApp
   5. Comparador lado a lado de até 2 veículos
   6. Avaliação expressa de carro usado na troca -> WhatsApp
   7. Rodapé TIDRE MOTORS com ciano metálico escorrendo no scroll
   ========================================================================== */

(() => {
  const TIDRE_WHATSAPP = "5541999925301";
  const MONTHLY_RATE = 0.0175; // 1,75% a.m. referência estimada
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  /* ------------------------------------------------------------------------
     ESTOQUE REAL — TIDRE MOTORS (SÃO JOSÉ DOS PINHAIS / CURITIBA - PR)
     ------------------------------------------------------------------------ */
  const VEHICLES = [
    {
      id: "corolla_cross_2025",
      shortName: "COROLLA",
      title: "Toyota Corolla Cross XRE 2.0 16V Flex Aut.",
      year: 2025,
      price: 154900,
      km: 42000,
      gear: "Automático",
      fuel: "Flex",
      color: "Prata",
      category: "SUV",
      image: "assets/cars/corolla_cross_2025.webp",
      tagline: "SUV seminovo 2025, confiabilidade Toyota, câmbio automático e procedência revisada.",
      featured: true,
    },
    {
      id: "tcross_2024",
      shortName: "T-CROSS",
      title: "Volkswagen T-Cross Highline 250 TSI 1.4 Flex Aut.",
      year: 2024,
      price: 137900,
      km: 15200,
      gear: "Automático",
      fuel: "Flex",
      color: "Branco",
      category: "SUV",
      image: "assets/cars/tcross_2024.webp",
      tagline: "Apenas 15.200 km rodados! Versão topo Highline 250 TSI turbo com acabamento premium.",
      featured: true,
    },
    {
      id: "taos_2023",
      shortName: "TAOS",
      title: "Volkswagen Taos Comfortline 1.4 250 TSI Flex Aut.",
      year: 2023,
      price: 126900,
      km: 63000,
      gear: "Automático",
      fuel: "Flex",
      color: "Preto",
      category: "SUV",
      image: "assets/cars/taos_2023.webp",
      tagline: "SUV médio espaçoso com motor 1.4 TSI turbo, conforto de estrada e visual imponente.",
      featured: true,
    },
    {
      id: "kicks_2023",
      shortName: "KICKS",
      title: "Nissan Kicks Advance 1.6 16V Flex Aut.",
      year: 2023,
      price: 99900,
      km: 43000,
      gear: "Automático",
      fuel: "Flex",
      color: "Cinza",
      category: "SUV",
      image: "assets/cars/kicks_2023.webp",
      tagline: "Econômico, ágil na cidade e excelente revenda — SUV completo abaixo de R$ 100 mil.",
      featured: false,
    },
    {
      id: "civic_2017",
      shortName: "CIVIC",
      title: "Honda Civic Sedan Sport 2.0 Flex 16V Aut.",
      year: 2017,
      price: 99900,
      km: 112000,
      gear: "Automático",
      fuel: "Flex",
      color: "Preto",
      category: "Sedan",
      image: "assets/cars/civic_2017.webp",
      tagline: "Visual esportivo preto, mecânica Honda 2.0 confiável e dirigibilidade referência na categoria.",
      featured: true,
    },
    {
      id: "xc60_2016",
      shortName: "VOLVO",
      title: "Volvo XC60 T-5 Kinetic 2.0 Turbo 245cv Aut.",
      year: 2016,
      price: 74900,
      km: 126000,
      gear: "Automático",
      fuel: "Gasolina",
      color: "Prata",
      category: "SUV",
      image: "assets/cars/xc60_2016.webp",
      tagline: "Luxo sueco de 245 cv, segurança referência mundial e conforto de SUV premium por preço de compacto.",
      featured: false,
    },
    {
      id: "mobi_2025",
      shortName: "MOBI",
      title: "Fiat Mobi Like 1.0 Fire Flex 5p",
      year: 2025,
      price: 61900,
      km: 49000,
      gear: "Manual",
      fuel: "Flex",
      color: "Branco",
      category: "Hatch",
      image: "assets/cars/mobi_2025.webp",
      tagline: "Modelo 2025 super econômico para o dia a dia, manutenção acessível e pronto para rodar.",
      featured: false,
    },
    {
      id: "ka_2020",
      shortName: "FORD KA",
      title: "Ford Ka 1.0 SE Plus TiVCT Flex 5p",
      year: 2020,
      price: 53900,
      km: 69600,
      gear: "Manual",
      fuel: "Flex",
      color: "Branco",
      category: "Hatch",
      image: "assets/cars/ka_2020.webp",
      tagline: "Compacto completo com excelente consumo urbano e apenas 69.600 km rodados.",
      featured: false,
    },
    {
      id: "cruze_2013",
      shortName: "CRUZE",
      title: "Chevrolet Cruze HB Sport6 LT 1.8 16V Aut.",
      year: 2013,
      price: 52900,
      km: 176000,
      gear: "Automático",
      fuel: "Flex",
      color: "Branco",
      category: "Hatch",
      image: "assets/cars/cruze_2013.webp",
      tagline: "Hatch médio automático completo com excelente estabilidade e custo-benefício.",
      featured: false,
    },
    {
      id: "saveiro_2016",
      shortName: "SAVEIRO",
      title: "Volkswagen Saveiro Trendline 1.6 Flex 8V",
      year: 2016,
      price: 47900,
      km: 196000,
      gear: "Manual",
      fuel: "Flex",
      color: "Preto",
      category: "Picape",
      image: "assets/cars/saveiro_2016.webp",
      tagline: "Picape robusta para trabalho ou lazer, motor 1.6 consagrado e caçamba pronta.",
      featured: false,
    },
    {
      id: "siena_2009",
      shortName: "SIENA",
      title: "Fiat Siena Celebration 1.0 Fire Flex 4p",
      year: 2009,
      price: 25900,
      km: 85000,
      gear: "Manual",
      fuel: "Flex",
      color: "Preto",
      category: "Sedan",
      image: "assets/cars/siena_2009.webp",
      tagline: "Sedan econômico com porta-malas amplo e baixa quilometragem para o ano (85.000 km).",
      featured: false,
    },
    {
      id: "cg160_2017",
      shortName: "CG 160",
      title: "Honda CG 160 Titan Ed. Especial 40 Anos Flex",
      year: 2017,
      price: 13900,
      km: 39700,
      gear: "Manual",
      fuel: "Flex",
      color: "Preto",
      category: "Moto",
      image: "assets/cars/cg160_2017.webp",
      tagline: "Edição comemorativa 40 anos super conservada — economia máxima no dia a dia.",
      featured: false,
    },
  ];

  const brl = (v) =>
    v.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0,
    });

  const kmFmt = (k) => `${k.toLocaleString("pt-BR")} km`;

  // Cálculo Tabela Price (parcela mensal estimada)
  function calcInstallment(price, downPct = 25, months = 48) {
    const down = Math.round((price * downPct) / 100);
    const financed = Math.max(0, price - down);
    const i = MONTHLY_RATE;
    const pmt = (financed * (i * Math.pow(1 + i, months))) / (Math.pow(1 + i, months) - 1);
    return { down, financed, pmt: Math.round(pmt) };
  }

  function waUrl(msg) {
    return `https://wa.me/${TIDRE_WHATSAPP}?text=${encodeURIComponent(msg)}`;
  }

  /* ------------------------------------------------------------------------
     1. NAVBAR & SCROLL REVEAL DO RODAPÉ
     ------------------------------------------------------------------------ */
  const nav = document.getElementById("siteNav");
  const footerStage = document.getElementById("footerWordmarkStage");
  const wordmarkDrip = document.getElementById("wordmarkDrip");

  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 36);
    if (footerStage && wordmarkDrip && !prefersReduced) {
      const r = footerStage.getBoundingClientRect();
      const vh = window.innerHeight;
      const startY = vh * 0.96;
      const endY = vh * 0.45;
      const raw = (startY - r.top) / Math.max(1, startY - endY);
      const p = Math.max(0, Math.min(1, raw));
      const eased = p * p * (3 - 2 * p);
      wordmarkDrip.style.setProperty("--drip-pct", `${(eased * 100).toFixed(1)}%`);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     2. HERO SHOWROOM SELECTOR + PARALLAX + SOMBRA 1/4
     ------------------------------------------------------------------------ */
  let activeHeroCar = VEHICLES[0];
  const heroBigWord = document.getElementById("heroBigWord");
  const heroCarName = document.getElementById("heroCarName");
  const heroCarTagline = document.getElementById("heroCarTagline");
  const heroYear = document.getElementById("heroYear");
  const heroKm = document.getElementById("heroKm");
  const heroGear = document.getElementById("heroGear");
  const heroPrice = document.getElementById("heroPrice");
  const heroBadgeCat = document.getElementById("heroBadgeCat");
  const heroEstParcel = document.getElementById("heroEstParcel");
  const heroCarImg = document.getElementById("heroCarImg");
  const heroSimulateBtn = document.getElementById("heroSimulateBtn");
  const heroStageCard = document.getElementById("heroStageCard");
  const heroStageShadow = document.getElementById("heroStageShadow");

  function selectHeroCar(id) {
    const car = VEHICLES.find((v) => v.id === id);
    if (!car) return;
    activeHeroCar = car;

    document.querySelectorAll("#heroSelectorPills .sel-pill").forEach((b) => {
      const act = b.dataset.heroId === id;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", act ? "true" : "false");
    });

    heroBigWord.classList.add("is-switching");
    heroCarImg.classList.add("is-switching");
    setTimeout(() => {
      heroBigWord.textContent = car.shortName;
      heroBigWord.classList.remove("is-switching");
      heroCarImg.src = car.image;
      heroCarImg.alt = `${car.title} ${car.year} — Tidre Motors`;
      heroCarImg.classList.remove("is-switching");
    }, 160);

    heroCarName.textContent = car.title;
    heroCarTagline.textContent = car.tagline;
    heroYear.textContent = String(car.year);
    heroKm.textContent = kmFmt(car.km);
    heroGear.textContent = car.gear;
    heroPrice.textContent = brl(car.price);
    heroBadgeCat.textContent = `${car.category.toUpperCase()} • ${car.color.toUpperCase()}`;
    const est = calcInstallment(car.price, 30, 48);
    heroEstParcel.textContent = `Est. ${brl(est.pmt)}/mês (48x)*`;
  }

  document.querySelectorAll("#heroSelectorPills .sel-pill").forEach((btn) => {
    btn.addEventListener("click", () => selectHeroCar(btn.dataset.heroId));
  });
  heroSimulateBtn.addEventListener("click", () => openCarModal(activeHeroCar.id));
  selectHeroCar(VEHICLES[0].id);

  // Parallax suave no palco do Hero com sombra andando a 1/4
  if (!prefersReduced && !isTouch && heroStageCard && heroStageShadow) {
    let tmx = 0, tmy = 0, cmx = 0, cmy = 0;
    window.addEventListener(
      "pointermove",
      (e) => {
        tmx = (e.clientX / window.innerWidth) * 2 - 1;
        tmy = (e.clientY / window.innerHeight) * 2 - 1;
      },
      { passive: true }
    );
    const loop = () => {
      cmx += (tmx - cmx) * 0.08;
      cmy += (tmy - cmy) * 0.08;
      const dx = cmx * 13;
      const dy = cmy * 9;
      heroStageCard.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      heroStageShadow.style.transform = `translate3d(${(dx * 0.25).toFixed(2)}px, ${(dy * 0.25).toFixed(2)}px, 0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ------------------------------------------------------------------------
     3. FILTROS EM TEMPO REAL + RENDERIZAÇÃO DA GRADE + COMPARADOR
     ------------------------------------------------------------------------ */
  const state = {
    search: "",
    category: "Todos",
    gear: "Todos",
    maxPrice: 160000,
    sort: "featured",
    compareIds: [],
  };

  const carsGrid = document.getElementById("carsGrid");
  const emptyState = document.getElementById("emptyState");
  const resultCount = document.getElementById("resultCount");
  const searchInput = document.getElementById("searchInput");
  const budgetRange = document.getElementById("budgetRange");
  const budgetLabel = document.getElementById("budgetLabel");
  const sortSelect = document.getElementById("sortSelect");

  function getFilteredVehicles() {
    const q = state.search.trim().toLowerCase();
    let list = VEHICLES.filter((v) => {
      if (state.category !== "Todos" && v.category !== state.category) return false;
      if (state.gear !== "Todos" && v.gear !== state.gear) return false;
      if (v.price > state.maxPrice) return false;
      if (q) {
        const hay = `${v.title} ${v.year} ${v.color} ${v.category} ${v.gear} ${v.fuel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (state.sort === "year-desc") list.sort((a, b) => b.year - a.year || a.km - b.km);
    else if (state.sort === "km-asc") list.sort((a, b) => a.km - b.km);
    return list;
  }

  function renderGrid() {
    const list = getFilteredVehicles();
    resultCount.textContent =
      list.length === 1 ? "1 veículo encontrado" : `${list.length} veículos encontrados`;

    if (list.length === 0) {
      carsGrid.innerHTML = "";
      emptyState.classList.remove("is-hidden");
      return;
    }
    emptyState.classList.add("is-hidden");

    carsGrid.innerHTML = list
      .map((car) => {
        const est = calcInstallment(car.price, 30, 48);
        const isCmp = state.compareIds.includes(car.id);
        return `
          <article class="car-card">
            <div class="car-media" data-open-modal="${car.id}">
              <img src="${car.image}" alt="${car.title} ${car.year}" loading="lazy" />
              <div class="car-badges">
                <span class="c-badge">${car.category.toUpperCase()}</span>
                <span class="c-badge c-badge-year">${car.year}</span>
              </div>
            </div>
            <div class="car-body">
              <h3 class="car-title">${car.title}</h3>
              <div class="car-specs">
                <span>${kmFmt(car.km)}</span>
                <span>${car.gear}</span>
                <span>${car.fuel}</span>
                <span>${car.color}</span>
              </div>
              <div class="car-price-row">
                <span class="car-price-val">${brl(car.price)}</span>
                <span class="car-parcel-est">~${brl(est.pmt)}/mês*</span>
              </div>
              <div class="car-actions">
                <button type="button" class="btn-card-sim" data-open-modal="${car.id}">
                  Simular &amp; Negociar →
                </button>
                <button type="button" class="btn-card-cmp ${isCmp ? "is-selected" : ""}" data-toggle-compare="${car.id}" title="Comparar lado a lado">
                  ${isCmp ? "✓ Comp." : "⇄ Comp."}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  searchInput.addEventListener("input", () => {
    state.search = searchInput.value;
    renderGrid();
  });

  budgetRange.addEventListener("input", () => {
    state.maxPrice = parseInt(budgetRange.value, 10);
    budgetLabel.textContent = `Até ${brl(state.maxPrice)}`;
    renderGrid();
  });

  sortSelect.addEventListener("change", () => {
    state.sort = sortSelect.value;
    renderGrid();
  });

  document.querySelectorAll("#catPills .f-pill").forEach((b) => {
    b.addEventListener("click", () => {
      state.category = b.dataset.cat;
      document.querySelectorAll("#catPills .f-pill").forEach((x) => x.classList.toggle("is-active", x === b));
      renderGrid();
    });
  });

  document.querySelectorAll("#gearPills .f-pill").forEach((b) => {
    b.addEventListener("click", () => {
      state.gear = b.dataset.gear;
      document.querySelectorAll("#gearPills .f-pill").forEach((x) => x.classList.toggle("is-active", x === b));
      renderGrid();
    });
  });

  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    state.search = "";
    state.category = "Todos";
    state.gear = "Todos";
    state.maxPrice = 160000;
    state.sort = "featured";
    searchInput.value = "";
    budgetRange.value = "160000";
    budgetLabel.textContent = "Até R$ 160.000";
    sortSelect.value = "featured";
    document.querySelectorAll("#catPills .f-pill").forEach((x) => x.classList.toggle("is-active", x.dataset.cat === "Todos"));
    document.querySelectorAll("#gearPills .f-pill").forEach((x) => x.classList.toggle("is-active", x.dataset.gear === "Todos"));
    renderGrid();
  });

  carsGrid.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-open-modal]");
    if (openBtn) {
      openCarModal(openBtn.dataset.openModal);
      return;
    }
    const cmpBtn = e.target.closest("[data-toggle-compare]");
    if (cmpBtn) {
      toggleCompare(cmpBtn.dataset.toggleCompare);
    }
  });

  /* ------------------------------------------------------------------------
     4. MODAL GARAGEM DIGITAL + SIMULADOR DE FINANCIAMENTO
     ------------------------------------------------------------------------ */
  const carModal = document.getElementById("carModal");
  const modalCarImg = document.getElementById("modalCarImg");
  const modalCarBadge = document.getElementById("modalCarBadge");
  const modalCarTitle = document.getElementById("modalCarTitle");
  const modalCarPrice = document.getElementById("modalCarPrice");
  const modalSpecsGrid = document.getElementById("modalSpecsGrid");
  const simDownRange = document.getElementById("simDownRange");
  const simDownLabel = document.getElementById("simDownLabel");
  const simParcelBig = document.getElementById("simParcelBig");
  const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");

  let modalCar = null;
  let simTerm = 48;

  function updateSimulation() {
    if (!modalCar) return;
    const pct = parseInt(simDownRange.value, 10);
    const { down, pmt } = calcInstallment(modalCar.price, pct, simTerm);
    simDownLabel.textContent = `${brl(down)} (${pct}%)`;
    simParcelBig.textContent = `${simTerm}x de ${brl(pmt)}*`;

    const msg = `Olá Tidre Motors! Tenho interesse no ${modalCar.title} (${modalCar.year} • ${kmFmt(modalCar.km)} • ${brl(modalCar.price)}). Simulei no site com entrada de ${brl(down)} (${pct}%) em ${simTerm}x (est. ${brl(pmt)}/mês). Podemos verificar a aprovação?`;
    modalWhatsappBtn.href = waUrl(msg);
  }

  function openCarModal(id) {
    const car = VEHICLES.find((v) => v.id === id);
    if (!car) return;
    modalCar = car;
    modalCarImg.src = car.image;
    modalCarImg.alt = car.title;
    modalCarBadge.textContent = `${car.category.toUpperCase()} • ${car.year}`;
    modalCarTitle.textContent = car.title;
    modalCarPrice.textContent = brl(car.price);

    modalSpecsGrid.innerHTML = `
      <div class="m-spec"><small>ANO</small><strong>${car.year}</strong></div>
      <div class="m-spec"><small>KM</small><strong>${kmFmt(car.km)}</strong></div>
      <div class="m-spec"><small>CÂMBIO</small><strong>${car.gear}</strong></div>
      <div class="m-spec"><small>COMBUSTÍVEL</small><strong>${car.fuel}</strong></div>
      <div class="m-spec"><small>COR</small><strong>${car.color}</strong></div>
      <div class="m-spec"><small>CATEGORIA</small><strong>${car.category}</strong></div>
    `;

    simDownRange.value = "25";
    simTerm = 48;
    document.querySelectorAll("#termPills .term-pill").forEach((b) => {
      b.classList.toggle("is-active", parseInt(b.dataset.term, 10) === simTerm);
    });
    updateSimulation();

    carModal.classList.remove("is-hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModals() {
    carModal.classList.add("is-hidden");
    compareModal.classList.add("is-hidden");
    document.body.style.overflow = "";
  }

  simDownRange.addEventListener("input", updateSimulation);
  document.querySelectorAll("#termPills .term-pill").forEach((b) => {
    b.addEventListener("click", () => {
      simTerm = parseInt(b.dataset.term, 10);
      document.querySelectorAll("#termPills .term-pill").forEach((x) => x.classList.toggle("is-active", x === b));
      updateSimulation();
    });
  });

  document.getElementById("closeCarModal").addEventListener("click", closeModals);
  carModal.addEventListener("click", (e) => {
    if (e.target === carModal) closeModals();
  });

  /* ------------------------------------------------------------------------
     5. COMPARADOR LADO A LADO DE 2 VEÍCULOS
     ------------------------------------------------------------------------ */
  const compareDock = document.getElementById("compareDock");
  const compareDockItems = document.getElementById("compareDockItems");
  const openCompareBtn = document.getElementById("openCompareBtn");
  const clearCompareBtn = document.getElementById("clearCompareBtn");
  const compareModal = document.getElementById("compareModal");
  const compareTableWrap = document.getElementById("compareTableWrap");

  function toggleCompare(id) {
    const idx = state.compareIds.indexOf(id);
    if (idx >= 0) {
      state.compareIds.splice(idx, 1);
    } else {
      if (state.compareIds.length >= 2) state.compareIds.shift();
      state.compareIds.push(id);
    }
    renderGrid();
    renderCompareDock();
  }

  function renderCompareDock() {
    if (state.compareIds.length === 0) {
      compareDock.classList.add("is-hidden");
      return;
    }
    compareDock.classList.remove("is-hidden");
    const chosen = state.compareIds.map((id) => VEHICLES.find((v) => v.id === id)).filter(Boolean);
    compareDockItems.innerHTML = chosen
      .map(
        (c) => `
        <span class="dock-chip">
          <img src="${c.image}" alt="" />
          <span>${c.shortName} ${c.year}</span>
        </span>
      `
      )
      .join("");
    openCompareBtn.disabled = chosen.length < 2;
    openCompareBtn.textContent = chosen.length < 2 ? "Escolha mais 1 carro" : "Comparar os 2 agora →";
  }

  openCompareBtn.addEventListener("click", () => {
    const chosen = state.compareIds.map((id) => VEHICLES.find((v) => v.id === id)).filter(Boolean);
    if (chosen.length < 2) return;
    compareTableWrap.innerHTML = `<div class="compare-grid-2">${chosen
      .map((c) => {
        const est = calcInstallment(c.price, 25, 48);
        const msg = `Olá Tidre Motors! Comparei veículos no site e quero conversar sobre o ${c.title} (${c.year} • ${brl(c.price)}).`;
        return `
          <div class="cmp-col">
            <img src="${c.image}" alt="${c.title}" />
            <h4>${c.title}</h4>
            <ul class="cmp-list">
              <li><span>Valor à vista</span><strong style="color:var(--cyan)">${brl(c.price)}</strong></li>
              <li><span>Ano</span><strong>${c.year}</strong></li>
              <li><span>Quilometragem</span><strong>${kmFmt(c.km)}</strong></li>
              <li><span>Câmbio</span><strong>${c.gear}</strong></li>
              <li><span>Combustível</span><strong>${c.fuel}</strong></li>
              <li><span>Cor</span><strong>${c.color}</strong></li>
              <li><span>Est. 48x (25% entr.)</span><strong>${brl(est.pmt)}/mês*</strong></li>
            </ul>
            <a class="btn-primary btn-full btn-sm" href="${waUrl(msg)}" target="_blank" rel="noopener noreferrer">
              Quero este no WhatsApp →
            </a>
          </div>
        `;
      })
      .join("")}</div>`;
    compareModal.classList.remove("is-hidden");
    document.body.style.overflow = "hidden";
  });

  clearCompareBtn.addEventListener("click", () => {
    state.compareIds = [];
    renderGrid();
    renderCompareDock();
  });

  document.getElementById("closeCompareModal").addEventListener("click", closeModals);
  compareModal.addEventListener("click", (e) => {
    if (e.target === compareModal) closeModals();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModals();
  });

  /* ------------------------------------------------------------------------
     6. AVALIE SEU USADO NA TROCA -> WHATSAPP
     ------------------------------------------------------------------------ */
  const tradeModel = document.getElementById("tradeModel");
  const tradeYear = document.getElementById("tradeYear");
  const tradeKm = document.getElementById("tradeKm");
  const tradeTarget = document.getElementById("tradeTarget");
  const tradeSendBtn = document.getElementById("tradeSendBtn");

  tradeTarget.innerHTML = VEHICLES.map(
    (v) => `<option value="${v.title} (${v.year} - ${brl(v.price)})">${v.title} • ${v.year} (${brl(v.price)})</option>`
  ).join("");

  function updateTradeLink() {
    const m = tradeModel.value.trim() || "meu carro usado";
    const y = tradeYear.value.trim() ? ` ano ${tradeYear.value.trim()}` : "";
    const k = tradeKm.value.trim() ? ` com ${tradeKm.value.trim()}` : "";
    const tgt = tradeTarget.value;
    const msg = `Olá Tidre Motors! Quero avaliar ${m}${y}${k} para dar na troca pelo ${tgt}. Como podemos proceder?`;
    tradeSendBtn.href = waUrl(msg);
  }

  [tradeModel, tradeYear, tradeKm, tradeTarget].forEach((el) => el.addEventListener("input", updateTradeLink));
  tradeTarget.addEventListener("change", updateTradeLink);
  updateTradeLink();

  renderGrid();
})();
