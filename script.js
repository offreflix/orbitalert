/* =================================================================
   OrbitAlert — Plataforma Inteligente de Alertas de Risco
   script.js  ·  Navegação + interações simuladas + dados fictícios
   (Sem backend, sem bibliotecas externas — funciona offline)
   ================================================================= */

"use strict";

/* -----------------------------------------------------------------
   1. DADOS FICTÍCIOS — satélite + clima + registros históricos
   (Obs.: os valores de `risk`, `sev` e `status` permanecem em inglês
    pois são usados como chaves de lógica e nomes de classes CSS.
    O texto exibido é traduzido pelos mapas RISK_LABEL/SEV_LABEL/etc.)
   ----------------------------------------------------------------- */
const REGIONS = [
  {
    id: "north-district",
    name: "Distrito Norte",
    coords: "12,78°S · 38,51°O",
    population: 48200,
    risk: "Critical",
    riskType: "Enchente",
    riskIcon: "🌊",
    rainfall: 182,        // mm acumulados (72h)
    temperature: 23,      // °C
    humidity: 94,         // %
    satellite:
      "As imagens SAR do Sentinel-1 mostram o nível da água da bacia do rio subindo 2,4 m acima da média sazonal. As bandas ópticas do Sentinel-2 confirmam a saturação do solo em toda a zona de várzea, com água acumulada já detectada próximo à margem leste do rio.",
    satTags: ["Sentinel-1 SAR", "Saturação do solo 91%", "Nível da água +2,4m"],
    history: [
      { year: 2022, text: "Grande enchente — 1.400 pessoas desabrigadas", sev: "Severe" },
      { year: 2019, text: "Enchente relâmpago após 130mm de chuva", sev: "High" },
      { year: 2016, text: "Transbordamento do rio, bloqueio de vias", sev: "Moderate" },
    ],
    recommendation:
      "Recomenda-se monitoramento imediato. Acione as equipes locais da Defesa Civil, notifique os moradores das áreas ribeirinhas vulneráveis e prepare pontos temporários de abrigo. Posicione previamente botes de resgate e restrinja o tráfego nas vias mais baixas nas próximas 6 horas.",
    confidence: 92,
    actions: [
      "Acionar o protocolo de resposta a enchentes da Defesa Civil",
      "Evacuar preventivamente as quadras ribeirinhas A, B e C",
      "Abrir a Escola Norte e o Ginásio Esportivo como abrigos",
      "Interditar o tráfego na Avenida Beira-Rio",
    ],
    alertMessage:
      "ALERTA DE ENCHENTE — Distrito Norte. Risco crítico nas próximas 24h. O nível do rio está subindo rapidamente. Moradores das áreas ribeirinhas devem buscar locais mais altos e se dirigir aos abrigos designados (Escola Norte, Ginásio Esportivo). Siga as orientações da Defesa Civil. Emergência: 199.",
  },
  {
    id: "east-valley",
    name: "Vale Leste",
    coords: "12,83°S · 38,44°O",
    population: 31600,
    risk: "High",
    riskType: "Deslizamento",
    riskIcon: "⛰️",
    rainfall: 138,
    temperature: 22,
    humidity: 88,
    satellite:
      "A interferometria InSAR detecta um deslocamento do solo de 4,1 cm na encosta oeste nos últimos 30 dias. As chuvas persistentes saturaram o solo da encosta, e as imagens ópticas mostram redução da cobertura vegetal nos terraços mais expostos.",
    satTags: ["Deslocamento InSAR +4,1cm", "Declividade > 30°", "Perda de vegetação"],
    history: [
      { year: 2021, text: "Ruptura de encosta danificou 22 casas", sev: "Severe" },
      { year: 2018, text: "Pequeno deslizamento na via de acesso", sev: "Moderate" },
    ],
    recommendation:
      "Inspecione a encosta oeste e sinalize as zonas instáveis. Notifique as famílias na encosta e prepare um plano de evacuação escalonado. Instale drenagem temporária para aliviar a pressão do solo e refaça o levantamento do deslocamento do terreno a cada 12 horas.",
    confidence: 85,
    actions: [
      "Vistoriar a encosta oeste em busca de trincas e movimentação",
      "Pré-alertar 140 famílias da encosta",
      "Instalar canais de drenagem temporários",
      "Definir rotas de evacuação e pontos de encontro",
    ],
    alertMessage:
      "ALERTA DE DESLIZAMENTO — Vale Leste. Alto risco na encosta oeste após chuvas contínuas. Moradores da encosta devem ficar atentos a trincas, árvores inclinadas ou água barrenta e estar prontos para evacuar. Comunique sinais de alerta à Defesa Civil. Emergência: 199.",
  },
  {
    id: "green-forest",
    name: "Área Verde Florestal",
    coords: "12,69°S · 38,62°O",
    population: 8900,
    risk: "High",
    riskType: "Queimada",
    riskIcon: "🔥",
    rainfall: 4,
    temperature: 37,
    humidity: 21,
    satellite:
      "Os produtos de anomalia térmica do MODIS e do VIIRS apontam 3 focos de calor ativos na borda da floresta. O índice de secura da vegetação está no decil superior, e a previsão indica rajadas de vento de até 38 km/h em direção ao perímetro residencial.",
    satTags: ["Focos VIIRS ×3", "Índice de secura 0,91", "Vento 38 km/h"],
    history: [
      { year: 2023, text: "Incêndio queimou 320 ha de floresta", sev: "Severe" },
      { year: 2020, text: "Queima controlada fugiu do controle", sev: "High" },
    ],
    recommendation:
      "Envie brigadas de incêndio para a borda norte da floresta e estabeleça aceiros. Alerte as comunidades rurais próximas e restrinja o acesso à zona de vegetação seca. Posicione caminhões-pipa e articule com o órgão ambiental o monitoramento aéreo.",
    confidence: 88,
    actions: [
      "Enviar brigada de incêndio à borda norte da floresta",
      "Abrir aceiros ao redor do perímetro residencial",
      "Restringir o acesso público às trilhas de vegetação seca",
      "Posicionar caminhões-pipa na via de acesso",
    ],
    alertMessage:
      "ALERTA DE QUEIMADA — Área Verde Florestal. Alto risco de incêndio: secura extrema, calor e ventos fortes. Evite qualquer chama, churrasco ou queima. Moradores rurais devem limpar a vegetação ao redor das casas e se preparar para sair se orientado. Comunique fumaça pelo 193.",
  },
  {
    id: "central-urban",
    name: "Zona Urbana Central",
    coords: "12,97°S · 38,50°O",
    population: 126400,
    risk: "Moderate",
    riskType: "Onda de Calor",
    riskIcon: "☀️",
    rainfall: 0,
    temperature: 34,
    humidity: 38,
    satellite:
      "As imagens térmicas do Landsat revelam uma ilha de calor urbana com intensidade de +6,2 °C em relação às áreas verdes do entorno. A previsão indica que a anomalia persistirá por 4 dias consecutivos, concentrada em bairros adensados de concreto e com pouca cobertura arbórea.",
    satTags: ["Ilha de calor +6,2°C", "Persistência de 4 dias", "Baixa arborização"],
    history: [
      { year: 2023, text: "Onda de calor, alta nas internações hospitalares", sev: "Moderate" },
      { year: 2017, text: "Recorde de 41°C, sobrecarga na rede elétrica", sev: "Moderate" },
    ],
    recommendation:
      "Abra pontos públicos de resfriamento climatizados e amplie seus horários. Emita alertas de saúde para idosos e pacientes crônicos e reforce as orientações de hidratação. Articule com as concessionárias a antecipação do pico de demanda de energia nos próximos 4 dias.",
    confidence: 79,
    actions: [
      "Abrir 6 pontos públicos de resfriamento e hidratação",
      "Enviar alerta de saúde aos moradores idosos",
      "Ampliar o horário de funcionamento das unidades de saúde",
      "Articular com a concessionária o pico de demanda",
    ],
    alertMessage:
      "AVISO DE ONDA DE CALOR — Zona Urbana Central. Temperaturas próximas de 34–36°C por 4 dias. Beba água com frequência, evite o sol entre 10h e 16h e cuide dos vizinhos idosos. Pontos de resfriamento gratuitos estão abertos nos locais indicados. Linha de saúde: 192.",
  },
  {
    id: "rural-south",
    name: "Área Rural Sul",
    coords: "13,12°S · 38,39°O",
    population: 14300,
    risk: "Low",
    riskType: "Estável",
    riskIcon: "🌾",
    rainfall: 22,
    temperature: 27,
    humidity: 61,
    satellite:
      "Os índices de vegetação (NDVI) do Sentinel-2 estão dentro da faixa sazonal saudável e a umidade do solo está equilibrada. Nenhuma anomalia térmica ou deslocamento significativo do solo foi detectado. As condições estão estáveis em todo o cinturão agrícola.",
    satTags: ["NDVI saudável", "Umidade do solo equilibrada", "Sem anomalias"],
    history: [
      { year: 2020, text: "Breve período de estiagem, sem danos registrados", sev: "Low" },
    ],
    recommendation:
      "Nenhuma ação imediata necessária. Mantenha o monitoramento de rotina da umidade do solo e das condições das lavouras. Continue a análise semanal por satélite e mantenha os canais de comunicação com os produtores rurais abertos para mudanças no início da safra.",
    confidence: 71,
    actions: [
      "Manter o monitoramento semanal de rotina",
      "Compartilhar atualização das lavouras com os produtores",
      "Manter os canais de comunicação em prontidão",
    ],
    alertMessage:
      "ATUALIZAÇÃO DE STATUS — Área Rural Sul. Condições estáveis com baixo risco. Nenhuma ação necessária no momento. O monitoramento de rotina continua. Os produtores rurais serão notificados de qualquer mudança. Defesa Civil: 199.",
  },
];

