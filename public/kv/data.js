// Kuchnia Vikinga — dane demonstracyjne (mock) strony głównej

export const user = { firstName: "Wojciech", initials: "W", city: "Mińsk Mazowiecki", cartCount: 1, piggyPoints: 240 };

export const promo = {
  code: "VIKING20",
  discount: 20,
  // promocja kończy się o północy następnego dnia
  endsAt: (() => {
    const d = new Date();
    d.setHours(23, 59, 59, 0);
    return d.getTime();
  })(),
};

export const stories = [
  { id: "plan-poll", label: "Plan 14.12", type: "poll", img: "/assets/img/pkg-comfort.jpg" },
  {
    id: "brand-comfort",
    type: "brand",
    label: "Viking Comfort",
    brandName: "Viking Comfort",
    handle: "@viking.comfort",
    badge: "HIT",
    packageId: "comfort",
    packageName: "COMFORT",
    price: 84.99,
    oldPrice: 106.24,
    img: "/assets/img/dish-cutlet.jpg",
    dish: {
      id: "l1",
      mealId: "lunch",
      mealLabel: "Obiad",
      name: "Kotlet pożarski, puree, buraczki",
      kcal: 610,
      img: "/assets/img/dish-cutlet.jpg",
      emoji: "🍖",
    },
  },
  {
    id: "brand-basic",
    type: "brand",
    label: "Viking Basic",
    brandName: "Viking Basic",
    handle: "@viking.basic",
    badge: "-20%",
    packageId: "basic",
    packageName: "BASIC",
    price: 65.99,
    oldPrice: 82.49,
    img: "/assets/img/dish-pancake.jpg",
    dish: {
      id: "b1",
      mealId: "breakfast",
      mealLabel: "Śniadanie",
      name: "Naleśnik mango-marakuja, kiwi",
      kcal: 420,
      img: "/assets/img/dish-pancake.jpg",
      emoji: "🥞",
    },
  },
  {
    id: "brand-premium",
    type: "brand",
    label: "Viking Premium",
    brandName: "Viking Premium",
    handle: "@viking.premium",
    badge: "VIP",
    packageId: "premium",
    packageName: "PREMIUM",
    price: 99.99,
    oldPrice: 124.99,
    img: "/assets/img/pkg-premium.jpg",
    dish: {
      id: "l2",
      mealId: "lunch",
      mealLabel: "Obiad",
      name: "Łosoś pieczony ze szparagami i komosą",
      kcal: 580,
      img: "/assets/img/pkg-premium.jpg",
      emoji: "🐟",
    },
  },
  {
    id: "brand-wege",
    type: "brand",
    label: "Zielony Viking",
    brandName: "Zielony Viking",
    handle: "@zielony.viking",
    badge: "VEGE",
    packageId: "wege",
    packageName: "WEGE",
    price: 72.99,
    oldPrice: 91.24,
    img: "/assets/img/dish-porridge.jpg",
    dish: {
      id: "b2",
      mealId: "breakfast",
      mealLabel: "Śniadanie",
      name: "Owsianka z owocami leśnymi i miodem",
      kcal: 390,
      img: "/assets/img/dish-porridge.jpg",
      emoji: "🥣",
    },
  },
  {
    id: "brand-keto",
    type: "brand",
    label: "Keto Kuźnia",
    brandName: "Keto Kuźnia",
    handle: "@keto.kuznia",
    badge: "KETO",
    packageId: "keto",
    packageName: "KETO",
    price: 89.99,
    oldPrice: 112.49,
    img: "/assets/img/dish-salad.jpg",
    dish: {
      id: "sb1",
      mealId: "secondBreakfast",
      mealLabel: "II śniadanie",
      name: "Sałatka z mini mozzarellą i orzechem",
      kcal: 360,
      img: "/assets/img/dish-salad.jpg",
      emoji: "🥗",
    },
  },
];

export const goals = [
  { id: "all", label: "Wszystkie", icon: "🍽" },
  { id: "slim", label: "Odchudzanie", icon: "🔥" },
  { id: "sport", label: "Sport", icon: "💪" },
  { id: "wege", label: "Wege", icon: "🌱" },
  { id: "keto", label: "Keto", icon: "🥑" },
];

