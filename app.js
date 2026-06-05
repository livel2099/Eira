const STORAGE_KEY = "eira_mvp_state_v1";

const EMOTIONS = [
  { id: "tristeza", label: "Tristeza", icon: "sad" },
  { id: "culpa", label: "Culpa", icon: "cloud" },
  { id: "vacio", label: "Vacío", icon: "circle" },
  { id: "ansiedad", label: "Ansiedad", icon: "storm" },
  { id: "nostalgia", label: "Nostalgia", icon: "star" },
  { id: "alivio", label: "Alivio", icon: "leaf" },
  { id: "calma", label: "En paz", icon: "heart" }
];

const RITUALS = [
  {
    id: "respirar",
    title: "Respirar con el recuerdo",
    minutes: "1 min",
    icon: "lotus",
    text: "Apoyá una mano en el pecho, inhalá suave y nombrá un recuerdo que todavía abriga.",
    steps: ["Apoyá los pies en el piso.", "Inhalá cuatro tiempos y exhalá seis.", "Decí en voz baja: el amor sigue teniendo lugar."]
  },
  {
    id: "linea",
    title: "Una línea para hoy",
    minutes: "2 min",
    icon: "pen",
    text: "Escribí una frase que no pudiste decir o que querés conservar de este día.",
    steps: ["Elegí una frase simple.", "No la corrijas.", "Guardala como recuerdo si te hace bien."]
  },
  {
    id: "objeto",
    title: "Objeto que acompaña",
    minutes: "3 min",
    icon: "box",
    text: "Elegí un objeto pequeño y dale un lugar seguro, visible o íntimo.",
    steps: ["Tomá el objeto con calma.", "Recordá un momento concreto.", "Elegí dónde va a descansar hoy."]
  }
];

const PREMIUM_ITEMS = [
  "Audios terapéuticos",
  "Memorial extendido",
  "Talleres grupales",
  "Sesiones individuales",
  "Álbum familiar compartido",
  "Acompañamiento anticipatorio"
];

const ICONS = {
  home: '<path d="m3 10.5 9-7 9 7"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>',
  memorial: '<rect x="4" y="5" width="16" height="14" rx="3"/><path d="M8 9h8M8 13h3"/><path d="m14 15 1.5-1.5L18 16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  support: '<path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10Z"/>',
  user: '<path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/>',
  heart: '<path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10Z"/>',
  chat: '<path d="M21 12a8 8 0 0 1-8 8H7l-4 3 1.4-5.2A8 8 0 1 1 21 12Z"/>',
  box: '<path d="m3 7 9-4 9 4-9 4-9-4Z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>',
  flower: '<path d="M12 21V10"/><path d="M8 13c-4 0-4-6 0-6 2.5 0 4 3 4 3s-1.5 3-4 3Z"/><path d="M16 13c4 0 4-6 0-6-2.5 0-4 3-4 3s1.5 3 4 3Z"/>',
  lotus: '<path d="M12 19c-4-2-6-5-6-9 3 1 5 4 6 9Z"/><path d="M12 19c4-2 6-5 6-9-3 1-5 4-6 9Z"/><path d="M12 19c-2.5-2.5-2.5-6 0-9 2.5 3 2.5 6 0 9Z"/>',
  image: '<rect x="4" y="5" width="16" height="14" rx="3"/><circle cx="9" cy="10" r="1.4"/><path d="m7 16 3-3 2 2 2-2 3 3"/>',
  video: '<rect x="4" y="6" width="12" height="12" rx="3"/><path d="m16 10 5-3v10l-5-3Z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  pen: '<path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z"/><path d="m14 6 4 4"/>',
  send: '<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>',
  check: '<path d="m20 6-11 11-5-5"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>',
  crown: '<path d="m4 17 1-10 5 5 2-7 2 7 5-5 1 10H4Z"/><path d="M4 21h16"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/><path d="M10 21h4"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  settings: '<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2 3.4-.2-.1a1.8 1.8 0 0 0-2 .1 1.7 1.7 0 0 0-.8 1.6v.2H9.2V22a1.7 1.7 0 0 0-.8-1.6 1.8 1.8 0 0 0-2-.1l-.2.1-2-3.4.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.4-1.1H3v-4h.2a1.7 1.7 0 0 0 1.4-1.1 1.7 1.7 0 0 0-.3-1.9L4.2 7l2-3.4.2.1a1.8 1.8 0 0 0 2-.1A1.7 1.7 0 0 0 9.2 2v-.2h5.6V2a1.7 1.7 0 0 0 .8 1.6 1.8 1.8 0 0 0 2 .1l.2-.1 2 3.4-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.4 1.1h.2v4h-.2a1.7 1.7 0 0 0-1.4 1.1Z"/>',
  sad: '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M8.5 16a5 5 0 0 1 7 0"/>',
  cloud: '<path d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.6A4.5 4.5 0 1 1 17.5 18H7Z"/>',
  circle: '<circle cx="12" cy="12" r="8"/>',
  storm: '<path d="M7 17a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.6A4.5 4.5 0 1 1 17.5 17H7Z"/><path d="m12 12-2 4h4l-2 5"/>',
  leaf: '<path d="M20 4C12 4 6 8 6 15a5 5 0 0 0 5 5c7 0 9-8 9-16Z"/><path d="M6 20c3-6 7-9 14-16"/>',
  calendar: '<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  paw: '<circle cx="8" cy="8" r="2"/><circle cx="16" cy="8" r="2"/><circle cx="7" cy="14" r="2"/><circle cx="17" cy="14" r="2"/><path d="M12 12c3 0 5 4.2 2.5 6.2-1.5 1.2-3.5 1.2-5 0C7 16.2 9 12 12 12Z"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  chart: '<path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 16v-5M12 16V8M16 16v-8"/>'
};

let state = loadState();