/* Histórico de alertas pré-carregado para a tela de relatórios */
const ALERT_HISTORY = [
  { time: "Hoje · 08:12", region: "Distrito Norte", type: "Enchente", level: "Critical", channels: "WhatsApp, SMS, Painel", status: "sent" },
  { time: "Hoje · 07:40", region: "Área Verde Florestal", type: "Queimada", level: "High", channels: "SMS, E-mail", status: "sent" },
  { time: "Ontem · 19:05", region: "Vale Leste", type: "Deslizamento", level: "High", channels: "WhatsApp, Painel", status: "resolved" },
  { time: "Ontem · 14:22", region: "Zona Urbana Central", type: "Onda de Calor", level: "Moderate", channels: "E-mail, Painel", status: "resolved" },
];

const RISK_RANK = { Low: 1, Moderate: 2, High: 3, Critical: 4 };
const RISK_GAUGE = { Low: 28, Moderate: 55, High: 78, Critical: 94 };
const RISK_COLOR = {
  Low: "var(--low)", Moderate: "var(--moderate)",
  High: "var(--high)", Critical: "var(--critical)",
};
const RISK_HEX = { Low: "#22c55e", Moderate: "#eab308", High: "#f97316", Critical: "#ef4444" };

/* Rótulos exibidos (PT-BR) para as chaves internas em inglês */
const RISK_LABEL = { Low: "Baixo", Moderate: "Moderado", High: "Alto", Critical: "Crítico" };
const SEV_LABEL = { Severe: "Severo", High: "Alto", Moderate: "Moderado", Low: "Baixo" };
const STATUS_LABEL = { pending: "Pendente", sent: "Enviado", resolved: "Resolvido" };