export const packages = [
  {
    id: "comfort", name: "COMFORT", goals: ["slim", "sport"], featured: true,
    badge: "⭐ Najczęściej wybierany", img: "/assets/img/pkg-comfort.jpg", emoji: "🍱",
    dishes: 25, price: 84.99, oldPrice: 106.24, rating: 4.9, reviews: 8164, weekly: 2341,
    perks: ["Wybór z 25 dań każdego dnia", "Darmowe wymiany w cenie"],
  },
  {
    id: "basic", name: "BASIC", goals: ["slim"],
    badge: "💰 Najlepsza cena", img: "/assets/img/pkg-basic.jpg", emoji: "🥗",
    dishes: 15, price: 65.99, oldPrice: 82.49, rating: 4.8, reviews: 12750, weekly: 1872,
    perks: ["15 dań dziennie do wyboru", "Od 1200 do 3000 kcal"],
  },
  {
    id: "premium", name: "PREMIUM", goals: ["sport", "slim"],
    badge: "💎 Premium", img: "/assets/img/pkg-premium.jpg", emoji: "🍣",
    dishes: 35, price: 99.99, oldPrice: 124.99, rating: 4.9, reviews: 3410, weekly: 964,
    perks: ["Łosoś, krewetki, wołowina", "Desery bez cukru"],
  },
  {
    id: "wege", name: "WEGE", goals: ["wege", "slim"],
    badge: "🌱 Roślinna", img: "/assets/img/pkg-wege.jpg", emoji: "🥙",
    dishes: 18, price: 72.99, oldPrice: 91.24, rating: 4.7, reviews: 2980, weekly: 611,
    perks: ["100% wegetariańska", "Białko roślinne w każdym posiłku"],
  },
  {
    id: "keto", name: "KETO", goals: ["keto", "slim"],
    badge: "🥑 Low-carb", img: "/assets/img/pkg-keto.jpg", emoji: "🥑",
    dishes: 14, price: 89.99, oldPrice: 112.49, rating: 4.8, reviews: 1755, weekly: 488,
    perks: ["Poniżej 30 g węglowodanów", "Wspiera ketozę"],
  },
];

export const dishes = [
  { name: "Naleśnik z twarożkiem mango-marakuja, kiwi", kcal: 420, rating: 95, tag: "BASIC", img: "/assets/img/dish-pancake.jpg", emoji: "🥞" },
  { name: "Sałatka z mini mozzarellą i orzechem włoskim", kcal: 380, rating: 94, tag: "COMFORT", img: "/assets/img/dish-salad.jpg", emoji: "🥗" },
  { name: "Kotlet pożarski, puree, buraczki", kcal: 610, rating: 97, tag: "BASIC", img: "/assets/img/dish-cutlet.jpg", emoji: "🍖" },
  { name: "Owsianka z owocami leśnymi i miodem", kcal: 350, rating: 96, tag: "WEGE", img: "/assets/img/dish-porridge.jpg", emoji: "🥣" },
];

export const posts = [
  {
    id: 1, author: "Ania Kowalska", initials: "AK", color: "#e879a0", verified: true,
    meta: "dieta COMFORT · 42. dzień", time: "2 godz.", img: "/assets/img/post-1.jpg",
    diet: "COMFORT", dietId: "comfort", kcal: "1800 kcal",
    text: "Lunch w biurze bez stresu 🙌 Minus 6 kg i zero gotowania. Najlepsza decyzja tego roku!",
    tags: ["#vikingchallenge", "#comfort"], likes: 248, comments: 32,
  },
  {
    id: 2, author: "Kuba Nowak", initials: "KN", color: "#38bdf8", verified: false,
    meta: "PREMIUM · trening do maratonu", time: "5 godz.", img: "/assets/img/post-2.jpg",
    diet: "PREMIUM", dietId: "premium", kcal: "3200 kcal",
    text: "Poranny bieg 12 km, a w lodówce już czeka cały dzień jedzenia. Tak się przygotowuje formę 💪",
    tags: ["#sport", "#premium"], likes: 191, comments: 18,
  },
];

export const trust = { rating: 4.8, reviews: "12 750", recommend: 98 };

