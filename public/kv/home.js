// Kuchnia Vikinga — widoki i interakcje aplikacji mobilnej
import {
  user, promo, stories, goals, packages, dishes, posts, trust,
  plannedDayPoll, weightGoal, dishMacros, scheduledDays,
  deliveryCities, menuChoicePackages, readyDietCategories, readyDiets, vikingPoints,
} from "./data.js";

const fmt = (n) => n.toFixed(2);
const fmtPl = (n) => n.toFixed(2).replace(".", ",");
const fmtInt = (n) => n.toLocaleString("pl-PL");

function pluralPl(n, one, few, many) {
  const abs = Math.abs(Math.floor(n));
  if (abs === 1) return `${n} ${one}`;
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}

const ICONS = {
  pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.3-6-11a6 6 0 1 1 12 0c0 5.7-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg>',
  chevron: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  bag: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  bell: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7-4.4-9.2-8.6C1.2 8.2 3 4.5 6.6 4.5c2.1 0 3.6 1.2 5.4 3.2 1.8-2 3.3-3.2 5.4-3.2 3.6 0 5.4 3.7 3.8 6.9C19 15.6 12 20 12 20z"/></svg>',
  comment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="10" r="3.2"/><path d="M6.5 18.5a6.5 6.5 0 0 1 11 0" stroke-linecap="round"/></svg>',
  qr: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M5.5 5.5h2v2h-2zM16.5 5.5h2v2h-2zM5.5 16.5h2v2h-2z" fill="currentColor" stroke="none"/><path d="M14 14h3v3h-3zM18 14h3v2M14 20h3M19 18v3h2"/></svg>',
  arrow: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  external: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-1px"><path d="M7 17 17 7M9 7h8v8"/></svg>',
  plate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/></svg>',
  receipt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
  store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.8-5h14.4L21 9"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/><path d="M3 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3"/></svg>',
  card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18h3"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h12.5v3H20a1.5 1.5 0 0 1 1.5 1.5v8A2.5 2.5 0 0 1 19 20H6a2.5 2.5 0 0 1-2.5-2.5v-10z"/><circle cx="16.5" cy="13.5" r="1.2" fill="currentColor" stroke="none"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a7.5 7.5 0 0 1-11.2 6.5L4 19.5l1.3-4.3A7.5 7.5 0 1 1 20 11.5z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  headset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="12" width="4" height="6" rx="1.5"/><rect x="17" y="12" width="4" height="6" rx="1.5"/><path d="M19 18v1a2 2 0 0 1-2 2h-4"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  verified: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5 14.8 5l3.7-.3.8 3.6 3.2 1.9-1.9 3.2.3 3.7-3.6.8-1.9 3.2-3.4-1.4-3.4 1.4-1.9-3.2-3.6-.8.3-3.7-1.9-3.2 3.2-1.9.8-3.6 3.7.3L12 2.5zm-1.1 12.6 5-5-1.4-1.4-3.6 3.6-1.8-1.8-1.4 1.4 3.2 3.2z"/></svg>',
};

function media(src, _unused = "", cls = "") {
  return `<div class="kv-media ${cls}">
    <span class="kv-media__placeholder" aria-hidden="true">${ICONS.plate}</span>
    <img src="${src}" alt="" loading="lazy" onerror="this.remove()" />
  </div>`;
}

/* ---------- State ---------- */

const DAYS_STORAGE_KEY = "kv_diet_days_v1";
const ADDONS_STORAGE_KEY = "kv_courier_addons_v1";
let selectedStoryDayId = scheduledDays[0].id;
let activeBrandStoryId = null;
let activeAddonStoryId = null;
let addonSlideIndex = 0;
let isPickingDate = false;
let checkoutState = null;
let checkoutPayTimer = null;
let checkoutCloseTimer = null;
let lastAddedAddon = null;
let lastAddedTimer = null;
let deliveriesTab = "diet"; // "diet" | "addons"
let activeNavTab = "home"; // "home" | "diet" | "shop" | "profile"
let shopCategory = "all";
let shopCart = []; // [{ itemId, qty }]

let dietProgram = "menu-choice"; // "menu-choice" | "ready-diet"
let dietReadyFilter = "all";
const expandedDietIds = new Set();
let selectedCity = user.city;
let cityPickerOpen = false;
let dietConfigState = null;
let dietSheetCloseTimer = null;
let dietPayTimer = null;
let profileTab = "account"; // "account" | "progress"
let notifEnabled = true;
let ordersSheetCloseTimer = null;

const BOT_QUICK_PROMPTS = [
  "Połącz z konsultantem",
  "Dobór kalorii i diety",
  "Dzisiejsze menu i makro",
  "Desery bez cukru ze sklepu",
  "Punkty w Skarbonce",
  "Zmiana miasta dostawy",
];
let botMode = "ai"; // "ai" | "connecting" | "human"
let botMessages = [];
let botTyping = false;
let botReplyTimer = null;
let botCloseTimer = null;

let mapCityFilter = "all";
let mapSearch = "";
let selectedVikingPointId = vikingPoints[0].id;
let mapCloseTimer = null;
let mapSizeTimer = null;
let vpLeafletMap = null;
let vpMarkersLayer = null;
let vpLastFilterKey = "";

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/* ---------- Header ---------- */

function headerHTML() {
  return `
  <header class="kv-home-header">
    <div class="kv-home-header__titles">
      <h1 class="kv-home-header__hello">Cześć, ${user.firstName}</h1>
      <p class="kv-home-header__sub">Dostawa: ${selectedCity}</p>
    </div>
    <div class="kv-header-actions">
      <button class="kv-profile-btn" aria-label="Profil" data-action="open-profile">${user.initials}</button>
    </div>
  </header>`;
}

/* ---------- Loyalty Points & Coupons ---------- */

const COINS_STORAGE_KEY = "kv_viking_coins_v1";
const COUPONS_STORAGE_KEY = "kv_viking_coupons_v1";
let qrCloseTimer = null;

const VIKING_COUPONS = [
  { id: "c-lemoniada", title: "Lemoniada kolagenowa", sub: "Odbiór w Viking Point lub z dostawą", cost: 50, img: "/assets/img/addons/lemoniada-collagen.jpg", tag: "NAPÓJ" },
  { id: "c-sernik", title: "Sernik na zimno z limonką", sub: "Deser dodawany do najbliższej dostawy", cost: 120, img: "/assets/img/addons/sernik-limonkowy.jpg", tag: "DESER" },
  { id: "c-rabat20", title: "Zniżka 20 zł na dietę", sub: "Rabat na przedłużenie aktywnego planu", cost: 200, img: "/assets/img/pkg-comfort.jpg", tag: "RABAT" },
];

function loadVikingCoins() {
  try {
    const raw = localStorage.getItem(COINS_STORAGE_KEY);
    if (raw === null) return user.piggyPoints;
    const n = Number(raw);
    return Number.isFinite(n) && n >= 0 ? Math.floor(n) : user.piggyPoints;
  } catch {
    return user.piggyPoints;
  }
}

function syncDockCoins() {
  const el = document.getElementById("kv-dock-coins");
  if (el) el.textContent = String(loadVikingCoins());
}

function saveVikingCoins(val) {
  const clean = Math.max(0, Math.floor(val));
  try { localStorage.setItem(COINS_STORAGE_KEY, String(clean)); } catch { /* ignore */ }
  syncDockCoins();
  refreshFitatuCard();
}