/* -----------------------------------------------------------------
   2. ESTADO
   ----------------------------------------------------------------- */
let currentRegionId = REGIONS[0].id;
let activeAlertCount = ALERT_HISTORY.filter((a) => a.status === "sent").length;

const PAGE_META = {
  dashboard: { title: "Painel de Controle", sub: "Monitoramento ao vivo · Região Metropolitana de Riomar" },
  region: { title: "Detalhes da Região", sub: "Análise de satélite, clima e IA" },
  alert: { title: "Gerar Alerta", sub: "Envio de emergência multicanal" },
  reports: { title: "Relatório de Risco", sub: "Resumo · histórico · status da decisão" },
  innovation: { title: "Inovação e Sobre", sub: "Conectando dados espaciais à ação local" },
};

/* -----------------------------------------------------------------
   3. AUXILIARES
   ----------------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const getRegion = (id) => REGIONS.find((r) => r.id === id);
const cls = (risk) => risk.toLowerCase();
const fmt = (n) => n.toLocaleString("pt-BR");

function toast(message) {
  const el = $("#toast");
  el.innerHTML = `<span class="tdot"></span>${message}`;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("show"), 3200);
}

function badge(risk) {
  return `<span class="badge ${cls(risk)}"><span class="bdot"></span>${RISK_LABEL[risk] || risk}</span>`;
}

/* -----------------------------------------------------------------
   4. LOGIN
   ----------------------------------------------------------------- */
$("#login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = $("#login-email").value.trim();
  if (!email) return;
  $("#login").classList.add("hidden");
  $("#app").classList.remove("hidden");
  initApp();
});

$("#logout-btn").addEventListener("click", () => {
  $("#app").classList.add("hidden");
  $("#login").classList.remove("hidden");
  window.scrollTo(0, 0);
});

/* -----------------------------------------------------------------
   5. INICIALIZAÇÃO + NAVEGAÇÃO
   ----------------------------------------------------------------- */
function initApp() {
  setTopbarDate();
  renderKPIs();
  renderMap();
  renderRegionList();
  renderRegionDetail(currentRegionId);
  showView("dashboard");
}