function defaultState() {
  return {
    user: null,
    pet: null,
    draftPet: {
      name: "",
      species: "Perro",
      moment: "Acaba de fallecer",
      emotion: "tristeza",
      photo: "",
      bio: "",
      dates: ""
    },
    onboardingStep: 0,
    activeView: "home",
    draftEmotion: "",
    draftMemoryType: "Foto",
    draftMemoryPhoto: "",
    modal: null,
    selectedRitual: null,
    checkins: [],
    memories: [],
    chat: [],
    premium: { items: [], price: "", note: "" },
    survey: null,
    ritualsDone: [],
    events: [],
    toast: ""
  };
}

function demoState() {
  const demo = defaultState();
  demo.user = { email: "laura@demo.eira", name: "Laura", createdAt: new Date().toISOString() };
  demo.pet = {
    name: "Luna",
    species: "Gata",
    moment: "Acaba de fallecer",
    emotion: "nostalgia",
    photo: "",
    dates: "2018 - 2026",
    bio: "Curiosa, compañera y silenciosa. Siempre encontraba el lugar exacto donde hacer hogar.",
    quote: "El amor verdadero deja huellas que el tiempo jamás borra."
  };
  demo.checkins = [
    {
      id: createId(),
      emotion: "tristeza",
      note: "La casa está demasiado quieta a la noche.",
      response: "La quietud puede sentirse enorme cuando una rutina se rompe. No estás exagerando: tu cuerpo también está aprendiendo esta ausencia.",
      createdAt: daysAgo(2)
    },
    {
      id: createId(),
      emotion: "nostalgia",
      note: "Encontré una foto de cuando dormía al sol.",
      response: "Ese recuerdo puede doler y abrigar a la vez. Podés guardarlo como una forma suave de seguir vinculada al amor.",
      createdAt: daysAgo(1)
    }
  ];
  demo.memories = [
    {
      id: createId(),
      type: "Foto",
      title: "Su lugar al sol",
      note: "Se dormía siempre en el mismo cuadradito de luz.",
      photo: "",
      createdAt: daysAgo(1)
    },
    {
      id: createId(),
      type: "Texto",
      title: "La rutina de la mañana",
      note: "Primero café, después ella pidiendo mimos como si fuera una reunión impostergable.",
      photo: "",
      createdAt: daysAgo(0)
    }
  ];
  demo.chat = [
    {
      id: createId(),
      from: "eira",
      text: "Hola, Laura. Estoy acá para acompañarte con Luna, sin apurar nada.",
      createdAt: daysAgo(1)
    },
    {
      id: createId(),
      from: "user",
      text: "Me da culpa no haber hecho más.",
      createdAt: daysAgo(1)
    },
    {
      id: createId(),
      from: "eira",
      text: "La culpa aparece mucho cuando amamos y tuvimos que decidir con información incompleta. Podemos mirar ese pensamiento con cuidado, sin convertirlo en sentencia.",
      createdAt: daysAgo(1)
    }
  ];
  demo.premium = { items: ["Audios terapéuticos", "Talleres grupales"], price: "$6.000 - $9.000", note: "Me interesan ejercicios para la noche." };
  demo.ritualsDone = [{ id: "linea", createdAt: daysAgo(0) }];
  demo.events = [
    { name: "demo_loaded", createdAt: new Date().toISOString() },
    { name: "memorial_created", createdAt: daysAgo(2) },
    { name: "checkin_created", createdAt: daysAgo(1) },
    { name: "premium_interest", createdAt: daysAgo(0) }
  ];
  return demo;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState(), ...JSON.parse(raw) } : defaultState();
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, toast: "" }));
}

function resetState(nextState = defaultState()) {
  state = nextState;
  saveState();
  render();
}

function createId() {
  return Math.random().toString(36).slice(2, 10);
}

function daysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
}

function track(name, detail = {}) {
  state.events.unshift({ name, detail, createdAt: new Date().toISOString() });
  state.events = state.events.slice(0, 80);
}