function loadUnlockedCoupons() {
  try {
    const raw = JSON.parse(localStorage.getItem(COUPONS_STORAGE_KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUnlockedCoupons(ids) {
  try { localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(ids)); } catch { /* ignore */ }
}

const STANDALONE_ORDERS_KEY = "kv_standalone_orders_v1";

function loadStandaloneOrders() {
  try {
    const raw = JSON.parse(localStorage.getItem(STANDALONE_ORDERS_KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function addStandaloneOrder(order) {
  const list = loadStandaloneOrders();
  list.unshift(order);
  try { localStorage.setItem(STANDALONE_ORDERS_KEY, JSON.stringify(list)); } catch { /* ignore */ }
}

function formatPolishDate(iso) {
  const parts = String(iso || "").split("-");
  if (parts.length !== 3) return iso || "";
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

/* ---------- Shop Data & Cart ---------- */

function getShopCategories() {
  const groups = stories
    .filter((s) => s.type === "addon-group")
    .map((s) => ({ id: s.id, label: s.label }));
  return [{ id: "all", label: "Wszystkie" }, ...groups];
}

function getShopProducts(catId = shopCategory) {
  const list = [];
  for (const s of stories) {
    if (s.type !== "addon-group" || !Array.isArray(s.items)) continue;
    if (catId !== "all" && s.id !== catId) continue;
    for (const item of s.items) {
      list.push({ ...item, categoryId: s.id, categoryLabel: s.label, badge: s.badge });
    }
  }
  return list;
}

function getCartQty(itemId) {
  return shopCart.find((c) => c.itemId === itemId)?.qty || 0;
}

function updateShopCart(itemId, delta) {
  const idx = shopCart.findIndex((c) => c.itemId === itemId);
  if (idx === -1) {
    if (delta > 0) shopCart.push({ itemId, qty: Math.min(10, delta) });
    return;
  }
  const next = shopCart[idx].qty + delta;
  if (next <= 0) shopCart.splice(idx, 1);
  else shopCart[idx].qty = Math.min(10, next);
}

function getShopCartTotals() {
  let count = 0;
  let total = 0;
  for (const c of shopCart) {
    const item = findAddonById(c.itemId);
    if (!item) continue;
    count += c.qty;
    total += item.price * c.qty;
  }
  return { count, total };
}

const DISH_RATINGS = {
  b1: { pct: 96, reviews: "99+ ocen" },
  b2: { pct: 94, reviews: "99+ ocen" },
  sb1: { pct: 95, reviews: "99+ ocen" },
  sb2: { pct: 97, reviews: "99+ ocen" },
  l1: { pct: 97, reviews: "99+ ocen" },
  l2: { pct: 98, reviews: "99+ ocen" },
  l3: { pct: 93, reviews: "64 oceny" },
  sn1: { pct: 96, reviews: "99+ ocen" },
  sn2: { pct: 92, reviews: "48 ocen" },
  d1: { pct: 95, reviews: "99+ ocen" },
  d2: { pct: 97, reviews: "99+ ocen" },
};

const PAYMENT_METHODS = [
  { id: "Apple Pay", short: "Apple Pay", icon: ICONS.wallet, hint: "Autoryzacja Face ID · karta Visa ••4821", processing: "Potwierdzanie Apple Pay...", processingSub: "Autoryzacja Face ID" },
  { id: "BLIK", short: "BLIK", icon: ICONS.phone, hint: "6-cyfrowy kod z aplikacji banku", processing: "Potwierdź w aplikacji banku...", processingSub: "Oczekiwanie na akceptację BLIK" },
  { id: "Karta •••• 4821", short: "••4821", icon: ICONS.card, hint: "Zapisana karta Visa •••• 4821", processing: "Autoryzacja karty Visa ••4821...", processingSub: "Weryfikacja płatności" },
];

/* ---------- Scheduled Days & Addons ---------- */

function dateStepHTML(pillsMarkup) {
  return `<div class="kv-story-date-step">
    <div class="kv-story-date-step__head">
      <span>Wybierz dzień dostawy:</span>
      <button class="kv-story-date-step__cancel" data-action="cancel-date-step">Anuluj</button>
    </div>
    ${pillsMarkup}
  </div>`;
}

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

function loadAllCourierAddons() {
  try {
    const raw = JSON.parse(localStorage.getItem(ADDONS_STORAGE_KEY) || "{}");
    return raw && typeof raw === "object" ? raw : {};
  } catch {
    return {};
  }
}

function normalizeAddonEntry(entry) {
  if (typeof entry === "string") return { id: entry, qty: 1, method: "Apple Pay", paidAt: "" };
  if (entry && typeof entry === "object" && entry.id) {
    return {
      id: entry.id,
      qty: Math.max(1, Number(entry.qty) || 1),
      method: entry.method || "Apple Pay",
      paidAt: entry.paidAt || "",
    };
  }
  return null;
}

function loadCourierAddons(dayId = selectedStoryDayId) {
  const all = loadAllCourierAddons();
  const list = Array.isArray(all[dayId]) ? all[dayId] : [];
  return list.map(normalizeAddonEntry).filter(Boolean);
}

function saveCourierAddons(list, dayId = selectedStoryDayId) {
  try {
    const all = loadAllCourierAddons();
    all[dayId] = list;
    localStorage.setItem(ADDONS_STORAGE_KEY, JSON.stringify(all));
  } catch { /* ignore */ }
}

function getAddonQtyForDay(addonId, dayId) {
  return loadCourierAddons(dayId)
    .filter((entry) => entry.id === addonId)
    .reduce((sum, entry) => sum + entry.qty, 0);
}

function addPaidCourierAddon(itemId, dayId, qty, method) {
  const list = loadCourierAddons(dayId);
  const existing = list.find((entry) => entry.id === itemId);
  const now = new Date().toISOString();
  if (existing) {
    existing.qty += qty;
    existing.method = method;
    existing.paidAt = now;
  } else {
    list.push({ id: itemId, qty, method, paidAt: now });
  }
  saveCourierAddons(list, dayId);
}

function findAddonWithGroup(addonId) {
  for (const s of stories) {
    if (s.type === "addon-group" && Array.isArray(s.items)) {
      const found = s.items.find((it) => it.id === addonId);
      if (found) return { item: found, groupLabel: s.label };
    }
  }
  return null;
}

function findAddonById(addonId) {
  return findAddonWithGroup(addonId)?.item || null;
}

function addonDayPillsHTML(addonId) {
  return `<div class="kv-story-days" role="listbox" aria-label="Wybierz dzień dostawy kuriera">
    ${scheduledDays.map((d) => {
      const qty = getAddonQtyForDay(addonId, d.id);
      const isActive = d.id === selectedStoryDayId;
      return `<button class="kv-story-day ${isActive ? "is-active" : ""}" data-story-day="${d.id}">
        <span>${d.short}</span>${qty > 0 ? `<span class="kv-story-day__check">✓${qty > 1 ? `×${qty}` : ""}</span>` : ""}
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

/* ---------- Home Sections ---------- */

function storiesHTML() {
  const { done, total } = getPollProgress();
  const isComplete = done === total;
  return `
  <div class="kv-section" style="margin-top:10px;">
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
            <span class="kv-story__inner">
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

function getDietMealsForDay(dayId) {
  const dayIdx = Math.max(0, scheduledDays.findIndex((d) => d.id === dayId));
  const choices = loadPollChoices(dayId);
  return plannedDayPoll.meals.map((meal) => {
    const opt =
      meal.options.find((o) => o.id === choices[meal.id]) ||
      meal.options[dayIdx % meal.options.length] ||
      meal.options[0];
    const macros = dishMacros[opt.id] || { kcal: opt.kcal, protein: 20, fat: 15, carbs: 40 };
    const rating = DISH_RATINGS[opt.id] || { pct: 95, reviews: "99+ ocen" };
    return { mealLabel: meal.label, opt, macros, rating };
  });
}

function deliveriesCardHTML() {
  const day = getSelectedDay();
  const addons = loadCourierAddons(day.id)
    .map((entry) => {
      const match = findAddonWithGroup(entry.id);
      return match ? { entry, item: match.item, groupLabel: match.groupLabel } : null;
    })
    .filter(Boolean);
  const totalAddonQty = addons.reduce((s, x) => s + x.entry.qty, 0);
  const meals = getDietMealsForDay(day.id);
  const dayKcal = meals.reduce((sum, m) => sum + m.macros.kcal, 0);
  const activeTab = addons.length > 0 ? deliveriesTab : "diet";

  return `
  <section class="kv-section" id="kv-deliveries-card">
    <div class="kv-section__head">
      <div>
        <h2 class="kv-section__title">Twoje dostawy</h2>
        <p class="kv-section__sub kv-tabular">Pakiet ${plannedDayPoll.dietName} · ${day.short} · ${fmtInt(dayKcal)} kcal</p>
      </div>
      <button class="kv-link" data-action="open-addons">+ Dodaj produkt</button>
    </div>

    <div class="kv-hscroll kv-deliveries__days" role="tablist" aria-label="Dni aktywnej diety">
      ${scheduledDays.map((d) => {
        const count = loadCourierAddons(d.id).reduce((s, e) => s + e.qty, 0);
        const isActive = d.id === day.id;
        return `<button class="kv-deliv-day ${isActive ? "is-active" : ""}" data-action="delivery-day" data-day="${d.id}" role="tab" aria-selected="${isActive}">
          <span>${d.short}</span>
          ${count > 0 ? `<em class="kv-deliv-day__badge">+${count}</em>` : ""}
        </button>`;
      }).join("")}
    </div>

    ${addons.length > 0 ? `
      <div class="kv-deliv-switch" role="tablist" aria-label="Widok dostawy">
        <button class="kv-deliv-switch__btn ${activeTab === "diet" ? "is-active" : ""}" data-action="delivery-tab" data-tab-mode="diet" role="tab" aria-selected="${activeTab === "diet"}">
          Posiłki (${meals.length})
        </button>
        <button class="kv-deliv-switch__btn ${activeTab === "addons" ? "is-active" : ""}" data-action="delivery-tab" data-tab-mode="addons" role="tab" aria-selected="${activeTab === "addons"}">
          Dodatki (${totalAddonQty})
        </button>
      </div>` : ""}

    ${activeTab === "diet" ? `
      <div class="kv-deliv-agenda kv-deliv-panel-in" aria-label="Posiłki w diecie na ${day.short}">
        ${meals.map(({ mealLabel, opt, macros, rating }) => `
          <article class="kv-agenda-row">
            <div class="kv-agenda-row__thumb">
              ${media(opt.img)}
            </div>
            <div class="kv-agenda-row__main">
              <span class="kv-agenda-row__slot">${mealLabel}</span>
              <h3 class="kv-agenda-row__name">${opt.name}</h3>
              <span class="kv-agenda-row__macros">B ${macros.protein} g · W ${macros.carbs} g · T ${macros.fat} g</span>
            </div>
            <div class="kv-agenda-row__aside">
              <span class="kv-agenda-row__kcal">${macros.kcal} kcal</span>
              <span class="kv-agenda-row__rate">${rating.pct}% ocen</span>
            </div>
          </article>`).join("")}
      </div>` : `
      <div class="kv-deliv-agenda kv-deliv-panel-in" aria-label="Dodatki na ${day.short}">
        ${addons.map(({ entry, item, groupLabel }) => {
          const isJustAdded = lastAddedAddon && lastAddedAddon.dayId === day.id && lastAddedAddon.itemId === entry.id;
          return `
          <article class="kv-agenda-row ${isJustAdded ? "is-just-added" : ""}">
            <div class="kv-agenda-row__thumb">
              ${media(item.img)}
            </div>
            <div class="kv-agenda-row__main">
              <span class="kv-agenda-row__slot">${groupLabel}</span>
              <h3 class="kv-agenda-row__name">${item.name}</h3>
              <span class="kv-agenda-row__macros">${item.meta}</span>
            </div>
            <div class="kv-agenda-row__aside">
              <span class="kv-agenda-row__kcal">${entry.qty} szt.</span>
              <span class="kv-agenda-row__rate">Z dietą</span>
            </div>
          </article>`;
        }).join("")}
      </div>`}
  </section>`;
}

function refreshDeliveriesCard() {
  const card = document.getElementById("kv-deliveries-card");
  if (!card) return;
  card.outerHTML = deliveriesCardHTML();
  document
    .querySelector("#kv-deliveries-card .kv-deliv-day.is-active")
    ?.scrollIntoView({ inline: "nearest", block: "nearest" });
}

function heroHTML() {
  return `
  <section class="kv-hero-promo" data-action="open-nye-boxes" role="button" tabindex="0" aria-label="Zestawy sylwestrowe — przejdź do sklepu">
    <div class="kv-hero-promo__content">
      <span class="kv-hero-promo__eyebrow">Oferta sezonowa</span>
      <h2 class="kv-hero-promo__title">Zestawy sylwestrowe</h2>
      <p class="kv-hero-promo__sub">Boxy sushi i maślane croissanty od 60 zł</p>
      <span class="kv-hero-promo__cta">Zobacz zestawy ${ICONS.arrow}</span>
    </div>
    <div class="kv-hero-promo__img">
      <img src="/assets/img/addons/sushi-mix.jpg" alt="Zestawy sylwestrowe" onerror="this.remove()" />
    </div>
  </section>`;
}

function goalsHTML() {
  return `
  <section class="kv-section">
    <div class="kv-section__head">
      <div>
        <h2 class="kv-section__title">Pakiety z wyborem menu</h2>
        <p class="kv-section__sub">Dopasuj kaloryczność i dni dostawy</p>
      </div>
    </div>
    <div class="kv-hscroll kv-goals">
      ${goals.map((g, i) => `
        <button class="kv-pill-category ${i === 0 ? "is-active" : ""}" data-goal="${g.id}">
          ${g.label}
        </button>`).join("")}
    </div>
    <div class="kv-hscroll" id="kv-packages">
      ${packages.map(packageCardHTML).join("")}
    </div>
  </section>`;
}

function packageCardHTML(p) {
  const discount = Math.round((1 - p.price / p.oldPrice) * 100);
  return `
  <article class="kv-package-card ${p.featured ? "is-featured" : ""}" data-goals="${p.goals.join(" ")}" data-package="${p.id}">
    <div class="kv-package-card__media kv-media">
      <span class="kv-media__placeholder" aria-hidden="true">${ICONS.plate}</span>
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
        <span class="kv-package-card__rating">${fmtPl(p.rating).replace("0", "")} <small>(${fmtInt(p.reviews)})</small></span>
      </div>
      <p class="kv-package-card__dishes"><b>${p.dishes}</b> dań dziennie do wyboru</p>
      <ul class="kv-package-card__perks">${p.perks.map((x) => `<li>${x}</li>`).join("")}</ul>
      <div class="kv-package-card__social">
        ${fmtInt(p.weekly)} zamówień w tym tygodniu
      </div>
      <button class="kv-btn-primary" data-action="choose" data-name="${p.name}">Wybierz pakiet ${ICONS.arrow}</button>
    </div>
  </article>`;
}

/* ---------- Nutrition & Health State ---------- */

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
  const chosenIds = Object.values(choices);
  if (chosenIds.length === 0) {
    return getDietMealsForDay(selectedStoryDayId).reduce(
      (acc, m) => ({
        kcal: acc.kcal + m.macros.kcal,
        protein: acc.protein + m.macros.protein,
        fat: acc.fat + m.macros.fat,
        carbs: acc.carbs + m.macros.carbs,
      }),
      { kcal: 0, protein: 0, fat: 0, carbs: 0 },
    );
  }
  return chosenIds.reduce(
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
  const h = 26;
  const pts = values.map((v, i) => {
    const x = (i / Math.max(1, values.length - 1)) * w;
    const y = h - ((v - min) / Math.max(0.1, max - min)) * (h - 6) - 3;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const last = pts[pts.length - 1].split(",");
  return `<svg class="kv-sparkline" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
    <polyline fill="none" stroke="var(--kv-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${pts.join(" ")}" />
    <circle cx="${last[0]}" cy="${last[1]}" r="3" fill="var(--kv-green)" />
  </svg>`;
}

function barsSVG(values, color = "var(--kv-ink)") {
  const max = Math.max(...values, 1);
  const w = 116;
  const h = 30;
  const gap = 5;
  const bw = (w - gap * (values.length - 1)) / values.length;
  return `<svg class="kv-bars-svg" viewBox="0 0 ${w} ${h}" aria-hidden="true">
    ${values.map((v, i) => {
      const bh = Math.max(4, Math.round((v / max) * (h - 4)));
      const x = i * (bw + gap);
      const y = h - bh;
      const isLast = i === values.length - 1;
      return `<rect x="${x.toFixed(1)}" y="${y}" width="${bw.toFixed(1)}" height="${bh}" rx="2.5" fill="${color}" opacity="${isLast ? 1 : 0.28}" />`;
    }).join("")}
  </svg>`;
}

function getAllPaidAddons() {
  const rows = [];
  for (const d of scheduledDays) {
    const entries = loadCourierAddons(d.id);
    for (const e of entries) {
      const item = findAddonById(e.itemId);
      if (item) rows.push({ day: d, item, qty: e.qty });
    }
  }
  return rows;
}

/* ---------- Profile View ---------- */

function profileViewHTML() {
  const totals = getNutritionTotals();
  const st = loadFitatuState();
  const coins = loadVikingCoins();
  const paidAddons = getAllPaidAddons();
  const standaloneOrders = loadStandaloneOrders();
  const totalOrdersCount = 1 + paidAddons.length + standaloneOrders.length;
  const kcalPct = Math.min(100, Math.round((totals.kcal / weightGoal.kcalTarget) * 100));
  const waterPct = Math.min(100, Math.round((st.waterMl / weightGoal.waterTargetMl) * 100));
  const deltaNum = st.currentWeight - weightGoal.startWeight;
  const delta = `${deltaNum > 0 ? "+" : ""}${deltaNum.toFixed(1).replace(".", ",")}`;
  const isAccount = profileTab === "account";
  const macros = [
    { label: "Białko", val: totals.protein, target: weightGoal.macrosTarget.protein, color: "var(--kv-ink)" },
    { label: "Tłuszcze", val: totals.fat, target: weightGoal.macrosTarget.fat, color: "var(--kv-gold)" },
    { label: "Węglowodany", val: totals.carbs, target: weightGoal.macrosTarget.carbs, color: "var(--kv-slate-badge)" },
  ];

  return `
  <div id="kv-health-root">
    <header class="kv-shop-header">
      <div>
        <h1 class="kv-shop-header__title">Profil</h1>
        <p class="kv-shop-header__sub">${user.firstName} · ${selectedCity}</p>
      </div>
      <span class="kv-profile-btn" aria-label="Profil">${user.initials}</span>
    </header>

    <section class="kv-prof-hero" aria-label="Podsumowanie konta">
      <div class="kv-prof-hero__plan">
        <div>
          <span class="kv-prof-hero__status"><i aria-hidden="true"></i>Aktywny plan</span>
          <div class="kv-prof-hero__title"><b>Pakiet COMFORT</b> · 2000 kcal</div>
          <p class="kv-prof-hero__sub">Dostawy do Pt 18.12 · ${selectedCity}</p>
        </div>
        <button class="kv-prof-hero__manage" data-action="open-diet-tab">Zmień ${ICONS.arrow}</button>
      </div>
      <div class="kv-prof-stats">
        <button data-action="open-viking-qr">
          <b>${coins} pkt</b>
          <small>Skarbonka</small>
        </button>
        <button data-action="open-home-deliveries">
          <b>${scheduledDays.length} dni</b>
          <small>Zaplanowane</small>
        </button>
        <button data-action="profile-tab" data-tab-mode="progress">
          <b class="is-green">${delta} kg</b>
          <small>Masa ciała</small>
        </button>
      </div>
    </section>

    <div class="kv-prof-switch-wrap">
      <div class="kv-diet-switch" role="tablist" aria-label="Widok profilu">
        <button class="kv-diet-switch__btn ${isAccount ? "is-active" : ""}" data-action="profile-tab" data-tab-mode="account" role="tab" aria-selected="${isAccount}">
          Konto
        </button>
        <button class="kv-diet-switch__btn ${!isAccount ? "is-active" : ""}" data-action="profile-tab" data-tab-mode="progress" role="tab" aria-selected="${!isAccount}">
          Bilans i pomiary
        </button>
      </div>
    </div>

    ${isAccount ? `
      <section class="kv-prof-piggy" aria-label="Skarbonka i polecenia">
        <div class="kv-prof-piggy__top">
          <div>
            <span class="kv-qr-wallet__eyebrow">Saldo Skarbonki</span>
            <div class="kv-qr-wallet__bal">
              <b>${coins}</b> <span>pkt</span>
            </div>
            <span class="kv-qr-wallet__rate">1000 pkt = 10 zł zniżki</span>
          </div>
          <button class="kv-prof-piggy__qr-btn" data-action="open-viking-qr">
            ${ICONS.qr}
            <span>Kod QR</span>
          </button>
        </div>

        <div class="kv-prof-ref">
          <div class="kv-prof-ref__info">
            <span>Poleć znajomemu · <b>50 zł</b></span>
            <small>Kod polecający: <code>Nj2hp1</code></small>
          </div>
          <button class="kv-prof-ref__copy" data-action="copy-referral">Kopiuj</button>
        </div>
      </section>

      <div class="kv-prof-group">
        <span class="kv-prof-group__label">Zamówienia i dostawy</span>
        <div class="kv-profile-list">
          <button class="kv-profile-row" data-action="open-orders-history">
            <span class="kv-profile-row__left"><span class="kv-profile-row__icon">${ICONS.receipt}</span>Historia zamówień</span>
            <span class="kv-profile-row__right">${pluralPl(totalOrdersCount, "pozycja", "pozycje", "pozycji")} ›</span>
          </button>
          <button class="kv-profile-row" data-action="open-diet-tab">
            <span class="kv-profile-row__left"><span class="kv-profile-row__icon">${ICONS.pin}</span>Miasto dostawy</span>
            <span class="kv-profile-row__right">${selectedCity} ›</span>
          </button>
          <button class="kv-profile-row" data-action="open-viking-map">
            <span class="kv-profile-row__left"><span class="kv-profile-row__icon">${ICONS.store}</span>Punkty stacjonarne Viking Point</span>
            <span class="kv-profile-row__right"><em class="kv-badge kv-badge--gold">${pluralPl(vikingPoints.length, "punkt", "punkty", "punktów")}</em> ›</span>
          </button>
          <button class="kv-profile-row" data-action="profile-item" data-label="Metody płatności">
            <span class="kv-profile-row__left"><span class="kv-profile-row__icon">${ICONS.card}</span>Metody płatności</span>
            <span class="kv-profile-row__right">Apple Pay · ••4821 ›</span>
          </button>
          <button class="kv-profile-row" data-action="profile-item" data-label="Faktury i kody rabatowe">
            <span class="kv-profile-row__left"><span class="kv-profile-row__icon">${ICONS.file}</span>Faktury i kody rabatowe</span>
            <span class="kv-profile-row__right">›</span>
          </button>
        </div>
      </div>

      <div class="kv-prof-group">
        <span class="kv-prof-group__label">Pomoc i ustawienia</span>
        <div class="kv-profile-list">
          <button class="kv-profile-row" data-action="open-viking-bot">
            <span class="kv-profile-row__left"><span class="kv-profile-row__icon">${ICONS.chat}</span>Pomoc online</span>
            <span class="kv-profile-row__right">›</span>
          </button>
          <button class="kv-profile-row" data-action="toggle-notif" role="switch" aria-checked="${notifEnabled}">
            <span class="kv-profile-row__left"><span class="kv-profile-row__icon">${ICONS.bell}</span>Powiadomienia o dostawie</span>
            <span class="kv-ios-toggle ${notifEnabled ? "is-on" : ""}" aria-hidden="true"><i></i></span>
          </button>
          <button class="kv-profile-row" data-action="profile-item" data-label="Dane konta i zgody">
            <span class="kv-profile-row__left"><span class="kv-profile-row__icon">${ICONS.user}</span>Dane konta i zgody</span>
            <span class="kv-profile-row__right">›</span>
          </button>
          <button class="kv-profile-row kv-profile-row--danger" data-action="profile-item" data-label="Wylogowanie">
            Wyloguj się
          </button>
        </div>
      </div>
    ` : `
      <section class="kv-nutrition-card" aria-label="Bilans kalorii i makroskładników">
        <div class="kv-nutrition-card__head">
          <span class="kv-nutrition-card__title">Bilans z diety · ${getSelectedDay().short}</span>
          <button class="kv-link" data-action="pick-diet">Zmień kaloryczność</button>
        </div>
        <div class="kv-nutrition-card__main">
          <div class="kv-nutrition-card__kcal">
            <b>${fmtInt(totals.kcal)}</b><span>/ ${fmtInt(weightGoal.kcalTarget)} kcal</span>
          </div>
          <span class="kv-badge kv-badge--gold">${kcalPct}% planu</span>
        </div>
        <div class="kv-progress-track">
          <div class="kv-progress-fill" style="width:${kcalPct}%"></div>
        </div>
        <div class="kv-macros-grid">
          ${macros.map((m) => {
            const pct = Math.min(100, Math.round((m.val / m.target) * 100));
            return `<div class="kv-macro">
              <div class="kv-macro__head"><span>${m.label}</span><span>${m.val}/${m.target} g</span></div>
              <div class="kv-macro__bar"><span style="width:${pct}%;background:${m.color}"></span></div>
            </div>`;
          }).join("")}
        </div>
      </section>

      <section class="kv-metrics-group" aria-label="Pomiary dzienne">
        <div class="kv-metric-row">
          <div class="kv-metric-row__info">
            <span class="kv-metric-row__label">Masa ciała · cel ${weightGoal.targetWeight.toFixed(1).replace(".", ",")} kg</span>
            <div class="kv-metric-row__val">
              <b>${st.currentWeight.toFixed(1).replace(".", ",")} kg</b>
              <span class="kv-metric-row__delta">${delta} kg</span>
            </div>
          </div>
          <div class="kv-metric-row__controls">
            <div class="kv-metric-row__chart">${sparklineSVG(st.history)}</div>
            <div class="kv-mini-stepper">
              <button data-action="weight-minus" aria-label="Zmniejsz wagę">−</button>
              <button data-action="weight-plus" aria-label="Zwiększ wagę">+</button>
            </div>
          </div>
        </div>

        <div class="kv-metric-row">
          <div class="kv-metric-row__info">
            <span class="kv-metric-row__label">Nawodnienie · ${waterPct}% celu</span>
            <div class="kv-metric-row__val">
              <b>${(st.waterMl / 1000).toFixed(2).replace(".", ",")} l</b>
              <span>/ 2,00 l</span>
            </div>
          </div>
          <div class="kv-metric-row__controls">
            <button class="kv-metric-action-btn" data-action="add-water">+250 ml</button>
          </div>
        </div>

        <div class="kv-metric-row">
          <div class="kv-metric-row__info">
            <span class="kv-metric-row__label">Kroki · ostatnie 7 dni</span>
            <div class="kv-metric-row__val">
              <b>${fmtInt(st.steps)}</b>
              <span>/ ${fmtInt(weightGoal.stepsTarget)}</span>
            </div>
          </div>
          <div class="kv-metric-row__controls">
            <div class="kv-metric-row__chart">${barsSVG(st.stepsWeek)}</div>
            <button class="kv-metric-action-btn" data-action="add-steps">+1000</button>
          </div>
        </div>

        <div class="kv-metric-row">
          <div class="kv-metric-row__info">
            <span class="kv-metric-row__label">Sen · ostatnia noc</span>
            <div class="kv-metric-row__val">
              <b>${weightGoal.sleepHours}</b>
            </div>
          </div>
          <div class="kv-metric-row__controls">
            <span class="kv-tag">Jakość ${weightGoal.sleepQuality}%</span>
          </div>
        </div>
      </section>
    `}
    <p class="kv-footnote">Kuchnia Vikinga · wersja 4.0</p>
  </div>`;
}

function refreshFitatuCard() {
  const root = document.getElementById("kv-health-root");
  if (!root) return;
  const scroller = document.getElementById("kv-scroll");
  const prevTop = scroller ? scroller.scrollTop : 0;
  root.outerHTML = profileViewHTML();
  if (scroller) scroller.scrollTop = prevTop;
}

function openOrdersHistory() {
  clearTimeout(ordersSheetCloseTimer);
  const backdrop = document.getElementById("kv-orders-sheet");
  if (!backdrop) return;
  const paidAddons = getAllPaidAddons();
  const standaloneOrders = loadStandaloneOrders();
  backdrop.innerHTML = `
    <div class="kv-checkout-sheet">
      <div class="kv-checkout-sheet__handle"></div>
      <div class="kv-checkout-sheet__head">
        <div>
          <h3>Historia zamówień</h3>
          <p>Aktywne plany i zamówienia ze sklepu · ${selectedCity}</p>
        </div>
        <button class="kv-checkout-sheet__close" data-action="close-orders-history" aria-label="Zamknij">×</button>
      </div>

      <div class="kv-checkout-sheet__body">
        <div class="kv-orders-list">
          <div class="kv-order-item is-primary">
            ${media("/assets/img/pkg-comfort.jpg")}
            <div class="kv-order-item__info">
              <div class="kv-order-item__top">
                <b>Pakiet COMFORT · 2000 kcal</b>
                <span class="kv-badge kv-badge--green">Aktywny</span>
              </div>
              <p>5 posiłków · Pon 14.12 – Pt 18.12</p>
              <strong>354,95 zł</strong>
            </div>
          </div>

          ${standaloneOrders.map((ord) => {
            const firstItem = ord.items?.[0] || {};
            const totalQty = (ord.items || []).reduce((s, i) => s + i.qty, 0);
            const title = ord.items?.length > 1
              ? `${firstItem.name} (+${ord.items.length - 1})`
              : `${firstItem.name}${totalQty > 1 ? ` × ${totalQty}` : ""}`;
            return `
            <div class="kv-order-item">
              ${media(firstItem.img)}
              <div class="kv-order-item__info">
                <div class="kv-order-item__top">
                  <b>${title}</b>
                  <strong>${fmtPl(ord.total)} zł</strong>
                </div>
                <p>Kurier (${ord.city}) · ${ord.dateLabel}</p>
              </div>
            </div>`;
          }).join("")}

          ${paidAddons.map((entry) => `
            <div class="kv-order-item">
              ${media(entry.item.img)}
              <div class="kv-order-item__info">
                <div class="kv-order-item__top">
                  <b>${entry.item.name}${entry.qty > 1 ? ` × ${entry.qty}` : ""}</b>
                  <strong>${fmtPl(entry.item.price * entry.qty)} zł</strong>
                </div>
                <p>Dostawa z dietą · ${entry.day.short}</p>
              </div>
            </div>`).join("")}

          ${paidAddons.length === 0 && standaloneOrders.length === 0 ? `
            <div class="kv-orders-empty">
              Brak dodatkowych zamówień ze sklepu. Produkty możesz dołączyć bezpłatnie do dostawy diety lub zamówić na wybrany dzień.
            </div>` : ""}
        </div>
      </div>

      <div class="kv-checkout-sheet__footer">
        <button class="kv-btn-primary" data-action="close-orders-history">Zamknij</button>
      </div>
    </div>`;
  void backdrop.offsetHeight;
  requestAnimationFrame(() => {
    backdrop.classList.add("is-open");
  });
}

function closeOrdersHistory() {
  clearTimeout(ordersSheetCloseTimer);
  const backdrop = document.getElementById("kv-orders-sheet");
  if (!backdrop) return;
  backdrop.classList.remove("is-open");
  ordersSheetCloseTimer = setTimeout(() => {
    if (!backdrop.classList.contains("is-open")) {
      backdrop.innerHTML = "";
    }
  }, 260);
}

/* ---------- Secondary Section Templates ---------- */

function trustHTML() {
  return `
  <div class="kv-trust" aria-label="Opinie klientów">
    <div class="kv-trust__item"><b>${String(trust.rating).replace(".", ",")}</b><small>średnia ocena</small></div>
    <div class="kv-trust__item"><b>${trust.reviews}</b><small>ocen klientów</small></div>
    <div class="kv-trust__item"><b>${trust.recommend}%</b><small>stałych zamówień</small></div>
  </div>`;
}

function dishesHTML() {
  return `
  <section class="kv-section">
    <div class="kv-section__head">
      <div>
        <h2 class="kv-section__title">Dziś w menu</h2>
        <p class="kv-section__sub">Piątek · przykładowe dania z pakietów</p>
      </div>
      <button class="kv-link" data-action="menu">Pełne menu</button>
    </div>
    <div class="kv-hscroll">
      ${dishes.map((d) => `
        <article class="kv-dish-card">
          <div class="kv-media kv-media--light" style="aspect-ratio:4/3;border-radius:10px;">
            <span class="kv-media__placeholder" aria-hidden="true">${ICONS.plate}</span>
            <img src="${d.img}" alt="" loading="lazy" onerror="this.remove()" />
            <span class="kv-badge kv-badge--glass" style="position:absolute;z-index:2;left:6px;bottom:6px;">${d.kcal} kcal</span>
          </div>
          <h3 class="kv-dish-card__name">${d.name}</h3>
          <div class="kv-dish-card__foot">
            <span class="kv-tag">${d.tag}</span>
            <span class="kv-rating-green">${d.rating}% ocen</span>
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
        <h2 class="kv-section__title">Opinie klientów</h2>
        <p class="kv-section__sub">Relacje osób korzystających z cateringu</p>
      </div>
      <button class="kv-link" data-action="community">Więcej</button>
    </div>
    <div class="kv-tabs" role="tablist">
      <button class="is-active" data-tab="foryou">Najnowsze</button>
      <button data-tab="following">Obserwowane</button>
      <button data-tab="challenge">Redukcja</button>
    </div>
    ${posts.map((p) => `
      <article class="kv-post" data-post="${p.id}">
        <div class="kv-post__head">
          <span class="kv-avatar" style="background:${p.color}">${p.initials}</span>
          <div class="kv-post__who">
            <b>${p.author} ${p.verified ? `<span class="kv-verified">${ICONS.verified}</span>` : ""}</b>
            <small>${p.meta} · ${p.time}</small>
          </div>
        </div>
        <div class="kv-post__media kv-media">
          <span class="kv-media__placeholder" aria-hidden="true">${ICONS.plate}</span>
          <img src="${p.img}" alt="" loading="lazy" onerror="this.remove()" />
          <span class="kv-badge kv-badge--glass">${p.diet}</span>
          <span class="kv-badge kv-badge--dark">${p.kcal}</span>
        </div>
        <p class="kv-post__text">${p.text} ${p.tags.map((t) => `<span class="kv-hashtag">${t}</span>`).join(" ")}</p>
        <div class="kv-post__foot">
          <button class="kv-react" data-action="like" data-count="${p.likes}" aria-label="Polub">${ICONS.heart}<span>${p.likes}</span></button>
          <button class="kv-react" data-action="comments" aria-label="Komentarze">${ICONS.comment}<span>${p.comments}</span></button>
          <button class="kv-react" data-action="share" aria-label="Udostępnij">${ICONS.share}</button>
          <button class="kv-btn-ghost" data-action="choose" data-name="${p.diet}">Sprawdź pakiet</button>
        </div>
      </article>`).join("")}
  </section>`;
}

/* ---------- Shop Cards & Home Carousels ---------- */

function shopProductCardHTML(p, extraClass = "") {
  const cartQty = getCartQty(p.id);
  return `
    <article class="kv-shop-card ${extraClass} ${cartQty > 0 ? "is-in-cart" : ""}">
      <div class="kv-shop-card__media">
        ${media(p.img)}
        ${cartQty > 0 ? `
          <div class="kv-shop-stepper">
            <button data-action="shop-dec" data-item="${p.id}" aria-label="Usuń 1">−</button>
            <span>${cartQty}</span>
            <button data-action="shop-add" data-item="${p.id}" aria-label="Dodaj 1">+</button>
          </div>` : `
          <button class="kv-shop-add-btn" data-action="shop-add" data-item="${p.id}" aria-label="Dodaj ${p.name}">+</button>`}
      </div>
      <h3 class="kv-shop-card__name">${p.name}</h3>
      <p class="kv-shop-card__meta">${p.meta}</p>
      <div class="kv-shop-card__price">${fmtPl(p.price)} zł</div>
    </article>`;
}

function homeShopCarouselsHTML() {
  const sections = [
    { id: "addons-desery", title: "Desery i lunch", sub: "Porcje bez dodatku cukru oraz kanapki na ciepło" },
    { id: "addons-boxy", title: "Boxy i sushi", sub: "Zestawy 12–30 szt. na spotkania i do biura" },
  ];
  return `
  <div id="kv-home-carousels">
    ${sections.map((sec) => {
      const items = getShopProducts(sec.id);
      return `
      <section class="kv-section kv-home-carousel-sec">
        <div class="kv-section__head">
          <div>
            <h2 class="kv-section__title">${sec.title}</h2>
            <p class="kv-section__sub">${sec.sub}</p>
          </div>
          <button class="kv-link" data-action="open-shop-cat" data-cat="${sec.id}">Wszystkie</button>
        </div>
        <div class="kv-hscroll kv-home-prod-track" aria-label="${sec.title}">
          ${items.map((p) => shopProductCardHTML(p, "kv-shop-card--carousel")).join("")}
        </div>
      </section>`;
    }).join("")}
  </div>`;
}

function refreshHomeCarousels() {
  const root = document.getElementById("kv-home-carousels");
  if (!root) return;
  const prevScrolls = [...root.querySelectorAll(".kv-home-prod-track")].map((t) => t.scrollLeft);
  root.outerHTML = homeShopCarouselsHTML();
  const nextRoot = document.getElementById("kv-home-carousels");
  if (nextRoot) {
    nextRoot.querySelectorAll(".kv-home-prod-track").forEach((t, i) => {
      if (prevScrolls[i]) t.scrollLeft = prevScrolls[i];
    });
  }
}

function referralHTML() {
  return `
  <section class="kv-referral">
    <div class="kv-referral__top">
      <div>
        <h3>50 zł za polecenie</h3>
        <p>Znajomy otrzymuje 50 zł zniżki na pierwsze zamówienie, a Ty 50 zł w punktach Skarbonki.</p>
      </div>
    </div>
    <div class="kv-referral__actions">
      <span class="kv-referral__code">Kod: <code>Nj2hp1</code></span>
      <button class="kv-btn-ghost" data-action="refer">Udostępnij link ${ICONS.share.replace("<svg", '<svg width="14" height="14"')}</button>
    </div>
  </section>
  <p class="kv-footnote">Kuchnia Vikinga · dostawy nocne i poranne pod drzwi</p>`;
}

function homeViewHTML() {
  return `
    ${headerHTML()}
    ${storiesHTML()}
    ${deliveriesCardHTML()}
    ${heroHTML()}
    ${homeShopCarouselsHTML()}
    ${referralHTML()}`;
}

/* ---------- Sklep View ---------- */

function shopViewHTML() {
  const categories = getShopCategories();
  const products = getShopProducts(shopCategory);
  return `
  <div id="kv-shop-root">
    <header class="kv-shop-header">
      <div>
        <h1 class="kv-shop-header__title">Sklep</h1>
        <p class="kv-shop-header__sub">Bezpłatna dostawa z aktywną dietą</p>
      </div>
      <button class="kv-profile-btn" aria-label="Profil" data-action="open-profile">${user.initials}</button>
    </header>

    <section class="kv-section kv-shop-cats-sec">
      <div class="kv-hscroll kv-shop-cats" role="tablist" aria-label="Kategorie sklepu">
        ${categories.map((c) => `
          <button class="kv-pill-category ${c.id === shopCategory ? "is-active" : ""}" data-action="shop-cat" data-cat="${c.id}" role="tab" aria-selected="${c.id === shopCategory}">
            ${c.label}
          </button>`).join("")}
      </div>
    </section>

    <section class="kv-shop-grid" aria-label="Produkty w sklepie">
      ${products.map((p) => shopProductCardHTML(p)).join("")}
    </section>
  </div>`;
}

/* ---------- Dieta View & Configurator ---------- */

function getFilteredReadyDiets(catId = dietReadyFilter) {
  if (catId === "all") return readyDiets;
  return readyDiets.filter((d) => d.cats.includes(catId));
}

function dietViewHTML() {
  const isMenu = dietProgram === "menu-choice";
  const perks = isMenu
    ? [
        "Codzienny wybór spośród 8 do 40 dań w zależności od pakietu",
        "Wymiana poszczególnych posiłków w aplikacji bez dopłat",
      ]
    : [
        `${readyDiets.length} stałych jadłospisów układanych przez dietetyków`,
        "Niższa stawka dzienna niż w pakietach z wyborem dań",
      ];
  const filteredReady = getFilteredReadyDiets();

  return `
  <div id="kv-diet-root">
    <header class="kv-shop-header">
      <div>
        <h1 class="kv-shop-header__title">Dieta</h1>
        <p class="kv-shop-header__sub">Pakiety z wyborem dań i stałe jadłospisy</p>
      </div>
      <button class="kv-profile-btn" aria-label="Profil" data-action="open-profile">${user.initials}</button>
    </header>

    <div class="kv-city-bar">
      <div class="kv-city-bar__row">
        <div class="kv-city-bar__info">
          <span class="kv-city-bar__pin" aria-hidden="true">${ICONS.pin}</span>
          <span>Miasto dostawy: <b>${selectedCity}</b></span>
        </div>
        <button class="kv-city-bar__btn" data-action="toggle-city-picker">${cityPickerOpen ? "Gotowe" : "Zmień"}</button>
      </div>
      ${cityPickerOpen ? `
        <div class="kv-city-chips" role="listbox" aria-label="Wybierz miasto dostawy">
          ${deliveryCities.map((c) => `
            <button class="kv-city-chip ${c === selectedCity ? "is-active" : ""}" data-action="pick-city" data-city="${c}">${c}</button>
          `).join("")}
        </div>` : ""}
    </div>

    <section class="kv-diet-switch-sec">
      <div class="kv-diet-switch" role="tablist" aria-label="Wybierz program">
        <button class="kv-diet-switch__btn ${isMenu ? "is-active" : ""}" data-action="diet-program" data-program="menu-choice" role="tab" aria-selected="${isMenu}">
          Wybór menu
        </button>
        <button class="kv-diet-switch__btn ${!isMenu ? "is-active" : ""}" data-action="diet-program" data-program="ready-diet" role="tab" aria-selected="${!isMenu}">
          Gotowa dieta
        </button>
      </div>

      <ul class="kv-diet-perks">
        ${perks.map((txt) => `<li><span class="kv-diet-perks__check" aria-hidden="true">✓</span><span>${txt}</span></li>`).join("")}
      </ul>
    </section>

    ${isMenu ? `
      <section class="kv-section kv-diet-list-sec">
        <div class="kv-section__head">
          <div>
            <h2 class="kv-section__title">Pakiety z wyborem dań</h2>
            <p class="kv-section__sub">Dopasuj kaloryczność, liczbę posiłków i dni</p>
          </div>
          <span class="kv-tag">${pluralPl(menuChoicePackages.length, "pakiet", "pakiety", "pakietów")}</span>
        </div>
        <div class="kv-diet-pkg-list">
          ${menuChoicePackages.map((p) => {
            const expanded = expandedDietIds.has(`m:${p.id}`);
            return `
            <article class="kv-diet-pkg-card">
              <div class="kv-diet-pkg-card__media" data-action="open-diet-config" data-program="menu-choice" data-id="${p.id}">
                ${media(p.img)}
                ${p.badge ? `<span class="kv-diet-pkg-card__badge kv-badge kv-badge--green">${p.badge}</span>` : ""}
                <div class="kv-diet-pkg-card__price-pill">od <b>${fmtPl(p.price)} zł</b> / dzień</div>
              </div>
              <div class="kv-diet-pkg-card__body">
                <div class="kv-diet-pkg-card__top">
                  <div>
                    <h3 class="kv-diet-pkg-card__title">${p.name}</h3>
                    <p class="kv-diet-pkg-card__dishes"><b>${pluralPl(p.dishes, "danie", "dania", "dań")}</b> dziennie do wyboru</p>
                  </div>
                  <button class="kv-diet-select-btn" data-action="open-diet-config" data-program="menu-choice" data-id="${p.id}">
                    Wybierz ${ICONS.arrow}
                  </button>
                </div>
                <button class="kv-diet-more-toggle" data-action="diet-toggle-more" data-id="m:${p.id}" aria-expanded="${expanded}">
                  <span>${expanded ? "Ukryj szczegóły" : "Opis i przykładowe dania"}</span>
                  <span class="kv-diet-more-toggle__chev ${expanded ? "is-open" : ""}">${ICONS.chevron}</span>
                </button>
                ${expanded ? `
                  <div class="kv-diet-more">
                    <p>${p.desc}</p>
                    <div class="kv-diet-samples">
                      ${p.samples.map((s) => `<span>• ${s}</span>`).join("")}
                    </div>
                  </div>` : ""}
              </div>
            </article>`;
          }).join("")}
        </div>
      </section>
    ` : `
      <section class="kv-section kv-diet-filters-sec">
        <div class="kv-hscroll kv-diet-filters" role="tablist" aria-label="Kategorie gotowych diet">
          ${readyDietCategories.map((c) => {
            const cnt = getFilteredReadyDiets(c.id).length;
            const active = c.id === dietReadyFilter;
            return `<button class="kv-pill-category ${active ? "is-active" : ""}" data-action="diet-filter" data-cat="${c.id}" role="tab" aria-selected="${active}">
              ${c.label} <em class="kv-diet-filter-cnt">${cnt}</em>
            </button>`;
          }).join("")}
        </div>
      </section>

      <section class="kv-section kv-diet-list-sec">
        <div class="kv-section__head">
          <div>
            <h2 class="kv-section__title">Gotowe jadłospisy</h2>
            <p class="kv-section__sub">Stałe plany kaloryczne i diety eliminacyjne</p>
          </div>
          <span class="kv-tag">${pluralPl(filteredReady.length, "dieta", "diety", "diet")}</span>
        </div>
        <div class="kv-ready-diet-list">
          ${filteredReady.map((d) => {
            const expanded = expandedDietIds.has(`r:${d.id}`);
            return `
            <article class="kv-ready-diet-card">
              <div class="kv-ready-diet-card__main" data-action="open-diet-config" data-program="ready-diet" data-id="${d.id}">
                <div class="kv-ready-diet-card__thumb">${media(d.img)}</div>
                <div class="kv-ready-diet-card__info">
                  <h3 class="kv-ready-diet-card__title">${d.name}</h3>
                  <div class="kv-ready-diet-card__meta">
                    <span class="kv-ready-diet-card__star">${d.rating.toFixed(2).replace(".", ",")}</span>
                    ${d.likePct ? `<span>· ${d.likePct}% pozytywnych</span>` : ""}
                    <span>· ${d.reviewsLabel}</span>
                  </div>
                  <div class="kv-ready-diet-card__price">od <b>${fmtPl(d.price)} zł</b> / dzień</div>
                </div>
              </div>
              <p class="kv-ready-diet-card__desc">${d.shortDesc}</p>
              <div class="kv-ready-diet-card__foot">
                <button class="kv-diet-more-toggle" data-action="diet-toggle-more" data-id="r:${d.id}" aria-expanded="${expanded}">
                  <span>${expanded ? "Ukryj opis" : "Szczegóły i kaloryczność"}</span>
                  <span class="kv-diet-more-toggle__chev ${expanded ? "is-open" : ""}">${ICONS.chevron}</span>
                </button>
                <button class="kv-diet-select-btn" data-action="open-diet-config" data-program="ready-diet" data-id="${d.id}">
                  Wybierz ${ICONS.arrow}
                </button>
              </div>
              ${expanded ? `
                <div class="kv-diet-more">
                  <p>${d.fullDesc}</p>
                  <div class="kv-diet-samples">
                    <span>Dostępne warianty: ${d.isDetox ? "5 soków dziennie (ok. 1100 kcal)" : `${d.kcals.join(" / ")} kcal`}</span>
                  </div>
                </div>` : ""}
            </article>`;
          }).join("")}
        </div>
      </section>
    `}
  </div>`;
}

function refreshDietView() {
  const root = document.getElementById("kv-diet-root");
  if (!root) return;
  const scroller = document.getElementById("kv-scroll");
  const prevTop = scroller ? scroller.scrollTop : 0;
  root.outerHTML = dietViewHTML();
  if (scroller) scroller.scrollTop = prevTop;
}

const KCAL_SURCHARGE = { 1200: 0, 1500: 2, 1800: 4, 2000: 6, 2500: 10, 3000: 14 };
const MEAL_MULTIPLIER = { 3: 0.88, 4: 0.94, 5: 1.0 };
const DAYS_DISCOUNT = { 5: 0, 10: 0, 15: 5, 20: 10 };

function calcDietPricing(state) {
  const { item, kcal, meals, days } = state;
  const isDetox = Boolean(item.isDetox);
  const surcharge = isDetox ? 0 : (KCAL_SURCHARGE[kcal] ?? 4);
  const mealMult = isDetox ? 1 : (MEAL_MULTIPLIER[meals] ?? 1);
  const discountPct = DAYS_DISCOUNT[days] ?? 0;
  const baseDaily = Number(((item.price + surcharge) * mealMult).toFixed(2));
  const daily = Number((baseDaily * (1 - discountPct / 100)).toFixed(2));
  const oldTotal = Number((baseDaily * days).toFixed(2));
  const total = Number((daily * days).toFixed(2));
  return { baseDaily, daily, oldTotal, total, discountPct };
}

function openDietConfig(program, id) {
  const item = program === "menu-choice"
    ? menuChoicePackages.find((p) => p.id === id)
    : readyDiets.find((d) => d.id === id);
  if (!item) return;

  clearTimeout(dietSheetCloseTimer);
  clearTimeout(dietPayTimer);

  const kcals = item.kcals || [1200, 1500, 1800, 2000, 2500, 3000];
  const defaultKcal = kcals.includes(1800) ? 1800 : kcals[0];
  dietConfigState = {
    program,
    item,
    kcals,
    kcal: defaultKcal,
    meals: 5,
    days: 10,
    step: "config",
    method: PAYMENT_METHODS[0].id,
    blikCode: "",
    blikError: "",
    orderRef: `KVD-${Math.floor(100000 + Math.random() * 900000)}`,
  };

  const backdrop = document.getElementById("kv-diet-sheet");
  if (!backdrop) return;
  renderDietConfigSheet();
  void backdrop.offsetHeight;
  requestAnimationFrame(() => {
    backdrop.classList.add("is-open");
  });
}

function closeDietConfig(afterClose) {
  clearTimeout(dietPayTimer);
  clearTimeout(dietSheetCloseTimer);
  const backdrop = document.getElementById("kv-diet-sheet");
  if (!backdrop) {
    dietConfigState = null;
    if (afterClose) afterClose();
    return;
  }
  backdrop.classList.remove("is-open");
  dietSheetCloseTimer = setTimeout(() => {
    if (!backdrop.classList.contains("is-open")) {
      backdrop.innerHTML = "";
      dietConfigState = null;
      if (afterClose) afterClose();
    }
  }, 260);
}

function renderDietConfigSheet() {
  const backdrop = document.getElementById("kv-diet-sheet");
  if (!backdrop || !dietConfigState) return;
  const { program, item, kcals, kcal, meals, days, step, method, blikCode, blikError, orderRef } = dietConfigState;
  const pricing = calcDietPricing(dietConfigState);
  const pm = PAYMENT_METHODS.find((m) => m.id === method) || PAYMENT_METHODS[0];
  const programLabel = program === "menu-choice" ? "Wybór menu" : "Gotowa dieta";
  const itemLabel = program === "menu-choice" ? "Pakiet" : "Dieta";
  const mealsText = item.isDetox ? "5 soków dziennie" : pluralPl(meals, "posiłek", "posiłki", "posiłków");

  if (step === "paying") {
    backdrop.innerHTML = `
      <div class="kv-checkout-sheet">
        <div class="kv-checkout-sheet__handle"></div>
        <div class="kv-checkout-step-in kv-checkout-processing">
          <div class="kv-pay-loader ${method === "Apple Pay" ? "is-dark" : ""}">
            ${pm.icon}
          </div>
          <h3>${pm.processing}</h3>
          <p>${pm.processingSub} · ${fmtPl(pricing.total)} zł</p>
        </div>
      </div>`;
    return;
  }

  if (step === "success") {
    backdrop.innerHTML = `
      <div class="kv-checkout-sheet">
        <div class="kv-checkout-sheet__handle"></div>
        <div class="kv-checkout-step-in kv-checkout-success">
          <div class="kv-success-burst" aria-hidden="true">
            <svg class="kv-success-check" viewBox="0 0 52 52">
              <circle cx="26" cy="26" r="24" fill="none" />
              <path fill="none" d="M15 27l7.5 7.5L37 19" />
            </svg>
          </div>
          <h3>Zamówienie opłacone</h3>
          <p>Dostawy w mieście <b>${selectedCity}</b> · ${days} dni</p>

          <div class="kv-receipt-card">
            <div class="kv-receipt-card__head">
              <span>Potwierdzenie zamówienia</span>
              <b>#${orderRef}</b>
            </div>
            <div class="kv-receipt-lines">
              <div class="kv-receipt-card__item">
                ${media(item.img)}
                <div class="kv-receipt-card__item-info">
                  <b>${item.name}</b>
                  <span>${programLabel} · ${kcal} kcal · ${mealsText}</span>
                </div>
                <strong>${fmtPl(pricing.total)} zł</strong>
              </div>
            </div>
            <div class="kv-receipt-card__delivery">Czas trwania: ${days} dni · ${fmtPl(pricing.daily)} zł / dzień</div>
          </div>

          <button class="kv-btn-primary" data-action="close-diet-config">Gotowe</button>
        </div>
      </div>`;
    return;
  }

  if (step === "pay") {
    backdrop.innerHTML = `
      <div class="kv-checkout-sheet">
        <div class="kv-checkout-sheet__handle"></div>
        <div class="kv-checkout-sheet__head">
          <div class="kv-diet-sheet__head-left">
            <button class="kv-diet-sheet__back" data-action="diet-cfg-back" aria-label="Wróć">←</button>
            <div>
              <h3>Płatność za zamówienie</h3>
              <p>${item.name} · ${kcal} kcal · ${days} dni · ${selectedCity}</p>
            </div>
          </div>
          <button class="kv-checkout-sheet__close" data-action="close-diet-config" aria-label="Zamknij">×</button>
        </div>

        <div class="kv-checkout-sheet__body">
          <div class="kv-checkout-section">
            <span class="kv-checkout-label">Metoda płatności</span>
            <div class="kv-pay-grid">
              ${PAYMENT_METHODS.map((m) => {
                const active = m.id === method;
                return `
                  <button class="kv-pay-tile ${active ? "is-selected" : ""}" data-action="diet-cfg-method" data-method="${m.id}">
                    <span class="kv-pay-tile__icon">${m.icon}</span>
                    <span class="kv-pay-tile__name">${m.short}</span>
                  </button>`;
              }).join("")}
            </div>
            ${method === "BLIK" ? `
              <div class="kv-blik-box">
                <div class="kv-blik-row">
                  <input id="kv-diet-blik-input" class="kv-blik-input kv-diet-blik-input ${blikError ? "is-error" : ""}" type="text" inputmode="numeric" maxlength="7" placeholder="000 000" value="${blikCode}" aria-label="Kod BLIK" />
                  <button class="kv-blik-paste" type="button" data-action="diet-cfg-blik-fill">Wklej: 742 819</button>
                </div>
                ${blikError ? `<span class="kv-blik-error">${blikError}</span>` : ""}
              </div>` : `
              <p class="kv-pay-hint">${pm.hint}</p>`}
          </div>
        </div>

        <div class="kv-checkout-sheet__footer">
          <div class="kv-checkout-summary">
            <div class="kv-checkout-summary__total">
              <span>Do zapłaty · ${days} dni</span>
              <b>${fmtPl(pricing.total)} zł</b>
            </div>
          </div>
          <button class="kv-btn-primary kv-checkout-pay-btn ${method === "Apple Pay" ? "is-apple-pay" : ""}" data-action="diet-cfg-submit">
            ${method === "Apple Pay" ? `Zapłać z Apple Pay · ${fmtPl(pricing.total)} zł` : `Zapłać ${fmtPl(pricing.total)} zł`}
          </button>
        </div>
      </div>`;
    return;
  }

  backdrop.innerHTML = `
    <div class="kv-checkout-sheet">
      <div class="kv-checkout-sheet__handle"></div>
      <div class="kv-checkout-sheet__head">
        <div>
          <h3>${item.name}</h3>
          <p>${programLabel} · Dostawa: ${selectedCity}</p>
        </div>
        <button class="kv-checkout-sheet__close" data-action="close-diet-config" aria-label="Zamknij">×</button>
      </div>

      <div class="kv-checkout-sheet__body">
        <div class="kv-cfg-block">
          <span class="kv-checkout-label">Kaloryczność dzienna</span>
          <div class="kv-cfg-chips">
            ${kcals.map((k) => `
              <button class="kv-cfg-chip ${k === kcal ? "is-active" : ""}" data-action="diet-cfg-kcal" data-val="${k}">
                ${item.isDetox ? "5 soków (ok. 1100 kcal)" : `${k} kcal`}
              </button>`).join("")}
          </div>
        </div>

        ${!item.isDetox ? `
          <div class="kv-cfg-block">
            <span class="kv-checkout-label">Liczba posiłków</span>
            <div class="kv-cfg-chips kv-cfg-chips--3">
              ${[3, 4, 5].map((m) => `
                <button class="kv-cfg-chip ${m === meals ? "is-active" : ""}" data-action="diet-cfg-meals" data-val="${m}">
                  ${pluralPl(m, "posiłek", "posiłki", "posiłków")}
                </button>`).join("")}
            </div>
          </div>` : ""}

        <div class="kv-cfg-block">
          <span class="kv-checkout-label">Liczba dni dostaw</span>
          <div class="kv-cfg-chips kv-cfg-chips--4">
            ${[5, 10, 15, 20].map((d) => {
              const disc = DAYS_DISCOUNT[d];
              return `
                <button class="kv-cfg-chip ${d === days ? "is-active" : ""}" data-action="diet-cfg-days" data-val="${d}">
                  <b>${d} dni</b>
                  ${disc > 0 ? `<em>-${disc}%</em>` : ""}
                </button>`;
            }).join("")}
          </div>
        </div>

        <div class="kv-diet-summary">
          <h4>Podsumowanie planu</h4>
          <div class="kv-diet-summary__row"><span>Program</span><b>${programLabel}</b></div>
          <div class="kv-diet-summary__row"><span>${itemLabel}</span><b>${item.name}</b></div>
          <div class="kv-diet-summary__row"><span>Kaloryczność</span><b>${item.isDetox ? "ok. 1100 kcal" : `${kcal} kcal`}</b></div>
          <div class="kv-diet-summary__row"><span>Posiłki</span><b>${mealsText}</b></div>
          <div class="kv-diet-summary__row"><span>Miasto dostawy</span><b>${selectedCity}</b></div>
          <div class="kv-diet-summary__daily">
            <span>Cena za dzień</span>
            <b>${fmtPl(pricing.daily)} zł</b>
          </div>
        </div>
      </div>

      <div class="kv-checkout-sheet__footer">
        <div class="kv-checkout-summary">
          <div class="kv-checkout-summary__total">
            <span>Do zapłaty · ${days} dni</span>
            <div class="kv-diet-total-wrap">
              ${pricing.discountPct > 0 ? `<s class="kv-diet-total-old">${fmtPl(pricing.oldTotal)} zł</s>` : ""}
              <b class="${pricing.discountPct > 0 ? "is-discounted" : ""}">${fmtPl(pricing.total)} zł</b>
            </div>
          </div>
        </div>
        <button class="kv-btn-primary" data-action="diet-cfg-to-pay">Przejdź do płatności ${ICONS.arrow}</button>
      </div>
    </div>`;
}

function syncShopCartBar() {
  const bar = document.getElementById("kv-shop-cart-bar");
  if (!bar) return;
  const { count, total } = getShopCartTotals();
  if ((activeNavTab !== "shop" && activeNavTab !== "home") || count === 0) {
    bar.classList.remove("is-visible");
    bar.innerHTML = "";
    return;
  }
  bar.innerHTML = `
    <div class="kv-shop-cart-bar__info">
      <span>${count} szt. w koszyku · Dostawa 0 zł</span>
      <b>${fmtPl(total)} zł</b>
    </div>
    <button class="kv-btn-primary" data-action="open-cart-checkout">Do kasy ${ICONS.arrow}</button>`;
  bar.classList.add("is-visible");
}

function refreshShopView() {
  refreshHomeCarousels();
  const root = document.getElementById("kv-shop-root");
  if (!root) {
    syncShopCartBar();
    return;
  }
  const scroller = document.getElementById("kv-scroll");
  const prevTop = scroller ? scroller.scrollTop : 0;
  root.outerHTML = shopViewHTML();
  if (scroller) scroller.scrollTop = prevTop;
  syncShopCartBar();
}

/* ---------- Bottom Dock & Modals Shell ---------- */

function dockHTML() {
  return `
  <div class="kv-shop-cart-bar" id="kv-shop-cart-bar"></div>
  <nav class="kv-dock" aria-label="Nawigacja główna">
    <button class="kv-dock__item is-active" data-tab-nav="home">${ICONS.home}Start</button>
    <button class="kv-dock__item" data-tab-nav="diet">${ICONS.menu}Dieta</button>
    <button class="kv-qr-fab" aria-label="Kod QR i Skarbonka" data-action="open-viking-qr">
      <svg class="kv-qr-fab__horns" viewBox="0 0 92 38" fill="none" aria-hidden="true">
        <path d="M 22 27 L 9 27 C 4.5 27 2.8 24 4.2 19.2 L 10.8 2.6 C 11.4 1.2 12.6 1.5 12.5 3.1 L 12.2 18.2 L 22 18.8 Z" fill="#F5B800" stroke="#1B2432" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M 21.5 25.2 L 9.5 25.2 C 6.6 25.2 5.4 23.6 5.9 21.5 L 7.6 22.4 L 21.5 22.6 Z" fill="#D49600"/>
        <path d="M 70 27 L 83 27 C 87.5 27 89.2 24 87.8 19.2 L 81.2 2.6 C 80.6 1.2 79.4 1.5 79.5 3.1 L 79.8 18.2 L 70 18.8 Z" fill="#F5B800" stroke="#1B2432" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M 70.5 25.2 L 82.5 25.2 C 85.4 25.2 86.6 23.6 86.1 21.5 L 84.4 22.4 L 70.5 22.6 Z" fill="#D49600"/>
      </svg>
      <span class="kv-qr-fab__tile">
        <span class="kv-qr-fab__icon">${ICONS.qr}</span>
        <span class="kv-qr-fab__pts" id="kv-dock-coins">${loadVikingCoins()}</span>
      </span>
    </button>
    <button class="kv-dock__item" data-tab-nav="shop">${ICONS.bag}Sklep</button>
    <button class="kv-dock__item" data-tab-nav="profile">${ICONS.user}Profil</button>
  </nav>
  <div class="kv-toast" id="kv-toast" role="status"></div>
  <div class="kv-story-viewer" id="kv-story-viewer" aria-modal="true" role="dialog">
    <div class="kv-story-viewer__bars" id="kv-sv-bars"></div>
    <div class="kv-story-viewer__head"><div id="kv-sv-title"></div><button class="kv-story-viewer__close" data-action="close-story" aria-label="Zamknij">×</button></div>
    <div class="kv-story-viewer__body" id="kv-sv-body"></div>
  </div>
  <div class="kv-qr-modal" id="kv-qr-modal" aria-modal="true" role="dialog" aria-label="Kod QR i Skarbonka"></div>
  <div class="kv-checkout-backdrop" id="kv-checkout-sheet" aria-modal="true" role="dialog" aria-label="Podsumowanie koszyka"></div>
  <div class="kv-diet-sheet-backdrop" id="kv-diet-sheet" aria-modal="true" role="dialog" aria-label="Konfigurator diety"></div>
  <div class="kv-diet-sheet-backdrop" id="kv-orders-sheet" aria-modal="true" role="dialog" aria-label="Historia zamówień"></div>
  <div class="kv-bot-modal" id="kv-bot-modal" aria-modal="true" role="dialog" aria-label="Pomoc online"></div>
  <div class="kv-map-modal" id="kv-map-modal" aria-modal="true" role="dialog" aria-label="Punkty Viking Point"></div>`;
}

function vikingQrSVG() {
  const N = 25;
  const rects = [];
  const addFinder = (ox, oy) => {
    rects.push(`<rect x="${ox}" y="${oy}" width="7" height="7" rx="1.2" fill="#1b2432"/>`);
    rects.push(`<rect x="${ox + 1}" y="${oy + 1}" width="5" height="5" rx="0.6" fill="#ffffff"/>`);
    rects.push(`<rect x="${ox + 2}" y="${oy + 2}" width="3" height="3" rx="0.4" fill="#1b2432"/>`);
  };
  addFinder(0, 0);
  addFinder(N - 7, 0);
  addFinder(0, N - 7);

  for (let y = 0; y < N; y += 1) {
    for (let x = 0; x < N; x += 1) {
      const inTL = x < 8 && y < 8;
      const inTR = x >= N - 8 && y < 8;
      const inBL = x < 8 && y >= N - 8;
      const inCenter = x >= 9 && x <= 15 && y >= 9 && y <= 15;
      if (inTL || inTR || inBL || inCenter) continue;
      const isTiming = (x === 6 && y >= 8 && y <= N - 9) || (y === 6 && x >= 8 && x <= N - 9);
      const hash = ((x * 37 + y * 91 + x * y * 13) % 11) < 6;
      const on = isTiming ? (x + y) % 2 === 0 : hash;
      if (on) {
        rects.push(`<rect x="${x}" y="${y}" width="1" height="1" rx="0.2" fill="#1b2432"/>`);
      }
    }
  }
  return `<svg class="kv-qr-svg" viewBox="0 0 ${N} ${N}" shape-rendering="geometricPrecision" aria-hidden="true">${rects.join("")}</svg>`;
}

function openQrModal() {
  clearTimeout(qrCloseTimer);
  const modal = document.getElementById("kv-qr-modal");
  if (!modal) return;
  renderQrModal();
  void modal.offsetHeight;
  requestAnimationFrame(() => {
    modal.classList.add("is-open");
  });
}

function closeQrModal() {
  clearTimeout(qrCloseTimer);
  const modal = document.getElementById("kv-qr-modal");
  if (!modal) return;
  if (!modal.classList.contains("is-open")) {
    modal.innerHTML = "";
    return;
  }
  modal.classList.remove("is-open");
  qrCloseTimer = setTimeout(() => {
    if (!modal.classList.contains("is-open")) {
      modal.innerHTML = "";
    }
  }, 260);
}

/* ---------- Support Chat (Pomoc online) ---------- */

function ensureBotWelcome() {
  if (botMessages.length > 0) return;
  const coins = loadVikingCoins();
  botMessages.push({
    role: "bot",
    html: `Dzień dobry, <b>${user.firstName}</b>. Masz aktywny pakiet <b>COMFORT (2000 kcal)</b> oraz <b>${coins} pkt</b> w Skarbonce. Wybierz temat poniżej lub opisz sprawę.`,
  });
}

function findBotShopProducts(rawQuery) {
  const q = String(rawQuery || "").toLowerCase();
  const all = getShopProducts("all");
  const byId = (ids) => ids.map((id) => all.find((p) => p.id === id)).filter(Boolean);

  if (/(sernik|chia|ciabatt)/.test(q)) {
    const exact = all.filter((p) =>
      (q.includes("sernik") && p.id === "sernik") ||
      (q.includes("chia") && p.id === "chia") ||
      (q.includes("ciabatt") && p.id === "ciabatta")
    );
    if (exact.length) return exact.slice(0, 3);
  }
  if (/(deser|słod|slod|ciast|lekk|cukr)/.test(q)) {
    return byId(["chia", "sernik"]);
  }
  if (/(kanapk|lunch|ciabatt|przekąsk|przekask)/.test(q)) {
    return byId(["ciabatta", "chia"]);
  }
  if (/(sushi|box|sylwestr|croissant|imprez|chorizo|wytrawn)/.test(q)) {
    const specific = all.filter((p) => p.categoryId === "addons-boxy" && (
      (q.includes("sushi") && p.id.startsWith("sushi")) ||
      (q.includes("croissant") && p.id.startsWith("croissant")) ||
      (q.includes("chorizo") && p.id === "croissant-chorizo")
    ));
    return (specific.length ? specific : byId(["sushi-losos", "sushi-mix", "croissant-impr"])).slice(0, 3);
  }
  if (/(napój|napoj|lemoniad|smoothie|kolagen|supl|witamin|daily|pici|koktajl)/.test(q)) {
    const specific = all.filter((p) => p.categoryId === "addons-napoje" && (
      (q.includes("lemoniad") && p.id === "lemoniada") ||
      (q.includes("smoothie") && p.id === "smoothie") ||
      ((q.includes("daily") || q.includes("witamin") || q.includes("supl")) && p.id === "daily-pack")
    ));
    return (specific.length ? specific : getShopProducts("addons-napoje")).slice(0, 3);
  }
  if (/(święt|swiet|sezon|barszcz|uszk|wigil|torb)/.test(q)) {
    const specific = all.filter((p) => p.categoryId === "addons-swieta" && (
      ((q.includes("barszcz") || q.includes("uszk") || q.includes("wigil")) && p.id === "barszcz") ||
      (q.includes("torb") && p.id === "torba")
    ));
    return (specific.length ? specific : getShopProducts("addons-swieta")).slice(0, 3);
  }

  const tokens = q.replace(/[^a-ząćęłńóśźż0-9\s]/g, " ").split(/\s+/).filter((t) => t.length >= 3);
  const direct = all.filter((p) => {
    const hay = `${p.name} ${p.desc} ${p.meta}`.toLowerCase();
    return tokens.some((t) => hay.includes(t));
  });
  if (direct.length) return direct.slice(0, 3);

  if (/(sklep|dodat|kupić|kupic|poleć|polec|produkt)/.test(q)) {
    return byId(["chia", "sernik", "sushi-losos"]);
  }
  return [];
}

function generateVikingBotReply(rawText) {
  const q = rawText.toLowerCase();
  const coins = loadVikingCoins();
  const totals = getNutritionTotals();
  const st = loadFitatuState();

  const matchedProducts = findBotShopProducts(rawText);
  if (matchedProducts.length > 0 && !/(menu|obiad|śniad|sniad|kolac|makro)/.test(q)) {
    return {
      role: "bot",
      html: `Dostępne produkty ze Sklepu z bezpłatną dostawą do Twojej diety:`,
      productIds: matchedProducts.map((p) => p.id),
    };
  }

  if (/(menu|posił|posil|obiad|śniad|sniad|kolac|makro|białk|bialk|dziś|dzis)/.test(q)) {
    const lunch = plannedDayPoll.meals.find((m) => m.id === "lunch")?.options?.[0]?.name || "Kotlet pożarski, puree ziemniaczane, buraczki";
    return {
      role: "bot",
      html: `Plan na ${plannedDayPoll.dateLabel} obejmuje <b>${fmtInt(totals.kcal)} kcal</b> (B <b>${totals.protein} g</b> · T <b>${totals.fat} g</b> · W <b>${totals.carbs} g</b>).<br><br>Obiad w planie: <b>${lunch}</b>.`,
      cta: { label: "Przejdź do dostaw", action: "bot-nav-home" },
    };
  }

  if (/(skarbon|punkt|monet|rabat|kupon|qr|polec|zniżk|znizk)/.test(q)) {
    const discountPln = (coins / 100).toFixed(2).replace(".", ",");
    return {
      role: "bot",
      html: `Saldo Skarbonki wynosi <b>${coins} pkt</b> (przelicznik <b>1000 pkt = 10 zł</b>, czyli <b>${discountPln} zł</b> zniżki). Punkty wymienisz na nagrody w ekranie kodu QR lub powiększysz o 50 zł z kodem polecającym <code>Nj2hp1</code>.`,
      cta: { label: "Otwórz kod QR i nagrody", action: "bot-nav-qr" },
    };
  }

  if (/(dostaw|miast|adres|kurier|termin|kiedy)/.test(q)) {
    return {
      role: "bot",
      html: `Aktualne miasto dostawy: <b>${selectedCity}</b>. Zaplanowane dostawy obejmują dni <b>Pon 14.12 – Pt 18.12</b>. Lokalizację zmienisz w zakładce <b>Dieta</b>.`,
      cta: { label: "Zmień miasto dostawy", action: "bot-nav-diet" },
    };
  }

  if (/(diet|kalor|kcal|schud|reduk|keto|wege|pakiet|mas|cel|start|comfort|light)/.test(q)) {
    const diff = (st.currentWeight - weightGoal.targetWeight).toFixed(1).replace(".", ",");
    return {
      role: "bot",
      html: `Przy masie ciała <b>${st.currentWeight.toFixed(1).replace(".", ",")} kg</b> i celu <b>${weightGoal.targetWeight.toFixed(1).replace(".", ",")} kg</b> (pozostało <b>${diff} kg</b>) rekomendowany przedział redukcyjny to <b>1800–2000 kcal</b>.<br><br>Pasujące warianty: pakiet <b>COMFORT</b> z wyborem dań lub stała <b>Dieta Light</b> (od 64,99 zł / dzień).`,
      cta: { label: "Porównaj diety", action: "bot-nav-diet" },
    };
  }

  return {
    role: "bot",
    html: `Mogę sprawdzić bilans dzisiejszego menu (<b>${fmtInt(totals.kcal)} kcal</b>), dopasować kaloryczność diety, dodać produkty ze Sklepu do dostawy w mieście <b>${selectedCity}</b> lub połączyć Cię z konsultantem BOK.`,
  };
}

function openVikingBot() {
  clearTimeout(botCloseTimer);
  const modal = document.getElementById("kv-bot-modal");
  if (!modal) return;
  const appEl = document.getElementById("kv-app");
  if (appEl) appEl.scrollTop = 0;
  ensureBotWelcome();
  renderVikingBot();
  void modal.offsetHeight;
  requestAnimationFrame(() => {
    modal.classList.add("is-open");
    setTimeout(() => document.getElementById("kv-bot-input")?.focus({ preventScroll: true }), 350);
  });
}

function closeVikingBot() {
  clearTimeout(botReplyTimer);
  clearTimeout(botCloseTimer);
  botTyping = false;
  const modal = document.getElementById("kv-bot-modal");
  if (!modal) return;
  modal.classList.remove("is-open");
  botCloseTimer = setTimeout(() => {
    if (!modal.classList.contains("is-open")) {
      modal.innerHTML = "";
    }
  }, 260);
}

function connectBotConsultant(userPrompt = "Połącz z konsultantem") {
  if (botMode === "human" || botMode === "connecting") return;
  clearTimeout(botReplyTimer);
  ensureBotWelcome();
  botMessages.push({ role: "user", html: escapeHtml(userPrompt) });
  botMessages.push({ role: "system", html: "Łączenie z Biurem Obsługi Klienta..." });
  botMode = "connecting";
  botTyping = true;
  renderVikingBot();

  botReplyTimer = setTimeout(() => {
    botMode = "human";
    botTyping = false;
    botMessages.push({ role: "system", html: "Połączono · Karolina (Biuro Obsługi)" });
    botMessages.push({
      role: "bot",
      sender: "Karolina · Biuro Obsługi",
      html: `Dzień dobry, <b>${user.firstName}</b>. Widzę Twoje aktywne zamówienie <b>COMFORT (2000 kcal)</b> z dostawą w mieście <b>${selectedCity}</b>. W jakiej sprawie mogę pomóc?`,
    });
    renderVikingBot();
  }, 700);
}

function returnToVikingBot() {
  if (botMode === "ai") return;
  clearTimeout(botReplyTimer);
  botMode = "ai";
  botTyping = false;
  botMessages.push({ role: "system", html: "Przełączono na czat automatyczny" });
  renderVikingBot();
}

function renderVikingBot() {
  const modal = document.getElementById("kv-bot-modal");
  if (!modal) return;
  const prevInput = document.getElementById("kv-bot-input")?.value || "";
  const isHuman = botMode === "human";
  const isConnecting = botMode === "connecting";
  const cartTotals = getShopCartTotals();

  modal.innerHTML = `
    <header class="kv-bot-head">
      <div class="kv-bot-head__id">
        <div class="kv-bot-avatar ${isHuman ? "is-human" : ""}">
          ${isHuman ? `<span>K</span>` : `<img src="/assets/img/viking-logo.png" alt="Pomoc online" />`}
          <i aria-hidden="true"></i>
        </div>
        <div>
          <h3>${isHuman ? "Karolina · BOK" : "Pomoc online"}</h3>
          <p>${isHuman ? "Konsultant Kuchni Vikinga" : isConnecting ? "Łączenie z konsultantem..." : "Czat automatyczny · Dostępny"}</p>
        </div>
      </div>
      <div class="kv-bot-head__actions">
        <button class="kv-bot-icon-btn" data-action="bot-reset" aria-label="Nowa rozmowa" title="Nowa rozmowa">${ICONS.refresh}</button>
        <button class="kv-bot-icon-btn" data-action="close-viking-bot" aria-label="Zamknij">×</button>
      </div>
    </header>

    <div class="kv-bot-handoff-bar">
      ${isHuman ? `
        <span>Rozmowa z konsultantem BOK</span>
        <button class="kv-bot-handoff-btn" data-action="bot-back-ai">Czat automatyczny</button>
      ` : `
        <span>Potrzebujesz kontaktu z obsługą?</span>
        <button class="kv-bot-handoff-btn" data-action="bot-connect-human" ${isConnecting ? "disabled" : ""}>${ICONS.headset} Konsultant BOK</button>
      `}
    </div>

    <div class="kv-bot-messages" id="kv-bot-messages">
      ${botMessages.map((m) => {
        if (m.role === "system") {
          return `<div class="kv-bot-system">${m.html}</div>`;
        }
        const prods = Array.isArray(m.productIds)
          ? m.productIds.map((id) => findAddonById(id)).filter(Boolean)
          : [];
        return `
        <div class="kv-bot-row is-${m.role}">
          <div class="kv-bot-bubble is-${m.role} ${prods.length ? "has-products" : ""}">
            ${m.sender ? `<span class="kv-bot-sender">${m.sender}</span>` : ""}
            <div class="kv-bot-bubble__txt">${m.html}</div>
            ${prods.length ? `
              <div class="kv-bot-products">
                ${prods.map((p) => {
                  const qty = getCartQty(p.id);
                  return `
                  <div class="kv-bot-prod ${qty > 0 ? "is-in-cart" : ""}">
                    ${media(p.img)}
                    <div class="kv-bot-prod__info">
                      <b>${p.name}</b>
                      <small>${p.meta}</small>
                      <strong>${fmtPl(p.price)} zł</strong>
                    </div>
                    ${qty > 0 ? `
                      <div class="kv-bot-prod__stepper">
                        <button data-action="bot-shop-dec" data-item="${p.id}" aria-label="Usuń 1">−</button>
                        <span>${qty}</span>
                        <button data-action="bot-shop-add" data-item="${p.id}" aria-label="Dodaj 1">+</button>
                      </div>` : `
                      <button class="kv-bot-prod__add" data-action="bot-shop-add" data-item="${p.id}">+ Dodaj</button>`}
                  </div>`;
                }).join("")}
              </div>` : ""}
            ${m.cta ? `<button class="kv-bot-cta" data-action="${m.cta.action}">${m.cta.label}</button>` : ""}
          </div>
        </div>`;
      }).join("")}
      ${botTyping ? `
        <div class="kv-bot-row is-bot">
          <div class="kv-bot-bubble is-bot kv-bot-typing" aria-label="Pisze wiadomość...">
            <span></span><span></span><span></span>
          </div>
        </div>` : ""}
    </div>

    ${cartTotals.count > 0 ? `
      <div class="kv-bot-cart-bar">
        <div class="kv-bot-cart-bar__info">
          <span>Koszyk · ${cartTotals.count} szt. · Dostawa 0 zł</span>
          <b>${fmtPl(cartTotals.total)} zł</b>
        </div>
        <button class="kv-bot-cart-bar__btn" data-action="bot-open-checkout">Do kasy ${ICONS.arrow}</button>
      </div>` : ""}

    ${!isHuman ? `
      <div class="kv-bot-chips" role="list" aria-label="Szybkie tematy">
        ${BOT_QUICK_PROMPTS.map((p) => `
          <button class="kv-bot-chip" data-action="bot-quick" data-prompt="${p}">${p}</button>
        `).join("")}
      </div>` : ""}

    <form class="kv-bot-composer" id="kv-bot-form">
      <input id="kv-bot-input" type="text" placeholder="${isHuman ? "Wiadomość do konsultanta..." : "Opisz sprawę lub zadaj pytanie..."}" autocomplete="off" value="${escapeHtml(prevInput)}" />
      <button class="kv-bot-send" type="submit" aria-label="Wyślij">↑</button>
    </form>`;

  const box = document.getElementById("kv-bot-messages");
  if (box) box.scrollTop = box.scrollHeight;
}

function sendBotMessage(rawText) {
  const clean = (rawText || "").trim();
  if (!clean || botTyping) return;
  const input = document.getElementById("kv-bot-input");
  if (input) input.value = "";

  if (botMode === "ai" && /(konsultant|człowiek|czlowiek|bok|infolini|reklamac|pracownik|połącz|polacz)/.test(clean.toLowerCase())) {
    connectBotConsultant(clean);
    return;
  }

  ensureBotWelcome();
  botMessages.push({ role: "user", html: escapeHtml(clean) });
  botTyping = true;
  renderVikingBot();

  clearTimeout(botReplyTimer);
  botReplyTimer = setTimeout(() => {
    botTyping = false;
    if (botMode === "human") {
      const ticket = Math.floor(1000 + Math.random() * 9000);
      botMessages.push({
        role: "bot",
        sender: "Karolina · Biuro Obsługi",
        html: `Dziękuję, <b>${user.firstName}</b>. Zgłoszenie dla konta w mieście <b>${selectedCity}</b> zapisałam pod numerem <b>#BOK-${ticket}</b> i przekazuję do realizacji. Czy mogę pomóc w jeszcze jednej kwestii?`,
        cta: { label: "Przełącz na czat automatyczny", action: "bot-back-ai" },
      });
    } else {
      botMessages.push(generateVikingBotReply(clean));
    }
    renderVikingBot();
  }, 500);
}

/* ---------- Viking Point Map Modal ---------- */

function destroyVikingLeaflet() {
  clearTimeout(mapSizeTimer);
  if (vpLeafletMap) {
    vpLeafletMap.remove();
    vpLeafletMap = null;
  }
  vpMarkersLayer = null;
  vpLastFilterKey = "";
}

function getVikingPointCities() {
  const counts = new Map();
  for (const p of vikingPoints) {
    counts.set(p.city, (counts.get(p.city) || 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "pl"))
    .map(([city, count]) => ({ city, count }));
}

function getFilteredVikingPoints() {
  const q = mapSearch.trim().toLowerCase();
  return vikingPoints.filter((p) => {
    if (mapCityFilter !== "all" && p.city !== mapCityFilter) return false;
    if (!q) return true;
    return `${p.city} ${p.address} ${p.note}`.toLowerCase().includes(q);
  });
}

function openVikingMap() {
  clearTimeout(mapCloseTimer);
  clearTimeout(mapSizeTimer);
  const modal = document.getElementById("kv-map-modal");
  if (!modal) return;
  const appEl = document.getElementById("kv-app");
  if (appEl) appEl.scrollTop = 0;
  renderVikingMap();
  void modal.offsetHeight;
  requestAnimationFrame(() => {
    modal.classList.add("is-open");
    vpLeafletMap?.invalidateSize();
  });
  mapSizeTimer = setTimeout(() => {
    vpLeafletMap?.invalidateSize();
  }, 360);
}

function closeVikingMap() {
  clearTimeout(mapCloseTimer);
  clearTimeout(mapSizeTimer);
  const modal = document.getElementById("kv-map-modal");
  if (!modal) return;
  modal.classList.remove("is-open");
  mapCloseTimer = setTimeout(() => {
    if (!modal.classList.contains("is-open")) {
      destroyVikingLeaflet();
      modal.innerHTML = "";
    }
  }, 260);
}

function renderVikingMap() {
  destroyVikingLeaflet();
  const modal = document.getElementById("kv-map-modal");
  if (!modal) return;
  modal.innerHTML = `
    <header class="kv-map-head">
      <div>
        <h3>Viking Point</h3>
        <p>${pluralPl(vikingPoints.length, "punkt stacjonarny", "punkty stacjonarne", "punktów stacjonarnych")} w Polsce</p>
      </div>
      <button class="kv-bot-icon-btn" data-action="close-viking-map" aria-label="Zamknij">×</button>
    </header>

    <div class="kv-map-search-wrap">
      <div class="kv-map-search">
        <span class="kv-map-search__icon" aria-hidden="true">${ICONS.search}</span>
        <input id="kv-map-search" type="text" placeholder="Miasto, ulica lub dzielnica..." autocomplete="off" value="${escapeHtml(mapSearch)}" />
        <button id="kv-map-search-clear" class="kv-map-search__clear ${mapSearch ? "is-visible" : ""}" data-action="map-clear-search" aria-label="Wyczyść">×</button>
      </div>
    </div>

    <div class="kv-map-dynamic" id="kv-map-dynamic">
      <div class="kv-map-cities" id="kv-map-cities" role="tablist" aria-label="Miasta Viking Point"></div>
      <div class="kv-map-body" id="kv-map-body">
        <div class="kv-vp-map" id="kv-vp-map-wrap" aria-label="Mapa OpenStreetMap punktów Viking Point">
          <div id="kv-vp-leaflet" class="kv-vp-leaflet"></div>
        </div>
        <div id="kv-vp-content"></div>
      </div>
    </div>`;
  renderVikingMapBody();
}

function syncVikingLeafletMap(filtered, activePoint, options = {}) {
  const wrapEl = document.getElementById("kv-vp-map-wrap");
  const mapEl = document.getElementById("kv-vp-leaflet");
  if (!wrapEl || !mapEl) return;

  if (typeof window.L === "undefined") {
    const osmLat = activePoint ? activePoint.lat : 52.069;
    const osmLng = activePoint ? activePoint.lng : 19.48;
    wrapEl.innerHTML = `
      <div class="kv-vp-osm-fallback">
        <p>Podgląd mapy jest niedostępny w trybie offline.</p>
        <a class="kv-vp-btn kv-vp-btn--gold" href="https://www.openstreetmap.org/?mlat=${osmLat}&mlon=${osmLng}#map=14/${osmLat}/${osmLng}" target="_blank" rel="noopener noreferrer">
          Otwórz w OpenStreetMap ${ICONS.external}
        </a>
      </div>`;
    return;
  }

  if (!vpLeafletMap) {
    vpLeafletMap = window.L.map(mapEl, {
      zoomControl: true,
      attributionControl: true,
    });
    window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap",
    }).addTo(vpLeafletMap);
    vpMarkersLayer = window.L.layerGroup().addTo(vpLeafletMap);
  }

  vpMarkersLayer.clearLayers();

  for (const p of filtered) {
    const isActive = activePoint && p.id === activePoint.id;
    const icon = window.L.divIcon({
      className: "kv-osm-icon-wrap",
      html: `<div class="kv-osm-pin ${isActive ? "is-active" : ""}"><i></i>${isActive ? `<span>${escapeHtml(p.city)}</span>` : ""}</div>`,
      iconSize: [26, 26],
      iconAnchor: [13, 13],
    });
    const marker = window.L.marker([p.lat, p.lng], {
      icon,
      title: `${p.city} · ${p.address}`,
      zIndexOffset: isActive ? 500 : 0,
    });
    marker.on("click", () => {
      selectedVikingPointId = p.id;
      renderVikingMapBody({ panToActive: true });
    });
    marker.addTo(vpMarkersLayer);
  }

  const filterKey = `${mapCityFilter}|${mapSearch.trim().toLowerCase()}`;
  const filterChanged = filterKey !== vpLastFilterKey;
  vpLastFilterKey = filterKey;

  if (options.panToActive && activePoint) {
    const targetZoom = Math.max(vpLeafletMap.getZoom() || 13, 14);
    vpLeafletMap.flyTo([activePoint.lat, activePoint.lng], targetZoom, { duration: 0.45 });
  } else if (filterChanged) {
    if (filtered.length === 1) {
      vpLeafletMap.setView([filtered[0].lat, filtered[0].lng], 14);
    } else if (filtered.length > 1) {
      const bounds = window.L.latLngBounds(filtered.map((p) => [p.lat, p.lng]));
      vpLeafletMap.fitBounds(bounds, { padding: [24, 24], maxZoom: 13 });
    } else {
      vpLeafletMap.setView([52.069, 19.48], 6);
    }
  }
}

function renderVikingMapBody(options = {}) {
  const citiesEl = document.getElementById("kv-map-cities");
  const contentEl = document.getElementById("kv-vp-content");
  if (!citiesEl || !contentEl) return;

  const clearBtn = document.getElementById("kv-map-search-clear");
  if (clearBtn) clearBtn.classList.toggle("is-visible", Boolean(mapSearch));

  const filtered = getFilteredVikingPoints();
  const activePoint = filtered.find((p) => p.id === selectedVikingPointId) || filtered[0] || vikingPoints[0];
  if (activePoint) selectedVikingPointId = activePoint.id;

  const cities = getVikingPointCities();
  const mapsQuery = encodeURIComponent(`Viking Point ${activePoint.city} ${activePoint.address}`);

  citiesEl.innerHTML = `
    <button class="kv-pill-category ${mapCityFilter === "all" ? "is-active" : ""}" data-action="map-city" data-city="all">
      Wszystkie (${vikingPoints.length})
    </button>
    ${cities.map((c) => `
      <button class="kv-pill-category ${mapCityFilter === c.city ? "is-active" : ""}" data-action="map-city" data-city="${c.city}">
        ${c.city}${c.count > 1 ? ` (${c.count})` : ""}
      </button>`).join("")}`;

  contentEl.innerHTML = filtered.length > 0 ? `
    <article class="kv-vp-detail">
      <div class="kv-vp-detail__top">
        <div>
          <span class="kv-vp-detail__city">${activePoint.city}</span>
          <h4>${activePoint.address}</h4>
          <p>${activePoint.note}</p>
        </div>
        <span class="kv-vp-detail__status"><i aria-hidden="true"></i>Otwarte</span>
      </div>
      <div class="kv-vp-detail__hours">${ICONS.clock}<span>${activePoint.hours}</span></div>
      <div class="kv-vp-detail__tags">
        <span>Dania gotowe na miejscu</span>
        <span>Odbiór zamówień</span>
      </div>
      <div class="kv-vp-detail__actions">
        <button class="kv-vp-btn kv-vp-btn--ghost" data-action="map-focus-active">
          ${ICONS.pin} Pokaż na mapie
        </button>
        <a class="kv-vp-btn kv-vp-btn--gold" href="https://www.google.com/maps/search/?api=1&query=${mapsQuery}" target="_blank" rel="noopener noreferrer">
          Wyznacz trasę ${ICONS.external}
        </a>
      </div>
    </article>

    <div class="kv-vp-list-head">
      <span>Punkty na liście (${filtered.length})</span>
      <a href="https://vikingpoint.pl/punkty-stacjonarne/" target="_blank" rel="noopener noreferrer">vikingpoint.pl ${ICONS.external}</a>
    </div>
    <div class="kv-vp-list">
      ${filtered.map((p) => {
        const active = p.id === activePoint.id;
        return `
        <button class="kv-vp-row ${active ? "is-active" : ""}" data-action="map-select-point" data-id="${p.id}">
          <div>
            <b>${p.city} · ${p.address}</b>
            <small>${p.note} · ${p.hours}</small>
          </div>
          <span>${active ? "✓" : "›"}</span>
        </button>`;
      }).join("")}
    </div>
  ` : `
    <div class="kv-vp-empty">
      <p>Brak punktów pasujących do frazy „${escapeHtml(mapSearch)}”.</p>
      <button class="kv-btn-ghost" data-action="map-clear-search">Pokaż wszystkie lokalizacje</button>
    </div>
  `;

  syncVikingLeafletMap(filtered, activePoint, options);
}

/* ---------- QR & Skarbonka Modal ---------- */

function renderQrModal() {
  const modal = document.getElementById("kv-qr-modal");
  if (!modal) return;
  const coins = loadVikingCoins();
  const unlocked = loadUnlockedCoupons();

  modal.innerHTML = `
    <div class="kv-qr-modal__scroll">
      <section class="kv-qr-hero">
        <div class="kv-qr-hero__top">
          <span class="kv-qr-hero__title">Karta stałego klienta</span>
          <button class="kv-qr-hero__close" data-action="close-viking-qr" aria-label="Zamknij">×</button>
        </div>

        <div class="kv-qr-card">
          ${vikingQrSVG()}
          <div class="kv-qr-card__logo">
            <img src="/assets/img/viking-logo.png" alt="Kuchnia Vikinga" />
          </div>
        </div>
        <p class="kv-qr-hero__hint">Zeskanuj kod przy kasie w <b>Viking Point</b>, aby naliczyć punkty</p>
      </section>

      <div class="kv-qr-wallet">
        <span class="kv-qr-wallet__eyebrow">Saldo Skarbonki</span>
        <div class="kv-qr-wallet__bal">
          <b>${coins}</b> <span>pkt</span>
        </div>
        <span class="kv-qr-wallet__rate">1000 pkt = 10 zł zniżki na zamówienie</span>
      </div>

      <section class="kv-section kv-qr-coupons-sec">
        <div class="kv-section__head">
          <div>
            <h2 class="kv-section__title">Nagrody za punkty</h2>
            <p class="kv-section__sub">Odbierz w punkcie stacjonarnym lub z dostawą diety</p>
          </div>
        </div>
        <div class="kv-hscroll kv-coupon-strip">
          ${VIKING_COUPONS.map((c) => {
            const isUnlocked = unlocked.includes(c.id);
            const canAfford = coins >= c.cost;
            return `
            <article class="kv-coupon-card ${isUnlocked ? "is-unlocked" : ""}">
              <div class="kv-coupon-card__media">
                ${media(c.img)}
                <span class="kv-badge kv-badge--dark">${c.tag}</span>
              </div>
              <div class="kv-coupon-card__body">
                <div class="kv-coupon-card__cost">${c.cost} pkt</div>
                <h4>${c.title}</h4>
                <p>${c.sub}</p>
                <button class="kv-coupon-card__btn ${isUnlocked ? "is-unlocked" : canAfford ? "is-ready" : ""}" data-action="redeem-coupon" data-coupon="${c.id}" ${!isUnlocked && !canAfford ? "disabled" : ""}>
                  ${isUnlocked ? "Aktywny · Pokaż QR" : canAfford ? `Wymień (${c.cost} pkt)` : `Brakuje ${c.cost - coins} pkt`}
                </button>
              </div>
            </article>`;
          }).join("")}
        </div>
      </section>
    </div>`;
}

const SOON = {
  profile: { title: "Profil", text: "Dane konta, Skarbonka i ustawienia dostaw." },
};

/* ---------- Story Viewer & Checkout ---------- */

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
  if (!h || !m || !s) return null;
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
  const totalSteps = meals.length + 1;
  const { total } = getPollProgress();

  barsEl.style.gridTemplateColumns = `repeat(${totalSteps}, 1fr)`;
  barsEl.innerHTML = Array.from({ length: totalSteps }, (_, i) => {
    const cls = i < pollStep ? "is-done" : i === pollStep ? "is-active" : "";
    return `<div class="kv-story-viewer__bar ${cls}" data-poll-step="${i}"><span></span></div>`;
  }).join("");

  const day = getSelectedDay();
  const dayChoices = loadPollChoices(day.id);
  const dayDone = meals.filter((m) => Boolean(dayChoices[m.id])).length;
  const isSummary = pollStep >= meals.length;
  titleEl.innerHTML = `Pakiet ${plannedDayPoll.dietName} · ${day.label}<span class="kv-story-viewer__sub">${isSummary ? `Podsumowanie dnia · ${dayDone}/${total}` : `${meals[pollStep].label} · wybrano ${dayDone}/${total}`}</span>`;

  if (isSummary) {
    const totalKcal = meals.reduce((sum, m) => {
      const picked = m.options.find((o) => o.id === dayChoices[m.id]);
      return sum + (picked ? picked.kcal : 0);
    }, 0);
    const pct = Math.round((dayDone / total) * 100);
    bodyEl.innerHTML = `
      ${media("/assets/img/pkg-comfort.jpg")}
      <div class="kv-story-viewer__backdrop"></div>
      <div class="kv-story-dish">
        <div class="kv-story-dish__pills">
          <span class="kv-badge kv-badge--glass">${dayDone}/${total} posiłków (${pct}%)</span>
          <span class="kv-badge kv-badge--dark">${totalKcal} kcal</span>
        </div>
        <h3 class="kv-story-dish__title">${dayDone === total ? `Menu na ${day.short} skompletowane` : `Wybrano ${pct}% posiłków`}</h3>
        <div class="kv-plan-bar ${dayDone === total ? "is-full" : ""}">
          ${meals.map((m) => `<span class="${dayChoices[m.id] ? "is-done" : ""}"></span>`).join("")}
        </div>
        <div class="kv-plan-list">
          ${meals.map((m, idx) => {
            const picked = m.options.find((o) => o.id === dayChoices[m.id]);
            return `<button class="kv-plan-item ${picked ? "is-done" : ""}" data-poll-step="${idx}">
              <b>${picked ? "✓ " : ""}${m.label}</b>
              <span>${picked ? picked.name : "Wybierz"}</span>
            </button>`;
          }).join("")}
        </div>
        <button class="kv-btn-primary" data-action="save-poll">Zapisz menu dnia ${ICONS.arrow}</button>
      </div>`;
    return;
  }

  const meal = meals[pollStep];
  const selectedId = dayChoices[meal.id];
  const opt = meal.options.find((o) => o.id === selectedId) || meal.options[0];
  const isAdded = Boolean(selectedId);

  bodyEl.innerHTML = `
    ${media(opt.img)}
    <div class="kv-story-viewer__backdrop"></div>
    <div class="kv-story-dish">
      <div class="kv-story-dish__pills">
        <span class="kv-badge kv-badge--glass">${meal.label} · ${day.short}</span>
        <span class="kv-badge kv-badge--dark">${opt.kcal} kcal</span>
      </div>
      <h3 class="kv-story-dish__title">${opt.name}</h3>
      <p class="kv-story-dish__sub">Pakiet ${plannedDayPoll.dietName}</p>
      ${isPickingDate
        ? dateStepHTML(dayPillsHTML(meal.id, null))
        : `<button class="kv-btn-primary ${isAdded ? "is-added" : ""}" data-open-date-step="1">
            ${isAdded ? `Zapisano (${day.short})` : `Wybierz dzień ${ICONS.arrow}`}
          </button>`}
    </div>`;
}

function openMealPoll(startIndex = 0) {
  clearTimeout(storyTimer);
  clearTimeout(pollAutoTimer);
  activeBrandStoryId = null;
  activeAddonStoryId = null;
  isPickingDate = false;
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
  activeAddonStoryId = null;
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
        <span class="kv-brand-story-head__name">${s.brandName}</span>
        <span class="kv-story-viewer__sub">${s.handle} · ${s.packageName}</span>
      </div>
    </div>`;

  bodyEl.innerHTML = `
    ${media(s.dish.img)}
    <div class="kv-story-viewer__backdrop"></div>
    <div class="kv-story-dish">
      <div class="kv-story-dish__pills">
        <span class="kv-badge kv-badge--glass">${s.dish.mealLabel} · ${day.label}</span>
        <span class="kv-badge kv-badge--dark">${s.dish.kcal} kcal</span>
      </div>
      <h3 class="kv-story-dish__title">${s.dish.name}</h3>
      <p class="kv-story-dish__sub">${s.brandName} · pakiet ${s.packageName} od ${fmt(s.price)} zł / dzień</p>
      ${isPickingDate
        ? dateStepHTML(dayPillsHTML(s.dish.mealId, s.dish.id))
        : `<button class="kv-btn-primary ${isAdded ? "is-added" : ""}" data-open-date-step="1">
            ${isAdded ? `Dodano (${day.short})` : `Dodaj do diety ${ICONS.arrow}`}
          </button>`}
    </div>`;
}

function renderAddonGroupSlide() {
  const s = stories.find((x) => x.id === activeAddonStoryId);
  if (!s || !s.items) return;
  const viewer = document.getElementById("kv-story-viewer");
  const barsEl = document.getElementById("kv-sv-bars");
  const titleEl = document.getElementById("kv-sv-title");
  const bodyEl = document.getElementById("kv-sv-body");
  if (!viewer || !barsEl || !titleEl || !bodyEl) return;

  const items = s.items;
  const item = items[addonSlideIndex] || items[0];
  const priceStr = `${fmtPl(item.price)} zł`;
  const cartTotals = getShopCartTotals();

  barsEl.style.gridTemplateColumns = `repeat(${items.length}, 1fr)`;
  barsEl.innerHTML = items.map((_, i) => {
    const cls = i < addonSlideIndex ? "is-done" : i === addonSlideIndex ? "is-active" : "";
    return `<div class="kv-story-viewer__bar ${cls}" data-addon-step="${i}"><span></span></div>`;
  }).join("");

  titleEl.innerHTML = `
    <div class="kv-brand-story-head">
      <span class="kv-brand-story-head__avatar"><img src="${s.img}" alt="" /></span>
      <div>
        <span class="kv-brand-story-head__name">${s.label}</span>
        <span class="kv-story-viewer__sub">Dodatek do dostawy · ${addonSlideIndex + 1} z ${items.length}</span>
      </div>
    </div>`;

  bodyEl.innerHTML = `
    ${media(item.img)}
    <div class="kv-story-viewer__backdrop"></div>
    <div class="kv-story-dish">
      <div class="kv-story-dish__pills">
        <span class="kv-badge kv-badge--glass">Dostawa 0 zł z dietą</span>
        <span class="kv-badge kv-badge--green">${priceStr}</span>
        <span class="kv-badge kv-badge--dark">${item.meta}</span>
      </div>
      <h3 class="kv-story-dish__title">${item.name}</h3>
      <p class="kv-story-dish__sub">${item.desc}</p>
      ${isPickingDate ? `
        <div class="kv-story-day-picker">
          <div class="kv-story-day-picker__head">
            <span>Wybierz dzień dostawy</span>
            <button class="kv-story-day-picker__cancel" data-action="cancel-date-step">Anuluj</button>
          </div>
          <div class="kv-story-day-picker__grid">
            ${scheduledDays.map((d) => {
              const [wd, dt] = d.short.split(" ");
              return `<button class="kv-story-day-tile" data-action="story-add-to-cart" data-day="${d.id}">
                <span>${wd}</span><b>${dt}</b>
              </button>`;
            }).join("")}
          </div>
        </div>` : `
        <div class="kv-story-dish__actions">
          ${cartTotals.count > 0 ? `
            <button class="kv-story-cart-pill" data-action="open-cart-checkout">
              Koszyk (${cartTotals.count}) · ${fmtPl(cartTotals.total)} zł ${ICONS.arrow}
            </button>` : ""}
          <button class="kv-btn-primary" data-action="story-pick-day">
            Dodaj do koszyka · ${priceStr} ${ICONS.arrow}
          </button>
        </div>`}
    </div>`;
}

function openCartCheckout(preselectedDayId = null) {
  const lines = shopCart
    .map((c) => {
      const item = findAddonById(c.itemId);
      return item ? { item, qty: c.qty } : null;
    })
    .filter(Boolean);
  if (!lines.length) return;
  clearTimeout(checkoutPayTimer);
  clearTimeout(checkoutCloseTimer);
  checkoutState = {
    mode: "cart",
    lines,
    deliveryMode: "diet",
    deliveryDayId: preselectedDayId || null,
    customDate: "",
    method: PAYMENT_METHODS[0].id,
    blikCode: "",
    blikError: "",
    orderRef: `KV-${String(Math.floor(1000 + Math.random() * 9000))}`,
    status: "review",
  };
  const sheet = document.getElementById("kv-checkout-sheet");
  if (!sheet) return;
  sheet.innerHTML = `<div class="kv-checkout-sheet" id="kv-checkout-panel"></div>`;
  renderCheckoutContent();
  void sheet.offsetHeight;
  requestAnimationFrame(() => {
    sheet.classList.add("is-open");
  });
}

function closeAddonCheckout(onClosed) {
  clearTimeout(checkoutPayTimer);
  clearTimeout(checkoutCloseTimer);
  checkoutState = null;
  const sheet = document.getElementById("kv-checkout-sheet");
  if (!sheet) {
    onClosed?.();
    return;
  }
  if (!sheet.classList.contains("is-open")) {
    sheet.innerHTML = "";
    onClosed?.();
    return;
  }
  sheet.classList.remove("is-open");
  checkoutCloseTimer = setTimeout(() => {
    if (!sheet.classList.contains("is-open")) {
      sheet.innerHTML = "";
      onClosed?.();
    }
  }, 260);
}

function renderCheckoutContent() {
  const panel = document.getElementById("kv-checkout-panel");
  if (!panel || !checkoutState) return;
  const { lines, deliveryMode, deliveryDayId, customDate, method, blikCode, blikError, orderRef, status } = checkoutState;
  const pm = PAYMENT_METHODS.find((m) => m.id === method) || PAYMENT_METHODS[0];
  const subtotal = lines.reduce((sum, l) => sum + l.item.price * l.qty, 0);
  const totalQty = lines.reduce((sum, l) => sum + l.qty, 0);
  const isCustom = deliveryMode === "custom";
  const selectedDay = !isCustom && deliveryDayId ? scheduledDays.find((d) => d.id === deliveryDayId) || null : null;
  const hasValidDate = isCustom ? Boolean(customDate) : Boolean(selectedDay);
  const deliveryFee = isCustom ? (subtotal >= 100 ? 0 : 9.99) : 0;
  const grandTotal = Number((subtotal + deliveryFee).toFixed(2));
  const customDateFormatted = formatPolishDate(customDate);
  const primaryDay = selectedDay || scheduledDays[0];

  if (status === "paying") {
    panel.innerHTML = `
      <div class="kv-checkout-sheet__handle"></div>
      <div class="kv-checkout-step-in kv-checkout-processing">
        <div class="kv-pay-loader ${method === "Apple Pay" ? "is-dark" : ""}">
          ${pm.icon}
        </div>
        <h3>${pm.processing}</h3>
        <p>${pm.processingSub} · ${fmtPl(grandTotal)} zł</p>
      </div>`;
    return;
  }

  if (status === "success") {
    const deliverySummary = isCustom
      ? `Kurier · ${customDateFormatted} (${deliveryFee === 0 ? "0,00 zł" : "9,99 zł"})`
      : `${primaryDay.short} · z dietą (0,00 zł)`;
    const itemSubLabel = isCustom ? `Dostawa ${customDateFormatted}` : `Dostawa ${primaryDay.short}`;
    panel.innerHTML = `
      <div class="kv-checkout-sheet__handle"></div>
      <div class="kv-checkout-step-in kv-checkout-success">
        <div class="kv-success-burst" aria-hidden="true">
          <svg class="kv-success-check" viewBox="0 0 52 52">
            <circle cx="26" cy="26" r="24" fill="none" />
            <path fill="none" d="M15 27l7.5 7.5L37 19" />
          </svg>
        </div>
        <h3>${isCustom ? "Zamówienie opłacone" : "Dodano do dostawy"}</h3>
        <p>${isCustom
          ? `Dostawa kurierem: <b>${selectedCity}</b> · <b>${customDateFormatted}</b>`
          : totalQty === 1
            ? `Produkt zostanie dostarczony z dietą · <b>${primaryDay.label}</b>`
            : `Produkty (${totalQty} szt.) zostaną dostarczone z dietą · <b>${primaryDay.label}</b>`}</p>

        <div class="kv-receipt-card">
          <div class="kv-receipt-card__head">
            <span>Potwierdzenie płatności</span>
            <b>#${orderRef}</b>
          </div>
          <div class="kv-receipt-lines">
            ${lines.map((l) => `
              <div class="kv-receipt-card__item">
                ${media(l.item.img)}
                <div class="kv-receipt-card__item-info">
                  <b>${l.item.name}${l.qty > 1 ? ` × ${l.qty}` : ""}</b>
                  <span>${itemSubLabel}</span>
                </div>
                <strong>${fmtPl(l.item.price * l.qty)} zł</strong>
              </div>`).join("")}
          </div>
          <div class="kv-receipt-card__rows">
            <div><span>Dostawa</span><b>${deliverySummary}</b></div>
            <div><span>Metoda płatności</span><b>${method}</b></div>
            <div><span>Status</span><em class="kv-receipt-status">Opłacone · w realizacji</em></div>
          </div>
        </div>

        ${isCustom ? `
          <button class="kv-btn-primary kv-checkout-pay-btn" data-action="checkout-continue">
            Wróć do sklepu ${ICONS.arrow}
          </button>
        ` : `
          <button class="kv-btn-primary kv-checkout-pay-btn" data-action="checkout-view-delivery">
            Pokaż w dostawach ${ICONS.arrow}
          </button>
          <button class="kv-checkout-secondary" data-action="checkout-continue">
            ${activeNavTab === "shop" ? "Wróć do sklepu" : "Zamknij"}
          </button>
        `}
      </div>`;
    return;
  }

  panel.innerHTML = `
    <div class="kv-checkout-sheet__handle"></div>
    <div class="kv-checkout-sheet__head">
      <div>
        <h3>Podsumowanie koszyka</h3>
        <p>${isCustom ? "Osobna dostawa kurierem na wskazany dzień" : "Dołączenie do zaplanowanej dostawy diety (0 zł)"}</p>
      </div>
      <button class="kv-checkout-sheet__close" data-action="checkout-close" aria-label="Zamknij">×</button>
    </div>

    <div class="kv-checkout-sheet__body">
      <div class="kv-cart-lines">
        ${lines.map((l, idx) => `
          <div class="kv-cart-line">
            ${media(l.item.img)}
            <div class="kv-cart-line__info">
              <div class="kv-cart-line__top">
                <b>${l.item.name}</b>
                <strong>${fmtPl(l.item.price * l.qty)} zł</strong>
              </div>
              <div class="kv-cart-line__bottom">
                <div class="kv-qty-stepper" aria-label="Ilość">
                  <button data-action="checkout-cart-minus" data-idx="${idx}" aria-label="Zmniejsz ilość">−</button>
                  <span>${l.qty}</span>
                  <button data-action="checkout-cart-plus" data-idx="${idx}" ${l.qty >= 10 ? "disabled" : ""} aria-label="Zwiększ ilość">+</button>
                </div>
              </div>
            </div>
          </div>`).join("")}
      </div>

      <div class="kv-checkout-section">
        <div class="kv-checkout-deliv-switch" role="tablist" aria-label="Tryb dostawy">
          <button class="kv-checkout-deliv-switch__btn ${!isCustom ? "is-active" : ""}" data-action="checkout-deliv-mode" data-mode="diet" role="tab" aria-selected="${!isCustom}">
            Z dietą · 0 zł
          </button>
          <button class="kv-checkout-deliv-switch__btn ${isCustom ? "is-active" : ""}" data-action="checkout-deliv-mode" data-mode="custom" role="tab" aria-selected="${isCustom}">
            Osobny termin
          </button>
        </div>

        ${!isCustom ? `
          <div class="kv-checkout-label-row">
            <span class="kv-checkout-label">Dzień dostawy z dietą</span>
            <span class="kv-badge kv-badge--green">Dostawa 0 zł</span>
          </div>
          <div class="kv-checkout-days__grid" role="tablist" aria-label="Dzień dostawy">
            ${scheduledDays.map((d) => {
              const [wd, dt] = d.short.split(" ");
              const isSelected = deliveryDayId === d.id;
              const hasPaidAddons = loadCourierAddons(d.id).length > 0;
              return `
                <button class="kv-checkout-day-tile ${isSelected ? "is-active" : ""}" data-action="checkout-day" data-day="${d.id}" role="tab" aria-selected="${isSelected}">
                  <span class="kv-checkout-day-tile__wd">${wd}</span>
                  <span class="kv-checkout-day-tile__dt">${dt}</span>
                  ${hasPaidAddons ? `<i class="kv-checkout-day-tile__dot" title="Zaplanowane dodatki w tym dniu"></i>` : ""}
                </button>`;
            }).join("")}
          </div>
        ` : `
          <div class="kv-checkout-label-row">
            <span class="kv-checkout-label">Data dostawy kurierem</span>
            <span class="kv-badge ${deliveryFee === 0 ? "kv-badge--green" : "kv-badge--gold"}">${deliveryFee === 0 ? "Dostawa 0 zł" : "Kurier 9,99 zł"}</span>
          </div>
          <input id="kv-checkout-custom-date" class="kv-checkout-date-input ${customDate ? "has-value" : ""}" type="date" min="2026-12-14" max="2027-01-31" value="${customDate}" aria-label="Wybierz datę dostawy" />
          <div class="kv-checkout-quick-dates">
            ${[
              { iso: "2026-12-19", label: "Sob 19.12" },
              { iso: "2026-12-24", label: "Wigilia 24.12" },
              { iso: "2026-12-31", label: "Sylwester 31.12" },
            ].map((q) => `
              <button class="kv-checkout-quick-date ${customDate === q.iso ? "is-active" : ""}" data-action="checkout-quick-date" data-date="${q.iso}">
                ${q.label}
              </button>
            `).join("")}
          </div>
          <p class="kv-checkout-custom-note">Miasto dostawy: <b>${selectedCity}</b> · bezpłatna dostawa od 100 zł</p>
        `}
      </div>

      <div class="kv-checkout-section">
        <span class="kv-checkout-label">Metoda płatności</span>
        <div class="kv-pay-grid">
          ${PAYMENT_METHODS.map((m) => {
            const active = m.id === method;
            return `
              <button class="kv-pay-tile ${active ? "is-selected" : ""}" data-action="checkout-method" data-method="${m.id}">
                <span class="kv-pay-tile__icon">${m.icon}</span>
                <span class="kv-pay-tile__name">${m.short}</span>
              </button>`;
          }).join("")}
        </div>
        ${method === "BLIK" ? `
          <div class="kv-blik-box">
            <div class="kv-blik-row">
              <input class="kv-blik-input ${blikError ? "is-error" : ""}" type="text" inputmode="numeric" maxlength="7" placeholder="000 000" value="${blikCode}" aria-label="Kod BLIK" />
              <button class="kv-blik-paste" type="button" data-action="checkout-blik-fill">Wklej: 742 819</button>
            </div>
            ${blikError ? `<span class="kv-blik-error">${blikError}</span>` : ""}
          </div>` : `
          <p class="kv-pay-hint">${pm.hint}</p>`}
      </div>
    </div>

    <div class="kv-checkout-sheet__footer">
      <div class="kv-checkout-summary">
        <div class="kv-checkout-summary__row">
          <span>${isCustom ? "Dostawa kurierem" : "Dostawa z aktywną dietą"}</span>
          ${isCustom
            ? (customDate
                ? `<span class="${deliveryFee === 0 ? "kv-checkout-summary__free" : ""}">${customDateFormatted} · ${deliveryFee === 0 ? "0,00 zł" : "9,99 zł"}</span>`
                : `<span>Wybierz datę powyżej</span>`)
            : (selectedDay
                ? `<span class="kv-checkout-summary__free">${selectedDay.short} · 0,00 zł</span>`
                : `<span>Wybierz dzień powyżej</span>`)}
        </div>
        <div class="kv-checkout-summary__total">
          <span>Do zapłaty</span>
          <b>${fmtPl(grandTotal)} zł</b>
        </div>
      </div>
      <button class="kv-btn-primary kv-checkout-pay-btn ${hasValidDate && method === "Apple Pay" ? "is-apple-pay" : ""}" data-action="checkout-pay" ${!hasValidDate ? "disabled" : ""}>
        ${!hasValidDate
          ? (isCustom ? "Wybierz datę dostawy" : "Wybierz dzień dostawy")
          : method === "Apple Pay"
            ? `Zapłać z Apple Pay · ${fmtPl(grandTotal)} zł`
            : `Zapłać ${fmtPl(grandTotal)} zł ${ICONS.arrow}`}
      </button>
    </div>`;
}

function syncCheckoutCustomDateUI() {
  const panel = document.getElementById("kv-checkout-panel");
  if (!panel || !checkoutState) return;
  const { lines, customDate, method } = checkoutState;
  const subtotal = lines.reduce((sum, l) => sum + l.item.price * l.qty, 0);
  const deliveryFee = subtotal >= 100 ? 0 : 9.99;
  const grandTotal = Number((subtotal + deliveryFee).toFixed(2));
  const hasValidDate = Boolean(customDate);
  const customDateFormatted = formatPolishDate(customDate);

  const inputEl = document.getElementById("kv-checkout-custom-date");
  if (inputEl) inputEl.classList.toggle("has-value", hasValidDate);

  panel.querySelectorAll(".kv-checkout-quick-date").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.date === customDate);
  });

  const footer = panel.querySelector(".kv-checkout-sheet__footer");
  if (footer) {
    footer.innerHTML = `
      <div class="kv-checkout-summary">
        <div class="kv-checkout-summary__row">
          <span>Dostawa kurierem</span>
          ${customDate
            ? `<span class="${deliveryFee === 0 ? "kv-checkout-summary__free" : ""}">${customDateFormatted} · ${deliveryFee === 0 ? "0,00 zł" : "9,99 zł"}</span>`
            : `<span>Wybierz datę powyżej</span>`}
        </div>
        <div class="kv-checkout-summary__total">
          <span>Do zapłaty</span>
          <b>${fmtPl(grandTotal)} zł</b>
        </div>
      </div>
      <button class="kv-btn-primary kv-checkout-pay-btn ${hasValidDate && method === "Apple Pay" ? "is-apple-pay" : ""}" data-action="checkout-pay" ${!hasValidDate ? "disabled" : ""}>
        ${!hasValidDate
          ? "Wybierz datę dostawy"
          : method === "Apple Pay"
            ? `Zapłać z Apple Pay · ${fmtPl(grandTotal)} zł`
            : `Zapłać ${fmtPl(grandTotal)} zł ${ICONS.arrow}`}
      </button>`;
  }
}

function stepStory(dir) {
  isPickingDate = false;
  if (activeAddonStoryId) {
    const idx = stories.findIndex((x) => x.id === activeAddonStoryId);
    const s = stories[idx];
    const nextSlide = addonSlideIndex + dir;
    if (s && nextSlide >= 0 && nextSlide < s.items.length) {
      addonSlideIndex = nextSlide;
      renderAddonGroupSlide();
      return;
    }
    const nextStory = stories[idx + dir];
    return nextStory ? openStory(nextStory.id) : closeStory();
  }
  if (activeBrandStoryId) {
    const idx = stories.findIndex((x) => x.id === activeBrandStoryId);
    const nextStory = stories[idx + dir];
    return nextStory ? openStory(nextStory.id) : closeStory();
  }
  const nextPoll = pollStep + dir;
  if (nextPoll >= 0 && nextPoll <= plannedDayPoll.meals.length) {
    pollStep = nextPoll;
    renderPollSlide();
    return;
  }
  if (dir > 0 && stories[1]) openStory(stories[1].id);
  else closeStory();
}

function openStory(id) {
  const s = stories.find((x) => x.id === id);
  if (!s) return;
  if (s.type === "poll") return openMealPoll(0);

  clearTimeout(storyTimer);
  clearTimeout(pollAutoTimer);
  const viewer = document.getElementById("kv-story-viewer");

  if (s.type === "addon-group") {
    activeBrandStoryId = null;
    activeAddonStoryId = s.id;
    addonSlideIndex = 0;
    isPickingDate = false;
    viewer.classList.remove("is-open");
    viewer.classList.add("is-poll");
    renderAddonGroupSlide();
    void viewer.offsetWidth;
    viewer.classList.add("is-open");
    document.querySelector(`[data-story="${id}"]`)?.classList.add("is-seen");
    return;
  }

  if (s.type === "brand") {
    isPickingDate = false;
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
    ${media(s.img)}
    <div class="kv-story-viewer__caption">
      <h3>${s.title}</h3>
      <p>${s.caption}</p>
      <button class="kv-btn-primary" data-action="choose" data-name="${s.id === "kuba" ? "PREMIUM" : "COMFORT"}">${s.cta} ${ICONS.arrow}</button>
    </div>`;
  void viewer.offsetWidth;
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

/* ---------- Mount & Event Delegation ---------- */

export function mountHome(app) {
  app.innerHTML = `
    <div class="kv-content" id="kv-scroll">
      ${homeViewHTML()}
    </div>
    ${dockHTML()}`;

  const scroller = app.querySelector("#kv-scroll");
  startTimer(app);

  app.addEventListener("input", (e) => {
    if (e.target.id === "kv-map-search") {
      mapSearch = e.target.value;
      renderVikingMapBody();
      return;
    }
    if (e.target.id === "kv-checkout-custom-date" && checkoutState) {
      checkoutState.customDate = e.target.value;
      syncCheckoutCustomDateUI();
      return;
    }
    const blikInput = e.target.closest(".kv-blik-input");
    if (!blikInput) return;
    const digits = blikInput.value.replace(/\D/g, "").slice(0, 6);
    const formatted = digits.length > 3 ? `${digits.slice(0, 3)} ${digits.slice(3)}` : digits;
    blikInput.value = formatted;
    if (blikInput.classList.contains("kv-diet-blik-input") && dietConfigState) {
      dietConfigState.blikCode = formatted;
      dietConfigState.blikError = "";
    } else if (checkoutState) {
      checkoutState.blikCode = formatted;
      checkoutState.blikError = "";
    }
    blikInput.classList.remove("is-error");
    blikInput.closest(".kv-blik-box")?.querySelector(".kv-blik-error")?.remove();
  });

  app.addEventListener("change", (e) => {
    if (e.target.id === "kv-checkout-custom-date" && checkoutState) {
      checkoutState.customDate = e.target.value;
      syncCheckoutCustomDateUI();
    }
  });

  app.addEventListener("submit", (e) => {
    if (e.target.id === "kv-bot-form") {
      e.preventDefault();
      const input = document.getElementById("kv-bot-input");
      if (input) {
        const val = input.value;
        input.value = "";
        sendBotMessage(val);
      }
    }
  });

  app.addEventListener("click", async (e) => {
    if (e.target.id === "kv-checkout-sheet") {
      if (checkoutState?.status !== "paying") closeAddonCheckout();
      return;
    }
    if (e.target.id === "kv-diet-sheet") {
      if (dietConfigState?.step !== "paying") closeDietConfig();
      return;
    }
    if (e.target.id === "kv-orders-sheet") {
      closeOrdersHistory();
      return;
    }
    const svBody = e.target.closest("#kv-sv-body");
    if (svBody && !e.target.closest("button, a, [data-poll-step], [data-addon-step]")) {
      const rect = svBody.getBoundingClientRect();
      const isLeft = e.clientX - rect.left < rect.width * 0.3;
      stepStory(isLeft ? -1 : 1);
      return;
    }

    const el = e.target.closest("[data-action], [data-goal], [data-story], [data-tab], [data-tab-nav], [data-poll-opt], [data-poll-step], [data-story-day], [data-addon-step], [data-open-date-step]");
    if (!el || !app.contains(el)) return;

    if (el.dataset.openDateStep) {
      isPickingDate = true;
      if (activeAddonStoryId) renderAddonGroupSlide();
      else if (activeBrandStoryId) {
        const s = stories.find((x) => x.id === activeBrandStoryId);
        if (s) renderBrandStory(s);
      } else renderPollSlide();
      return;
    }

    if (el.dataset.storyDay) {
      selectedStoryDayId = el.dataset.storyDay;
      const day = getSelectedDay();
      isPickingDate = false;
      if (activeAddonStoryId) {
        const s = stories.find((x) => x.id === activeAddonStoryId);
        const item = s?.items?.[addonSlideIndex];
        renderAddonGroupSlide();
        if (item) {
          updateShopCart(item.id, 1);
          refreshShopView();
          openCartCheckout(day.id);
        }
      } else if (activeBrandStoryId) {
        const s = stories.find((x) => x.id === activeBrandStoryId);
        if (s && s.dish) {
          const choices = loadPollChoices(day.id);
          choices[s.dish.mealId] = s.dish.id;
          savePollChoices(choices, day.id);
          syncPollStoryBadge();
          refreshFitatuCard();
          refreshDeliveriesCard();
          toast(`Zapisano „${s.dish.name}” na ${day.short}`);
          renderBrandStory(s);
        }
      } else {
        const meal = plannedDayPoll.meals[pollStep];
        if (meal) {
          const choices = loadPollChoices(day.id);
          const opt = meal.options[0];
          choices[meal.id] = opt.id;
          savePollChoices(choices, day.id);
          syncPollStoryBadge();
          refreshFitatuCard();
          refreshDeliveriesCard();
          toast(`Zapisano „${opt.name}” na ${day.short}`);
        }
        renderPollSlide();
      }
      return;
    }

    if (el.dataset.addonStep !== undefined) {
      isPickingDate = false;
      addonSlideIndex = Number(el.dataset.addonStep);
      renderAddonGroupSlide();
      return;
    }

    if (el.dataset.pollOpt) {
      const day = getSelectedDay();
      const choices = loadPollChoices(day.id);
      choices[el.dataset.pollMeal] = el.dataset.pollOpt;
      savePollChoices(choices, day.id);
      syncPollStoryBadge();
      refreshFitatuCard();
      refreshDeliveriesCard();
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
      activeNavTab = tab;
      if (tab === "home") {
        scroller.innerHTML = homeViewHTML();
        startTimer(app);
      } else if (tab === "diet") {
        scroller.innerHTML = dietViewHTML();
      } else if (tab === "shop") {
        scroller.innerHTML = shopViewHTML();
        scroller.querySelector(".kv-shop-cats .is-active")?.scrollIntoView({ inline: "nearest", block: "nearest" });
      } else if (tab === "profile") {
        scroller.innerHTML = profileViewHTML();
      } else {
        const s = SOON[tab] || SOON.profile;
        scroller.innerHTML = `<div class="kv-soon"><h2>${s.title}</h2><p>${s.text}</p></div>`;
      }
      syncShopCartBar();
      scroller.scrollTop = 0;
      return;
    }

    switch (el.dataset.action) {
      case "choose":
        closeStory();
        toast(`Wybrano pakiet ${el.dataset.name}`);
        break;
      case "new-order":
      case "claim":
        app.querySelector('[data-tab-nav="diet"]')?.click();
        break;
      case "copy-code":
        try { await navigator.clipboard.writeText(promo.code); } catch { /* clipboard may be blocked */ }
        toast(`Skopiowano kod ${promo.code}`);
        break;
      case "like": {
        const liked = el.classList.toggle("is-liked");
        const n = Number(el.dataset.count) + (liked ? 1 : 0);
        el.querySelector("span").textContent = n;
        break;
      }
      case "cancel-date-step":
        isPickingDate = false;
        if (activeAddonStoryId) renderAddonGroupSlide();
        else if (activeBrandStoryId) {
          const s = stories.find((x) => x.id === activeBrandStoryId);
          if (s) renderBrandStory(s);
        } else renderPollSlide();
        break;
      case "addon-prev":
        if (addonSlideIndex > 0) {
          addonSlideIndex -= 1;
          renderAddonGroupSlide();
        }
        break;
      case "addon-next": {
        const s = stories.find((x) => x.id === activeAddonStoryId);
        if (s && addonSlideIndex < s.items.length - 1) {
          addonSlideIndex += 1;
          renderAddonGroupSlide();
        }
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
        toast(`Zapisano menu na ${plannedDayPoll.dateLabel} (${done}/${total})`);
        break;
      }
      case "close-story":
        closeStory();
        break;
      case "delivery-day":
        if (el.dataset.day) {
          selectedStoryDayId = el.dataset.day;
          if (loadCourierAddons(selectedStoryDayId).length === 0) {
            deliveriesTab = "diet";
          }
          refreshDeliveriesCard();
        }
        break;
      case "delivery-tab":
        if (el.dataset.tabMode === "diet" || el.dataset.tabMode === "addons") {
          deliveriesTab = el.dataset.tabMode;
          refreshDeliveriesCard();
        }
        break;
      case "open-addons":
        app.querySelector('[data-tab-nav="shop"]')?.click();
        break;
      case "open-viking-qr":
        openQrModal();
        break;
      case "close-viking-qr":
        closeQrModal();
        break;
      case "redeem-coupon": {
        const coupon = VIKING_COUPONS.find((c) => c.id === el.dataset.coupon);
        if (!coupon) break;
        const unlocked = loadUnlockedCoupons();
        if (unlocked.includes(coupon.id)) {
          renderQrModal();
          toast(`Okaż kod QR przy odbiorze: ${coupon.title}`);
          break;
        }
        const coins = loadVikingCoins();
        if (coins < coupon.cost) break;
        saveVikingCoins(coins - coupon.cost);
        saveUnlockedCoupons([...unlocked, coupon.id]);
        renderQrModal();
        toast(`Aktywowano nagrodę: ${coupon.title}`);
        break;
      }
      case "open-nye-boxes":
        shopCategory = "addons-boxy";
        app.querySelector('[data-tab-nav="shop"]')?.click();
        break;
      case "open-shop-cat":
        shopCategory = el.dataset.cat || "all";
        app.querySelector('[data-tab-nav="shop"]')?.click();
        break;
      case "toggle-city-picker":
        cityPickerOpen = !cityPickerOpen;
        refreshDietView();
        break;
      case "pick-city":
        if (el.dataset.city) {
          selectedCity = el.dataset.city;
          cityPickerOpen = false;
          refreshDietView();
          toast(`Miasto dostawy: ${selectedCity}`);
        }
        break;
      case "diet-program":
        if (el.dataset.program === "menu-choice" || el.dataset.program === "ready-diet") {
          dietProgram = el.dataset.program;
          refreshDietView();
        }
        break;
      case "diet-filter":
        if (el.dataset.cat) {
          dietReadyFilter = el.dataset.cat;
          refreshDietView();
        }
        break;
      case "diet-toggle-more":
        if (el.dataset.id) {
          if (expandedDietIds.has(el.dataset.id)) expandedDietIds.delete(el.dataset.id);
          else expandedDietIds.add(el.dataset.id);
          refreshDietView();
        }
        break;
      case "open-diet-config":
        if (el.dataset.program && el.dataset.id) {
          openDietConfig(el.dataset.program, el.dataset.id);
        }
        break;
      case "close-diet-config":
        closeDietConfig();
        break;
      case "diet-cfg-kcal":
        if (dietConfigState && el.dataset.val) {
          dietConfigState.kcal = Number(el.dataset.val);
          renderDietConfigSheet();
        }
        break;
      case "diet-cfg-meals":
        if (dietConfigState && el.dataset.val) {
          dietConfigState.meals = Number(el.dataset.val);
          renderDietConfigSheet();
        }
        break;
      case "diet-cfg-days":
        if (dietConfigState && el.dataset.val) {
          dietConfigState.days = Number(el.dataset.val);
          renderDietConfigSheet();
        }
        break;
      case "diet-cfg-to-pay":
        if (dietConfigState) {
          dietConfigState.step = "pay";
          dietConfigState.blikError = "";
          renderDietConfigSheet();
        }
        break;
      case "diet-cfg-back":
        if (dietConfigState) {
          dietConfigState.step = "config";
          dietConfigState.blikError = "";
          renderDietConfigSheet();
        }
        break;
      case "diet-cfg-method":
        if (dietConfigState && el.dataset.method) {
          dietConfigState.method = el.dataset.method;
          dietConfigState.blikError = "";
          renderDietConfigSheet();
        }
        break;
      case "diet-cfg-blik-fill":
        if (dietConfigState) {
          dietConfigState.blikCode = "742 819";
          dietConfigState.blikError = "";
          renderDietConfigSheet();
        }
        break;
      case "diet-cfg-submit":
        if (dietConfigState && dietConfigState.step === "pay") {
          if (dietConfigState.method === "BLIK") {
            const digits = (dietConfigState.blikCode || "").replace(/\D/g, "");
            if (digits.length < 6) {
              dietConfigState.blikError = "Podaj 6-cyfrowy kod BLIK";
              renderDietConfigSheet();
              break;
            }
          }
          dietConfigState.step = "paying";
          renderDietConfigSheet();
          dietPayTimer = setTimeout(() => {
            if (!dietConfigState) return;
            dietConfigState.step = "success";
            renderDietConfigSheet();
          }, 900);
        }
        break;
      case "shop-cat":
        if (el.dataset.cat) {
          shopCategory = el.dataset.cat;
          refreshShopView();
        }
        break;
      case "shop-add":
        if (el.dataset.item) {
          const prevQty = getCartQty(el.dataset.item);
          updateShopCart(el.dataset.item, 1);
          refreshShopView();
          if (prevQty === 0) {
            toast("Dodano produkt do koszyka");
          }
        }
        break;
      case "shop-dec":
        if (el.dataset.item) {
          updateShopCart(el.dataset.item, -1);
          refreshShopView();
        }
        break;
      case "story-pick-day":
        isPickingDate = true;
        renderAddonGroupSlide();
        break;
      case "story-add-to-cart": {
        const s = stories.find((x) => x.id === activeAddonStoryId);
        const item = s?.items?.[addonSlideIndex];
        const dayId = el.dataset.day;
        if (item && dayId) {
          selectedStoryDayId = dayId;
          isPickingDate = false;
          updateShopCart(item.id, 1);
          refreshShopView();
          renderAddonGroupSlide();
          openCartCheckout(dayId);
        }
        break;
      }
      case "open-cart-checkout":
        openCartCheckout();
        break;
      case "checkout-day":
        if (checkoutState && el.dataset.day) {
          checkoutState.deliveryMode = "diet";
          checkoutState.deliveryDayId = el.dataset.day;
          renderCheckoutContent();
        }
        break;
      case "checkout-deliv-mode":
        if (checkoutState && (el.dataset.mode === "diet" || el.dataset.mode === "custom")) {
          checkoutState.deliveryMode = el.dataset.mode;
          renderCheckoutContent();
        }
        break;
      case "checkout-quick-date":
        if (checkoutState && el.dataset.date) {
          checkoutState.deliveryMode = "custom";
          checkoutState.customDate = el.dataset.date;
          renderCheckoutContent();
        }
        break;
      case "checkout-cart-minus":
        if (checkoutState && checkoutState.mode === "cart") {
          const idx = Number(el.dataset.idx);
          const line = checkoutState.lines[idx];
          if (line) {
            updateShopCart(line.item.id, -1);
            if (line.qty <= 1) checkoutState.lines.splice(idx, 1);
            else line.qty -= 1;
            refreshShopView();
            if (activeAddonStoryId) renderAddonGroupSlide();
            if (document.getElementById("kv-bot-modal")?.classList.contains("is-open")) renderVikingBot();
            if (checkoutState.lines.length === 0) closeAddonCheckout();
            else renderCheckoutContent();
          }
        }
        break;
      case "checkout-cart-plus":
        if (checkoutState && checkoutState.mode === "cart") {
          const idx = Number(el.dataset.idx);
          const line = checkoutState.lines[idx];
          if (line && line.qty < 10) {
            updateShopCart(line.item.id, 1);
            line.qty += 1;
            refreshShopView();
            if (activeAddonStoryId) renderAddonGroupSlide();
            if (document.getElementById("kv-bot-modal")?.classList.contains("is-open")) renderVikingBot();
            renderCheckoutContent();
          }
        }
        break;
      case "checkout-close":
        closeAddonCheckout();
        break;
      case "checkout-method":
        if (checkoutState && el.dataset.method) {
          checkoutState.method = el.dataset.method;
          checkoutState.blikError = "";
          renderCheckoutContent();
        }
        break;
      case "checkout-blik-fill":
        if (checkoutState) {
          checkoutState.blikCode = "742 819";
          checkoutState.blikError = "";
          renderCheckoutContent();
        }
        break;
      case "checkout-pay":
        if (checkoutState && checkoutState.status === "review") {
          const isCustom = checkoutState.deliveryMode === "custom";
          const hasValidDate = isCustom ? Boolean(checkoutState.customDate) : Boolean(checkoutState.deliveryDayId);
          if (!hasValidDate) {
            toast(isCustom ? "Wybierz datę dostawy" : "Wybierz dzień dostawy");
            break;
          }
          if (checkoutState.method === "BLIK") {
            const digits = (checkoutState.blikCode || "").replace(/\D/g, "");
            if (digits.length < 6) {
              checkoutState.blikError = "Podaj 6-cyfrowy kod BLIK";
              renderCheckoutContent();
              break;
            }
          }
          checkoutState.status = "paying";
          renderCheckoutContent();
          checkoutPayTimer = setTimeout(() => {
            if (!checkoutState) return;
            if (checkoutState.deliveryMode === "custom") {
              const subtotal = checkoutState.lines.reduce((s, l) => s + l.item.price * l.qty, 0);
              const fee = subtotal >= 100 ? 0 : 9.99;
              addStandaloneOrder({
                ref: checkoutState.orderRef,
                dateIso: checkoutState.customDate,
                dateLabel: formatPolishDate(checkoutState.customDate),
                city: selectedCity,
                items: checkoutState.lines.map((l) => ({
                  name: l.item.name,
                  img: l.item.img,
                  qty: l.qty,
                  price: l.item.price,
                })),
                deliveryFee: fee,
                total: Number((subtotal + fee).toFixed(2)),
                method: checkoutState.method,
              });
              refreshFitatuCard();
            } else {
              const targetDay = checkoutState.deliveryDayId || scheduledDays[0].id;
              for (const l of checkoutState.lines) {
                addPaidCourierAddon(l.item.id, targetDay, l.qty, checkoutState.method);
              }
              refreshDeliveriesCard();
            }
            shopCart = [];
            refreshShopView();
            checkoutState.status = "success";
            renderCheckoutContent();
            if (activeAddonStoryId) renderAddonGroupSlide();
            if (document.getElementById("kv-bot-modal")?.classList.contains("is-open")) renderVikingBot();
          }, 900);
        }
        break;
      case "checkout-view-delivery": {
        const targetDayId = checkoutState?.deliveryDayId || selectedStoryDayId;
        const targetItemId = checkoutState?.lines?.[0]?.item?.id || null;
        closeAddonCheckout(() => {
          closeStory();
          closeVikingBot();
          const homeTabBtn = app.querySelector('[data-tab-nav="home"]');
          if (homeTabBtn && !homeTabBtn.classList.contains("is-active")) {
            homeTabBtn.click();
          }
          selectedStoryDayId = targetDayId;
          deliveriesTab = "addons";
          clearTimeout(lastAddedTimer);
          lastAddedAddon = targetItemId ? { dayId: targetDayId, itemId: targetItemId } : null;
          refreshDeliveriesCard();
          document.getElementById("kv-deliveries-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
          if (lastAddedAddon) {
            lastAddedTimer = setTimeout(() => {
              lastAddedAddon = null;
              refreshDeliveriesCard();
            }, 2600);
          }
        });
        break;
      }
      case "checkout-continue": {
        closeAddonCheckout();
        toast("Zamówienie zapisane");
        break;
      }
      case "refer":
      case "share":
        try { await navigator.clipboard.writeText("Nj2hp1"); } catch { /* clipboard may be blocked */ }
        toast("Skopiowano link z kodem polecającym");
        break;
      case "city":
        toast(`Dostawa: ${selectedCity}`);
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
        app.querySelector('[data-tab-nav="diet"]')?.click();
        break;
      case "profile-tab":
        if (el.dataset.tabMode === "account" || el.dataset.tabMode === "progress") {
          profileTab = el.dataset.tabMode;
          refreshFitatuCard();
        }
        break;
      case "open-diet-tab":
        app.querySelector('[data-tab-nav="diet"]')?.click();
        break;
      case "open-home-deliveries":
        app.querySelector('[data-tab-nav="home"]')?.click();
        requestAnimationFrame(() => {
          document.getElementById("kv-deliveries-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
        });
        break;
      case "copy-referral":
        try { await navigator.clipboard.writeText("Nj2hp1"); } catch { /* clipboard may be blocked */ }
        toast("Skopiowano kod polecający Nj2hp1");
        break;
      case "toggle-notif":
        notifEnabled = !notifEnabled;
        refreshFitatuCard();
        toast(`Powiadomienia o dostawie: ${notifEnabled ? "włączone" : "wyłączone"}`);
        break;
      case "open-orders-history":
        openOrdersHistory();
        break;
      case "close-orders-history":
        closeOrdersHistory();
        break;
      case "open-viking-bot":
        openVikingBot();
        break;
      case "close-viking-bot":
        closeVikingBot();
        break;
      case "bot-reset":
        clearTimeout(botReplyTimer);
        botMode = "ai";
        botMessages = [];
        botTyping = false;
        ensureBotWelcome();
        renderVikingBot();
        break;
      case "bot-connect-human":
        connectBotConsultant();
        break;
      case "bot-back-ai":
        returnToVikingBot();
        break;
      case "bot-quick":
        if (el.dataset.prompt) sendBotMessage(el.dataset.prompt);
        break;
      case "bot-shop-add":
        if (el.dataset.item) {
          const prevQty = getCartQty(el.dataset.item);
          updateShopCart(el.dataset.item, 1);
          refreshShopView();
          renderVikingBot();
          if (prevQty === 0) toast("Dodano produkt do koszyka");
        }
        break;
      case "bot-shop-dec":
        if (el.dataset.item) {
          updateShopCart(el.dataset.item, -1);
          refreshShopView();
          renderVikingBot();
        }
        break;
      case "bot-open-checkout":
        openCartCheckout();
        break;
      case "open-viking-map":
        openVikingMap();
        break;
      case "close-viking-map":
        closeVikingMap();
        break;
      case "map-city":
        if (el.dataset.city) {
          mapCityFilter = el.dataset.city;
          const first = getFilteredVikingPoints()[0];
          if (first) selectedVikingPointId = first.id;
          renderVikingMapBody();
        }
        break;
      case "map-select-point":
        if (el.dataset.id) {
          selectedVikingPointId = el.dataset.id;
          renderVikingMapBody({ panToActive: true });
        }
        break;
      case "map-focus-active":
        renderVikingMapBody({ panToActive: true });
        break;
      case "map-clear-search": {
        mapSearch = "";
        mapCityFilter = "all";
        const searchEl = document.getElementById("kv-map-search");
        if (searchEl) searchEl.value = "";
        renderVikingMapBody();
        break;
      }
      case "bot-nav-diet":
        closeVikingBot();
        app.querySelector('[data-tab-nav="diet"]')?.click();
        break;
      case "bot-nav-shop":
        closeVikingBot();
        app.querySelector('[data-tab-nav="shop"]')?.click();
        break;
      case "bot-nav-home":
        closeVikingBot();
        app.querySelector('[data-tab-nav="home"]')?.click();
        requestAnimationFrame(() => {
          document.getElementById("kv-deliveries-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
        });
        break;
      case "bot-nav-qr":
        closeVikingBot();
        openQrModal();
        break;
      case "profile-item":
        toast(`${el.dataset.label} — sekcja w przygotowaniu`);
        break;
      case "open-profile":
        app.querySelector('[data-tab-nav="profile"]')?.click();
        break;
      case "cart":
        toast(`Koszyk: ${pluralPl(user.cartCount, "pozycja", "pozycje", "pozycji")}`);
        break;
      case "notifications":
        toast("Brak nowych powiadomień");
        break;
      default:
        toast("Sekcja w przygotowaniu");
    }
  });
}