function showView(view) {
  $$(".view").forEach((v) => v.classList.remove("active"));
  const target = $("#view-" + view);
  if (target) target.classList.add("active");

  $$(".nav-item[data-view]").forEach((n) =>
    n.classList.toggle("active", n.dataset.view === view)
  );

  const meta = PAGE_META[view];
  if (meta) {
    $("#page-title").textContent = meta.title;
    $("#page-subtitle").textContent = meta.sub;
  }
  // fecha o menu no mobile
  $("#app").classList.remove("nav-open");
  $(".content").scrollTo?.(0, 0);
  window.scrollTo(0, 0);
}

$$(".nav-item[data-view]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const view = btn.dataset.view;
    if (view === "alert") renderAlertScreen(currentRegionId);
    if (view === "reports") renderReports();
    showView(view);
  })
);

/* Menu mobile */
$("#menu-toggle").addEventListener("click", () => $("#app").classList.toggle("nav-open"));
$("#sidebar-overlay").addEventListener("click", () => $("#app").classList.remove("nav-open"));

/* Atualizar (re-sorteia alguns valores ao vivo para dar realismo) */
$("#refresh-btn").addEventListener("click", () => {
  REGIONS.forEach((r) => {
    if (r.risk !== "Low") r.humidity = Math.min(99, r.humidity + (Math.random() < 0.5 ? -1 : 1));
  });
  renderKPIs();
  setTopbarDate();
  toast("Dados de satélite atualizados");
});

function setTopbarDate() {
  const now = new Date();
  const opts = { weekday: "short", day: "2-digit", month: "short", year: "numeric" };
  const time = now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  $("#topbar-date").innerHTML = `${now.toLocaleDateString("pt-BR", opts)}<br><strong>${time} · local</strong>`;
  if ($("#last-updated")) $("#last-updated").textContent = "Atualizado agora · " + time;
}

/* -----------------------------------------------------------------
   6. PAINEL — Indicadores (KPIs)
   ----------------------------------------------------------------- */
function renderKPIs() {
  const criticalCount = REGIONS.filter((r) => r.risk === "Critical").length;
  const avg = (key) => Math.round(REGIONS.reduce((s, r) => s + r[key], 0) / REGIONS.length);
  const totalRain = REGIONS.reduce((s, r) => s + r.rainfall, 0);
  // índice geral de risco ponderado (0-100)
  const score = Math.round(
    (REGIONS.reduce((s, r) => s + RISK_RANK[r.risk], 0) / (REGIONS.length * 4)) * 100
  );
  const scoreLabel = score >= 80 ? "Crítico" : score >= 60 ? "Elevado" : score >= 40 ? "Moderado" : "Estável";
  const scoreColor = score >= 80 ? RISK_HEX.Critical : score >= 60 ? RISK_HEX.High : score >= 40 ? RISK_HEX.Moderate : RISK_HEX.Low;

  const cards = [
    {
      gauge: true, value: score, label: "Índice Geral de Risco", sub: scoreLabel, color: scoreColor,
    },
    {
      ic: icon("alert"), value: criticalCount, label: "Regiões Críticas",
      delta: `<span class="kpi-delta up">▲ ${criticalCount} exigem ação</span>`,
    },
    {
      ic: icon("bell"), value: activeAlertCount, label: "Alertas Ativos",
      delta: `<span class="kpi-delta flat">envio ao vivo</span>`,
    },
    {
      ic: icon("drop"), value: `${totalRain}<small> mm</small>`, label: "Chuva acumulada (72h)",
      delta: `<span class="kpi-delta up">▲ acima da média</span>`,
    },
    {
      ic: icon("temp"), value: `${avg("temperature")}<small> °C</small>`, label: "Temperatura média",
      delta: `<span class="kpi-delta flat">média da rede</span>`,
    },
    {
      ic: icon("humidity"), value: `${avg("humidity")}<small> %</small>`, label: "Umidade média",
      delta: `<span class="kpi-delta flat">média da rede</span>`,
    },
  ];

  $("#kpi-grid").innerHTML = cards.map((c) => {
    if (c.gauge) {
      return `<div class="kpi">
        <div class="kpi-label">${c.label}</div>
        <div class="gauge">
          <div class="gauge-ring" style="--val:${c.value};--gc:${c.color}"><b>${c.value}</b></div>
          <div>
            <div class="kpi-value" style="font-size:1.2rem;color:${c.color}">${c.sub}</div>
            <div class="kpi-delta flat">de 100</div>
          </div>
        </div>
      </div>`;
    }
    return `<div class="kpi">
      <div class="kpi-top">
        <span class="kpi-label">${c.label}</span>
        <span class="kpi-ic">${c.ic}</span>
      </div>
      <div class="kpi-value">${c.value}</div>
      ${c.delta || ""}
    </div>`;
  }).join("");
}

/* -----------------------------------------------------------------
   7. PAINEL — Mapa simulado da cidade (SVG)
   ----------------------------------------------------------------- */