function h(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.heart}</svg>`;
}

function formatDate(value) {
  return new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "short" }).format(new Date(value));
}

function emotionLabel(id) {
  return EMOTIONS.find((emotion) => emotion.id === id)?.label || id || "Sin registro";
}

function appRoot(content, options = {}) {
  const darkClass = options.dark ? " dark" : "";
  return `
    <div class="screen">
      <div class="demo-stage">
        ${brandPanel()}
        <main class="phone-shell">
          <section class="phone${darkClass}">
            ${content}
          </section>
        </main>
      </div>
    </div>
    ${modalTemplate()}
    ${state.toast ? `<div class="toast">${h(state.toast)}</div>` : ""}
  `;
}

function brandPanel() {
  const metrics = getMetrics();
  return `
    <aside class="brand-panel">
      <div class="brand-content">
        <div class="brand-top">
          <img src="assets/eira-logo-mark.png" alt="" />
          <span>
            <span class="brand-word">eira</span>
            <span class="brand-tag">Donde tu amor sigue acompañado</span>
          </span>
        </div>
        <div class="brand-copy">
          <p class="eyebrow">MVP inicial</p>
          <h1>Vínculos que trascienden.</h1>
          <p>Acompañamiento emocional, memoria y tecnología ética para atravesar el duelo animal con respeto.</p>
          <div class="brand-metrics">
            <div class="brand-metric"><strong>${metrics.checkins}</strong><span>check-ins registrados</span></div>
            <div class="brand-metric"><strong>${metrics.memories}</strong><span>recuerdos preservados</span></div>
            <div class="brand-metric"><strong>${metrics.intent}</strong><span>interés premium</span></div>
          </div>
        </div>
      </div>
    </aside>
  `;
}

function render() {
  if (!state.user) {
    document.getElementById("app").innerHTML = appRoot(renderWelcome(), { dark: true });
    return;
  }

  if (!state.pet) {
    document.getElementById("app").innerHTML = appRoot(renderOnboarding(), { dark: false });
    return;
  }

  document.getElementById("app").innerHTML = appRoot(renderApp(), { dark: false });
}

function renderWelcome() {
  return `
    <div class="phone-scroll no-nav">
      <div class="welcome-logo">
        <img src="assets/eira-logo-mark.png" alt="" />
        <strong>eira</strong>
        <span>Donde tu amor sigue acompañado</span>
      </div>
      <div class="auth-card">
        <form class="form" data-form="auth">
          <div class="field">
            <label for="email">Email</label>
            <input class="input" id="email" name="email" type="email" placeholder="tu@email.com" autocomplete="email" required />
          </div>
          <button class="primary-button" type="submit">${icon("heart")} Continuar con email</button>
          <button class="ghost-button" type="button" data-action="load-demo">${icon("star")} Ver caso demo</button>
        </form>
        <p class="fineprint">Eira no imita ni reemplaza a tu mascota. Acompaña lo que sentís con límites claros y cuidado.</p>
      </div>
      <div class="safety-card" style="margin-top: 16px;">
        <span class="mini-icon">${icon("lock")}</span>
        <div>
          <strong>Espacio privado</strong>
          <p>Esta versión guarda la información sólo en este dispositivo para la presentación del MVP.</p>
        </div>
      </div>
    </div>
  `;
}

function renderOnboarding() {
  const step = state.onboardingStep;
  const draft = state.draftPet;
  const steps = [renderOnboardingPet, renderOnboardingMoment, renderOnboardingEmotion, renderOnboardingValidation];
  return `
    <div class="phone-scroll no-nav">
      <div class="topbar">
        <button class="icon-button" type="button" data-action="logout" aria-label="Salir">${icon("back")}</button>
        <span class="logo-inline"><img src="assets/eira-logo-mark.png" alt="" /> eira</span>
        <span class="icon-button" aria-hidden="true">${icon("heart")}</span>
      </div>
      <div class="progress">
        ${[0, 1, 2, 3].map((item) => `<span class="${item < step ? "done" : item === step ? "active" : ""}"></span>`).join("")}
      </div>
      ${steps[step](draft)}
    </div>
  `;
}

function renderOnboardingPet(draft) {
  return `
    <h1 class="step-title">Empecemos por su nombre.</h1>
    <p class="step-copy">No tenés que ordenar todo ahora. Sólo vamos a crear un primer lugar seguro.</p>
    <form class="form" data-form="onboarding-pet">
      <div class="field">
        <label for="pet-name">¿Cómo se llamaba?</label>
        <input class="input" id="pet-name" name="name" value="${h(draft.name)}" placeholder="Luna, Milo, Roma..." required />
      </div>
      <div class="option-grid">
        ${["Perro", "Gato", "Ave", "Otro"].map((species) => optionButton("species", species, draft.species === species, speciesIcon(species))).join("")}
      </div>
      <div class="pet-preview">
        ${avatar(draft.photo, draft.name)}
        <div class="field">
          <label for="pet-photo">Foto opcional</label>
          <input class="input" id="pet-photo" name="photo" type="file" accept="image/*" />
        </div>
      </div>
      <button class="primary-button" type="submit">Continuar ${icon("heart")}</button>
    </form>
  `;
}

function renderOnboardingMoment(draft) {
  const moments = [
    ["Acaba de fallecer", "Primeras horas o días"],
    ["Enfermedad terminal", "Acompañamiento anticipatorio"],
    ["Eutanasia programada", "Una decisión difícil"],
    ["Duelo de hace tiempo", "Cuando el dolor vuelve"],
    ["No sé cómo me siento", "Empezar sin definir"]
  ];
  return `
    <h1 class="step-title">¿Qué estás atravesando hoy?</h1>
    <p class="step-copy">Eira adapta el primer acompañamiento a tu momento actual.</p>
    <div class="option-grid single">
      ${moments.map(([value, text]) => optionButton("moment", value, draft.moment === value, "calendar", text)).join("")}
    </div>
    <div class="button-row" style="margin-top: 18px;">
      <button class="secondary-button" type="button" data-action="onboarding-prev">${icon("back")} Atrás</button>
      <button class="primary-button" type="button" data-action="onboarding-next">Continuar ${icon("heart")}</button>
    </div>
  `;
}

function renderOnboardingEmotion(draft) {
  return `
    <h1 class="step-title">¿Cómo está tu corazón?</h1>
    <p class="step-copy">Elegí una emoción inicial. Puede cambiar en cualquier momento.</p>
    <div class="option-grid">
      ${EMOTIONS.map((emotion) => optionButton("emotion", emotion.id, draft.emotion === emotion.id, emotion.icon, emotion.label)).join("")}
    </div>
    <div class="button-row" style="margin-top: 18px;">
      <button class="secondary-button" type="button" data-action="onboarding-prev">${icon("back")} Atrás</button>
      <button class="primary-button" type="button" data-action="onboarding-next">Continuar ${icon("heart")}</button>
    </div>
  `;
}

function renderOnboardingValidation() {
  const name = state.draftPet.name || "tu compañero";
  return `
    <div class="validation-card">
      <div>
        <div class="heart-glow">${icon("heart")}</div>
        <h2>Lo que sentís es real.</h2>
        <p>El vínculo con ${h(name)} también merece cuidado. Eira va a acompañarte sin apurar tu duelo y sin convertir el amor en una conversación artificial.</p>
        <div class="button-row">
          <button class="secondary-button" type="button" data-action="onboarding-prev">${icon("back")} Atrás</button>
          <button class="primary-button" type="button" data-action="finish-onboarding">${icon("check")} Entrar a Eira</button>
        </div>
      </div>
    </div>
  `;
}

function optionButton(field, value, selected, iconName, helper = "") {
  const label = field === "emotion" ? emotionLabel(value) : value;
  return `
    <button class="option ${selected ? "is-selected" : ""}" type="button" data-onboard-field="${h(field)}" data-value="${h(value)}">
      <span class="option-icon">${icon(iconName)}</span>
      <span>
        <strong>${h(label)}</strong>
        ${helper && helper !== label ? `<small>${h(helper)}</small>` : ""}
      </span>
    </button>
  `;
}

function speciesIcon(species) {
  if (species === "Ave") return "leaf";
  if (species === "Otro") return "heart";
  return "paw";
}

function renderApp() {
  return `
    <div class="phone-scroll">
      ${topbar()}
      ${renderActiveView()}
    </div>
    ${bottomNav()}
  `;
}

function topbar() {
  return `
    <div class="topbar">
      <button class="icon-button" type="button" data-action="open-actions" aria-label="Abrir acciones">${icon("menu")}</button>
      <span class="logo-inline"><img src="assets/eira-logo-mark.png" alt="" /> eira</span>
      <button class="icon-button" type="button" data-view="profile" aria-label="Perfil">${icon("bell")}</button>
    </div>
  `;
}

function renderActiveView() {
  const views = {
    home: renderHome,
    memorial: renderMemorial,
    support: renderSupport,
    memories: renderMemories,
    profile: renderProfile
  };
  return (views[state.activeView] || renderHome)();
}

function renderHome() {
  const pet = state.pet;
  const lastCheckin = state.checkins[0];
  return `
    <section class="home-hero">
      <div class="home-hero-top">
        <div>
          <h1>Hola, ${h(state.user.name || "estamos acá")}.</h1>
          <p>¿Cómo estás hoy con ${h(pet.name)}?</p>
        </div>
        ${avatar(pet.photo, pet.name, "hero-pet")}
      </div>
      <div class="chip-row">
        <span class="chip">${icon("heart")} ${h(emotionLabel(pet.emotion))}</span>
        <span class="chip">${icon("calendar")} ${h(pet.moment)}</span>
      </div>
    </section>
    <div class="quick-grid">
      ${homeAction("support", "sad", "Check-in diario", "Registrar cómo se siente tu corazón.")}
      ${homeAction("support", "chat", "Hablar con Eira", "Un espacio de contención con límites éticos.")}
      ${homeAction("memories", "box", "Guardar recuerdo", "Fotos, textos o momentos importantes.")}
      ${homeAction("support", "lotus", "Ritual breve", "Un gesto pequeño para atravesar el día.")}
    </div>
    ${lastCheckin ? `
      <div class="response-card">
        <div class="response-head">${icon("heart")} Última respuesta de Eira</div>
        <p>${h(lastCheckin.response)}</p>
      </div>
    ` : ""}
    <h2 class="section-title">Actividad reciente</h2>
    ${renderActivity()}
    <div class="safety-card" style="margin-top: 14px;">
      <span class="mini-icon">${icon("lock")}</span>
      <div>
        <strong>Límites claros</strong>
        <p>Eira no diagnostica, no reemplaza terapia y no simula a tu mascota. Si hay riesgo inmediato, buscá ayuda profesional o emergencias locales.</p>
      </div>
    </div>
  `;
}

function homeAction(view, iconName, title, text) {
  return `
    <button class="card-action" type="button" data-view="${h(view)}">
      <span class="icon-wrap">${icon(iconName)}</span>
      <span>
        <strong>${h(title)}</strong>
        <span>${h(text)}</span>
      </span>
    </button>
  `;
}

function renderActivity() {
  const items = [
    ...state.checkins.map((item) => ({ type: "Check-in", title: emotionLabel(item.emotion), text: item.note || item.response, date: item.createdAt, icon: "sad" })),
    ...state.memories.map((item) => ({ type: item.type, title: item.title, text: item.note, date: item.createdAt, icon: item.type === "Foto" ? "image" : "heart" })),
    ...state.ritualsDone.map((item) => {
      const ritual = RITUALS.find((entry) => entry.id === item.id);
      return { type: "Ritual", title: ritual?.title || "Ritual", text: "Un gesto de cuidado registrado.", date: item.createdAt, icon: ritual?.icon || "lotus" };
    })
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 4);

  if (!items.length) {
    return `<div class="empty">${icon("heart")}Tu recorrido empieza con un check-in o un recuerdo.</div>`;
  }

  return `<div class="timeline">${items.map((item) => `
    <div class="timeline-item">
      <span class="timeline-dot">${icon(item.icon)}</span>
      <div class="timeline-body">
        <strong>${h(item.title)} <small>${h(item.type)} · ${formatDate(item.date)}</small></strong>
        ${item.text ? `<p>${h(item.text)}</p>` : ""}
      </div>
    </div>
  `).join("")}</div>`;
}

function renderMemorial() {
  const pet = state.pet;
  return `
    <section class="memorial-cover">
      <div class="memorial-sky">
        ${avatar(pet.photo, pet.name)}
        <h1>${h(pet.name)}</h1>
        <p>${h(pet.dates || "Siempre en mi corazón")}</p>
        <p>${h(pet.species)} · ${h(pet.moment)}</p>
      </div>
      <div class="memorial-tools">
        <button class="memorial-tool" type="button" data-view="memories">${icon("image")}Galería</button>
        <button class="memorial-tool" type="button" data-action="open-actions">${icon("calendar")}Historia</button>
        <button class="memorial-tool" type="button" data-view="support">${icon("heart")}Apoyo</button>
        <button class="memorial-tool" type="button" data-view="memories">${icon("pen")}Carta</button>
      </div>
    </section>
    <div class="quote">“${h(pet.quote || "El amor verdadero deja huellas que el tiempo jamás borra.")}”</div>
    <h2 class="section-title">Sobre ${h(pet.name)}</h2>
    <form class="form card" data-form="memorial">
      <div class="field">
        <label for="pet-dates">Fechas o etapa</label>
        <input class="input" id="pet-dates" name="dates" value="${h(pet.dates)}" placeholder="2012 - 2026" />
      </div>
      <div class="field">
        <label for="pet-bio">Personalidad y recuerdos favoritos</label>
        <textarea class="textarea" id="pet-bio" name="bio" placeholder="Era curioso, tierno, compañero...">${h(pet.bio)}</textarea>
      </div>
      <div class="field">
        <label for="pet-quote">Frase memorial</label>
        <input class="input" id="pet-quote" name="quote" value="${h(pet.quote)}" placeholder="Siempre en mi corazón" />
      </div>
      <button class="primary-button" type="submit">${icon("check")} Guardar memorial</button>
    </form>
    <h2 class="section-title">Momentos guardados</h2>
    ${renderMemoryList(3)}
  `;
}

function renderSupport() {
  const last = state.checkins[0];
  return `
    <section class="card">
      <h2>Check-in emocional</h2>
      <p>Elegí una emoción y, si querés, dejá una nota breve.</p>
      ${checkinForm()}
      ${last ? `<div class="response-card"><div class="response-head">${icon("heart")} Eira responde</div><p>${h(last.response)}</p></div>` : ""}
    </section>
    <h2 class="section-title">Hablar con Eira</h2>
    ${chatTemplate()}
    <h2 class="section-title">Rituales breves</h2>
    ${ritualList()}
  `;
}

function checkinForm() {
  return `
    <form class="form" data-form="checkin" style="margin-top: 14px;">
      <div class="emotion-row">
        ${EMOTIONS.map((emotion) => `
          <button class="chip ${state.draftEmotion === emotion.id ? "is-selected" : ""}" type="button" data-action="select-emotion" data-value="${h(emotion.id)}">
            ${icon(emotion.icon)} ${h(emotion.label)}
          </button>
        `).join("")}
      </div>
      <div class="field">
        <label for="checkin-note">Nota opcional</label>
        <textarea class="textarea" id="checkin-note" name="note" placeholder="¿Querés contar algo de lo que sentís?"></textarea>
      </div>
      <button class="primary-button" type="submit">${icon("heart")} Guardar check-in</button>
    </form>
  `;
}

function chatTemplate() {
  const messages = state.chat.length ? state.chat : [{
    from: "eira",
    text: `Hola. Estoy acá para escucharte y acompañarte con ${state.pet.name}.`,
    createdAt: new Date().toISOString()
  }];
  return `
    <section class="chat">
      <div class="chat-list">
        ${messages.slice(-8).map((message) => `<div class="bubble ${message.from === "user" ? "user" : "eira"}">${h(message.text)}</div>`).join("")}
      </div>
      <form class="chat-form" data-form="chat">
        <input class="input" name="message" placeholder="Escribí tu mensaje..." required />
        <button class="primary-button" type="submit" aria-label="Enviar">${icon("send")}</button>
      </form>
      <p class="fineprint">Si sentís que podés hacerte daño o estás en riesgo, contactá a emergencias locales o a una persona de confianza ahora.</p>
    </section>
  `;
}

function ritualList() {
  return `<div class="ritual-list">${RITUALS.map((ritual) => {
    const done = state.ritualsDone.some((item) => item.id === ritual.id && isToday(item.createdAt));
    return `
      <button class="ritual-card" type="button" data-action="open-ritual" data-ritual="${h(ritual.id)}">
        <span class="mini-icon">${icon(ritual.icon)}</span>
        <span>
          <h3>${h(ritual.title)}</h3>
          <p>${h(ritual.minutes)} · ${h(ritual.text)}</p>
        </span>
        ${done ? `<span class="status-pill">Hecho</span>` : icon("back")}
      </button>
    `;
  }).join("")}</div>`;
}

function renderMemories() {
  return `
    <section class="card">
      <h2>Guardar recuerdo</h2>
      <p>Conservá los momentos que siempre querés poder volver a encontrar.</p>
      <form class="form" data-form="memory" style="margin-top: 14px;">
        <div class="memory-type-grid">
          ${["Foto", "Video", "Audio", "Texto", "Dibujo", "Objeto"].map((type) => `
            <button class="memory-type ${state.draftMemoryType === type ? "is-selected" : ""}" type="button" data-action="select-memory-type" data-value="${h(type)}">
              ${icon(memoryIcon(type))}<span>${h(type)}</span>
            </button>
          `).join("")}
        </div>
        <div class="field">
          <label for="memory-title">Título</label>
          <input class="input" id="memory-title" name="title" placeholder="Su lugar al sol" required />
        </div>
        <div class="field">
          <label for="memory-note">Contexto emocional</label>
          <textarea class="textarea" id="memory-note" name="note" placeholder="¿Por qué este momento era importante?"></textarea>
        </div>
        <div class="field">
          <label for="memory-photo">Foto opcional</label>
          <input class="input" id="memory-photo" name="photo" type="file" accept="image/*" />
        </div>
        <button class="primary-button" type="submit">${icon("box")} Guardar recuerdo</button>
      </form>
    </section>
    <h2 class="section-title">Caja de recuerdos</h2>
    ${renderMemoryList()}
  `;
}

function memoryIcon(type) {
  const icons = { Foto: "image", Video: "video", Audio: "mic", Texto: "pen", Dibujo: "flower", Objeto: "box" };
  return icons[type] || "heart";
}

function renderMemoryList(limit = null) {
  const memories = limit ? state.memories.slice(0, limit) : state.memories;
  if (!memories.length) {
    return `<div class="empty">${icon("box")}Todavía no hay recuerdos guardados.</div>`;
  }
  return `<div class="memory-grid">${memories.map((memory) => `
    <article class="memory-card">
      ${memory.photo ? `<img src="${h(memory.photo)}" alt="" />` : `<div class="memorial-sky" style="min-height:118px;padding:14px;">${icon(memoryIcon(memory.type))}</div>`}
      <div class="memory-card-body">
        <strong>${h(memory.title)}</strong>
        <p>${h(memory.type)} · ${formatDate(memory.createdAt)}</p>
        ${memory.note ? `<p>${h(memory.note)}</p>` : ""}
      </div>
    </article>
  `).join("")}</div>`;
}

function renderProfile() {
  const metrics = getMetrics();
  const premium = state.premium || { items: [], price: "", note: "" };
  return `
    <section class="card">
      <h2>Perfil de validación</h2>
      <p>${h(state.user.email)} · ${h(state.pet.name)}</p>
      <div class="metrics-grid" style="margin-top: 14px;">
        <div class="metric-card"><strong>${metrics.activation}</strong><span>memorial creado</span></div>
        <div class="metric-card"><strong>${metrics.checkins}</strong><span>check-ins</span></div>
        <div class="metric-card"><strong>${metrics.memories}</strong><span>recuerdos</span></div>
        <div class="metric-card"><strong>${metrics.intent}</strong><span>interés premium</span></div>
      </div>
    </section>
    <h2 class="section-title">Interés premium</h2>
    <form class="form card" data-form="premium">
      <div class="option-grid single">
        ${PREMIUM_ITEMS.map((item) => `
          <label class="option">
            <input type="checkbox" name="premium" value="${h(item)}" ${premium.items.includes(item) ? "checked" : ""} />
            <span class="option-icon">${icon("star")}</span>
            <span><strong>${h(item)}</strong></span>
          </label>
        `).join("")}
      </div>
      <div class="field">
        <label>Rango mensual posible</label>
        <div class="price-grid">
          ${["$3.000 - $5.000", "$6.000 - $9.000", "$10.000+"].map((price) => `
            <button class="price-option ${premium.price === price ? "is-selected" : ""}" type="button" data-action="select-price" data-value="${h(price)}">
              <strong>${h(price)}</strong><small>ARS</small>
            </button>
          `).join("")}
        </div>
      </div>
      <div class="field">
        <label for="premium-note">Qué sumarías</label>
        <textarea class="textarea" id="premium-note" name="note" placeholder="Audios, talleres, sesiones, álbum familiar...">${h(premium.note)}</textarea>
      </div>
      <button class="primary-button" type="submit">${icon("crown")} Guardar interés</button>
    </form>
    <h2 class="section-title">Encuesta post-uso</h2>
    <form class="form card" data-form="survey">
      <div class="field">
        <label for="felt">¿Te sentiste acompañado/a? 1 a 5</label>
        <select class="select" id="felt" name="felt">
          ${[5, 4, 3, 2, 1].map((score) => `<option value="${score}" ${state.survey?.felt == score ? "selected" : ""}>${score}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label for="useful">Lo más útil</label>
        <select class="select" id="useful" name="useful">
          ${["Memorial", "Check-in", "IA", "Ritual", "Recuerdos"].map((item) => `<option ${state.survey?.useful === item ? "selected" : ""}>${h(item)}</option>`).join("")}
        </select>
      </div>
      <button class="secondary-button" type="submit">${icon("check")} Guardar encuesta</button>
    </form>
    <div class="button-row" style="margin-top: 14px;">
      <button class="secondary-button" type="button" data-action="load-demo">${icon("star")} Restaurar demo</button>
      <button class="text-button" type="button" data-action="logout">${icon("back")} Salir</button>
    </div>
  `;
}

function getMetrics() {
  return {
    activation: state.pet ? "Sí" : "No",
    checkins: state.checkins?.length || 0,
    memories: state.memories?.length || 0,
    intent: state.premium?.items?.length ? "Sí" : "No"
  };
}

function bottomNav() {
  const items = [
    ["home", "home", "Inicio"],
    ["memorial", "memorial", "Memorial"],
    ["add", "plus", ""],
    ["support", "support", "Apoyo"],
    ["profile", "user", "Perfil"]
  ];
  return `
    <nav class="bottom-nav" aria-label="Navegación principal">
      ${items.map(([view, iconName, label]) => {
        if (view === "add") {
          return `<button class="nav-button add" type="button" data-action="open-actions" aria-label="Agregar">${spanIcon(iconName)}<span>${label}</span></button>`;
        }
        return `<button class="nav-button ${state.activeView === view ? "is-active" : ""}" type="button" data-view="${view}">${spanIcon(iconName)}<span>${label}</span></button>`;
      }).join("")}
    </nav>
  `;
}

function spanIcon(iconName) {
  return `<span>${icon(iconName)}</span>`;
}

function avatar(photo, name, extraClass = "") {
  return `
    <div class="avatar ${extraClass}">
      ${photo ? `<img src="${h(photo)}" alt="${h(name || "Mascota")}" />` : icon("paw")}
    </div>
  `;
}

function modalTemplate() {
  if (!state.modal) return "";

  if (state.modal === "actions") {
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <section class="modal" role="dialog" aria-modal="true">
          <div class="modal-head">
            <h2>¿Qué necesitás ahora?</h2>
            <button class="icon-button" type="button" data-action="close-modal" aria-label="Cerrar">${icon("close")}</button>
          </div>
          <div class="option-grid single">
            <button class="option" type="button" data-action="go-support">${iconWrap("sad")}<span><strong>Hacer check-in</strong><small>Nombrar lo que aparece hoy.</small></span></button>
            <button class="option" type="button" data-action="go-memories">${iconWrap("box")}<span><strong>Guardar recuerdo</strong><small>Preservar una foto, texto o momento.</small></span></button>
            <button class="option" type="button" data-action="open-ritual" data-ritual="respirar">${iconWrap("lotus")}<span><strong>Ritual de 1 minuto</strong><small>Respirar y bajar intensidad.</small></span></button>
          </div>
        </section>
      </div>
    `;
  }

  if (state.modal === "ritual") {
    const ritual = RITUALS.find((item) => item.id === state.selectedRitual) || RITUALS[0];
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <section class="modal" role="dialog" aria-modal="true">
          <div class="modal-head">
            <h2>${h(ritual.title)}</h2>
            <button class="icon-button" type="button" data-action="close-modal" aria-label="Cerrar">${icon("close")}</button>
          </div>
          <div class="validation-card" style="min-height: auto;">
            <div class="heart-glow">${icon(ritual.icon)}</div>
            <p style="margin-top:18px;">${h(ritual.text)}</p>
          </div>
          <div class="timeline" style="margin-top: 14px;">
            ${ritual.steps.map((step, index) => `
              <div class="timeline-item">
                <span class="timeline-dot">${index + 1}</span>
                <div class="timeline-body"><strong>${h(step)}</strong></div>
              </div>
            `).join("")}
          </div>
          <button class="primary-button" type="button" data-action="complete-ritual" data-ritual="${h(ritual.id)}" style="width: 100%; margin-top: 16px;">${icon("check")} Registrar ritual</button>
        </section>
      </div>
    `;
  }

  return "";
}

function iconWrap(name) {
  return `<span class="option-icon">${icon(name)}</span>`;
}

function isToday(value) {
  const date = new Date(value);
  const now = new Date();
  return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth() && date.getDate() === now.getDate();
}

function setToast(message) {
  state.toast = message;
  render();
  window.setTimeout(() => {
    state.toast = "";
    render();
  }, 2200);
}

function finishOnboarding() {
  const draft = state.draftPet;
  state.pet = {
    name: draft.name || "Mi compañero",
    species: draft.species || "Mascota",
    moment: draft.moment || "No sé cómo me siento",
    emotion: draft.emotion || "tristeza",
    photo: draft.photo || "",
    dates: draft.dates || "",
    bio: draft.bio || "",
    quote: "Siempre en mi corazón"
  };
  state.chat = [
    {
      id: createId(),
      from: "eira",
      text: `Hola. Estoy acá para acompañarte con ${state.pet.name}, paso a paso y sin apurar nada.`,
      createdAt: new Date().toISOString()
    }
  ];
  state.activeView = "home";
  state.onboardingStep = 0;
  track("memorial_created");
  saveState();
  setToast("Memorial creado.");
  render();
}

function generateSupportResponse(emotion, note = "") {
  const petName = state.pet?.name || "tu compañero";
  const text = `${emotion} ${note}`.toLowerCase();
  if (text.includes("culpa") || emotion === "culpa") {
    return `La culpa aparece mucho cuando amamos a ${petName} y repasamos todo buscando otra salida. Hoy no hace falta juzgarte: podemos mirar un pensamiento a la vez.`;
  }
  if (text.includes("vac") || emotion === "vacio") {
    return `El vacío también es una forma en que el vínculo se hace notar. Probá elegir una rutina mínima para hoy, algo pequeño que cuide tu cuerpo mientras el corazón se acomoda.`;
  }
  if (text.includes("ans") || emotion === "ansiedad") {
    return `La ansiedad intenta resolver una ausencia que no tiene solución rápida. Volvé a una respiración lenta y nombrá tres cosas que sí están presentes en esta habitación.`;
  }
  if (text.includes("extra") || text.includes("nost") || emotion === "nostalgia") {
    return `Extrañar a ${petName} no significa retroceder. Puede ser una manera amorosa de recordar que ese vínculo tuvo un lugar real en tu vida.`;
  }
  if (text.includes("enojo")) {
    return `El enojo puede aparecer cuando algo se siente injusto o demasiado pronto. Tiene permiso de estar, sin decidir por vos qué hacer con el resto del día.`;
  }
  if (emotion === "alivio" || emotion === "calma") {
    return `Que aparezca un poco de calma no cancela el amor por ${petName}. A veces el duelo también necesita pequeñas pausas para poder seguir.`;
  }
  return `Lo que sentís tiene sentido. Podés quedarte con una sola cosa por ahora: no tenés que atravesar este momento en soledad.`;
}

function generateChatResponse(message) {
  const lower = message.toLowerCase();
  const petName = state.pet?.name || "tu compañero";
  if (lower.includes("imita") || lower.includes("hablar como") || lower.includes("responde como")) {
    return `No voy a simular a ${petName}. Sí puedo ayudarte a escribirle una carta, ordenar un recuerdo o sostener lo que aparece al extrañar.`;
  }
  if (lower.includes("culpa")) {
    return `La culpa suele sonar muy convincente en el duelo. Podemos separar responsabilidad, amor y decisiones tomadas con lo que sabías en ese momento. ¿Qué frase de culpa aparece más fuerte?`;
  }
  if (lower.includes("dormir") || lower.includes("noche")) {
    return `La noche amplifica la ausencia. Probá un ritual muy corto: agua, respiración lenta y una frase para cerrar el día con ${petName} sin pelearte con el recuerdo.`;
  }
  if (lower.includes("foto") || lower.includes("recuerdo")) {
    return `Guardar ese recuerdo puede ayudar a que no quede suelto doliendo en cualquier momento. Si querés, podés ponerle un título y una frase simple.`;
  }
  if (lower.includes("no puedo") || lower.includes("destru")) {
    return `Siento que este momento pesa muchísimo. Quedémonos con algo pequeño y seguro: inhalar, exhalar, apoyar los pies y avisarle a alguien de confianza si necesitás compañía real.`;
  }
  return `Te leo. Lo que traés merece cuidado, no frases vacías. ¿Querés que lo miremos como recuerdo, como culpa, como vacío o como algo que todavía no tiene nombre?`;
}

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    state.activeView = viewButton.dataset.view;
    state.modal = null;
    saveState();
    render();
    return;
  }

  const onboardButton = event.target.closest("[data-onboard-field]");
  if (onboardButton) {
    const { onboardField, value } = onboardButton.dataset;
    state.draftPet[onboardField] = value;
    saveState();
    render();
    return;
  }

  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;
  if (actionButton.classList.contains("modal-backdrop") && event.target.closest(".modal")) return;

  const action = actionButton.dataset.action;
  if (action === "load-demo") {
    resetState(demoState());
    setToast("Caso demo cargado.");
  }
  if (action === "logout") {
    resetState(defaultState());
  }
  if (action === "onboarding-next") {
    state.onboardingStep = Math.min(3, state.onboardingStep + 1);
    saveState();
    render();
  }
  if (action === "onboarding-prev") {
    state.onboardingStep = Math.max(0, state.onboardingStep - 1);
    saveState();
    render();
  }
  if (action === "finish-onboarding") {
    finishOnboarding();
  }
  if (action === "open-actions") {
    state.modal = "actions";
    render();
  }
  if (action === "close-modal") {
    state.modal = null;
    saveState();
    render();
  }
  if (action === "go-support") {
    state.activeView = "support";
    state.modal = null;
    saveState();
    render();
  }
  if (action === "go-memories") {
    state.activeView = "memories";
    state.modal = null;
    saveState();
    render();
  }
  if (action === "select-emotion") {
    state.draftEmotion = actionButton.dataset.value;
    render();
  }
  if (action === "select-memory-type") {
    state.draftMemoryType = actionButton.dataset.value;
    render();
  }
  if (action === "select-price") {
    state.premium.price = actionButton.dataset.value;
    saveState();
    render();
  }
  if (action === "open-ritual") {
    state.selectedRitual = actionButton.dataset.ritual || "respirar";
    state.modal = "ritual";
    render();
  }
  if (action === "complete-ritual") {
    state.ritualsDone.unshift({ id: actionButton.dataset.ritual, createdAt: new Date().toISOString() });
    state.modal = null;
    track("ritual_completed", { ritual: actionButton.dataset.ritual });
    saveState();
    setToast("Ritual registrado.");
    render();
  }
});

