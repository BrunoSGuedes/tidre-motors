/* ==========================================================================
   TIDRE MOTORS — Showroom Digital Conceito (by Conspire)
   1. Estoque real da Tidre Motors (12 veículos + 96 fotos reais multi-ângulo)
   2. Hero Showroom Interativo com parallax + sombra 1/4
   3. Filtros em tempo real (busca, categoria, câmbio, orçamento máximo, ordenação)
   4. Modal completo com Galeria 8 fotos + Lightbox tela cheia + Ficha & Opcionais
      + Simulador de financiamento (Tabela Price) com WhatsApp pré-preenchido
   5. Comparador lado a lado de até 2 veículos + Avaliação de usado na troca
   6. Rodapé TIDRE MOTORS com ciano metálico escorrendo no scroll
   ========================================================================== */

(() => {
  const TIDRE_WHATSAPP = "5541999925301";
  const MONTHLY_RATE = 0.0175;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  function makeGallery(id, count = 8) {
    const arr = [`assets/cars/${id}.webp`];
    for (let i = 1; i < count; i++) arr.push(`assets/cars/${id}_${i}.webp`);
    return arr;
  }

  /* ------------------------------------------------------------------------
     ESTOQUE REAL — TIDRE MOTORS (12 VEÍCULOS + 8 FOTOS + FICHA & OPCIONAIS)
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
      doors: 4,
      plate: "S******",
      category: "SUV",
      image: "assets/cars/corolla_cross_2025.webp",
      gallery: makeGallery("corolla_cross_2025", 8),
      tagline: "SUV seminovo 2025 com Toyota Safety Sense (ACC + frenagem autônoma), 42.000 km e procedência revisada.",
      description:
        "Toyota Corolla Cross XRE 2.0 CVT 2025 com apenas 42.000 km rodados. Versão com pacote de segurança Toyota Safety Sense: controle de frenagem autônoma de emergência, piloto automático adaptativo (ACC) e alerta de permanência em faixa. Pegamos seu veículo na troca.",
      options: [
        "Câmbio CVT", "Toyota Safety Sense", "ACC (Piloto Adaptativo)", "Bancos de Couro",
        "Direção Elétrica", "Sensor de Estacionamento", "Rodas de Liga Leve", "Retrovisor Elétrico",
        "Ar Condicionado", "Air Bag", "ABS", "Vidros Elétricos", "Trava Elétrica", "Alarme"
      ],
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
      doors: 4,
      plate: "T******",
      category: "SUV",
      image: "assets/cars/tcross_2024.webp",
      gallery: makeGallery("tcross_2024", 8),
      tagline: "Único dono, apenas 15.200 km, na garantia de fábrica com revisão gratuita na concessionária!",
      description:
        "VW T-Cross Highline 250 TSI único dono com apenas 15.200 km rodados, na garantia de fábrica com mais uma revisão gratuita na concessionária. Carro impecável sem detalhes, cheirando a novo, sem retoques de pintura, acompanha manual e chave reserva.",
      options: [
        "Único Dono", "Garantia de Fábrica", "Motor 250 TSI Turbo", "Bancos de Couro",
        "Direção Elétrica", "Sensor de Estacionamento", "Rodas de Liga Leve", "Retrovisor Elétrico",
        "Ar Condicionado", "Air Bag", "ABS", "Vidros Elétricos", "Trava Elétrica", "Alarme"
      ],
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
      doors: 4,
      plate: "B******",
      category: "SUV",
      image: "assets/cars/taos_2023.webp",
      gallery: makeGallery("taos_2023", 8),
      tagline: "Painel digital, chave presencial, bancos em couro e ar digital dual zone — sem leilão ou sinistro.",
      description:
        "VW Taos Comfortline 250 TSI automático. Versão completa com bancos em couro, chave presencial, painel digital, central multimídia com espelhamento e ar-condicionado digital dual zone. Sem leilão ou sinistro, veículo de procedência.",
      options: [
        "Painel Digital", "Chave Presencial", "Ar Dual Zone", "Multimídia c/ Espelhamento",
        "Bancos de Couro", "Direção Elétrica", "Sensor de Estacionamento", "Rodas de Liga Leve",
        "Retrovisor Elétrico", "Air Bag", "ABS", "Vidros Elétricos", "Trava Elétrica", "Alarme"
      ],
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
      doors: 4,
      plate: "S******",
      category: "SUV",
      image: "assets/cars/kicks_2023.webp",
      gallery: makeGallery("kicks_2023", 8),
      tagline: "2º dono com todas as revisões na concessionária, 43.000 km, manual e chave reserva.",
      description:
        "Nissan Kicks 1.6 Advance CVT ano 2023 com apenas 43.000 km rodados, 2º dono, todas as revisões feitas na concessionária. Possui manual do proprietário e chave reserva.",
      options: [
        "Câmbio CVT", "Revisões em Concessionária", "Manual e Chave Reserva", "Bancos de Couro",
        "Direção Elétrica", "Sensor de Estacionamento", "Rodas de Liga Leve", "Retrovisor Elétrico",
        "Ar Condicionado", "Air Bag", "ABS", "Vidros Elétricos", "Trava Elétrica", "Alarme"
      ],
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
      doors: 4,
      plate: "B******",
      category: "Sedan",
      image: "assets/cars/civic_2017.webp",
      gallery: makeGallery("civic_2017", 8),
      tagline: "Honda Civic Sport 2.0 CVT íntegro, muito bem cuidado e sem nenhum histórico negativo.",
      description:
        "Honda Civic Sport 2017 automático CVT 2.0. Veículo extremamente íntegro, muito bem cuidado, sem nenhum tipo de histórico negativo. Visual esportivo preto e mecânica Honda referência em durabilidade.",
      options: [
        "Câmbio CVT", "Versão Sport 2.0", "Direção Elétrica", "Sensor de Estacionamento",
        "Rodas de Liga Leve", "Retrovisor Elétrico", "Ar Condicionado", "Ar Quente",
        "Air Bag", "ABS", "Vidros Elétricos", "Trava Elétrica", "Desembaçador Traseiro", "Alarme"
      ],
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
      doors: 4,
      plate: "B******",
      category: "SUV",
      image: "assets/cars/xc60_2016.webp",
      gallery: makeGallery("xc60_2016", 8),
      tagline: "SUV sueco 2.0 Turbo de 245 cv com bancos em couro e segurança referência mundial.",
      description:
        "Volvo XC60 T-5 Kinetic 2.0 Turbo de 245 cv automático. Combina luxo, acabamento premium em couro e altíssimo padrão de segurança Volvo com ótimo custo-benefício.",
      options: [
        "Motor 2.0 Turbo 245cv", "Bancos de Couro", "Direção Elétrica", "Sensor de Estacionamento",
        "Rodas de Liga Leve", "Retrovisor Elétrico", "Ar Condicionado", "Ar Quente",
        "Air Bag", "ABS", "Vidros Elétricos", "Trava Elétrica", "Limpador Traseiro", "Alarme"
      ],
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
      doors: 4,
      plate: "Q******",
      category: "Hatch",
      image: "assets/cars/mobi_2025.webp",
      gallery: makeGallery("mobi_2025", 8),
      tagline: "Modelo 2025 periciado e 100% aprovado sem restrições — super econômico para o dia a dia.",
      description:
        "Fiat Mobi Like 1.0 Fire Flex 2025. Veículo periciado e aprovado 100% sem restrições, super econômico e ágil para o trânsito urbano. Venha conferir pessoalmente!",
      options: [
        "Periciado 100%", "Direção Elétrica", "Ar Condicionado", "Ar Quente",
        "Vidros Elétricos", "Trava Elétrica", "Air Bag", "ABS",
        "Limpador Traseiro", "Desembaçador Traseiro", "4 Portas"
      ],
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
      doors: 4,
      plate: "B******",
      category: "Hatch",
      image: "assets/cars/ka_2020.webp",
      gallery: makeGallery("ka_2020", 8),
      tagline: "Impecável, periciado e aprovado, baixa quilometragem (69.600 km) e todo original!",
      description:
        "Ford Ka 1.0 SE Plus 2020 impecável, periciado e aprovado, sem restrições, baixa quilometragem (69.600 km) e todo original. Excelente consumo e manutenção acessível.",
      options: [
        "Periciado e Aprovado", "Direção Elétrica", "Ar Condicionado", "Ar Quente",
        "Vidros Elétricos", "Trava Elétrica", "Air Bag", "ABS",
        "Limpador Traseiro", "Desembaçador Traseiro", "Alarme"
      ],
      featured: false,
    },
    {
      id: "cruze_2013",
      shortName: "CRUZE",
      title: "Chevrolet Cruze LT 1.8 16V Flex Aut.",
      year: 2013,
      price: 52900,
      km: 176000,
      gear: "Automático",
      fuel: "Flex",
      color: "Branco",
      doors: 4,
      plate: "F******",
      category: "Hatch",
      image: "assets/cars/cruze_2013.webp",
      gallery: makeGallery("cruze_2013", 8),
      tagline: "Revisado recentemente com óleo de câmbio trocado, pneus novos, bancos em couro e quitado.",
      description:
        "Chevrolet Cruze LT automático 2013 muito bem cuidado, revisado recentemente, óleo de câmbio já trocado, pneus novos e documento quitado. Conforto de médio automático completo.",
      options: [
        "Óleo de Câmbio Trocado", "Pneus Novos", "Bancos de Couro", "Sensor de Estacionamento",
        "Rodas de Liga Leve", "Retrovisor Elétrico", "Direção Hidráulica", "Ar Condicionado",
        "Air Bag", "ABS", "Vidros Elétricos", "Trava Elétrica", "Alarme"
      ],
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
      doors: 2,
      plate: "A******",
      category: "Picape",
      image: "assets/cars/saveiro_2016.webp",
      gallery: makeGallery("saveiro_2016", 8),
      tagline: "Completa com ar, direção, vidros/travas/retrovisores elétricos, pneus novos e sem leilão.",
      description:
        "VW Saveiro Trendline 1.6 ano 2016 completa: direção hidráulica, ar-condicionado, vidros e travas elétricas, retrovisor elétrico, manual e chave reserva, pneus novos, sem leilão ou sinistro. Utilitário muito conservado.",
      options: [
        "Sem Leilão/Sinistro", "Pneus Novos", "Manual e Chave Reserva", "Ar Condicionado",
        "Direção Hidráulica", "Vidros Elétricos", "Trava Elétrica", "Retrovisor Elétrico",
        "Air Bag", "ABS", "Ar Quente"
      ],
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
      doors: 4,
      plate: "J******",
      category: "Sedan",
      image: "assets/cars/siena_2009.webp",
      gallery: makeGallery("siena_2009", 8),
      tagline: "Completo, apenas 85.000 km para o ano, periciado e aprovado 100%.",
      description:
        "Fiat Siena Fire Flex 1.0 2009 completo, com apenas 85.000 km rodados, periciado e aprovado 100%. Ótimo porta-malas e excelente economia.",
      options: ["Periciado 100%", "4 Portas", "Porta-malas Amplo", "Flex"],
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
      doors: 0,
      plate: "Q******",
      category: "Moto",
      image: "assets/cars/cg160_2017.webp",
      gallery: makeGallery("cg160_2017", 8),
      tagline: "Partida elétrica, rodas de liga leve e freio a disco dianteiro com sistema CBS.",
      description:
        "Honda CG Titan 160 EX Edição Especial 40 Anos 2017 com partida elétrica, rodas de liga leve e freio a disco dianteiro com CBS. Muito conservada e econômica.",
      options: ["Edição Especial 40 Anos", "Partida Elétrica", "Rodas de Liga Leve", "Freio a Disco CBS", "FlexOne"],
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
  const heroStageImgWrap = document.getElementById("heroStageImgWrap");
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
  // Clicar no botão do Hero abre direto na aba Simulador; clicar na foto abre em Detalhes & 8 fotos!
  heroSimulateBtn.addEventListener("click", () => openCarModal(activeHeroCar.id, "simulator"));
  if (heroStageImgWrap) {
    heroStageImgWrap.addEventListener("click", () => openCarModal(activeHeroCar.id, "details"));
    heroStageImgWrap.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCarModal(activeHeroCar.id, "details");
      }
    });
  }
  selectHeroCar(VEHICLES[0].id);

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
     3. FILTROS EM TEMPO REAL + GRADE DE VEÍCULOS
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
        const hay = `${v.title} ${v.year} ${v.color} ${v.category} ${v.gear} ${v.fuel} ${v.description}`.toLowerCase();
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
            <div class="car-media" data-open-details="${car.id}">
              <img src="${car.image}" alt="${car.title} ${car.year}" loading="lazy" />
              <div class="car-badges">
                <span class="c-badge">${car.category.toUpperCase()}</span>
                <span class="c-badge c-badge-year">${car.year}</span>
              </div>
              <span class="car-photo-count">📷 ${car.gallery.length} fotos</span>
            </div>
            <div class="car-body">
              <h3 class="car-title" data-open-details="${car.id}">${car.title}</h3>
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
                <button type="button" class="btn-card-sim" data-open-details="${car.id}">
                  Ver fotos &amp; detalhes →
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
    const detBtn = e.target.closest("[data-open-details]");
    if (detBtn) {
      openCarModal(detBtn.dataset.openDetails, "details");
      return;
    }
    const cmpBtn = e.target.closest("[data-toggle-compare]");
    if (cmpBtn) {
      toggleCompare(cmpBtn.dataset.toggleCompare);
    }
  });

  /* ------------------------------------------------------------------------
     4. MODAL GARAGEM DIGITAL: GALERIA 8 FOTOS + LIGHTBOX + DETALHES + SIMULADOR
     ------------------------------------------------------------------------ */
  const carModal = document.getElementById("carModal");
  const modalCarImg = document.getElementById("modalCarImg");
  const modalCarBadge = document.getElementById("modalCarBadge");
  const galleryCounter = document.getElementById("galleryCounter");
  const galleryThumbs = document.getElementById("galleryThumbs");
  const galleryPrev = document.getElementById("galleryPrev");
  const galleryNext = document.getElementById("galleryNext");
  const galleryZoomBtn = document.getElementById("galleryZoomBtn");

  const modalCarTitle = document.getElementById("modalCarTitle");
  const modalCarPrice = document.getElementById("modalCarPrice");
  const modalPriceEst = document.getElementById("modalPriceEst");
  const modalSpecsGrid = document.getElementById("modalSpecsGrid");
  const modalCarDesc = document.getElementById("modalCarDesc");
  const modalOptionsBlock = document.getElementById("modalOptionsBlock");
  const modalOptionsChips = document.getElementById("modalOptionsChips");
  const modalDirectWaBtn = document.getElementById("modalDirectWaBtn");
  const switchToSimBtn = document.getElementById("switchToSimBtn");

  const tabDetails = document.getElementById("tabDetails");
  const tabSimulator = document.getElementById("tabSimulator");
  const modalTabBtns = document.querySelectorAll("[data-modal-tab]");

  const simDownRange = document.getElementById("simDownRange");
  const simDownLabel = document.getElementById("simDownLabel");
  const simParcelBig = document.getElementById("simParcelBig");
  const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");

  // Lightbox Tela Cheia
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  let modalCar = null;
  let galleryIdx = 0;
  let simTerm = 48;

  function setModalTab(tabName) {
    modalTabBtns.forEach((b) => {
      const act = b.dataset.modalTab === tabName;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", act ? "true" : "false");
    });
    tabDetails.classList.toggle("is-hidden", tabName !== "details");
    tabSimulator.classList.toggle("is-hidden", tabName !== "simulator");
  }

  modalTabBtns.forEach((b) => b.addEventListener("click", () => setModalTab(b.dataset.modalTab)));
  switchToSimBtn.addEventListener("click", () => setModalTab("simulator"));

  function showGalleryPhoto(idx) {
    if (!modalCar) return;
    const total = modalCar.gallery.length;
    galleryIdx = (idx + total) % total;
    const src = modalCar.gallery[galleryIdx];

    modalCarImg.src = src;
    modalCarImg.alt = `${modalCar.title} — Foto ${galleryIdx + 1} de ${total}`;
    galleryCounter.textContent = `${galleryIdx + 1} / ${total}`;

    galleryThumbs.querySelectorAll(".g-thumb").forEach((t, i) => {
      t.classList.toggle("is-active", i === galleryIdx);
    });

    if (!lightbox.classList.contains("is-hidden")) {
      lightboxImg.src = src;
      lightboxImg.alt = modalCarImg.alt;
      lightboxCaption.textContent = `${modalCar.title} • Foto ${galleryIdx + 1} / ${total}`;
    }
  }

  galleryPrev.addEventListener("click", () => showGalleryPhoto(galleryIdx - 1));
  galleryNext.addEventListener("click", () => showGalleryPhoto(galleryIdx + 1));

  function openLightbox() {
    if (!modalCar) return;
    lightbox.classList.remove("is-hidden");
    showGalleryPhoto(galleryIdx);
  }

  function closeLightbox() {
    lightbox.classList.add("is-hidden");
  }

  galleryZoomBtn.addEventListener("click", openLightbox);
  modalCarImg.addEventListener("click", openLightbox);
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => showGalleryPhoto(galleryIdx - 1));
  document.getElementById("lightboxNext").addEventListener("click", () => showGalleryPhoto(galleryIdx + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  function updateSimulation() {
    if (!modalCar) return;
    const pct = parseInt(simDownRange.value, 10);
    const { down, pmt } = calcInstallment(modalCar.price, pct, simTerm);
    simDownLabel.textContent = `${brl(down)} (${pct}%)`;
    simParcelBig.textContent = `${simTerm}x de ${brl(pmt)}*`;

    const msg = `Olá Tidre Motors! Tenho interesse no ${modalCar.title} (${modalCar.year} • ${kmFmt(modalCar.km)} • ${brl(modalCar.price)}). Simulei no site com entrada de ${brl(down)} (${pct}%) em ${simTerm}x (est. ${brl(pmt)}/mês). Podemos verificar a aprovação?`;
    modalWhatsappBtn.href = waUrl(msg);
  }

  function openCarModal(id, initialTab = "details") {
    const car = VEHICLES.find((v) => v.id === id);
    if (!car) return;
    modalCar = car;
    galleryIdx = 0;

    modalCarBadge.textContent = `${car.category.toUpperCase()} • ${car.year}`;
    modalCarTitle.textContent = car.title;
    modalCarPrice.textContent = brl(car.price);
    const est48 = calcInstallment(car.price, 30, 48);
    modalPriceEst.textContent = `Est. ${brl(est48.pmt)}/mês*`;

    // Render 8 miniaturas da galeria real
    galleryThumbs.innerHTML = car.gallery
      .map(
        (src, idx) => `
        <button type="button" class="g-thumb ${idx === 0 ? "is-active" : ""}" data-thumb-idx="${idx}" aria-label="Ver foto ${idx + 1}">
          <img src="${src}" alt="" loading="lazy" />
        </button>
      `
      )
      .join("");
    showGalleryPhoto(0);

    // Ficha técnica completa
    const doorsSpec = car.doors > 0 ? `<div class="m-spec"><small>PORTAS</small><strong>${car.doors} portas</strong></div>` : `<div class="m-spec"><small>PLACA</small><strong>${car.plate || "Mercosul"}</strong></div>`;
    modalSpecsGrid.innerHTML = `
      <div class="m-spec"><small>ANO</small><strong>${car.year}</strong></div>
      <div class="m-spec"><small>KM</small><strong>${kmFmt(car.km)}</strong></div>
      <div class="m-spec"><small>CÂMBIO</small><strong>${car.gear}</strong></div>
      <div class="m-spec"><small>COMBUSTÍVEL</small><strong>${car.fuel}</strong></div>
      <div class="m-spec"><small>COR</small><strong>${car.color}</strong></div>
      ${doorsSpec}
    `;

    modalCarDesc.textContent = car.description || car.tagline;

    if (car.options && car.options.length > 0) {
      modalOptionsBlock.classList.remove("is-hidden");
      modalOptionsChips.innerHTML = car.options
        .map((opt) => `<span class="opt-chip"><i>✓</i>${opt}</span>`)
        .join("");
    } else {
      modalOptionsBlock.classList.add("is-hidden");
    }

    const directMsg = `Olá Tidre Motors! Vi todas as fotos e detalhes do ${car.title} (${car.year} • ${kmFmt(car.km)} • ${brl(car.price)}) no site e gostaria de mais informações / agendar visita!`;
    modalDirectWaBtn.href = waUrl(directMsg);

    simDownRange.value = "25";
    simTerm = 48;
    document.querySelectorAll("#termPills .term-pill").forEach((b) => {
      b.classList.toggle("is-active", parseInt(b.dataset.term, 10) === simTerm);
    });
    updateSimulation();
    setModalTab(initialTab);

    carModal.classList.remove("is-hidden");
    document.body.style.overflow = "hidden";
  }

  galleryThumbs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-thumb-idx]");
    if (btn) showGalleryPhoto(parseInt(btn.dataset.thumbIdx, 10));
  });

  function closeModals() {
    closeLightbox();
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

  // Navegação por teclado na Galeria e Lightbox
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!lightbox.classList.contains("is-hidden")) closeLightbox();
      else closeModals();
    } else if (!carModal.classList.contains("is-hidden")) {
      if (e.key === "ArrowRight") showGalleryPhoto(galleryIdx + 1);
      else if (e.key === "ArrowLeft") showGalleryPhoto(galleryIdx - 1);
    }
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