function renderMap() {
  // Cada zona: pontos do polígono + âncora do rótulo, mapeada para o id da região
  const zones = [
    { id: "north-district", pts: "60,30 300,30 300,150 180,170 60,140", lx: 175, ly: 95 },
    { id: "east-valley", pts: "300,30 540,30 540,180 420,200 300,150", lx: 415, ly: 110 },
    { id: "green-forest", pts: "300,150 420,200 420,330 300,330 220,250", lx: 345, ly: 255 },
    { id: "central-urban", pts: "180,170 300,150 220,250 300,330 130,330 60,230 60,140", lx: 175, ly: 245 },
    { id: "rural-south", pts: "420,200 540,180 540,360 300,360 300,330 420,330", lx: 455, ly: 290 },
  ];

  const polys = zones.map((z) => {
    const r = getRegion(z.id);
    const color = RISK_HEX[r.risk];
    const pin = r.risk === "Critical" || r.risk === "High"
      ? `<circle class="map-pin-pulse" cx="${z.lx}" cy="${z.ly + 14}" r="6" fill="${color}"/>`
      : "";
    return `
      <g class="map-zone" data-region="${z.id}">
        <polygon points="${z.pts}" fill="${color}" fill-opacity="0.32" stroke="${color}" stroke-width="1.6"></polygon>
        <text class="map-label" x="${z.lx}" y="${z.ly}" text-anchor="middle">${r.name}</text>
        ${pin}
      </g>`;
  }).join("");

  // linha estilizada de rio cruzando o norte
  const river = `<path d="M40,60 C150,90 260,40 360,90 460,140 520,110 560,150" fill="none" stroke="#2f6bff" stroke-width="3" stroke-opacity="0.5" stroke-linecap="round" stroke-dasharray="2 7"/>`;

  $("#map-wrap").innerHTML = `
    <svg viewBox="0 0 600 390" role="img" aria-label="Mapa simulado de risco da cidade">
      <defs>
        <radialGradient id="mapglow" cx="50%" cy="0%" r="80%">
          <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.10"/>
          <stop offset="100%" stop-color="#070b16" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="600" height="390" fill="url(#mapglow)"></rect>
      ${river}
      ${polys}
    </svg>`;

  $$(".map-zone").forEach((g) =>
    g.addEventListener("click", () => openRegion(g.dataset.region))
  );
}

/* -----------------------------------------------------------------
   8. PAINEL — Lista de regiões
   ----------------------------------------------------------------- */
function renderRegionList() {
  const sorted = [...REGIONS].sort((a, b) => RISK_RANK[b.risk] - RISK_RANK[a.risk]);
  $("#region-count").textContent = `${REGIONS.length} regiões`;
  $("#region-list").innerHTML = sorted.map((r) => `
    <div class="region-row" data-region="${r.id}">
      <span class="region-flag" style="background:${RISK_HEX[r.risk]}"></span>
      <div class="region-row-main">
        <strong>${r.riskIcon} ${r.name}</strong>
        <span>${r.riskType} · ${fmt(r.population)} moradores</span>
      </div>
      ${badge(r.risk)}
    </div>`).join("");

  $$("#region-list .region-row").forEach((row) =>
    row.addEventListener("click", () => openRegion(row.dataset.region))
  );
}

function openRegion(id) {
  currentRegionId = id;
  renderRegionDetail(id);
  showView("region");
}

/* -----------------------------------------------------------------
   9. DETALHES DA REGIÃO
   ----------------------------------------------------------------- */