document.addEventListener("submit", (event) => {
  const form = event.target.closest("[data-form]");
  if (!form) return;
  event.preventDefault();
  const data = new FormData(form);
  const name = form.dataset.form;

  if (name === "auth") {
    const email = String(data.get("email") || "").trim();
    state.user = { email, name: email.split("@")[0] || "Eira", createdAt: new Date().toISOString() };
    track("signup_started");
    saveState();
    render();
  }

  if (name === "onboarding-pet") {
    state.draftPet.name = String(data.get("name") || "").trim();
    state.onboardingStep = 1;
    saveState();
    render();
  }

  if (name === "memorial") {
    state.pet.dates = String(data.get("dates") || "").trim();
    state.pet.bio = String(data.get("bio") || "").trim();
    state.pet.quote = String(data.get("quote") || "").trim();
    track("memorial_updated");
    saveState();
    setToast("Memorial guardado.");
    render();
  }

  if (name === "checkin") {
    const emotion = state.draftEmotion || state.pet.emotion || "tristeza";
    const note = String(data.get("note") || "").trim();
    const response = generateSupportResponse(emotion, note);
    state.checkins.unshift({ id: createId(), emotion, note, response, createdAt: new Date().toISOString() });
    state.pet.emotion = emotion;
    state.draftEmotion = "";
    track("checkin_created", { emotion });
    saveState();
    setToast("Check-in guardado.");
    render();
  }

  if (name === "chat") {
    const message = String(data.get("message") || "").trim();
    if (!message) return;
    state.chat.push({ id: createId(), from: "user", text: message, createdAt: new Date().toISOString() });
    state.chat.push({ id: createId(), from: "eira", text: generateChatResponse(message), createdAt: new Date().toISOString() });
    state.chat = state.chat.slice(-30);
    track("chat_message_sent");
    saveState();
    render();
  }

  if (name === "memory") {
    const title = String(data.get("title") || "").trim();
    const note = String(data.get("note") || "").trim();
    state.memories.unshift({
      id: createId(),
      type: state.draftMemoryType || "Texto",
      title,
      note,
      photo: state.draftMemoryPhoto || "",
      createdAt: new Date().toISOString()
    });
    state.draftMemoryPhoto = "";
    track("memory_created", { type: state.draftMemoryType });
    saveState();
    setToast("Recuerdo guardado.");
    render();
  }

  if (name === "premium") {
    state.premium.items = Array.from(form.querySelectorAll('input[name="premium"]:checked')).map((input) => input.value);
    state.premium.note = String(data.get("note") || "").trim();
    track("premium_interest", { items: state.premium.items });
    saveState();
    setToast("Interés guardado.");
    render();
  }

  if (name === "survey") {
    state.survey = {
      felt: String(data.get("felt") || "5"),
      useful: String(data.get("useful") || "Memorial"),
      createdAt: new Date().toISOString()
    };
    track("survey_completed", state.survey);
    saveState();
    setToast("Encuesta guardada.");
    render();
  }
});

document.addEventListener("change", async (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || target.type !== "file" || !target.files?.[0]) return;
  const dataUrl = await readFile(target.files[0]);
  if (target.id === "pet-photo") {
    state.draftPet.photo = dataUrl;
    saveState();
    render();
  }
  if (target.id === "memory-photo") {
    state.draftMemoryPhoto = dataUrl;
    setToast("Foto lista para guardar.");
    render();
  }
});

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

render();
