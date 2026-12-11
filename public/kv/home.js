// Kuchnia Vikinga — strona główna (render + interakcje)
import { user, promo, stories, goals, packages, dishes, posts, trust, plannedDayPoll, weightGoal, dishMacros, scheduledDays } from "./data.js";

const fmt = (n) => n.toFixed(2);
const fmtInt = (n) => n.toLocaleString("pl-PL");

const ICONS = {
  pin: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
  chevron: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>',
  bag: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  piggy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 11c0-3.5-3.1-6-7-6-2.8 0-5.2 1.3-6.3 3.3L3 9v4l2.2.7C6.1 15.6 7.8 17 10 17.6V20h3v-2h2v2h3v-3.2c1.2-1.1 2-2.7 2-4.8h1.5v-2H19z"/><circle cx="15.5" cy="10" r="1" fill="currentColor" stroke="none"/></svg>',
  bell: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7-4.4-9.2-8.6C1.2 8.2 3 4.5 6.6 4.5c2.1 0 3.6 1.2 5.4 3.2 1.8-2 3.3-3.2 5.4-3.2 3.6 0 5.4 3.7 3.8 6.9C19 15.6 12 20 12 20z"/></svg>',
  comment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/></svg>',
  people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5a5 5 0 0 1 5.5 5"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="10" r="3.2"/><path d="M6.5 18.5a6.5 6.5 0 0 1 11 0" stroke-linecap="round"/></svg>',
  plus: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
};

// Food doodles (line-art) for the gold promo banner — AGENTS.md 6.1 pkt 5
const DOODLES = `
<svg class="kv-hero-promo__doodles" viewBox="0 0 340 200" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(18 20)"><circle cx="14" cy="14" r="12"/><path d="M14 2v24M2 14h24"/></g>
  <g transform="translate(250 14)"><path d="M4 26c0-12 8-22 18-22 0 12-8 22-18 22z"/><path d="M4 26 18 10"/></g>
  <g transform="translate(140 150)"><path d="M2 12h30l-3 12H5z"/><path d="M8 12c0-6 4-10 9-10s9 4 9 10"/></g>
  <g transform="translate(296 120)"><circle cx="10" cy="10" r="8"/><circle cx="10" cy="10" r="3"/></g>
  <g transform="translate(40 150)"><path d="M2 2c8 0 14 6 14 14S10 30 2 30"/><path d="M8 8l6-6M10 14l8-4"/></g>
  <g transform="translate(200 70)"><path d="M10 2v28M4 6c0 6 12 6 12 0"/></g>
  <g transform="translate(96 76)"><ellipse cx="14" cy="10" rx="12" ry="7"/><path d="M6 14l-2 10M22 14l2 10"/></g>
</svg>`;

function media(src, emoji, cls = "") {
  return `<div class="kv-media ${cls}">
    <span class="kv-media__emoji" aria-hidden="true">${emoji || ""}</span>
    <img src="${src}" alt="" loading="lazy" onerror="this.remove()" />
  </div>`;
}

function avatarColors(i) {
  return ["#e879a0", "#38bdf8", "#22c55e", "#f97316", "#a78bfa"][i % 5];
}

/* ---------- Sections ---------- */

function headerHTML() {
  return `
  <header class="kv-home-header">
    <div>
      <h1 class="kv-home-header__hello">Cześć, <span>${user.firstName}</span> 👋</h1>
      <button class="kv-city" data-action="city">${ICONS.pin}${user.city}${ICONS.chevron}</button>
    </div>
    <div class="kv-header-actions">
      <button class="kv-piggy-pill" aria-label="Skarbonka" data-action="piggy">${ICONS.piggy}<span>${user.piggyPoints} pkt</span></button>
      <button class="kv-profile-btn" aria-label="Profil" data-action="open-profile">${user.initials}</button>
    </div>
  </header>`;
}

const DAYS_STORAGE_KEY = "kv_diet_days_v1";
let selectedStoryDayId = scheduledDays[0].id;
let activeBrandStoryId = null;

function getSelectedDay() {
  return scheduledDays.find((d) => d.id === selectedStoryDayId) || scheduledDays[0];
}

function loadAllDayChoices() {
  try {
    const raw = JSON.parse(localStorage.getItem(DAYS_STORAGE_KEY) || "null");
    if (raw && typeof raw === "object") return raw;
    const legacy = JSON.parse(localStorage.getItem(plannedDayPoll.storageKey) || "{}");
    return Object.keys(legacy).length ? { [scheduledDays[0].id]: legacy } : {};
  } catch {
    return {};
  }
}

function loadPollChoices(dayId = selectedStoryDayId) {
  const all = loadAllDayChoices();
  return all[dayId] || {};
}

function savePollChoices(choices, dayId = selectedStoryDayId) {
  try {
    const all = loadAllDayChoices();
    all[dayId] = choices;
    localStorage.setItem(DAYS_STORAGE_KEY, JSON.stringify(all));
  } catch { /* ignore storage errors */ }
}

function dayPillsHTML(mealId, dishId) {
  const all = loadAllDayChoices();
  return `<div class="kv-story-days" role="listbox" aria-label="Wybierz dzień diety">
    ${scheduledDays.map((d) => {
      const dayChoices = all[d.id] || {};
      const hasDish = dishId ? dayChoices[mealId] === dishId : Boolean(dayChoices[mealId]);
      const isActive = d.id === selectedStoryDayId;
      return `<button class="kv-story-day ${isActive ? "is-active" : ""}" data-story-day="${d.id}">
        <span>${d.short}</span>${hasDish ? '<span class="kv-story-day__check">✓</span>' : ""}
      </button>`;
    }).join("")}
  </div>`;
}

function getPollProgress() {
  const choices = loadPollChoices();
  const total = plannedDayPoll.meals.length;
  const done = plannedDayPoll.meals.filter((m) => Boolean(choices[m.id])).length;
  return { choices, done, total };
}