function renderRegionDetail(id) {
  const r = getRegion(id);
  const glow = `${RISK_HEX[r.risk]}33`;

  const indicators = [
    { ic: icon("drop"), label: "Chuva (72h)", value: `${r.rainfall}<small> mm</small>`, pct: Math.min(100, r.rainfall / 2), color: "#2f6bff" },
    { ic: icon("temp"), label: "Temperatura", value: `${r.temperature}<small> °C</small>`, pct: Math.min(100, (r.temperature / 45) * 100), color: "#f97316" },
    { ic: icon("humidity"), label: "Umidade", value: `${r.humidity}<small> %</small>`, pct: r.humidity, color: "#22d3ee" },
  ];

  $("#region-detail").innerHTML = `
    <button class="region-back" id="region-back">${icon("back")} Voltar ao painel</button>

    <div class="card region-hero" style="--hero-glow:${glow}">
      <div>
        <span class="eyebrow">Análise da região</span>
        <h2>${r.name}</h2>
        <p class="meta">${r.coords} · ${fmt(r.population)} moradores</p>
        <span class="risk-type-chip">${r.riskIcon} Risco principal: <strong>&nbsp;${r.riskType}</strong></span>
      </div>
      <div style="text-align:right;display:grid;gap:8px;justify-items:end">
        ${badge(r.risk)}
        <div class="gauge-ring" style="--val:${RISK_GAUGE[r.risk]};--gc:${RISK_HEX[r.risk]}"><b>${RISK_GAUGE[r.risk]}</b></div>
        <small style="color:var(--text-dim)">Índice de risco</small>
      </div>
    </div>

    <div class="detail-grid">
      <div class="detail-col">
        <div class="card">
          <div class="card-head"><h3>Indicadores Climáticos</h3><span class="count-pill">ao vivo</span></div>
          <div class="indicators">
            ${indicators.map((i) => `
              <div class="indicator">
                <span class="ind-ic">${i.ic}</span>
                <span class="ind-label">${i.label}</span>
                <span class="ind-value">${i.value}</span>
                <span class="ind-bar"><i style="width:${i.pct}%;background:${i.color}"></i></span>
              </div>`).join("")}
          </div>
        </div>

        <div class="card">
          <div class="card-head"><h3>🛰️ Observação Satelital</h3></div>
          <div class="panel-body">
            <p class="sat-summary">${r.satellite}</p>
            <div class="sat-tags">${r.satTags.map((t) => `<span class="sat-tag">${t}</span>`).join("")}</div>
          </div>
        </div>

        <div class="card">
          <div class="card-head"><h3>Histórico de Ocorrências</h3><span class="count-pill">${r.history.length} registros</span></div>
          <div class="panel-body">
            <div class="history-list">
              ${r.history.map((h) => `
                <div class="history-item">
                  <span class="history-year">${h.year}</span>
                  <p>${h.text}</p>
                  <span class="history-sev" style="color:${sevColor(h.sev)}">${SEV_LABEL[h.sev] || h.sev}</span>
                </div>`).join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="detail-col">
        <div class="card ai-card">
          <div class="ai-head">
            <span class="ai-badge">🧠</span>
            <div><h3>Recomendação da IA</h3><span>Motor de Análise de Risco OrbitAlert · análise automatizada</span></div>
          </div>
          <div class="ai-body">
            <p class="ai-rec">${r.recommendation}</p>
            <div class="ai-confidence">
              <span>Confiança do modelo</span>
              <span class="confbar"><i style="width:${r.confidence}%"></i></span>
              <strong>${r.confidence}%</strong>
            </div>
            <ul class="action-list">
              ${r.actions.map((a) => `<li><span class="tick">${icon("tick")}</span>${a}</li>`).join("")}
            </ul>
            <button class="btn btn-primary btn-block btn-lg" id="goto-alert">
              ${icon("bell")} Gerar alerta para esta região
            </button>
          </div>
        </div>
      </div>
    </div>`;

  $("#region-back").addEventListener("click", () => showView("dashboard"));
  $("#goto-alert").addEventListener("click", () => {
    renderAlertScreen(id);
    showView("alert");
  });
}

function sevColor(sev) {
  return { Severe: RISK_HEX.Critical, High: RISK_HEX.High, Moderate: RISK_HEX.Moderate, Low: RISK_HEX.Low }[sev] || "var(--text-soft)";
}

/* -----------------------------------------------------------------
   10. GERAR ALERTA
   ----------------------------------------------------------------- */
const CHANNELS = [
  { id: "whatsapp", name: "WhatsApp", ic: "💬", desc: "Transmissão aos inscritos", on: true },
  { id: "sms", name: "SMS", ic: "📱", desc: "Difusão celular na área", on: true },
  { id: "email", name: "E-mail", ic: "✉️", desc: "Órgãos e parceiros", on: false },
  { id: "panel", name: "Painel Público", ic: "📺", desc: "Painéis digitais da cidade", on: true },
];