export const plannedDayPoll = {
  storageKey: "kv_planned_day_poll_14_12",
  dateLabel: "Poniedziałek, 14.12",
  dietName: "COMFORT",
  kcalTarget: 2000,
  meals: [
    {
      id: "breakfast",
      label: "Śniadanie",
      question: "Co chcesz zjeść na Śniadanie?",
      options: [
        { id: "b1", name: "Naleśnik z twarożkiem mango-marakuja, kiwi", kcal: 420, tag: "Słodkie", votesPct: 64, img: "/assets/img/dish-pancake.jpg", emoji: "🥞" },
        { id: "b2", name: "Owsianka z owocami leśnymi i miodem", kcal: 390, tag: "Klasyczne", votesPct: 36, img: "/assets/img/dish-porridge.jpg", emoji: "🥣" },
      ],
    },
    {
      id: "secondBreakfast",
      label: "II śniadanie",
      question: "Co wybierasz na II śniadanie?",
      options: [
        { id: "sb1", name: "Sałatka z mini mozzarellą i orzechem włoskim", kcal: 360, tag: "Fit", votesPct: 58, img: "/assets/img/dish-salad.jpg", emoji: "🥗" },
        { id: "sb2", name: "Jogurt proteinowy z granolą i chia", kcal: 340, tag: "Protein", votesPct: 42, img: "/assets/img/pkg-basic.jpg", emoji: "🥛" },
      ],
    },
    {
      id: "lunch",
      label: "Obiad",
      question: "Który Obiad ląduje w pudełku?",
      options: [
        { id: "l1", name: "Kotlet pożarski, puree ziemniaczane, buraczki", kcal: 610, tag: "Bestseller", votesPct: 54, img: "/assets/img/dish-cutlet.jpg", emoji: "🍖" },
        { id: "l2", name: "Łosoś pieczony ze szparagami i komosą", kcal: 580, tag: "Premium", votesPct: 31, img: "/assets/img/pkg-premium.jpg", emoji: "🐟" },
        { id: "l3", name: "Falafel z hummusem i pieczonymi warzywami", kcal: 540, tag: "Wege", votesPct: 15, img: "/assets/img/pkg-wege.jpg", emoji: "🧆" },
      ],
    },
    {
      id: "snack",
      label: "Podwieczorek",
      question: "Na co masz ochotę po południu?",
      options: [
        { id: "sn1", name: "Naleśniki kokosowe z musem owocowym", kcal: 280, tag: "Słodkie", votesPct: 62, img: "/assets/img/dish-pancake.jpg", emoji: "🥥" },
        { id: "sn2", name: "Mix orzechów, brie i oliwki", kcal: 290, tag: "Keto", votesPct: 38, img: "/assets/img/pkg-keto.jpg", emoji: "🧀" },
      ],
    },
    {
      id: "dinner",
      label: "Kolacja",
      question: "Co wybierasz na Kolację?",
      options: [
        { id: "d1", name: "Sałatka z kurczakiem, awokado i sezamem", kcal: 410, tag: "Lekkie", votesPct: 55, img: "/assets/img/dish-salad.jpg", emoji: "🥗" },
        { id: "d2", name: "Stek wołowy z zieloną fasolką i serem", kcal: 450, tag: "Białko+", votesPct: 45, img: "/assets/img/pkg-keto.jpg", emoji: "🥩" },
      ],
    },
  ],
};

export const weightGoal = {
  storageKey: "kv_fitatu_progress_v1",
  kcalTarget: 2000,
  macrosTarget: { protein: 130, fat: 65, carbs: 210 },
  startWeight: 85.0,
  currentWeight: 81.4,
  targetWeight: 76.0,
  history: [82.4, 82.2, 82.0, 81.8, 81.7, 81.5, 81.4],
  waterTargetMl: 2000,
  waterMl: 1250,
  steps: 7840,
  stepsTarget: 10000,
  stepsWeek: [6400, 8200, 9100, 7500, 10400, 8900, 7840],
  sleepHours: "7 godz. 25 min",
  sleepQuality: 88,
  bmi: 24.8,
};

export const dishMacros = {
  b1: { kcal: 420, protein: 22, fat: 12, carbs: 56 },
  b2: { kcal: 390, protein: 15, fat: 9, carbs: 62 },
  sb1: { kcal: 360, protein: 19, fat: 22, carbs: 18 },
  sb2: { kcal: 340, protein: 24, fat: 10, carbs: 38 },
  l1: { kcal: 610, protein: 42, fat: 21, carbs: 58 },
  l2: { kcal: 580, protein: 44, fat: 22, carbs: 46 },
  l3: { kcal: 540, protein: 22, fat: 18, carbs: 68 },
  sn1: { kcal: 280, protein: 10, fat: 11, carbs: 34 },
  sn2: { kcal: 290, protein: 11, fat: 24, carbs: 8 },
  d1: { kcal: 410, protein: 34, fat: 19, carbs: 24 },
  d2: { kcal: 450, protein: 40, fat: 26, carbs: 12 },
};

export const scheduledDays = [
  { id: "2026-12-14", short: "Pon 14.12", label: "Poniedziałek, 14.12" },
  { id: "2026-12-15", short: "Wt 15.12", label: "Wtorek, 15.12" },
  { id: "2026-12-16", short: "Śr 16.12", label: "Środa, 16.12" },
  { id: "2026-12-17", short: "Czw 17.12", label: "Czwartek, 17.12" },
  { id: "2026-12-18", short: "Pt 18.12", label: "Piątek, 18.12" },
];