function storiesHTML() {
  const { done, total } = getPollProgress();
  const isComplete = done === total;
  return `
  <div class="kv-section" style="margin-top:12px;">
    <div class="kv-hscroll kv-story-strip">
      ${stories.map((s) => {
        const isPoll = s.type === "poll";
        const cls = isPoll && isComplete ? "is-complete" : "";
        let badge = "";
        if (isPoll) {
          badge = `<span class="kv-story__badge">${isComplete ? `✓ ${done}/${total}` : `${done}/${total}`}</span>`;
        } else if (s.badge) {
          badge = `<span class="kv-story__badge kv-story__badge--dark">${s.badge}</span>`;
        }
        return `
        <button class="kv-story ${cls}" data-story="${s.id}">
          <span class="kv-story__ring">
            <span class="kv-story__inner" style="background:${s.bg || "linear-gradient(135deg,#ffd34d,#f5b800)"}">
              ${s.text ? s.text : `<img src="${s.img}" alt="" onerror="this.remove()" />`}
            </span>
            ${badge}
          </span>
          <span class="kv-story__label">${s.label}</span>
        </button>`;
      }).join("")}
    </div>
  </div>`;
}

function heroHTML() {
  return `
  <section class="kv-hero-promo" aria-label="Promocja">
    ${DOODLES}
    <div class="kv-hero-promo__content">
      <span class="kv-hero-promo__eyebrow">Tylko dziś</span>
      <h2 class="kv-hero-promo__title">-${promo.discount}%<small>na pierwsze zamówienie</small></h2>
      <div class="kv-hero-promo__timer" aria-live="polite">
        <span>Kończy się za</span>
        <b data-timer="h">00</b>:<b data-timer="m">00</b>:<b data-timer="s">00</b>
      </div>
      <div class="kv-hero-promo__actions">
        <button class="kv-btn-white" data-action="claim">Odbierz ${ICONS.arrow}</button>
        <button class="kv-code" data-action="copy-code" aria-label="Skopiuj kod">${promo.code} ⧉</button>
      </div>
    </div>
    <div class="kv-hero-promo__img">
      <img src="/assets/img/pkg-comfort.jpg" alt="" onerror="this.remove()" />
    </div>
  </section>`;
}

function goalsHTML() {
  return `
  <section class="kv-section">
    <div class="kv-section__head">
      <div>
        <h2 class="kv-section__title">Wybierz swój pakiet</h2>
        <p class="kv-section__sub">Dopasuj dietę do celu — zmienisz ją w każdej chwili</p>
      </div>
    </div>
    <div class="kv-hscroll kv-goals">
      ${goals.map((g, i) => `
        <button class="kv-pill-category ${i === 0 ? "is-active" : ""}" data-goal="${g.id}">
          <span>${g.icon}</span>${g.label}
        </button>`).join("")}
    </div>
    <div class="kv-hscroll" id="kv-packages">
      ${packages.map(packageCardHTML).join("")}
    </div>
  </section>`;
}

function packageCardHTML(p) {
  const discount = Math.round((1 - p.price / p.oldPrice) * 100);
  const avatars = ["AK", "MW", "PZ"].map((a, i) => `<i style="background:${avatarColors(i + p.dishes)}">${a}</i>`).join("");
  return `
  <article class="kv-package-card ${p.featured ? "is-featured" : ""}" data-goals="${p.goals.join(" ")}" data-package="${p.id}">
    <div class="kv-package-card__media kv-media">
      <span class="kv-media__emoji" aria-hidden="true">${p.emoji}</span>
      <img src="${p.img}" alt="Pakiet ${p.name}" loading="lazy" onerror="this.remove()" />
      <span class="kv-badge kv-badge--glass">${p.badge}</span>
      <span class="kv-package-card__discount">-${discount}%</span>
      <span class="kv-price-pill">
        <s>${fmt(p.oldPrice)} zł</s>
        <span><em>od </em><b>${fmt(p.price)} zł</b></span>
        <em>/ dzień</em>
      </span>
    </div>
    <div class="kv-package-card__body">
      <div class="kv-package-card__row">
        <h3 class="kv-package-card__name">${p.name}</h3>
        <span class="kv-package-card__rating"><span>★</span> ${p.rating} <small>(${fmtInt(p.reviews)})</small></span>
      </div>
      <p class="kv-package-card__dishes"><b>${p.dishes}</b> dań dziennie do wyboru</p>
      <ul class="kv-package-card__perks">${p.perks.map((x) => `<li>${x}</li>`).join("")}</ul>
      <div class="kv-package-card__social">
        <span class="kv-avatars">${avatars}</span>
        🔥 ${fmtInt(p.weekly)} osób zamówiło w tym tygodniu
      </div>
      <button class="kv-btn-primary" data-action="choose" data-name="${p.name}">Wybierz pakiet ${ICONS.arrow}</button>
    </div>
  </article>`;
}

function loadFitatuState() {
  try {
    const raw = JSON.parse(localStorage.getItem(weightGoal.storageKey) || "null");
    if (raw && typeof raw.currentWeight === "number") {
      return {
        currentWeight: raw.currentWeight,
        history: Array.isArray(raw.history) ? raw.history : [...weightGoal.history],
        waterMl: typeof raw.waterMl === "number" ? raw.waterMl : weightGoal.waterMl,
        steps: typeof raw.steps === "number" ? raw.steps : weightGoal.steps,
        stepsWeek: Array.isArray(raw.stepsWeek) ? raw.stepsWeek : [...weightGoal.stepsWeek],
      };
    }
  } catch { /* ignore */ }
  return {
    currentWeight: weightGoal.currentWeight,
    history: [...weightGoal.history],
    waterMl: weightGoal.waterMl,
    steps: weightGoal.steps,
    stepsWeek: [...weightGoal.stepsWeek],
  };
}

function saveFitatuState(state) {
  try {
    localStorage.setItem(weightGoal.storageKey, JSON.stringify(state));
  } catch { /* ignore */ }
}

function getNutritionTotals() {
  const choices = loadPollChoices();
  return Object.values(choices).reduce(
    (acc, dishId) => {
      const m = dishMacros[dishId];
      if (m) {
        acc.kcal += m.kcal;
        acc.protein += m.protein;
        acc.fat += m.fat;
        acc.carbs += m.carbs;
      }
      return acc;
    },
    { kcal: 0, protein: 0, fat: 0, carbs: 0 },
  );
}

function sparklineSVG(values) {
  const min = Math.min(...values) - 0.2;
  const max = Math.max(...values) + 0.2;
  const w = 140;
  const h = 28;
  const pts = values.map((v, i) => {
    const x = (i / Math.max(1, values.length - 1)) * w;
    const y = h - ((v - min) / Math.max(0.1, max - min)) * (h - 6) - 3;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const last = pts[pts.length - 1].split(",");
  return `<svg class="kv-sparkline" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
    <polyline fill="none" stroke="var(--kv-green)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${pts.join(" ")}" />
    <circle cx="${last[0]}" cy="${last[1]}" r="3.2" fill="var(--kv-green)" />
  </svg>`;
}

function barsSVG(values, color) {
  const max = Math.max(...values, 1);
  const w = 116;
  const h = 34;
  const gap = 5;
  const bw = (w - gap * (values.length - 1)) / values.length;
  return `<svg class="kv-bars-svg" viewBox="0 0 ${w} ${h}" aria-hidden="true">
    ${values.map((v, i) => {
      const bh = Math.max(4, Math.round((v / max) * (h - 4)));
      const x = i * (bw + gap);
      const y = h - bh;
      const isLast = i === values.length - 1;
      return `<rect x="${x.toFixed(1)}" y="${y}" width="${bw.toFixed(1)}" height="${bh}" rx="3" fill="${color}" opacity="${isLast ? 1 : 0.35}" />`;
    }).join("")}
  </svg>`;
}

function ringsSVG(kcalPct, stepsPct, waterPct) {
  const rings = [
    { r: 40, pct: kcalPct, color: "var(--kv-gold)" },
    { r: 30, pct: stepsPct, color: "#ef4444" },
    { r: 20, pct: waterPct, color: "#0ea5e9" },
  ];
  return `<svg class="kv-health-rings__svg" viewBox="0 0 96 96" aria-hidden="true">
    ${rings.map((ring) => {
      const c = 2 * Math.PI * ring.r;
      const dash = Math.min(1, Math.max(0, ring.pct / 100)) * c;
      return `
        <circle cx="48" cy="48" r="${ring.r}" fill="none" stroke="var(--kv-surface-alt)" stroke-width="7.5" />
        <circle cx="48" cy="48" r="${ring.r}" fill="none" stroke="${ring.color}" stroke-width="7.5" stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${c.toFixed(1)}" />`;
    }).join("")}
  </svg>`;
}

function profileViewHTML() {
  const totals = getNutritionTotals();
  const st = loadFitatuState();
  const kcalPct = Math.min(100, Math.round((totals.kcal / weightGoal.kcalTarget) * 100));
  const stepsPct = Math.min(100, Math.round((st.steps / weightGoal.stepsTarget) * 100));
  const waterPct = Math.min(100, Math.round((st.waterMl / weightGoal.waterTargetMl) * 100));
  const delta = (st.currentWeight - weightGoal.startWeight).toFixed(1);
  const macros = [
    { label: "Białko", val: totals.protein, target: weightGoal.macrosTarget.protein, color: "var(--kv-gold)" },
    { label: "Tłuszcze", val: totals.fat, target: weightGoal.macrosTarget.fat, color: "var(--kv-info)" },
    { label: "Węgle", val: totals.carbs, target: weightGoal.macrosTarget.carbs, color: "var(--kv-green)" },
  ];

  return `
  <div id="kv-health-root">
    <header class="kv-health-header">
      <div>
        <p class="kv-health-header__date">Piątek, 12 grudnia</p>
        <h1 class="kv-health-header__title">Podsumowanie</h1>
      </div>
      <div class="kv-health-header__right">
        <span class="kv-piggy-pill">${ICONS.piggy}<span>${user.piggyPoints} pkt</span></span>
        <span class="kv-profile-btn">${user.initials}</span>
      </div>
    </header>

    <section class="kv-health-rings" aria-label="Pierścienie zdrowia">
      ${ringsSVG(kcalPct, stepsPct, waterPct)}
      <div class="kv-health-rings__legend">
        <div class="kv-ring-row">
          <span class="kv-ring-row__label"><i class="kv-ring-row__dot" style="background:var(--kv-gold)"></i>Dieta</span>
          <span class="kv-ring-row__val">${fmtInt(totals.kcal)} / ${fmtInt(weightGoal.kcalTarget)} kcal</span>
        </div>
        <div class="kv-ring-row">
          <span class="kv-ring-row__label"><i class="kv-ring-row__dot" style="background:#ef4444"></i>Kroki</span>
          <span class="kv-ring-row__val">${fmtInt(st.steps)} / ${fmtInt(weightGoal.stepsTarget)}</span>
        </div>
        <div class="kv-ring-row">
          <span class="kv-ring-row__label"><i class="kv-ring-row__dot" style="background:#0ea5e9"></i>Woda</span>
          <span class="kv-ring-row__val">${(st.waterMl / 1000).toFixed(2)} / 2.0 L</span>
        </div>
      </div>
    </section>

    <div class="kv-section">
      <div class="kv-section__head">
        <h2 class="kv-section__title">Przypięte</h2>
        <button class="kv-link" data-action="pick-diet">Dobierz dietę →</button>
      </div>
    </div>

    <div class="kv-health-stack">
      <article class="kv-health-card">
        <div class="kv-health-card__head">
          <span class="kv-health-card__cat" style="color:var(--kv-gold-text)">🔥 Żywienie i Makro</span>
          <span class="kv-health-card__time">Plan 14.12 ›</span>
        </div>
        <div class="kv-health-card__body">
          <div class="kv-health-card__val"><b>${fmtInt(totals.kcal)}</b><span>/ ${fmtInt(weightGoal.kcalTarget)} kcal</span></div>
          <span class="kv-badge kv-badge--green">${kcalPct}% celu</span>
        </div>
        <div class="kv-macros-grid">
          ${macros.map((m) => {
            const pct = Math.min(100, Math.round((m.val / m.target) * 100));
            return `<div class="kv-macro">
              <div class="kv-macro__head"><span>${m.label}</span><span>${m.val}/${m.target}g</span></div>
              <div class="kv-macro__bar"><span style="width:${pct}%;background:${m.color}"></span></div>
            </div>`;
          }).join("")}
        </div>
      </article>

      <article class="kv-health-card">
        <div class="kv-health-card__head">
          <span class="kv-health-card__cat" style="color:var(--kv-green)">⚖️ Masa ciała</span>
          <span class="kv-health-card__time">Cel ${weightGoal.targetWeight.toFixed(1)} kg · BMI ${weightGoal.bmi} ›</span>
        </div>
        <div class="kv-health-card__body">
          <div>
            <div class="kv-health-card__val"><b>${st.currentWeight.toFixed(1)}</b><span>kg</span></div>
            <div class="kv-health-card__sub" style="color:var(--kv-green);font-weight:700;">${delta} kg od startu</div>
          </div>
          <div class="kv-health-actions">
            <div class="kv-health-card__chart">${sparklineSVG(st.history)}</div>
            <div class="kv-mini-stepper">
              <button data-action="weight-minus" aria-label="Zmniejsz wagę">−</button>
              <button data-action="weight-plus" aria-label="Zwiększ wagę">+</button>
            </div>
          </div>
        </div>
      </article>

      <article class="kv-health-card">
        <div class="kv-health-card__head">
          <span class="kv-health-card__cat" style="color:#dc2626">👟 Aktywność i Kroki</span>
          <span class="kv-health-card__time">Ostatnie 7 dni ›</span>
        </div>
        <div class="kv-health-card__body">
          <div>
            <div class="kv-health-card__val"><b>${fmtInt(st.steps)}</b><span>kroków</span></div>
            <div class="kv-health-card__sub">Cel: ${fmtInt(weightGoal.stepsTarget)} kroków</div>
          </div>
          <div class="kv-health-actions">
            <div class="kv-health-card__chart">${barsSVG(st.stepsWeek, "#ef4444")}</div>
            <button class="kv-health-pill-btn kv-health-pill-btn--steps" data-action="add-steps">+1000</button>
          </div>
        </div>
      </article>

      <article class="kv-health-card">
        <div class="kv-health-card__head">
          <span class="kv-health-card__cat" style="color:#0284c7">💧 Nawodnienie</span>
          <span class="kv-health-card__time">${waterPct}% celu ›</span>
        </div>
        <div class="kv-health-card__body">
          <div>
            <div class="kv-health-card__val"><b>${(st.waterMl / 1000).toFixed(2)}</b><span>/ 2.0 L</span></div>
          </div>
          <button class="kv-health-pill-btn kv-health-pill-btn--water" data-action="add-water">+ 250 ml 💧</button>
        </div>
        <div class="kv-progress-track"><div class="kv-progress-fill" style="width:${waterPct}%;background:#0ea5e9"></div></div>
      </article>

      <article class="kv-health-card">
        <div class="kv-health-card__head">
          <span class="kv-health-card__cat" style="color:#6366f1">😴 Sen i Regeneracja</span>
          <span class="kv-health-card__time">Dzisiejsza noc ›</span>
        </div>
        <div class="kv-health-card__body">
          <div class="kv-health-card__val"><b>${weightGoal.sleepHours}</b></div>
          <span class="kv-badge kv-badge--green">${weightGoal.sleepQuality}% jakości</span>
        </div>
      </article>
    </div>

    <div class="kv-profile-list">
      <button class="kv-profile-row" data-action="profile-item" data-label="Saldo Skarbonki">
        <span class="kv-profile-row__left">🐷 Saldo Skarbonki</span>
        <span class="kv-profile-row__right">${user.piggyPoints} pkt (${(user.piggyPoints / 2).toFixed(0)} zł) ›</span>
      </button>
      <button class="kv-profile-row" data-action="profile-item" data-label="Zmień swoje dane">
        <span class="kv-profile-row__left">👤 Dane zdrowotne i cel</span>
        <span class="kv-profile-row__right">${weightGoal.kcalTarget} kcal ›</span>
      </button>
      <button class="kv-profile-row" data-action="profile-item" data-label="Kontakt z dietetykiem">
        <span class="kv-profile-row__left">🩺 Konsultacja z dietetykiem</span>
        <span class="kv-profile-row__right">›</span>
      </button>
    </div>
    <p class="kv-footnote">Kuchnia Vikinga Zdrowie · v4.0.0</p>
  </div>`;
}

function refreshFitatuCard() {
  const root = document.getElementById("kv-health-root");
  if (root) root.outerHTML = profileViewHTML();
}

function trustHTML() {
  return `
  <div class="kv-trust" aria-label="Opinie klientów">
    <div class="kv-trust__item"><b>${trust.rating} <span>★</span></b><small>średnia ocena</small></div>
    <div class="kv-trust__item"><b>${trust.reviews}</b><small>opinii klientów</small></div>
    <div class="kv-trust__item"><b>${trust.recommend}%</b><small>poleca znajomym</small></div>
  </div>`;
}

function dishesHTML() {
  return `
  <section class="kv-section">
    <div class="kv-section__head">
      <div>
        <h2 class="kv-section__title">Dziś w menu</h2>
        <p class="kv-section__sub">Piątek · ponad 15 dań do wyboru</p>
      </div>
      <button class="kv-link" data-action="menu">Całe menu →</button>
    </div>
    <div class="kv-hscroll">
      ${dishes.map((d) => `
        <article class="kv-dish-card">
          <div class="kv-media kv-media--light" style="aspect-ratio:4/3;border-radius:14px;">
            <span class="kv-media__emoji" aria-hidden="true">${d.emoji}</span>
            <img src="${d.img}" alt="" loading="lazy" onerror="this.remove()" />
            <span class="kv-badge kv-badge--glass" style="position:absolute;z-index:2;left:6px;bottom:6px;">🔥 ${d.kcal} kcal</span>
          </div>
          <h3 class="kv-dish-card__name">${d.name}</h3>
          <div class="kv-dish-card__foot">
            <span class="kv-tag">${d.tag}</span>
            <span class="kv-rating-green">👍 ${d.rating}%</span>
          </div>
        </article>`).join("")}
    </div>
  </section>`;
}

function communityHTML() {
  return `
  <section class="kv-section">
    <div class="kv-section__head">
      <div>
        <h2 class="kv-section__title">Społeczność Vikinga</h2>
        <p class="kv-section__sub">Prawdziwe efekty naszych klientów</p>
      </div>
      <button class="kv-link" data-action="community">Więcej →</button>
    </div>
    <div class="kv-tabs" role="tablist">
      <button class="is-active" data-tab="foryou">Dla Ciebie</button>
      <button data-tab="following">Obserwowani</button>
      <button data-tab="challenge">#vikingchallenge</button>
    </div>
    ${posts.map((p) => `
      <article class="kv-post" data-post="${p.id}">
        <div class="kv-post__head">
          <span class="kv-avatar" style="background:${p.color}">${p.initials}</span>
          <div class="kv-post__who">
            <b>${p.author} ${p.verified ? '<span class="kv-verified">✔</span>' : ""}</b>
            <small>${p.meta} · ${p.time}</small>
          </div>
        </div>
        <div class="kv-post__media kv-media">
          <span class="kv-media__emoji" aria-hidden="true">🍱</span>
          <img src="${p.img}" alt="" loading="lazy" onerror="this.remove()" />
          <span class="kv-badge kv-badge--glass">🍽 ${p.diet}</span>
          <span class="kv-badge kv-badge--dark">🔥 ${p.kcal}</span>
        </div>
        <p class="kv-post__text">${p.text} ${p.tags.map((t) => `<span class="kv-hashtag">${t}</span>`).join(" ")}</p>
        <div class="kv-post__foot">
          <button class="kv-react" data-action="like" data-count="${p.likes}" aria-label="Polub">${ICONS.heart}<span>${p.likes}</span></button>
          <button class="kv-react" data-action="comments" aria-label="Komentarze">${ICONS.comment}<span>${p.comments}</span></button>
          <button class="kv-react" data-action="share" aria-label="Udostępnij">${ICONS.share}</button>
          <button class="kv-btn-ghost" data-action="choose" data-name="${p.diet}">Zamów tę dietę</button>
        </div>
      </article>`).join("")}
  </section>`;
}

function referralHTML() {
  return `
  <section class="kv-referral">
    <div class="kv-referral__icon">🎁</div>
    <div>
      <h3>Poleć znajomemu, zgarnij <span>50 zł</span></h3>
      <p>Twój znajomy dostaje 50 zł na start, a Ty 50 zł do Skarbonki.</p>
      <button class="kv-btn-ghost" data-action="refer">Udostępnij link ${ICONS.share.replace("<svg", '<svg width="14" height="14"')}</button>
    </div>
  </section>
  <p class="kv-footnote">Kuchnia Vikinga · catering dietetyczny z dostawą pod drzwi</p>`;
}

function dockHTML() {
  const cheapest = Math.min(...packages.map((p) => p.price));
  return `
  <div class="kv-sticky-cta" id="kv-sticky-cta">
    <div class="kv-sticky-cta__text">
      Twoja dieta już od
      <b>${fmt(cheapest)} zł / dzień <span class="kv-badge kv-badge--green">-${promo.discount}%</span></b>
    </div>
    <button class="kv-btn-primary" data-action="choose" data-name="BASIC">Zamów ${ICONS.arrow}</button>
  </div>
  <nav class="kv-dock" aria-label="Nawigacja">
    <button class="kv-dock__item is-active" data-tab-nav="home">${ICONS.home}Start</button>
    <button class="kv-dock__item" data-tab-nav="menu">${ICONS.menu}Menu</button>
    <button class="kv-fab" aria-label="Nowe zamówienie" data-action="new-order">${ICONS.plus}</button>
    <button class="kv-dock__item" data-tab-nav="community">${ICONS.people}Społeczność</button>
    <button class="kv-dock__item" data-tab-nav="profile">${ICONS.user}Profil</button>
  </nav>
  <div class="kv-toast" id="kv-toast" role="status"></div>
  <div class="kv-story-viewer" id="kv-story-viewer" aria-modal="true" role="dialog">
    <div class="kv-story-viewer__bars" id="kv-sv-bars"></div>
    <div class="kv-story-viewer__head"><div id="kv-sv-title"></div><button class="kv-story-viewer__close" data-action="close-story" aria-label="Zamknij">×</button></div>
    <div class="kv-story-viewer__body" id="kv-sv-body"></div>
  </div>`;
}

const SOON = {
  menu: { icon: "📅", title: "Menu", text: "Pełne menu na każdy dzień z oceną dań — wkrótce." },
  community: { icon: "👥", title: "Społeczność", text: "Feed, wyzwania i rankingi Vikingów — wkrótce." },
  profile: { icon: "👤", title: "Profil", text: "Twoje dane, Skarbonka i ustawienia — wkrótce." },
};

/* ---------- Interactions ---------- */

let toastTimer;
function toast(msg) {
  const el = document.getElementById("kv-toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2200);
}

function startTimer(root) {
  const h = root.querySelector('[data-timer="h"]');
  const m = root.querySelector('[data-timer="m"]');
  const s = root.querySelector('[data-timer="s"]');
  const tick = () => {
    const diff = Math.max(0, promo.endsAt - Date.now());
    const pad = (n) => String(n).padStart(2, "0");
    h.textContent = pad(Math.floor(diff / 3600000));
    m.textContent = pad(Math.floor((diff % 3600000) / 60000));
    s.textContent = pad(Math.floor((diff % 60000) / 1000));
  };
  tick();
  return setInterval(tick, 1000);
}

let storyTimer;
let pollAutoTimer;
let pollStep = 0;

function syncPollStoryBadge() {
  const btn = document.querySelector('[data-story="plan-poll"]');
  if (!btn) return;
  const { done, total } = getPollProgress();
  const isComplete = done === total;
  btn.classList.toggle("is-complete", isComplete);
  const badge = btn.querySelector(".kv-story__badge");
  if (badge) badge.textContent = isComplete ? `✓ ${done}/${total}` : `${done}/${total}`;
}

function renderPollSlide() {
  const viewer = document.getElementById("kv-story-viewer");
  const barsEl = document.getElementById("kv-sv-bars");
  const titleEl = document.getElementById("kv-sv-title");
  const bodyEl = document.getElementById("kv-sv-body");
  if (!viewer || !barsEl || !titleEl || !bodyEl) return;

  const meals = plannedDayPoll.meals;
  const totalSteps = meals.length + 1; // 5 posilkow + podsumowanie
  const { choices, done, total } = getPollProgress();

  barsEl.style.gridTemplateColumns = `repeat(${totalSteps}, 1fr)`;
  barsEl.innerHTML = Array.from({ length: totalSteps }, (_, i) => {
    const cls = i < pollStep ? "is-done" : i === pollStep ? "is-active" : "";
    return `<div class="kv-story-viewer__bar ${cls}" data-poll-step="${i}"><span></span></div>`;
  }).join("");

  const isSummary = pollStep >= meals.length;
  titleEl.innerHTML = `Dieta ${plannedDayPoll.dietName} · ${plannedDayPoll.dateLabel}<span class="kv-story-viewer__sub">${isSummary ? "Podsumowanie dnia" : `${meals[pollStep].label} · ${done}/${total} wybrano`}</span>`;

  if (isSummary) {
    const totalKcal = meals.reduce((sum, m) => {
      const picked = m.options.find((o) => o.id === choices[m.id]);
      return sum + (picked ? picked.kcal : 0);
    }, 0);
    bodyEl.innerHTML = `
      ${media("/assets/img/pkg-comfort.jpg", "🍱")}
      <div class="kv-story-viewer__backdrop"></div>
      <div class="kv-poll-wrap">
        <div class="kv-poll-card">
          <div class="kv-poll-card__top">
            <span class="kv-poll-card__meal">Twój plan dnia</span>
            <span class="kv-poll-card__step">${done}/${total} posiłków · ${totalKcal} kcal</span>
          </div>
          <h3 class="kv-poll-card__q">${done === total ? "Menu na " + plannedDayPoll.dateLabel + " gotowe!" : "Uzupełnij brakujące posiłki"}</h3>
          <div class="kv-poll-summary">
            ${meals.map((m, idx) => {
              const picked = m.options.find((o) => o.id === choices[m.id]);
              return `<div class="kv-poll-summary__row" data-poll-step="${idx}" style="cursor:pointer;">
                <b>${m.label}</b>
                <span>${picked ? `${picked.emoji} ${picked.name}` : "Wybierz →"}</span>
              </div>`;
            }).join("")}
          </div>
          <button class="kv-btn-primary" data-action="save-poll">Zapisz wybór w diecie ${ICONS.arrow}</button>
        </div>
        <div class="kv-poll-nav">
          <button data-action="poll-prev">← Poprzedni</button>
          <button data-action="close-story">Zamknij</button>
        </div>
      </div>`;
    return;
  }

  const day = getSelectedDay();
  const meal = meals[pollStep];
  const dayChoices = loadPollChoices(day.id);
  const selectedId = dayChoices[meal.id];
  const opt = meal.options.find((o) => o.id === selectedId) || meal.options[0];
  const isAdded = Boolean(selectedId);

  bodyEl.innerHTML = `
    ${media(opt.img, opt.emoji)}
    <div class="kv-story-viewer__backdrop"></div>
    <div class="kv-story-dish">
      <div class="kv-story-dish__pills">
        <span class="kv-badge kv-badge--glass">🍽 ${meal.label} · ${day.short}</span>
        <span class="kv-badge kv-badge--dark">🔥 ${opt.kcal} kcal</span>
      </div>
      <h3 class="kv-story-dish__title">${opt.name}</h3>
      <p class="kv-story-dish__sub">Dieta ${plannedDayPoll.dietName} · ${day.label}</p>
      ${dayPillsHTML(meal.id, null)}
      <button class="kv-btn-primary ${isAdded ? "is-added" : ""}" data-poll-meal="${meal.id}" data-poll-opt="${opt.id}">
        ${isAdded ? `✓ Dodano na ${day.short}` : `+ Dodaj na ${day.short} ${ICONS.arrow}`}
      </button>
      <div class="kv-poll-nav">
        <button data-action="poll-prev" ${pollStep === 0 ? "disabled" : ""}>← Poprzedni</button>
        <button data-action="poll-next">${pollStep === meals.length - 1 ? "Podsumowanie →" : "Następny →"}</button>
      </div>
    </div>`;
}

function openMealPoll(startIndex = 0) {
  clearTimeout(storyTimer);
  clearTimeout(pollAutoTimer);
  activeBrandStoryId = null;
  pollStep = startIndex;
  const viewer = document.getElementById("kv-story-viewer");
  viewer.classList.remove("is-open");
  viewer.classList.add("is-poll");
  renderPollSlide();
  void viewer.offsetWidth;
  viewer.classList.add("is-open");
}

function renderBrandStory(s) {
  activeBrandStoryId = s.id;
  const viewer = document.getElementById("kv-story-viewer");
  const barsEl = document.getElementById("kv-sv-bars");
  const titleEl = document.getElementById("kv-sv-title");
  const bodyEl = document.getElementById("kv-sv-body");
  if (!viewer || !barsEl || !titleEl || !bodyEl) return;

  const day = getSelectedDay();
  const choices = loadPollChoices(day.id);
  const isAdded = choices[s.dish.mealId] === s.dish.id;

  barsEl.style.gridTemplateColumns = "1fr";
  barsEl.innerHTML = `<div class="kv-story-viewer__bar is-active"><span></span></div>`;

  titleEl.innerHTML = `
    <div class="kv-brand-story-head">
      <span class="kv-brand-story-head__avatar"><img src="${s.img}" alt="" /></span>
      <div>
        <span class="kv-brand-story-head__name">${s.brandName} <span class="kv-brand-story-head__verified">✔</span></span>
        <span class="kv-story-viewer__sub">${s.handle} · ${s.packageName}</span>
      </div>
    </div>`;

  bodyEl.innerHTML = `
    ${media(s.dish.img, s.dish.emoji)}
    <div class="kv-story-viewer__backdrop"></div>
    <div class="kv-story-dish">
      <div class="kv-story-dish__pills">
        <span class="kv-badge kv-badge--glass">🍽 ${s.dish.mealLabel} · ${day.label}</span>
        <span class="kv-badge kv-badge--dark">🔥 ${s.dish.kcal} kcal</span>
      </div>
      <h3 class="kv-story-dish__title">${s.dish.name}</h3>
      <p class="kv-story-dish__sub">${s.brandName} · pakiet ${s.packageName} od ${fmt(s.price)} zł/dzień</p>
      ${dayPillsHTML(s.dish.mealId, s.dish.id)}
      <button class="kv-btn-primary ${isAdded ? "is-added" : ""}" data-add-brand-dish="${s.id}">
        ${isAdded ? `✓ Dodano na ${day.label}` : `+ Dodaj na ${day.short} ${ICONS.arrow}`}
      </button>
    </div>`;
}

function openStory(id) {
  const s = stories.find((x) => x.id === id);
  if (!s) return;
  if (s.type === "poll") return openMealPoll(0);

  clearTimeout(storyTimer);
  clearTimeout(pollAutoTimer);
  const viewer = document.getElementById("kv-story-viewer");

  if (s.type === "brand") {
    viewer.classList.remove("is-open");
    viewer.classList.add("is-poll");
    renderBrandStory(s);
    void viewer.offsetWidth;
    viewer.classList.add("is-open");
    document.querySelector(`[data-story="${id}"]`)?.classList.add("is-seen");
    return;
  }

  const barsEl = document.getElementById("kv-sv-bars");
  barsEl.style.gridTemplateColumns = "1fr";
  barsEl.innerHTML = `<div class="kv-story-viewer__bar is-active"><span></span></div>`;

  viewer.classList.remove("is-poll", "is-open");
  document.getElementById("kv-sv-title").textContent = s.title;
  document.getElementById("kv-sv-body").innerHTML = `
    ${media(s.img, s.text || "🍱")}
    <div class="kv-story-viewer__caption">
      <h3>${s.title}</h3>
      <p>${s.caption}</p>
      <button class="kv-btn-primary" data-action="choose" data-name="${s.id === "kuba" ? "PREMIUM" : "COMFORT"}">${s.cta} ${ICONS.arrow}</button>
    </div>`;
  void viewer.offsetWidth; // restart progress animation
  viewer.classList.add("is-open");
  document.querySelector(`[data-story="${id}"]`)?.classList.add("is-seen");
  storyTimer = setTimeout(closeStory, 5000);
}
function closeStory() {
  clearTimeout(storyTimer);
  clearTimeout(pollAutoTimer);
  const viewer = document.getElementById("kv-story-viewer");
  viewer?.classList.remove("is-open", "is-poll");
}

function filterPackages(goal) {
  const cards = document.querySelectorAll("#kv-packages .kv-package-card");
  cards.forEach((c) => {
    const show = goal === "all" || c.dataset.goals.split(" ").includes(goal);
    c.classList.toggle("is-hidden", !show);
  });
  document.getElementById("kv-packages")?.scrollTo({ left: 0, behavior: "smooth" });
}

function setupStickyCta(scroller) {
  const cta = document.getElementById("kv-sticky-cta");
  const pkgs = document.getElementById("kv-packages");
  if (!cta || !pkgs) return;
  const update = () => {
    const r = pkgs.getBoundingClientRect();
    const sr = scroller.getBoundingClientRect();
    cta.classList.toggle("is-visible", r.bottom < sr.top + 40);
  };
  scroller.addEventListener("scroll", update, { passive: true });
  update();
}

/* ---------- Mount ---------- */

export function mountHome(app) {
  app.innerHTML = `
    <div class="kv-content" id="kv-scroll">
      ${headerHTML()}
      ${storiesHTML()}
      ${heroHTML()}
      ${goalsHTML()}
      ${trustHTML()}
      ${dishesHTML()}
      ${communityHTML()}
      ${referralHTML()}
    </div>
    ${dockHTML()}`;

  const scroller = app.querySelector("#kv-scroll");
  const homeMarkup = scroller.innerHTML;
  startTimer(app);
  setupStickyCta(scroller);

  app.addEventListener("click", async (e) => {
    const el = e.target.closest("[data-action], [data-goal], [data-story], [data-tab], [data-tab-nav], [data-poll-opt], [data-poll-step], [data-add-brand-dish], [data-story-day]");
    if (!el || !app.contains(el)) return;

    if (el.dataset.storyDay) {
      selectedStoryDayId = el.dataset.storyDay;
      if (activeBrandStoryId) {
        const s = stories.find((x) => x.id === activeBrandStoryId);
        if (s) renderBrandStory(s);
      } else {
        renderPollSlide();
      }
      return;
    }

    if (el.dataset.addBrandDish) {
      const s = stories.find((x) => x.id === el.dataset.addBrandDish);
      if (s && s.dish) {
        const day = getSelectedDay();
        const choices = loadPollChoices(day.id);
        choices[s.dish.mealId] = s.dish.id;
        savePollChoices(choices, day.id);
        syncPollStoryBadge();
        refreshFitatuCard();
        renderBrandStory(s);
        toast(`Dodano "${s.dish.name}" na ${day.label} ✓`);
      }
      return;
    }

    if (el.dataset.pollOpt) {
      const day = getSelectedDay();
      const choices = loadPollChoices(day.id);
      choices[el.dataset.pollMeal] = el.dataset.pollOpt;
      savePollChoices(choices, day.id);
      syncPollStoryBadge();
      refreshFitatuCard();
      renderPollSlide();
      clearTimeout(pollAutoTimer);
      pollAutoTimer = setTimeout(() => {
        if (pollStep < plannedDayPoll.meals.length) {
          pollStep += 1;
          renderPollSlide();
        }
      }, 900);
      return;
    }
    if (el.dataset.pollStep !== undefined) {
      clearTimeout(pollAutoTimer);
      pollStep = Number(el.dataset.pollStep);
      renderPollSlide();
      return;
    }

    if (el.dataset.goal) {
      app.querySelectorAll("[data-goal]").forEach((b) => b.classList.toggle("is-active", b === el));
      filterPackages(el.dataset.goal);
      return;
    }
    if (el.dataset.story) return openStory(el.dataset.story);
    if (el.dataset.tab) {
      el.parentElement.querySelectorAll("button").forEach((b) => b.classList.toggle("is-active", b === el));
      return;
    }
    if (el.dataset.tabNav) {
      app.querySelectorAll("[data-tab-nav]").forEach((b) => b.classList.toggle("is-active", b === el));
      const tab = el.dataset.tabNav;
      const cta = document.getElementById("kv-sticky-cta");
      if (tab === "home") {
        scroller.innerHTML = homeMarkup;
        startTimer(app);
        setupStickyCta(scroller);
      } else if (tab === "profile") {
        scroller.innerHTML = profileViewHTML();
        cta?.classList.remove("is-visible");
      } else {
        const s = SOON[tab];
        scroller.innerHTML = `<div class="kv-soon"><div class="kv-soon__icon">${s.icon}</div><h2>${s.title}</h2><p>${s.text}</p></div>`;
        cta?.classList.remove("is-visible");
      }
      scroller.scrollTop = 0;
      return;
    }

    switch (el.dataset.action) {
      case "choose":
        closeStory();
        toast(`Przechodzę do kreatora: ${el.dataset.name} →`);
        break;
      case "new-order":
      case "claim":
        toast(`Rabat -${promo.discount}% aktywny · wybierz pakiet`);
        app.querySelector("#kv-packages")?.scrollIntoView({ behavior: "smooth", block: "center" });
        break;
      case "copy-code":
        try { await navigator.clipboard.writeText(promo.code); } catch { /* clipboard may be blocked */ }
        toast(`Skopiowano kod ${promo.code} ✓`);
        break;
      case "like": {
        const liked = el.classList.toggle("is-liked");
        const n = Number(el.dataset.count) + (liked ? 1 : 0);
        el.querySelector("span").textContent = n;
        break;
      }
      case "poll-prev":
        clearTimeout(pollAutoTimer);
        if (pollStep > 0) {
          pollStep -= 1;
          renderPollSlide();
        }
        break;
      case "poll-next":
        clearTimeout(pollAutoTimer);
        if (pollStep < plannedDayPoll.meals.length) {
          pollStep += 1;
          renderPollSlide();
        }
        break;
      case "save-poll": {
        const { done, total } = getPollProgress();
        syncPollStoryBadge();
        closeStory();
        toast(`Zapisano menu na ${plannedDayPoll.dateLabel} (${done}/${total}) ✓`);
        break;
      }
      case "close-story":
        closeStory();
        break;
      case "refer":
      case "share":
        toast("Link polecający skopiowany ✓");
        break;
      case "city":
        toast(`Dostawa: ${user.city} ✓`);
        break;
      case "weight-minus":
      case "weight-plus": {
        const st = loadFitatuState();
        const step = el.dataset.action === "weight-minus" ? -0.1 : 0.1;
        st.currentWeight = Math.round((st.currentWeight + step) * 10) / 10;
        st.history[st.history.length - 1] = st.currentWeight;
        saveFitatuState(st);
        refreshFitatuCard();
        break;
      }
      case "add-water": {
        const st = loadFitatuState();
        st.waterMl = st.waterMl >= weightGoal.waterTargetMl ? 250 : st.waterMl + 250;
        saveFitatuState(st);
        refreshFitatuCard();
        break;
      }
      case "add-steps": {
        const st = loadFitatuState();
        st.steps += 1000;
        st.stepsWeek[st.stepsWeek.length - 1] = st.steps;
        saveFitatuState(st);
        refreshFitatuCard();
        break;
      }
      case "pick-diet":
        app.querySelector('[data-tab-nav="home"]')?.click();
        setTimeout(() => {
          app.querySelector("#kv-packages")?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 50);
        break;
      case "profile-item":
        toast(`${el.dataset.label} — wkrótce`);
        break;
      case "piggy":
      case "open-profile":
        app.querySelector('[data-tab-nav="profile"]')?.click();
        break;
      case "cart":
        toast(`W koszyku: ${user.cartCount} pozycja`);
        break;
      case "notifications":
        toast("3 nowe powiadomienia");
        break;
      default:
        toast("Wkrótce dostępne");
    }
  });
}