function renderAlertScreen(id) {
  const r = getRegion(id);

  $("#alert-screen").innerHTML = `
    <div class="section-head">
      <div>
        <span class="eyebrow">Envio de emergência</span>
        <h2>Gerar alerta · ${r.name}</h2>
      </div>
      <div class="head-actions">${badge(r.risk)}</div>
    </div>

    <div class="alert-grid" id="alert-grid">
      <div class="card">
        <div class="card-head"><h3>Compor alerta</h3><span class="count-pill">${r.riskIcon} ${r.riskType}</span></div>
        <div class="panel-body">
          <label class="field">
            <span>Nível de risco</span>
            <select id="alert-level">
              ${["Low","Moderate","High","Critical"].map((l) => `<option value="${l}" ${l === r.risk ? "selected" : ""}>${RISK_LABEL[l]}</option>`).join("")}
            </select>
          </label>

          <label class="field">
            <span>Mensagem de alerta (pré-preenchida pela IA)</span>
            <textarea id="alert-text" rows="6">${r.alertMessage}</textarea>
          </label>

          <label class="field">
            <span>Ação recomendada</span>
            <textarea id="alert-action" rows="2">${r.actions[0]}.</textarea>
          </label>

          <div>
            <span class="field" style="display:block"><span>Canais de comunicação</span></span>
            <div class="channel-grid" id="channel-grid">
              ${CHANNELS.map((c) => `
                <label class="channel ${c.on ? "checked" : ""}">
                  <input type="checkbox" value="${c.name}" ${c.on ? "checked" : ""}>
                  <span class="channel-ic">${c.ic}</span>
                  <span><strong>${c.name}</strong><span>${c.desc}</span></span>
                </label>`).join("")}
            </div>
          </div>

          <button class="btn btn-primary btn-block btn-lg" id="send-alert">
            ${icon("send")} Enviar Alerta
          </button>
        </div>
      </div>

      <div class="card preview-card">
        <div class="card-head"><h3>Pré-visualização ao vivo</h3><span class="count-pill">visão do destinatário</span></div>
        <div class="alert-preview">
          <div class="preview-meta">
            ${badge(r.risk)}
            <span class="sat-tag">${r.riskIcon} ${r.riskType}</span>
            <span class="sat-tag">🛰️ OrbitAlert</span>
          </div>
          <div class="preview-bubble" id="preview-bubble">
            <span class="ph">⚠ OrbitAlert · Defesa Civil</span><br><br>
            <span id="preview-text">${r.alertMessage}</span>
          </div>
          <p class="send-summary" id="send-summary"></p>
        </div>
      </div>
    </div>`;

  // sincroniza a pré-visualização ao vivo
  $("#alert-text").addEventListener("input", (e) => $("#preview-text").textContent = e.target.value);

  // estilo do canal selecionado + resumo
  const updateSummary = () => {
    const chosen = $$("#channel-grid input:checked").map((i) => i.value);
    const pop = fmt(r.population);
    $("#send-summary").textContent = chosen.length
      ? `Alcançará aproximadamente ${pop} moradores via ${chosen.join(", ")}.`
      : "Selecione ao menos um canal de envio.";
  };
  $$("#channel-grid .channel").forEach((ch) => {
    const input = $("input", ch);
    input.addEventListener("change", () => {
      ch.classList.toggle("checked", input.checked);
      updateSummary();
    });
  });
  updateSummary();

  $("#send-alert").addEventListener("click", () => sendAlert(r));
}

function sendAlert(r) {
  const level = $("#alert-level").value;
  const channels = $$("#channel-grid input:checked").map((i) => i.value);
  if (!channels.length) {
    toast("Selecione ao menos um canal para enviar");
    return;
  }

  // registra + incrementa contadores
  ALERT_HISTORY.unshift({
    time: "Agora",
    region: r.name,
    type: r.riskType,
    level,
    channels: channels.join(", "),
    status: "sent",
  });
  activeAlertCount += 1;
  renderKPIs();

  // tela de confirmação
  $("#alert-screen").innerHTML = `
    <div class="card alert-confirm">
      <div class="confirm-check">${icon("check-lg")}</div>
      <h3>Alerta enviado com sucesso</h3>
      <p>Um alerta de <strong>${r.riskType.toLowerCase()}</strong> com nível <strong>${(RISK_LABEL[level] || level).toLowerCase()}</strong> para <strong>${r.name}</strong> foi enviado e alcançou aproximadamente <strong>${fmt(r.population)}</strong> moradores.</p>
      <div class="confirm-channels">${channels.map((c) => `<span class="sat-tag">✓ ${c}</span>`).join("")}</div>
      <div class="head-actions" style="margin-top:12px">
        <button class="btn btn-ghost" id="back-region">Voltar à região</button>
        <button class="btn btn-primary" id="goto-report">Ver relatório</button>
      </div>
    </div>`;

  toast(`Alerta enviado para ${channels.length} ${channels.length > 1 ? "canais" : "canal"}`);

  $("#back-region").addEventListener("click", () => { renderRegionDetail(r.id); showView("region"); });
  $("#goto-report").addEventListener("click", () => { renderReports(); showView("reports"); });
}

/* -----------------------------------------------------------------
   11. RELATÓRIOS
   ----------------------------------------------------------------- */
function renderReports() {
  const criticalCount = REGIONS.filter((r) => r.risk === "Critical").length;
  const highPlus = REGIONS.filter((r) => RISK_RANK[r.risk] >= 3).length;
  const peopleAtRisk = REGIONS.filter((r) => RISK_RANK[r.risk] >= 3)
    .reduce((s, r) => s + r.population, 0);

  const today = new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });

  const decisionRows = [...REGIONS]
    .sort((a, b) => RISK_RANK[b.risk] - RISK_RANK[a.risk])
    .map((r) => {
      const status = RISK_RANK[r.risk] >= 3 ? "Ação necessária"
        : r.risk === "Moderate" ? "Monitorar" : "Estável";
      const statusCls = RISK_RANK[r.risk] >= 3 ? "pending" : r.risk === "Moderate" ? "sent" : "resolved";
      return `<tr>
        <td><strong>${r.name}</strong></td>
        <td>${r.riskIcon} ${r.riskType}</td>
        <td>${badge(r.risk)}</td>
        <td>${fmt(r.population)}</td>
        <td>${r.actions[0]}</td>
        <td><span class="status-tag ${statusCls}">${status}</span></td>
      </tr>`;
    }).join("");

  const historyRows = ALERT_HISTORY.map((a) => `
    <tr>
      <td>${a.time}</td>
      <td><strong>${a.region}</strong></td>
      <td>${a.type}</td>
      <td>${badge(a.level)}</td>
      <td>${a.channels}</td>
      <td><span class="status-tag ${a.status}">${STATUS_LABEL[a.status] || a.status}</span></td>
    </tr>`).join("");

  $("#reports-screen").innerHTML = `
    <div class="report-doc-head">
      <h1 style="font-size:1.6rem">OrbitAlert — Relatório Municipal de Risco</h1>
      <p>Região Metropolitana de Riomar · ${today}</p>
    </div>

    <div class="section-head">
      <div>
        <span class="eyebrow">Relatório de decisão</span>
        <h2>Resumo de risco e histórico de alertas</h2>
      </div>
      <div class="report-toolbar">
        <button class="btn btn-ghost" id="export-btn">${icon("download")} Exportar</button>
        <button class="btn btn-primary" id="print-btn">${icon("print")} Imprimir / Salvar em PDF</button>
      </div>
    </div>

    <div class="report-summary-grid">
      <div class="report-stat"><span class="rs-label">Regiões monitoradas</span><span class="rs-value">${REGIONS.length}</span></div>
      <div class="report-stat"><span class="rs-label">Regiões críticas</span><span class="rs-value" style="color:${RISK_HEX.Critical}">${criticalCount}</span></div>
      <div class="report-stat"><span class="rs-label">Regiões de risco alto+</span><span class="rs-value" style="color:${RISK_HEX.High}">${highPlus}</span></div>
      <div class="report-stat"><span class="rs-label">Moradores em risco</span><span class="rs-value">${fmt(peopleAtRisk)}</span></div>
    </div>

    <div class="card" style="margin-bottom:18px">
      <div class="card-head"><h3>Regiões afetadas e ações recomendadas</h3><span class="count-pill">status da decisão</span></div>
      <div class="table-wrap">
        <table class="data">
          <thead><tr><th>Região</th><th>Risco principal</th><th>Nível</th><th>Moradores</th><th>Ação recomendada</th><th>Status</th></tr></thead>
          <tbody>${decisionRows}</tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3>Histórico de Alertas</h3><span class="count-pill">${ALERT_HISTORY.length} alertas</span></div>
      <div class="table-wrap">
        <table class="data">
          <thead><tr><th>Hora</th><th>Região</th><th>Tipo</th><th>Nível</th><th>Canais</th><th>Status</th></tr></thead>
          <tbody>${historyRows}</tbody>
        </table>
      </div>
    </div>`;

  $("#print-btn").addEventListener("click", () => window.print());
  $("#export-btn").addEventListener("click", () => toast("Relatório exportado (simulado). Use Imprimir → Salvar em PDF."));
}

/* -----------------------------------------------------------------
   12. ÍCONES SVG INLINE
   ----------------------------------------------------------------- */
function icon(name) {
  const s = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
  const paths = {
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9z"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    drop: '<path d="M12 2.7S5.5 9.5 5.5 14a6.5 6.5 0 0 0 13 0C18.5 9.5 12 2.7 12 2.7z"/>',
    temp: '<path d="M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"/>',
    humidity: '<path d="M12 2.7S5.5 9.5 5.5 14a6.5 6.5 0 0 0 13 0C18.5 9.5 12 2.7 12 2.7z"/><path d="M9 14a3 3 0 0 0 3 3"/>',
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    tick: '<path d="M20 6 9 17l-5-5"/>',
    send: '<path d="m22 2-7 20-4-9-9-4 20-7z"/><path d="M22 2 11 13"/>',
    "check-lg": '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  };
  if (name === "check-lg") return paths[name];
  return s + (paths[name] || "") + "</svg>";
}
