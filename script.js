const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// HUD va yuqori panel elementlari
const modeNameEl = document.getElementById("modeName");
const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const sceneNameEl = document.getElementById("sceneName");
const finalStatsEl = document.getElementById("finalStats");
const candyCountEl = document.getElementById("candyCount");
const candyWalletEl = document.querySelector(".top-right-cluster .candy-wallet");

const pauseBtn = document.getElementById("pauseBtn");
const pauseIconEl = document.getElementById("pauseIcon");
const pauseLabelEl = document.getElementById("pauseLabel");

const dailyGiftBtn = document.getElementById("dailyGiftBtn");
const giftDotEl = document.getElementById("giftDot");
const dailyGiftModalEl = document.getElementById("dailyGiftModal");
const giftStatusTextEl = document.getElementById("giftStatusText");
const claimGiftBtn = document.getElementById("claimGiftBtn");
const closeGiftBtn = document.getElementById("closeGiftBtn");

const vipPanelBtn = document.getElementById("vipPanelBtn");
const vipPanelModalEl = document.getElementById("vipPanelModal");
const closeVipPanelBtn = document.getElementById("closeVipPanelBtn");
const snowDensityBtns = Array.from(document.querySelectorAll(".snow-density-btn"));
const toggleDecorBtn = document.getElementById("toggleDecorBtn");
const outfitBtns = Array.from(document.querySelectorAll(".outfit-btn"));
const miniQuestTextEl = document.getElementById("miniQuestText");
const miniQuestProgressEl = document.getElementById("miniQuestProgress");
const miniQuestRewardEl = document.getElementById("miniQuestReward");

const openShopBtn = document.getElementById("openShopBtn");
const menuShopBtn = document.getElementById("menuShopBtn");
const shopModalEl = document.getElementById("shopModal");
const closeShopBtn = document.getElementById("closeShopBtn");
const shopCandyCountEl = document.getElementById("shopCandyCount");
const shopTabCharsBtn = document.getElementById("shopTabChars");
const shopTabBgsBtn = document.getElementById("shopTabBgs");
const shopItemsGridEl = document.getElementById("shopItemsGrid");
const shopInspectBoxEl = document.getElementById("shopInspectBox");
const inspectTitleEl = document.getElementById("inspectTitle");
const inspectPriceEl = document.getElementById("inspectPrice");
const inspectDescEl = document.getElementById("inspectDesc");
const inspectAlertEl = document.getElementById("inspectAlert");
const confirmBuyBtn = document.getElementById("confirmBuyBtn");
const closeInspectBtn = document.getElementById("closeInspectBtn");

// Kayfiyat / Jonli Emotsiyalar oynasi
const moodModalEl = document.getElementById("moodModal");
const moodCharTitleEl = document.getElementById("moodCharTitle");
const closeMoodBtn = document.getElementById("closeMoodBtn");
const moodCanvas = document.getElementById("moodCanvas");
const moodCtx = moodCanvas ? moodCanvas.getContext("2d") : null;
const moodEmotionLabelEl = document.getElementById("moodEmotionLabel");
const moodActBtns = Array.from(document.querySelectorAll(".mood-act-btn"));
const moodSelectCharBtn = document.getElementById("moodSelectCharBtn");

// 6 ta Qishki Kvest, Tabrik oynasi va 10 ta Nishon
const questHubGridEl = document.getElementById("questHubGrid");
const badgesGridEl = document.getElementById("badgesGrid");
const questModalEl = document.getElementById("questModal");
const questModalTitleEl = document.getElementById("questModalTitle");
const closeQuestBtn = document.getElementById("closeQuestBtn");
const questModalDescEl = document.getElementById("questModalDesc");
const questModalStatusEl = document.getElementById("questModalStatus");
const questInteractiveAreaEl = document.getElementById("questInteractiveArea");
const startQuestPlayBtn = document.getElementById("startQuestPlayBtn");

const questCongratModalEl = document.getElementById("questCongratModal");
const questCongratTitleEl = document.getElementById("questCongratTitle");
const questCongratDescEl = document.getElementById("questCongratDesc");
const closeQuestCongratBtn = document.getElementById("closeQuestCongratBtn");

// Ovoz boshqaruvi elementlari
const soundBtn = document.getElementById("soundBtn");
const soundLabelEl = document.getElementById("soundLabel");
const soundPopoverEl = document.getElementById("soundPopover");
const toggleMuteBtn = document.getElementById("toggleMuteBtn");
const volumeSlider = document.getElementById("volumeSlider");
const volumeValueEl = document.getElementById("volumeValue");
const trackBtns = Array.from(document.querySelectorAll(".track-btn"));

// Level progress elementlari
const levelProgressEl = document.getElementById("levelProgress");
const lpLevelBadgeEl = document.getElementById("lpLevelBadge");
const lpFillEl = document.getElementById("lpFill");
const lpRunnerEl = document.getElementById("lpRunner");
const lpRemainingEl = document.getElementById("lpRemaining");

// Menyular, bo'limlar va tugmalar
const startScreenEl = document.getElementById("startScreen");
const startBtn = document.getElementById("startBtn");
const modeEndlessBtn = document.getElementById("modeEndlessBtn");
const modeLevelBtn = document.getElementById("modeLevelBtn");
const levelPickerEl = document.getElementById("levelPicker");
const levelDescEl = document.getElementById("levelDesc");
const levelBtns = Array.from(document.querySelectorAll(".level-btn"));
const categoryTabs = Array.from(document.querySelectorAll(".tab-btn"));
const characterGridEl = document.getElementById("characterGrid");
const bgBtns = Array.from(document.querySelectorAll(".bg-btn"));

const openGuideBtn = document.getElementById("openGuideBtn");
const guideScreenEl = document.getElementById("guideScreen");
const closeGuideBtn = document.getElementById("closeGuideBtn");
const guideStartBtn = document.getElementById("guideStartBtn");

const levelWinEl = document.getElementById("levelWin");
const winTitleEl = document.getElementById("winTitle");
const winDescEl = document.getElementById("winDesc");
const nextLevelBtn = document.getElementById("nextLevelBtn");
const replayWinBtn = document.getElementById("replayWinBtn");

const gameOverEl = document.getElementById("gameOver");
const restartBtn = document.getElementById("restartBtn");
const menuBtn = document.getElementById("menuBtn");

const duckBtn = document.getElementById("duckBtn");
const jumpBtn = document.getElementById("jumpBtn");

if (typeof ctx.roundRect !== "function") {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, radii = 0) {
    const rList = Array.isArray(radii) ? radii : [radii, radii, radii, radii];
    const [tl = 0, tr = tl, br = tl, bl = tr] = rList.map((v) =>
      Math.max(0, Math.min(v, Math.abs(w) / 2, Math.abs(h) / 2))
    );
    this.moveTo(x + tl, y);
    this.lineTo(x + w - tr, y);
    this.quadraticCurveTo(x + w, y, x + w, y + tr);
    this.lineTo(x + w, y + h - br);
    this.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
    this.lineTo(x + bl, y + h);
    this.quadraticCurveTo(x, y + h, x, y + h - bl);
    this.lineTo(x, y + tl);
    this.quadraticCurveTo(x, y, x + tl, y);
    this.closePath();
    return this;
  };
}

function safeStorageGet(key, fallback = "") {
  try {
    const val = window.localStorage.getItem(key);
    return val === null ? fallback : val;
  } catch {
    return fallback;
  }
}

function safeStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, String(value));
  } catch {
    // Maxfiy rejimda xato chiqarmaslik
  }
}

// --- 6 TA ASOSIY FON + 3 TA VIP BOZOR FONI ---
const SCENES = [
  { key: "valley", name: "Qorli Vodiy", skyTop: "#1d4ed8", skyMid: "#93c5fd", skyBot: "#e2e8f0", groundDay: "#dbeafe", groundNight: "#475569", detail: "valley" },
  { key: "city", name: "Qishki Shahar", skyTop: "#0f172a", skyMid: "#334155", skyBot: "#94a3b8", groundDay: "#cbd5e1", groundNight: "#1e293b", detail: "city" },
  { key: "forest", name: "Qishki O‘rmon", skyTop: "#0f766e", skyMid: "#5eead4", skyBot: "#ccfbf1", groundDay: "#d1fae5", groundNight: "#134e4a", detail: "forest" },
  { key: "fairytale", name: "Qishki Ertak", skyTop: "#312e81", skyMid: "#a78bfa", skyBot: "#ede9fe", groundDay: "#e0e7ff", groundNight: "#3730a3", detail: "fairytale" },
  { key: "lake", name: "Muzli Ko‘l", skyTop: "#0369a1", skyMid: "#67e8f9", skyBot: "#cffafe", groundDay: "#bae6fd", groundNight: "#1e3a8a", detail: "lake" },
  { key: "night", name: "Yulduzli Qish", skyTop: "#020617", skyMid: "#1e1b4b", skyBot: "#475569", groundDay: "#94a3b8", groundNight: "#0f172a", detail: "night" },
  { key: "crystal_cave", name: "Sehrli Kristal G‘or", skyTop: "#0c4a6e", skyMid: "#22d3ee", skyBot: "#a5f3fc", groundDay: "#67e8f9", groundNight: "#164e63", detail: "crystal" },
  { key: "cosmos", name: "Koinot", skyTop: "#030712", skyMid: "#312e81", skyBot: "#6d28d9", groundDay: "#4c1d95", groundNight: "#1e1b4b", detail: "cosmos" },
  { key: "anime_land", name: "Anime Yurti", skyTop: "#db2777", skyMid: "#f9a8d4", skyBot: "#fef3c7", groundDay: "#fbcfe8", groundNight: "#831843", detail: "anime" }
];

const BG_KEY_TO_INDEX = {
  valley: 0,
  city: 1,
  forest: 2,
  fairytale: 3,
  lake: 4,
  night: 5,
  crystal_cave: 6,
  cosmos: 7,
  anime_land: 8
};

// Har kategoriyada 1-qahramon bepul (0), 2..6-qahramonlar: 50, 100, 200, 500, 1000 Ertak Konfeti (🍭)
const CHAR_PRICE_TIER = [0, 50, 100, 200, 500, 1000];

const CATEGORIES = {
  dinos: [
    { id: "dino_blue", name: "Ko‘k Dino", price: CHAR_PRICE_TIER[0], palette: { main: "#0284c7", light: "#38bdf8", accent: "#e0f2fe", outline: "#0f172a" }, dinoStyle: "classic" },
    { id: "dino_crest", name: "Tojli Dino", price: CHAR_PRICE_TIER[1], palette: { main: "#0d9488", light: "#2dd4bf", accent: "#fde047", outline: "#042f2e" }, dinoStyle: "crest" },
    { id: "dino_horn", name: "Muzshox Dino", price: CHAR_PRICE_TIER[2], palette: { main: "#4f46e5", light: "#818cf8", accent: "#bae6fd", outline: "#1e1b4b" }, dinoStyle: "horn" },
    { id: "dino_wing", name: "Qanotli Dino", price: CHAR_PRICE_TIER[3], palette: { main: "#7c3aed", light: "#a78bfa", accent: "#fef08a", outline: "#2e1065" }, dinoStyle: "wing" },
    { id: "dino_long", name: "Bo‘yinli Dino", price: CHAR_PRICE_TIER[4], palette: { main: "#15803d", light: "#4ade80", accent: "#a5f3fc", outline: "#052e16" }, dinoStyle: "longneck" },
    { id: "dino_spiky", name: "Tikanli Dino", price: CHAR_PRICE_TIER[5], palette: { main: "#0369a1", light: "#7dd3fc", accent: "#f472b6", outline: "#082f49" }, dinoStyle: "spiky" }
  ],
  animals: [
    { id: "bear_cub", name: "Oq Ayiqcha", price: CHAR_PRICE_TIER[0], palette: { main: "#f8fafc", light: "#e0f2fe", accent: "#38bdf8", outline: "#0f172a" }, animalStyle: "bear" },
    { id: "reindeer_hero", name: "Shimoliy Bug‘usi", price: CHAR_PRICE_TIER[1], palette: { main: "#92400e", light: "#d97706", accent: "#fde68a", outline: "#0f172a" }, animalStyle: "reindeer" },
    { id: "polar_fox", name: "Qutb Tulkisi", price: CHAR_PRICE_TIER[2], palette: { main: "#0284c7", light: "#bae6fd", accent: "#fef08a", outline: "#0f172a" }, animalStyle: "fox" },
    { id: "snow_penguin", name: "Qor Pingvini", price: CHAR_PRICE_TIER[3], palette: { main: "#1e293b", light: "#f8fafc", accent: "#f59e0b", outline: "#020617" }, animalStyle: "penguin" },
    { id: "snow_bunny", name: "Qor Quyonchasi", price: CHAR_PRICE_TIER[4], palette: { main: "#e2e8f0", light: "#ffffff", accent: "#fda4af", outline: "#1e1b4b" }, animalStyle: "bunny" },
    { id: "white_wolf", name: "Oq Bo‘ri", price: CHAR_PRICE_TIER[5], palette: { main: "#64748b", light: "#f1f5f9", accent: "#38bdf8", outline: "#020617" }, animalStyle: "wolf" }
  ],
  shapes: [
    { id: "shape_crystal", name: "Muz Kristal", price: CHAR_PRICE_TIER[0], palette: { main: "#0284c7", light: "#67e8f9", accent: "#ffffff", outline: "#083344" }, shapeStyle: "crystal" },
    { id: "shape_triangle", name: "Muz Uchburchagi", price: CHAR_PRICE_TIER[1], palette: { main: "#0284c7", light: "#7dd3fc", accent: "#e0f2fe", outline: "#0c4a6e" }, shapeStyle: "triangle" },
    { id: "shape_star", name: "Qish Yulduzi", price: CHAR_PRICE_TIER[2], palette: { main: "#eab308", light: "#fef08a", accent: "#38bdf8", outline: "#422006" }, shapeStyle: "star" },
    { id: "shape_square", name: "Muz Kubi", price: CHAR_PRICE_TIER[3], palette: { main: "#2563eb", light: "#93c5fd", accent: "#e0f2fe", outline: "#172554" }, shapeStyle: "square" },
    { id: "shape_circle", name: "Qor Shar", price: CHAR_PRICE_TIER[4], palette: { main: "#38bdf8", light: "#f8fafc", accent: "#818cf8", outline: "#0f172a" }, shapeStyle: "circle" },
    { id: "shape_drop", name: "Muz Tomchi", price: CHAR_PRICE_TIER[5], palette: { main: "#4f46e5", light: "#a5f3fc", accent: "#ffffff", outline: "#1e1b4b" }, shapeStyle: "drop" }
  ]
};

// VIP Bozordagi 3 ta maxsus fon
const SHOP_BACKGROUNDS = [
  { id: "crystal_cave", name: "Sehrli Kristal G‘or", price: 100, thumb: "💎", desc: "Yaltiroq kristallar va sovuq moviy nurli maxsus fon." },
  { id: "cosmos", name: "Koinot", price: 200, thumb: "🌌", desc: "Cheksiz yulduzlar va kosmik binafsha qishki koinot foni." },
  { id: "anime_land", name: "Anime Yurti", price: 300, thumb: "🌸", desc: "Yorqin pushti-oltin ertaknamo qishki anime olami." }
];

function findCharacterById(id) {
  for (const catKey of Object.keys(CATEGORIES)) {
    const found = CATEGORIES[catKey].find((c) => c.id === id);
    if (found) return { char: found, category: catKey };
  }
  return { char: CATEGORIES.dinos[0], category: "dinos" };
}

function isCharacterUnlocked(item) {
  return (item.price || 0) <= 0 || ownedChars.includes(item.id);
}

// --- 6 TA BOSQICH SOZLAMALARI (1-5 kvestdan keyin 6-bosqich ochiladi) ---
const LEVELS = [
  { level: 1, name: "Qorli Boshlanish", greeting: "Xush kelibsiz, 1-bosqich! Muzli to‘siqlar va uchar jonivorlar yo‘liga marhamat.", goalMeters: 220, speed: 7.0, spawnMin: 58, spawnMax: 104, flyerChance: 0.24, desc: "Lv 1 (220 m): Muzli to‘siqlar, uchar jonivorlar va maxsus kutib olish." },
  { level: 2, name: "Gnomlar Vodiy", greeting: "2-bosqich boshlandi! Qishki gnomlar va muz to‘siqlardan ehtiyot bo‘ling.", goalMeters: 260, speed: 7.5, spawnMin: 54, spawnMax: 98, flyerChance: 0.28, desc: "Lv 2 (260 m): Qishki gnomlar, muz to‘siqlar va uchar jonivorlar." },
  { level: 3, name: "Rangli Qutilar", greeting: "3-bosqich! Bezatilgan qutilar hamda chaqqon qishki jonivorlar chiqadi.", goalMeters: 300, speed: 8.0, spawnMin: 50, spawnMax: 92, flyerChance: 0.32, desc: "Lv 3 (300 m): Bezalli qutilar, gnomlar va chaqqon jonivorlar." },
  { level: 4, name: "Muz Qoyalar", greeting: "4-bosqich! Tez harakatlanuvchi to‘siqlar va pastlab uchuvchi jonivorlar bilan sinov.", goalMeters: 340, speed: 8.5, spawnMin: 47, spawnMax: 88, flyerChance: 0.36, desc: "Lv 4 (340 m): Tezroq sur’at, uchuvchi jonivorlar va muz to‘siqlar." },
  { level: 5, name: "Shimoliy Yog‘du", greeting: "5-bosqich! Yog‘du ostida tezlik va to‘siqlar ketma-ketligi yanada kuchayadi.", goalMeters: 380, speed: 9.0, spawnMin: 44, spawnMax: 84, flyerChance: 0.4, desc: "Lv 5 (380 m): Yuqori tezlik, shahar va qishki to‘siqlar sinovi." },
  { level: 6, name: "6-Bosqich: Qishki Chempion Sinovi", greeting: "6-bosqich ochildi! Eng keskin tezlik, zich to‘siqlar va 450 m sinov!", goalMeters: 450, speed: 10.2, spawnMin: 36, spawnMax: 70, flyerChance: 0.48, desc: "Lv 6 (450 m): 1–5-kvestlardan keyin ochiladigan qiyin yakuniy bosqich!" }
];

// --- 10 TA NISHON ---
const ACHIEVEMENT_BADGES = [
  { id: 1, title: "Qor Uchquni", icon: "❄️", minScore: 500 },
  { id: 2, title: "Muz Izlovchi", icon: "🧊", minScore: 1500 },
  { id: 3, title: "Ayozli Sayohatchi", icon: "🌨️", minScore: 3000 },
  { id: 4, title: "Qor Qalqoni Soqchisi", icon: "🛡️", minScore: 5500 },
  { id: 5, title: "Bo‘ron Bo‘ysundiruvchisi", icon: "🌪️", minScore: 8500 },
  { id: 6, title: "Kristal Ustasi", icon: "💎", minScore: 12500 },
  { id: 7, title: "Qishki Kuch Ritsari", icon: "⚡", minScore: 18000 },
  { id: 8, title: "Ayoz Cho‘qqisi Qahramoni", icon: "🏔️", minScore: 25000 },
  { id: 9, title: "Ertak Qiroli / Qishki Afsona", icon: "✨", minScore: 35000 },
  { id: 10, title: "Mutlaq Qishki Qahramon", icon: "🌟", minScore: 50000 }
];

// --- 6 TA KVEST (runner harakatlariga mos, 1-5 bajarilgach 6-bosqich ochiladi) ---
const QUESTS = [
  { id: 1, title: "1. Ertak Konfeti Yo‘li", desc: "O‘yinda kamida 10 ta Ertak Konfeti (🍭) yig‘ing.", targetCandies: 10, rewardCandy: 30 },
  { id: 2, title: "2. Ayozli Masofa", desc: "O‘yinda kamida 180 m masofa bosib o‘ting.", targetMeters: 180, rewardCandy: 35 },
  { id: 3, title: "3. Kofe Quvvati", desc: "O‘yinda kamida 2 ta Kofe (☕️) olib, mo‘tadil tezlikda yuguring.", targetCoffees: 2, rewardCandy: 40 },
  { id: 4, title: "4. Qalqon Himoyasi", desc: "O‘yinda kamida 2 ta Qalqon (🛡️) to‘plab, himoyani mustahkamlang.", targetShields: 2, rewardCandy: 45 },
  { id: 5, title: "5. Qishki Marafon", desc: "O‘yinda kamida 300 m masofa bosib o‘ting va 6-bosqich yo‘lini oching!", targetMeters: 300, rewardCandy: 60 },
  { id: 6, title: "6. 6-Bosqich Eshigi", desc: "1–5-kvestlar tugagach ochiladi! 6-bosqichda kamida 250 m masofa bosing.", requiresFirstFive: true, targetMeters: 250, levelRequired: 6, rewardCandy: 100 }
];

let width = window.innerWidth;
let height = window.innerHeight;
let groundY = Math.round(height * 0.78);

// Saqlangan holatlar
let gameMode = "endless";
let selectedLevel = 1;
const parsedUnlocked = Number(safeStorageGet("winterHeroesUnlockedLevel", "1"));
let unlockedLevel = Number.isFinite(parsedUnlocked) ? Math.max(1, Math.min(LEVELS.length, Math.floor(parsedUnlocked))) : 1;

const savedCharInfo = findCharacterById(safeStorageGet("winterHeroesChar", "dino_blue"));
let selectedChar = savedCharInfo.char.id;
let selectedCategory = savedCharInfo.category;
let selectedBg = safeStorageGet("winterHeroesBg", "auto");
if (selectedBg !== "auto" && BG_KEY_TO_INDEX[selectedBg] === undefined) {
  selectedBg = "auto";
}

// Ertak Konfeti (🍭) balansi
const parsedCandy = Number(safeStorageGet("winterHeroesCandy", "0"));
let candyBalance = Number.isFinite(parsedCandy) && parsedCandy >= 0 ? Math.floor(parsedCandy) : 0;

let ownedChars = JSON.parse(safeStorageGet("winterHeroesOwnedChars", "[]"));
if (!Array.isArray(ownedChars)) ownedChars = [];
let ownedBgs = JSON.parse(safeStorageGet("winterHeroesOwnedBgs", "[]"));
if (!Array.isArray(ownedBgs)) ownedBgs = [];

let completedQuests = JSON.parse(safeStorageGet("winterHeroesQuests", "[]"));
if (!Array.isArray(completedQuests)) completedQuests = [];

let dailyClaimedDay = safeStorageGet("winterHeroesGiftDay", "");
let isPaused = false;

// VIP Panel sozlamalari
let snowDensity = safeStorageGet("winterHeroesSnow", "soft");
let decorEnabled = safeStorageGet("winterHeroesDecor", "true") !== "false";
let activeOutfit = safeStorageGet("winterHeroesOutfit", "scarf");
let miniQuestCollected = Number(safeStorageGet("winterHeroesMiniCandy", "0")) || 0;
const MINI_QUEST_GOAL = 10;

let rawScore = 0;
let bonusScore = 0;
let distanceMeters = 0;
let runCandyCollected = 0;
let runCoffeeCollected = 0;
let runShieldCollected = 0;
let coffeeBoostTimer = 0;

const parsedBest = Number(safeStorageGet("winterHeroesBest", "0"));
let bestScore = Number.isFinite(parsedBest) && parsedBest > 0 ? Math.floor(parsedBest) : 0;
bestEl.textContent = bestScore;

let isStarted = false;
let isGameOver = false;
let isLevelWon = false;
let isDucking = false;
let shieldActive = false;
let levelBannerTimer = 0;
let activeLevelGreeting = "";

let baseSpeed = 7.2;
let currentSpeed = baseSpeed;
let bgScroll = 0;
let animId = null;

// Marra lentasi holati
const finishRibbon = { active: false, x: 0, passed: false, wave: 0 };

const player = {
  x: 120,
  y: 0,
  normalW: 50,
  normalH: 56,
  duckW: 64,
  duckH: 34,
  w: 50,
  h: 56,
  vy: 0,
  gravity: 0.9,
  jumpForce: -16.8,
  grounded: false,
  runFrame: 0,
  blinkTimer: 90,
  isBlinking: false,
  winJumpTimer: 0
};

let obstacles = [];
let treats = [];
let particles = [];
let obstacleTimer = 50;
let treatTimer = 145;

const santa = { active: false, x: -240, y: 90, speed: 3.3, cooldown: 150 };

const snow = Array.from({ length: 120 }, (_, idx) => {
  const layer = idx % 3;
  return {
    layer,
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: layer === 0 ? Math.random() * 1.4 + 0.7 : layer === 1 ? Math.random() * 2.1 + 1.2 : Math.random() * 3.0 + 1.8,
    v: layer === 0 ? Math.random() * 0.7 + 0.4 : layer === 1 ? Math.random() * 1.2 + 0.8 : Math.random() * 1.8 + 1.2,
    sway: Math.random() * Math.PI * 2
  };
});

const stars = Array.from({ length: 65 }, () => ({
  x: Math.random(),
  y: Math.random() * 0.52,
  r: Math.random() * 1.7 + 0.6,
  twinkle: Math.random() * Math.PI * 2
}));

const propTypes = ["tallTree", "wideTree", "decoratedTree", "snowman", "decoratedTree", "snowman"];
const bgProps = Array.from({ length: 18 }, (_, i) => ({
  offset: i * 190 + Math.random() * 70,
  type: propTypes[i % propTypes.length],
  scale: 0.82 + Math.random() * 0.42,
  accent: ["#38bdf8", "#a855f7", "#facc15", "#2dd4bf"][i % 4]
}));

const cityBuildings = Array.from({ length: 16 }, (_, i) => ({
  offset: i * 155 + Math.random() * 40,
  w: 62 + (i % 4) * 22,
  h: 95 + ((i * 37) % 105),
  color: ["#1e293b", "#0f172a", "#1e3a8a", "#312e81"][i % 4],
  roofStyle: i % 3
}));

// --- BALANS VA REAL VAQTDA YANGILASH ---
function syncCandyUI() {
  if (candyCountEl) candyCountEl.textContent = String(candyBalance);
  if (shopCandyCountEl) shopCandyCountEl.textContent = String(candyBalance);
  safeStorageSet("winterHeroesCandy", String(candyBalance));
}

function addCandy(amount) {
  candyBalance = Math.max(0, candyBalance + amount);
  syncCandyUI();
  if (candyWalletEl) {
    candyWalletEl.classList.remove("pulse");
    void candyWalletEl.offsetWidth;
    candyWalletEl.classList.add("pulse");
    setTimeout(() => candyWalletEl?.classList.remove("pulse"), 240);
  }
  if (amount > 0) {
    miniQuestCollected = Math.min(MINI_QUEST_GOAL, miniQuestCollected + amount);
    if (miniQuestCollected >= MINI_QUEST_GOAL) {
      candyBalance += 25;
      miniQuestCollected = 0;
      syncCandyUI();
    }
    safeStorageSet("winterHeroesMiniCandy", String(miniQuestCollected));
    syncVipUI();
  }
}

syncCandyUI();

// --- PAUZA LOGIKASI ---
function setPaused(paused) {
  isPaused = paused;
  if (pauseBtn) pauseBtn.classList.toggle("paused-active", isPaused);
  if (pauseIconEl) pauseIconEl.textContent = isPaused ? "▶️" : "⏸️";
  if (pauseLabelEl) pauseLabelEl.textContent = isPaused ? "Davom" : "Pauza";
  if (isPaused) {
    stopWinterMusic();
  } else if (isStarted && !isGameOver && !isLevelWon) {
    startZoneMusic(false);
    scheduleNextFrame();
  }
}

pauseBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  if (!isStarted || isGameOver || isLevelWon) return;
  setPaused(!isPaused);
});

// --- KUNLIK SOVG'A ---
function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function syncGiftUI() {
  const claimedToday = dailyClaimedDay === getTodayKey();
  if (giftDotEl) giftDotEl.classList.toggle("hidden", claimedToday);
  if (claimGiftBtn) {
    claimGiftBtn.disabled = claimedToday;
    claimGiftBtn.textContent = claimedToday ? "✓ Bugun olingan" : "🎁 Sovg‘ani olish";
  }
  if (giftStatusTextEl) {
    giftStatusTextEl.textContent = claimedToday
      ? "Bugungi kunlik Ertak Konfeti mukofoti olindi! Ertaga yana keling."
      : "Bugungi sovg‘a: +40 Ertak Konfeti (🍭) va himoya qalqoni!";
  }
}

dailyGiftBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  syncGiftUI();
  dailyGiftModalEl?.classList.remove("hidden");
});

closeGiftBtn?.addEventListener("click", () => dailyGiftModalEl?.classList.add("hidden"));

claimGiftBtn?.addEventListener("click", () => {
  if (dailyClaimedDay === getTodayKey()) return;
  dailyClaimedDay = getTodayKey();
  safeStorageSet("winterHeroesGiftDay", dailyClaimedDay);
  addCandy(40);
  shieldActive = true;
  playTreatSound(true);
  syncGiftUI();
});

// --- VIP PANEL ---
function syncVipUI() {
  snowDensityBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.snow === snowDensity));
  outfitBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.outfit === activeOutfit));
  if (toggleDecorBtn) {
    toggleDecorBtn.textContent = `🎀 Bezellar va Chiroqlar: ${decorEnabled ? "Yoqiq" : "O‘chiq"}`;
  }
  if (miniQuestProgressEl) miniQuestProgressEl.textContent = `${miniQuestCollected} / ${MINI_QUEST_GOAL}`;
  if (miniQuestRewardEl) miniQuestRewardEl.textContent = "+25 🍭";
}

vipPanelBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  syncVipUI();
  vipPanelModalEl?.classList.remove("hidden");
});

closeVipPanelBtn?.addEventListener("click", () => vipPanelModalEl?.classList.add("hidden"));

snowDensityBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    snowDensity = btn.dataset.snow || "soft";
    safeStorageSet("winterHeroesSnow", snowDensity);
    syncVipUI();
  });
});

toggleDecorBtn?.addEventListener("click", () => {
  decorEnabled = !decorEnabled;
  safeStorageSet("winterHeroesDecor", String(decorEnabled));
  document.querySelectorAll(".winter-lights").forEach((el) => {
    if (el instanceof HTMLElement) el.style.opacity = decorEnabled ? "" : "0.15";
  });
  syncVipUI();
});

outfitBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeOutfit = btn.dataset.outfit || "scarf";
    safeStorageSet("winterHeroesOutfit", activeOutfit);
    syncVipUI();
  });
});

// --- OVOZ TIZIMI: 6 xil alohida kuy + maxsus effekt ovozlari ---
const MUSIC_TRACKS = [
  { name: "Qor Qo‘ng‘irog‘i", tempo: 360, wave: "sine", steps: [{ f: 783.99, d: 0.14, v: 1.05 }, { f: 1046.5, d: 0.12, v: 0.95 }, { f: 987.77, d: 0.14, v: 0.9 }, { f: 783.99, d: 0.22, v: 1.0 }, { f: 880.0, d: 0.14, v: 0.95 }, { f: 1174.66, d: 0.12, v: 1.0 }, { f: 1046.5, d: 0.24, v: 0.95 }, { f: 659.25, d: 0.22, v: 0.85 }] },
  { name: "Sokin Vodiy", tempo: 580, wave: "sine", steps: [{ f: 293.66, d: 0.42, v: 0.85 }, { f: 392.0, d: 0.44, v: 0.8 }, { f: 440.0, d: 0.45, v: 0.85 }, { f: 587.33, d: 0.48, v: 0.78 }, { f: 493.88, d: 0.42, v: 0.82 }, { f: 392.0, d: 0.48, v: 0.8 }] },
  { name: "Muzli Raqs", tempo: 290, wave: "triangle", steps: [{ f: 587.33, d: 0.1, v: 1.0 }, { f: 587.33, d: 0.1, v: 0.75 }, { f: 880.0, d: 0.14, v: 1.05 }, { f: 783.99, d: 0.1, v: 0.85 }, { f: 659.25, d: 0.1, v: 0.95 }, { f: 659.25, d: 0.1, v: 0.75 }, { f: 987.77, d: 0.16, v: 1.05 }, { f: 783.99, d: 0.12, v: 0.85 }] },
  { name: "Shimoliy Sehr", tempo: 430, wave: "triangle", steps: [{ f: 440.0, d: 0.28, v: 0.85 }, { f: 466.16, d: 0.28, v: 0.85 }, { f: 587.33, d: 0.3, v: 0.9 }, { f: 698.46, d: 0.32, v: 0.88 }, { f: 659.25, d: 0.26, v: 0.82 }, { f: 523.25, d: 0.32, v: 0.85 }] },
  { name: "Qishki Ertak Valsi", tempo: 330, wave: "sine", steps: [{ f: 523.25, d: 0.18, v: 1.05 }, { f: 659.25, d: 0.12, v: 0.72 }, { f: 783.99, d: 0.12, v: 0.75 }, { f: 587.33, d: 0.18, v: 1.0 }, { f: 739.99, d: 0.12, v: 0.72 }, { f: 880.0, d: 0.12, v: 0.75 }] },
  { name: "Yulduzli Tun", tempo: 620, wave: "sine", steps: [{ f: 261.63, d: 0.46, v: 0.75 }, { f: 392.0, d: 0.46, v: 0.72 }, { f: 493.88, d: 0.48, v: 0.76 }, { f: 329.63, d: 0.5, v: 0.74 }] }
];

const parsedVol = Number(safeStorageGet("winterHeroesVolume", "0.7"));
const parsedTrack = Number(safeStorageGet("winterHeroesTrack", "0"));

const sound = {
  enabled: safeStorageGet("winterHeroesSoundEnabled", "true") !== "false",
  volume: Number.isFinite(parsedVol) ? Math.max(0, Math.min(1, parsedVol)) : 0.7,
  trackIndex: Number.isFinite(parsedTrack) ? Math.max(0, Math.min(MUSIC_TRACKS.length - 1, Math.floor(parsedTrack))) : 0,
  ctx: null,
  musicTimer: null,
  noteIndex: 0
};

function syncSoundUI() {
  const pct = Math.round(sound.volume * 100);
  if (volumeSlider) volumeSlider.value = pct;
  if (volumeValueEl) volumeValueEl.textContent = `${pct}%`;

  if (!sound.enabled || sound.volume <= 0.001) {
    soundBtn?.classList.add("muted");
    if (soundLabelEl) soundLabelEl.textContent = "O‘chirilgan";
    if (toggleMuteBtn) toggleMuteBtn.textContent = "Yoqish";
  } else {
    soundBtn?.classList.remove("muted");
    if (soundLabelEl) soundLabelEl.textContent = `Ovoz ${pct}%`;
    if (toggleMuteBtn) toggleMuteBtn.textContent = "To‘xtatish";
  }

  trackBtns.forEach((btn) => {
    const idx = Number(btn.dataset.track);
    btn.classList.toggle("active", idx === sound.trackIndex);
  });
}

syncSoundUI();

function ensureAudio() {
  if (!sound.ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) sound.ctx = new AudioCtx();
  }
  if (sound.ctx && sound.ctx.state === "suspended") {
    sound.ctx.resume().catch(() => {});
  }
}

function playTone(freq, duration, type = "sine", baseVol = 0.08, delay = 0) {
  if (!sound.enabled || sound.volume <= 0.001) return;
  ensureAudio();
  if (!sound.ctx) return;

  const finalVol = Math.max(0.0005, baseVol * sound.volume);
  const now = sound.ctx.currentTime + delay;
  const osc = sound.ctx.createOscillator();
  const gain = sound.ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(finalVol, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(sound.ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playJumpSound() {
  playTone(340, 0.14, "triangle", 0.11, 0);
  playTone(540, 0.14, "sine", 0.09, 0.05);
}

function playDuckSound() {
  playTone(250, 0.09, "sine", 0.06, 0);
}

function playTreatSound(isShield = false) {
  playTone(587.33, 0.12, "sine", 0.11, 0);
  playTone(783.99, 0.14, "sine", 0.11, 0.07);
  if (isShield) playTone(1046.5, 0.22, "triangle", 0.12, 0.14);
}

function playCoffeeSound() {
  playTone(440, 0.1, "triangle", 0.1, 0);
  playTone(659.25, 0.12, "triangle", 0.1, 0.07);
  playTone(880, 0.16, "sine", 0.1, 0.14);
}

function playShieldBreakSound() {
  playTone(300, 0.12, "sawtooth", 0.09, 0);
  playTone(180, 0.18, "triangle", 0.09, 0.08);
}

function playWinFanfare() {
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, idx) => {
    playTone(n, idx === 4 ? 0.36 : 0.15, "triangle", 0.13, idx * 0.09);
  });
}

function playGameOverSound() {
  playTone(330, 0.16, "triangle", 0.11, 0);
  playTone(261.63, 0.18, "triangle", 0.11, 0.13);
  playTone(196.0, 0.28, "sine", 0.11, 0.27);
}

function stopWinterMusic() {
  if (sound.musicTimer) {
    clearInterval(sound.musicTimer);
    sound.musicTimer = null;
  }
}

function startZoneMusic(forceRestart = false) {
  if (isPaused) return;
  if (!forceRestart && sound.musicTimer) return;
  stopWinterMusic();
  if (!sound.enabled || sound.volume <= 0.001) return;
  ensureAudio();

  const trackCfg = MUSIC_TRACKS[sound.trackIndex] || MUSIC_TRACKS[0];
  sound.musicTimer = setInterval(() => {
    if (!sound.enabled || sound.volume <= 0.001 || isGameOver || isLevelWon || isPaused) return;
    const activeTrack = MUSIC_TRACKS[sound.trackIndex] || MUSIC_TRACKS[0];
    const step = activeTrack.steps[sound.noteIndex % activeTrack.steps.length];
    sound.noteIndex++;
    playTone(step.f, step.d, activeTrack.wave, 0.036 * step.v, 0);
  }, trackCfg.tempo);
}

soundBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  if (!soundPopoverEl) return;
  const isOpen = !soundPopoverEl.classList.contains("hidden");
  soundPopoverEl.classList.toggle("hidden", isOpen);
  soundBtn.setAttribute("aria-expanded", String(!isOpen));
  if (!isOpen) ensureAudio();
});

toggleMuteBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  sound.enabled = !sound.enabled;
  if (sound.enabled && sound.volume <= 0.001) sound.volume = 0.7;
  safeStorageSet("winterHeroesSoundEnabled", String(sound.enabled));
  safeStorageSet("winterHeroesVolume", String(sound.volume));
  syncSoundUI();
  if (sound.enabled) {
    startZoneMusic(true);
    playTone(660, 0.1, "sine", 0.09, 0);
  } else {
    stopWinterMusic();
  }
});

volumeSlider?.addEventListener("input", (e) => {
  e.stopPropagation();
  const pct = Number(e.target.value);
  sound.volume = pct / 100;
  sound.enabled = pct > 0;
  safeStorageSet("winterHeroesVolume", String(sound.volume));
  safeStorageSet("winterHeroesSoundEnabled", String(sound.enabled));
  syncSoundUI();
  if (sound.enabled) startZoneMusic(false);
  else stopWinterMusic();
});

trackBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    sound.trackIndex = Number(btn.dataset.track) || 0;
    sound.noteIndex = 0;
    safeStorageSet("winterHeroesTrack", String(sound.trackIndex));
    syncSoundUI();
    if (sound.enabled) {
      startZoneMusic(true);
      const t = MUSIC_TRACKS[sound.trackIndex] || MUSIC_TRACKS[0];
      playTone(t.steps[0].f, t.steps[0].d, t.wave, 0.09, 0);
    }
  });
});

document.addEventListener("click", (e) => {
  if (soundPopoverEl && !soundPopoverEl.classList.contains("hidden") && !e.target.closest("#soundControl")) {
    soundPopoverEl.classList.add("hidden");
    soundBtn?.setAttribute("aria-expanded", "false");
  }
});

// --- QAHRAMON VA HAYVONLARNI ANIQ ANATOMIYASIDA CHIZISH ---
function drawCharacterSprite(targetCtx, item, category, opts = {}) {
  const {
    x = 0,
    y = 0,
    w = 50,
    h = 56,
    step = 0,
    isDuck = false,
    isDead = false,
    isBlink = false,
    emotion = "joy",
    outfit = "scarf",
    hasShield = false
  } = opts;

  targetCtx.save();
  targetCtx.strokeStyle = item.palette.outline;
  targetCtx.lineWidth = 2.4;

  const cx = x + w / 2;
  const cy = y + h / 2;

  if (category === "shapes") {
    const r = Math.min(w, h) * 0.48;
    targetCtx.fillStyle = item.palette.light;
    targetCtx.beginPath();
    if (item.shapeStyle === "triangle") {
      targetCtx.moveTo(cx, y);
      targetCtx.lineTo(x + w, y + h);
      targetCtx.lineTo(x, y + h);
      targetCtx.closePath();
    } else if (item.shapeStyle === "crystal") {
      targetCtx.moveTo(cx, y);
      targetCtx.lineTo(x + w, cy);
      targetCtx.lineTo(cx, y + h);
      targetCtx.lineTo(x, cy);
      targetCtx.closePath();
    } else if (item.shapeStyle === "square") {
      targetCtx.roundRect(x + 2, y + 2, w - 4, h - 4, 8);
    } else if (item.shapeStyle === "drop") {
      targetCtx.moveTo(cx, y);
      targetCtx.quadraticCurveTo(x + w + 4, cy + r * 0.4, cx, y + h);
      targetCtx.quadraticCurveTo(x - 4, cy + r * 0.4, cx, y);
      targetCtx.closePath();
    } else if (item.shapeStyle === "star") {
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r * 1.15 : r * 0.55;
        const ang = (i * Math.PI) / 5 - Math.PI / 2;
        const sx = cx + Math.cos(ang) * rad;
        const sy = cy + Math.sin(ang) * rad;
        if (i === 0) targetCtx.moveTo(sx, sy);
        else targetCtx.lineTo(sx, sy);
      }
      targetCtx.closePath();
    } else {
      targetCtx.arc(cx, cy, r, 0, Math.PI * 2);
    }
    targetCtx.fill();
    targetCtx.stroke();

    // Muz naqshlari
    if (item.shapeStyle === "crystal" || item.shapeStyle === "triangle") {
      targetCtx.strokeStyle = item.palette.accent;
      targetCtx.lineWidth = 1.6;
      targetCtx.beginPath();
      targetCtx.moveTo(cx, y + 6);
      targetCtx.lineTo(cx, y + h - 6);
      targetCtx.stroke();
    }
  } else if (category === "animals") {
    const st = item.animalStyle || "bear";

    // Dum
    targetCtx.fillStyle = item.palette.accent;
    targetCtx.beginPath();
    if (st === "fox" || st === "wolf") {
      targetCtx.ellipse(x - 4, y + h * 0.65, 10, 5.5, -0.35, 0, Math.PI * 2);
    } else if (st === "bunny") {
      targetCtx.arc(x - 2, y + h * 0.72, 5.5, 0, Math.PI * 2);
    } else {
      targetCtx.arc(x - 1, y + h * 0.7, 4.5, 0, Math.PI * 2);
    }
    targetCtx.fill();
    targetCtx.stroke();

    // Quloq yoki bug'u shoxlari
    if (st === "bunny") {
      targetCtx.fillStyle = item.palette.light;
      targetCtx.beginPath();
      targetCtx.ellipse(x + w * 0.52, y - 5, 4.5, 11, -0.15, 0, Math.PI * 2);
      targetCtx.ellipse(x + w * 0.74, y - 5, 4.5, 11, 0.15, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.stroke();
    } else if (st === "reindeer") {
      targetCtx.strokeStyle = "#fde68a";
      targetCtx.lineWidth = 2.4;
      targetCtx.beginPath();
      targetCtx.moveTo(x + w * 0.62, y + 2);
      targetCtx.lineTo(x + w * 0.56, y - 10);
      targetCtx.lineTo(x + w * 0.48, y - 13);
      targetCtx.moveTo(x + w * 0.56, y - 7);
      targetCtx.lineTo(x + w * 0.66, y - 12);
      targetCtx.stroke();
    } else if (st === "fox" || st === "wolf" || st === "bear") {
      targetCtx.fillStyle = item.palette.main;
      targetCtx.beginPath();
      targetCtx.moveTo(x + w * 0.48, y + 4);
      targetCtx.lineTo(x + w * 0.54, y - 7);
      targetCtx.lineTo(x + w * 0.66, y + 3);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.stroke();
    }

    // Asosiy tana
    const bodyGrad = targetCtx.createLinearGradient(x, y, x, y + h);
    bodyGrad.addColorStop(0, item.palette.light);
    bodyGrad.addColorStop(1, item.palette.main);
    targetCtx.fillStyle = bodyGrad;
    targetCtx.beginPath();
    targetCtx.roundRect(x, y, w, h, st === "penguin" ? 18 : 13);
    targetCtx.fill();
    targetCtx.stroke();

    // Pingvin qorin oq dog'i
    if (st === "penguin") {
      targetCtx.fillStyle = "#ffffff";
      targetCtx.beginPath();
      targetCtx.ellipse(x + w * 0.58, y + h * 0.58, w * 0.28, h * 0.34, 0, 0, Math.PI * 2);
      targetCtx.fill();
    }
  } else {
    // Dinozavrlar anatomiyasi
    const st = item.dinoStyle || "classic";

    // Dum
    targetCtx.fillStyle = item.palette.main;
    targetCtx.beginPath();
    targetCtx.moveTo(x + 2, y + h * 0.55);
    targetCtx.lineTo(x - 13, y + h * 0.46);
    targetCtx.lineTo(x + 2, y + h * 0.82);
    targetCtx.closePath();
    targetCtx.fill();
    targetCtx.stroke();

    // Qanot, shox, toj yoki bo'yin bezaklari
    if (st === "wing") {
      targetCtx.fillStyle = item.palette.accent;
      targetCtx.beginPath();
      targetCtx.moveTo(x + w * 0.35, y + h * 0.35);
      targetCtx.lineTo(x + 2, y + h * 0.08);
      targetCtx.lineTo(x + w * 0.55, y + h * 0.45);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.stroke();
    } else if (st === "crest") {
      targetCtx.fillStyle = item.palette.accent;
      targetCtx.beginPath();
      targetCtx.moveTo(x + w * 0.45, y + 2);
      targetCtx.lineTo(x + w * 0.65, y - 9);
      targetCtx.lineTo(x + w * 0.82, y + 2);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.stroke();
    } else if (st === "horn") {
      targetCtx.fillStyle = item.palette.accent;
      targetCtx.beginPath();
      targetCtx.moveTo(x + w * 0.72, y + 3);
      targetCtx.lineTo(x + w + 7, y - 5);
      targetCtx.lineTo(x + w * 0.88, y + 10);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.stroke();
    } else if (st === "spiky") {
      targetCtx.fillStyle = item.palette.accent;
      for (let i = 0; i < 3; i++) {
        const sx = x + 10 + i * 11;
        targetCtx.beginPath();
        targetCtx.moveTo(sx, y + 2);
        targetCtx.lineTo(sx + 4, y - 7);
        targetCtx.lineTo(sx + 8, y + 2);
        targetCtx.closePath();
        targetCtx.fill();
        targetCtx.stroke();
      }
    }

    const bodyGrad = targetCtx.createLinearGradient(x, y, x, y + h);
    bodyGrad.addColorStop(0, item.palette.light);
    bodyGrad.addColorStop(1, item.palette.main);
    targetCtx.fillStyle = bodyGrad;
    targetCtx.beginPath();
    targetCtx.roundRect(x, y, w, h, 14);
    targetCtx.fill();
    targetCtx.stroke();

    if (st === "longneck") {
      targetCtx.fillStyle = item.palette.light;
      targetCtx.beginPath();
      targetCtx.roundRect(x + w - 12, y - 10, 14, 22, 6);
      targetCtx.fill();
      targetCtx.stroke();
    }
  }

  // Sehrli Obraz aksessuari
  if (outfit === "crown") {
    targetCtx.fillStyle = "#fde047";
    targetCtx.beginPath();
    targetCtx.moveTo(x + w * 0.25, y);
    targetCtx.lineTo(x + w * 0.36, y - 10);
    targetCtx.lineTo(x + w * 0.5, y - 3);
    targetCtx.lineTo(x + w * 0.64, y - 11);
    targetCtx.lineTo(x + w * 0.75, y);
    targetCtx.closePath();
    targetCtx.fill();
  } else if (outfit === "scarf") {
    targetCtx.fillStyle = "#f43f5e";
    targetCtx.fillRect(x + 6, y + h * 0.56, w - 12, 6.5);
  } else if (outfit === "star") {
    targetCtx.fillStyle = "#fef08a";
    targetCtx.font = "13px system-ui";
    targetCtx.fillText("✦", cx - 6, y - 4);
  }

  // Ko'z va og'iz ifodasi
  const eyeX = x + w - 12;
  const eyeY = isDuck ? y + 10 : y + 13;
  const mouthX = x + w - 11;
  const mouthY = isDuck ? y + 20 : y + 24;

  if (isDead) {
    targetCtx.strokeStyle = "#0f172a";
    targetCtx.lineWidth = 2.2;
    targetCtx.beginPath();
    targetCtx.moveTo(eyeX - 4, eyeY - 3);
    targetCtx.lineTo(eyeX + 3, eyeY + 3);
    targetCtx.moveTo(eyeX + 3, eyeY - 3);
    targetCtx.lineTo(eyeX - 4, eyeY + 3);
    targetCtx.stroke();
  } else if (isBlink || isDuck) {
    targetCtx.strokeStyle = "#0f172a";
    targetCtx.lineWidth = 2.4;
    targetCtx.beginPath();
    targetCtx.arc(eyeX, eyeY, 4.5, 0.15 * Math.PI, 0.85 * Math.PI);
    targetCtx.stroke();
  } else {
    targetCtx.fillStyle = "#ffffff";
    targetCtx.beginPath();
    targetCtx.arc(eyeX, eyeY, 5.2, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.fillStyle = "#0f172a";
    targetCtx.beginPath();
    targetCtx.arc(eyeX + 1.2, eyeY, 2.5, 0, Math.PI * 2);
    targetCtx.fill();
  }

  targetCtx.strokeStyle = "#0f172a";
  targetCtx.lineWidth = 2.1;
  targetCtx.beginPath();
  if (emotion === "surprise") {
    targetCtx.arc(mouthX, mouthY, 4.2, 0, Math.PI * 2);
  } else {
    targetCtx.arc(mouthX, mouthY - 1, 4.2, 0.1 * Math.PI, 0.9 * Math.PI);
  }
  targetCtx.stroke();

  // Oyoq harakati
  if (step !== 0) {
    targetCtx.strokeStyle = "#0f172a";
    targetCtx.lineWidth = 3.6;
    targetCtx.beginPath();
    targetCtx.moveTo(x + 14, y + h - 2);
    targetCtx.lineTo(x + 14 + step, y + h + 5);
    targetCtx.moveTo(x + w - 14, y + h - 2);
    targetCtx.lineTo(x + w - 14 - step, y + h + 5);
    targetCtx.stroke();
  }

  if (hasShield) {
    targetCtx.strokeStyle = "#7dd3fc";
    targetCtx.fillStyle = "rgba(125, 211, 252, 0.16)";
    targetCtx.lineWidth = 3;
    targetCtx.beginPath();
    targetCtx.arc(cx, cy, Math.max(w, h) * 0.72, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.stroke();
  }

  targetCtx.restore();
}

function createCharPreviewDataURL(item, category) {
  const pCanvas = document.createElement("canvas");
  pCanvas.width = 76;
  pCanvas.height = 62;
  const pCtx = pCanvas.getContext("2d");
  drawCharacterSprite(pCtx, item, category, {
    x: 18,
    y: 12,
    w: 40,
    h: 42,
    step: 0,
    outfit: "none"
  });
  return pCanvas.toDataURL();
}

// --- JONLI EMOTSIYALAR STUDIYASI (FAQAT EMOTSIYALAR) ---
let moodAnimId = null;
let moodType = "joy";
let moodInspectCharId = selectedChar;

function drawMoodScene() {
  if (!moodCtx || !moodCanvas) return;
  const info = findCharacterById(moodInspectCharId);
  const c = info.char;
  const t = performance.now() * 0.005;

  moodCtx.clearRect(0, 0, moodCanvas.width, moodCanvas.height);
  const bgGrad = moodCtx.createLinearGradient(0, 0, 0, moodCanvas.height);
  bgGrad.addColorStop(0, "#0f172a");
  bgGrad.addColorStop(1, "#0369a1");
  moodCtx.fillStyle = bgGrad;
  moodCtx.fillRect(0, 0, moodCanvas.width, moodCanvas.height);

  // Qor zarralari
  moodCtx.fillStyle = "rgba(255,255,255,0.65)";
  for (let i = 0; i < 18; i++) {
    const sx = (i * 37 + t * 28) % moodCanvas.width;
    const sy = (i * 23 + t * 18) % (moodCanvas.height - 24);
    moodCtx.beginPath();
    moodCtx.arc(sx, sy, 2, 0, Math.PI * 2);
    moodCtx.fill();
  }

  // Qorli zamin chizig'i
  moodCtx.fillStyle = "rgba(186, 230, 253, 0.35)";
  moodCtx.fillRect(0, moodCanvas.height - 26, moodCanvas.width, 26);

  let cx = moodCanvas.width * 0.5;
  let cy = moodCanvas.height * 0.56;
  let rot = 0;
  let stepVal = Math.sin(t * 2.2) * 5;

  if (moodType === "jump") {
    cy -= Math.abs(Math.sin(t * 1.4)) * 34;
    stepVal = 0;
  } else if (moodType === "spin") {
    rot = t * 1.8;
    stepVal = 0;
  } else if (moodType === "joy") {
    cy -= Math.abs(Math.sin(t * 2)) * 10;
  } else if (moodType === "surprise") {
    cx += Math.sin(t * 5) * 4;
    stepVal = 0;
  } else if (moodType === "hero") {
    cy -= 8;
    stepVal = Math.sin(t * 3.5) * 7;
  }

  moodCtx.save();
  moodCtx.translate(cx, cy);
  moodCtx.rotate(rot);
  drawCharacterSprite(moodCtx, c, info.category, {
    x: -30,
    y: -34,
    w: 60,
    h: 68,
    step: stepVal,
    emotion: moodType,
    outfit: activeOutfit
  });
  moodCtx.restore();

  if (moodModalEl && !moodModalEl.classList.contains("hidden")) {
    moodAnimId = requestAnimationFrame(drawMoodScene);
  }
}

function openMoodStudio(charId) {
  moodInspectCharId = charId;
  const info = findCharacterById(charId);
  const c = info.char;
  if (moodCharTitleEl) {
    moodCharTitleEl.textContent = c.name;
  }
  moodType = "joy";
  moodActBtns.forEach((b) => b.classList.toggle("active", b.dataset.mood === "joy"));
  if (moodEmotionLabelEl) moodEmotionLabelEl.textContent = "Kayfiyat: 😄 Quvonch";
  moodModalEl?.classList.remove("hidden");
  if (moodAnimId) cancelAnimationFrame(moodAnimId);
  moodAnimId = requestAnimationFrame(drawMoodScene);
}

closeMoodBtn?.addEventListener("click", () => {
  moodModalEl?.classList.add("hidden");
  if (moodAnimId) cancelAnimationFrame(moodAnimId);
});

moodActBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    moodType = btn.dataset.mood || "joy";
    moodActBtns.forEach((b) => b.classList.toggle("active", b === btn));
    if (moodEmotionLabelEl) moodEmotionLabelEl.textContent = `Kayfiyat: ${btn.textContent}`;
    playTone(500, 0.1, "sine", 0.08, 0);
  });
});

moodSelectCharBtn?.addEventListener("click", () => {
  const info = findCharacterById(moodInspectCharId);
  if (!isCharacterUnlocked(info.char)) return;
  selectedChar = info.char.id;
  selectedCategory = info.category;
  safeStorageSet("winterHeroesChar", selectedChar);
  categoryTabs.forEach((t) => t.classList.toggle("active", t.dataset.category === selectedCategory));
  renderCharacterGrid();
  moodModalEl?.classList.add("hidden");
});

function renderCharacterGrid() {
  if (!characterGridEl) return;
  const list = CATEGORIES[selectedCategory] || CATEGORIES.dinos;
  characterGridEl.innerHTML = "";

  list.forEach((item) => {
    const unlocked = isCharacterUnlocked(item);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className =
      "char-btn" +
      (item.id === selectedChar ? " active" : "") +
      (!unlocked ? " locked-char" : "");
    btn.dataset.char = item.id;

    const imgUrl = createCharPreviewDataURL(item, selectedCategory);
    const statusText = unlocked
      ? (item.id === selectedChar ? "✓ Tanlangan • Emotsiya 🎭" : "Emotsiya 🎭")
      : `🔒 ${item.price} 🍭 (Shop’da)`;

    btn.innerHTML = `
      <span class="char-preview"><img src="${imgUrl}" alt="${item.name}" width="64" height="52" /></span>
      <span class="char-name">${item.name}</span>
      <span class="${unlocked ? "char-subtag" : "char-price-tag"}">${statusText}</span>
    `;

    btn.addEventListener("click", () => {
      if (!unlocked) {
        activeShopTab = "chars";
        shopTabCharsBtn?.classList.add("active");
        shopTabBgsBtn?.classList.remove("active");
        openShopModal();
        openShopInspect(item, "chars");
        return;
      }
      selectedChar = item.id;
      safeStorageSet("winterHeroesChar", selectedChar);
      renderCharacterGrid();
      openMoodStudio(item.id);
    });
    characterGridEl.appendChild(btn);
  });
}

categoryTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    selectedCategory = tab.dataset.category;
    categoryTabs.forEach((t) => t.classList.toggle("active", t === tab));
    const list = CATEGORIES[selectedCategory];
    if (list && !list.some((c) => c.id === selectedChar)) {
      const firstUnlocked = list.find((c) => isCharacterUnlocked(c)) || list[0];
      selectedChar = firstUnlocked.id;
      safeStorageSet("winterHeroesChar", selectedChar);
    }
    renderCharacterGrid();
  });
});

categoryTabs.forEach((t) => t.classList.toggle("active", t.dataset.category === selectedCategory));
renderCharacterGrid();

// --- VIP BOZOR (SHOP): QAHRAMONLAR VA 3 TA MAXSUS FON + BUY / CLOSE ---
let activeShopTab = "chars";
let inspectedShopItem = null;

function getAllShopCharacters() {
  return [
    ...CATEGORIES.dinos.filter((c) => c.price > 0).map((c) => ({ ...c, cat: "dinos", thumb: "🦕", desc: `${c.name} — Dinozavrlar bo‘limi qahramoni.` })),
    ...CATEGORIES.animals.filter((c) => c.price > 0).map((c) => ({ ...c, cat: "animals", thumb: "❄️", desc: `${c.name} — Qishki hayvonlar bo‘limi qahramoni.` })),
    ...CATEGORIES.shapes.filter((c) => c.price > 0).map((c) => ({ ...c, cat: "shapes", thumb: "💎", desc: `${c.name} — Shaklli qahramonlar bo‘limi qahramoni.` }))
  ];
}

function renderShopItems() {
  if (!shopItemsGridEl) return;
  shopItemsGridEl.innerHTML = "";
  const items = activeShopTab === "chars" ? getAllShopCharacters() : SHOP_BACKGROUNDS;

  items.forEach((item) => {
    const isOwned = activeShopTab === "chars" ? ownedChars.includes(item.id) : ownedBgs.includes(item.id);
    const card = document.createElement("div");
    card.className = "shop-item-card" + (inspectedShopItem?.id === item.id ? " selected" : "");
    card.innerHTML = `
      <div>
        <div class="shop-item-title">${item.thumb} ${item.name}</div>
        <div class="shop-item-price">${isOwned ? "✓ Sotib olingan" : `${item.price} 🍭`}</div>
        <div class="shop-item-desc">${item.desc}</div>
      </div>
    `;
    card.addEventListener("click", () => openShopInspect(item, activeShopTab));
    shopItemsGridEl.appendChild(card);
  });
}

function openShopInspect(item, tabType) {
  inspectedShopItem = { ...item, tabType };
  renderShopItems();
  if (!shopInspectBoxEl) return;
  shopInspectBoxEl.classList.remove("hidden");
  if (inspectTitleEl) inspectTitleEl.textContent = `${item.thumb || "✨"} ${item.name}`;
  if (inspectPriceEl) inspectPriceEl.textContent = `${item.price} 🍭`;
  if (inspectDescEl) inspectDescEl.textContent = item.desc;
  if (inspectAlertEl) {
    inspectAlertEl.classList.add("hidden");
    inspectAlertEl.textContent = "";
  }
  const alreadyOwned = tabType === "chars" ? ownedChars.includes(item.id) : ownedBgs.includes(item.id);
  if (confirmBuyBtn) {
    confirmBuyBtn.textContent = alreadyOwned ? "Tanlash" : "Buy";
  }
}

confirmBuyBtn?.addEventListener("click", () => {
  if (!inspectedShopItem) return;
  const { id, price, tabType, name, cat } = inspectedShopItem;
  const alreadyOwned = tabType === "chars" ? ownedChars.includes(id) : ownedBgs.includes(id);

  if (alreadyOwned) {
    if (tabType === "chars") {
      selectedChar = id;
      if (cat) {
        selectedCategory = cat;
        categoryTabs.forEach((t) => t.classList.toggle("active", t.dataset.category === selectedCategory));
      }
      safeStorageSet("winterHeroesChar", selectedChar);
      renderCharacterGrid();
    } else {
      selectedBg = id;
      safeStorageSet("winterHeroesBg", selectedBg);
      bgBtns.forEach((b) => b.classList.toggle("active", b.dataset.bg === selectedBg));
      updateSceneLabel();
    }
    shopInspectBoxEl?.classList.add("hidden");
    return;
  }

  if (candyBalance < price) {
    if (inspectAlertEl) {
      inspectAlertEl.textContent = `⚠️ Ertak Konfeti yetmaydi! Sizda ${candyBalance} 🍭 bor, ${name} uchun ${price} 🍭 kerak (yana ${price - candyBalance} 🍭 yetishmayapti).`;
      inspectAlertEl.classList.remove("hidden");
    }
    playShieldBreakSound();
    return;
  }

  candyBalance -= price;
  syncCandyUI();

  if (tabType === "chars") {
    ownedChars.push(id);
    safeStorageSet("winterHeroesOwnedChars", JSON.stringify(ownedChars));
    selectedChar = id;
    if (cat) {
      selectedCategory = cat;
      categoryTabs.forEach((t) => t.classList.toggle("active", t.dataset.category === selectedCategory));
    }
    safeStorageSet("winterHeroesChar", selectedChar);
    renderCharacterGrid();
  } else {
    ownedBgs.push(id);
    safeStorageSet("winterHeroesOwnedBgs", JSON.stringify(ownedBgs));
    selectedBg = id;
    safeStorageSet("winterHeroesBg", selectedBg);
    bgBtns.forEach((b) => b.classList.toggle("active", b.dataset.bg === selectedBg));
    updateSceneLabel();
  }

  playTreatSound(true);
  renderShopItems();
  shopInspectBoxEl?.classList.add("hidden");
});

closeInspectBtn?.addEventListener("click", () => {
  inspectedShopItem = null;
  shopInspectBoxEl?.classList.add("hidden");
  renderShopItems();
});

shopTabCharsBtn?.addEventListener("click", () => {
  activeShopTab = "chars";
  shopTabCharsBtn.classList.add("active");
  shopTabBgsBtn?.classList.remove("active");
  shopInspectBoxEl?.classList.add("hidden");
  renderShopItems();
});

shopTabBgsBtn?.addEventListener("click", () => {
  activeShopTab = "bgs";
  shopTabBgsBtn.classList.add("active");
  shopTabCharsBtn?.classList.remove("active");
  shopInspectBoxEl?.classList.add("hidden");
  renderShopItems();
});

function openShopModal() {
  syncCandyUI();
  shopInspectBoxEl?.classList.add("hidden");
  renderShopItems();
  shopModalEl?.classList.remove("hidden");
}

openShopBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  openShopModal();
});

menuShopBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  openShopModal();
});

closeShopBtn?.addEventListener("click", () => shopModalEl?.classList.add("hidden"));

// --- 6 TA KVEST, AVTOMATIK TABRIK VA 6-BOSQICHNI OCHISH ---
let activeQuestId = 1;

function areFirstFiveQuestsDone() {
  return [1, 2, 3, 4, 5].every((id) => completedQuests.includes(id));
}

function showQuestCongratulation(q) {
  if (questCongratTitleEl) questCongratTitleEl.textContent = `${q.title} Bajarildi!`;
  if (questCongratDescEl) {
    questCongratDescEl.textContent =
      q.id === 5
        ? `Tabriklaymiz! "${q.title}" yakunlandi (+${q.rewardCandy} 🍭) va 6-bosqich ochildi!`
        : `Tabriklaymiz! "${q.title}" kvesti bajarildi va +${q.rewardCandy} 🍭 mukofot berildi!`;
  }
  questCongratModalEl?.classList.remove("hidden");
  playWinFanfare();
}

closeQuestCongratBtn?.addEventListener("click", () => {
  questCongratModalEl?.classList.add("hidden");
});

function checkRealtimeQuests() {
  if (!isStarted) return;
  let newlyCompleted = null;

  QUESTS.forEach((q) => {
    if (completedQuests.includes(q.id)) return;
    if (q.requiresFirstFive && !areFirstFiveQuestsDone()) return;

    let met = false;
    if (q.targetCandies && runCandyCollected >= q.targetCandies) met = true;
    if (q.targetMeters && distanceMeters >= q.targetMeters) met = true;
    if (q.targetCoffees && runCoffeeCollected >= q.targetCoffees) met = true;
    if (q.targetShields && runShieldCollected >= q.targetShields) met = true;

    if (met) {
      completedQuests.push(q.id);
      safeStorageSet("winterHeroesQuests", JSON.stringify(completedQuests));
      addCandy(q.rewardCandy);
      newlyCompleted = q;
    }
  });

  if (areFirstFiveQuestsDone() && unlockedLevel < 6) {
    unlockedLevel = 6;
    saveUnlockedLevels();
    refreshLevelButtons();
  }

  renderQuestsAndBadges();

  if (newlyCompleted) {
    showQuestCongratulation(newlyCompleted);
  }
}

function renderQuestsAndBadges() {
  if (questHubGridEl) {
    questHubGridEl.innerHTML = "";
    const bossUnlocked = areFirstFiveQuestsDone();

    QUESTS.forEach((q) => {
      const done = completedQuests.includes(q.id);
      const locked = Boolean(q.requiresFirstFive && !bossUnlocked);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quest-card-btn" + (done ? " done" : "") + (locked ? " locked-quest" : "");
      btn.innerHTML = `
        <div class="quest-top-line">
          <span>${locked ? "🔒" : "❄️"} ${q.title}</span>
          ${done ? '<span class="quest-check">✓</span>' : ""}
        </div>
        <span class="char-subtag">${locked ? "1–5 kvest kerak" : `+${q.rewardCandy} 🍭`}</span>
      `;
      btn.addEventListener("click", () => openQuestModal(q));
      questHubGridEl.appendChild(btn);
    });
  }

  if (badgesGridEl) {
    badgesGridEl.innerHTML = "";
    const currentBest = Math.max(bestScore, getTotalScore());
    ACHIEVEMENT_BADGES.forEach((b) => {
      const unlocked = currentBest >= b.minScore;
      const card = document.createElement("div");
      card.className = "badge-card" + (unlocked ? " unlocked" : "");
      card.innerHTML = `
        <span>${b.icon} <strong>${b.title}</strong></span>
        <span>${unlocked ? "✓ Ochilgan" : `${b.minScore.toLocaleString()} ball`}</span>
      `;
      badgesGridEl.appendChild(card);
    });
  }
}

function openQuestModal(q) {
  activeQuestId = q.id;
  const done = completedQuests.includes(q.id);
  const locked = Boolean(q.requiresFirstFive && !areFirstFiveQuestsDone());

  if (questModalTitleEl) questModalTitleEl.textContent = q.title;
  if (questModalDescEl) questModalDescEl.textContent = q.desc;
  if (questModalStatusEl) {
    questModalStatusEl.textContent = locked
      ? "Holat: 🔒 Qulflangan (avval 1–5-kvestlarni bajaring)"
      : done
        ? "Holat: ✓ Bajarildi"
        : "Holat: O‘yinda bajariladi";
  }
  if (questInteractiveAreaEl) {
    questInteractiveAreaEl.innerHTML = `
      <div>• Mukofot: <strong>+${q.rewardCandy} 🍭</strong></div>
      <div>• Ko‘rsatkich: <strong>${runCandyCollected} 🍭</strong> • <strong>${Math.floor(distanceMeters)} m</strong> • ☕️ <strong>${runCoffeeCollected}</strong> • 🛡️ <strong>${runShieldCollected}</strong></div>
    `;
  }
  if (startQuestPlayBtn) {
    startQuestPlayBtn.disabled = locked;
  }

  questModalEl?.classList.remove("hidden");
}

closeQuestBtn?.addEventListener("click", () => questModalEl?.classList.add("hidden"));

startQuestPlayBtn?.addEventListener("click", () => {
  const q = QUESTS.find((item) => item.id === activeQuestId);
  questModalEl?.classList.add("hidden");
  if (q?.levelRequired && unlockedLevel >= q.levelRequired) {
    gameMode = "level";
    selectedLevel = q.levelRequired;
    setGameMode("level");
  }
  startGame();
});

renderQuestsAndBadges();

// --- BOSQICH VA REJIM BOSHQARUVI ---
function saveUnlockedLevels() {
  safeStorageSet("winterHeroesUnlockedLevel", String(unlockedLevel));
}

function refreshLevelButtons() {
  levelBtns.forEach((btn) => {
    const lvl = Number(btn.dataset.level);
    const isUnlocked = lvl <= unlockedLevel;
    btn.classList.toggle("locked", !isUnlocked);
    btn.classList.toggle("active", lvl === selectedLevel && isUnlocked);
    btn.disabled = !isUnlocked;
    btn.textContent = isUnlocked ? `Lv ${lvl}` : `🔒 Lv ${lvl}`;
  });

  const cfg = LEVELS[selectedLevel - 1] || LEVELS[0];
  if (levelDescEl) levelDescEl.textContent = cfg.desc;
}

function setGameMode(mode) {
  gameMode = mode;
  modeEndlessBtn?.classList.toggle("active", mode === "endless");
  modeLevelBtn?.classList.toggle("active", mode === "level");
  levelPickerEl?.classList.toggle("hidden", mode !== "level");
  levelDescEl?.classList.toggle("hidden", mode !== "level");
  if (modeNameEl) modeNameEl.textContent = mode === "level" ? `Lv ${selectedLevel}` : "Endless";
  refreshLevelButtons();
}

modeEndlessBtn?.addEventListener("click", () => setGameMode("endless"));
modeLevelBtn?.addEventListener("click", () => setGameMode("level"));

levelBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const lvl = Number(btn.dataset.level);
    if (lvl > unlockedLevel) return;
    selectedLevel = lvl;
    if (modeNameEl) modeNameEl.textContent = `Lv ${selectedLevel}`;
    refreshLevelButtons();
  });
});

bgBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedBg = btn.dataset.bg;
    safeStorageSet("winterHeroesBg", selectedBg);
    bgBtns.forEach((b) => b.classList.toggle("active", b === btn));
    updateSceneLabel();
  });
});

bgBtns.forEach((b) => b.classList.toggle("active", b.dataset.bg === selectedBg));
refreshLevelButtons();

openGuideBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  guideScreenEl?.classList.remove("hidden");
});

closeGuideBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  guideScreenEl?.classList.add("hidden");
});

guideStartBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  guideScreenEl?.classList.add("hidden");
  startGame();
});

// --- ASOSIY YORDAMCHI FUNKSIYALAR ---
function getTotalScore() {
  return Math.floor(rawScore / 10) + bonusScore;
}

function getSceneIndex() {
  if (selectedBg !== "auto" && BG_KEY_TO_INDEX[selectedBg] !== undefined) {
    return BG_KEY_TO_INDEX[selectedBg];
  }
  if (gameMode === "level") {
    return (selectedLevel - 1) % 6;
  }
  return Math.floor(getTotalScore() / 140) % 6;
}

function updateSceneLabel() {
  const sc = SCENES[getSceneIndex()] || SCENES[0];
  if (sceneNameEl) sceneNameEl.textContent = sc.name;
}

function updateLevelProgressUI() {
  if (!levelProgressEl) return;
  if (gameMode !== "level" || !isStarted) {
    levelProgressEl.classList.add("hidden");
    return;
  }

  levelProgressEl.classList.remove("hidden");
  const cfg = LEVELS[selectedLevel - 1] || LEVELS[0];
  const pct = Math.max(0, Math.min(100, (distanceMeters / cfg.goalMeters) * 100));
  const rem = Math.max(0, Math.ceil(cfg.goalMeters - distanceMeters));

  if (lpLevelBadgeEl) lpLevelBadgeEl.textContent = `Lv ${selectedLevel}`;
  if (lpFillEl) lpFillEl.style.width = `${pct}%`;
  if (lpRunnerEl) lpRunnerEl.style.left = `${pct}%`;
  if (lpRemainingEl) lpRemainingEl.textContent = `${rem} m qoldi`;
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  groundY = Math.round(height * 0.78);
  santa.y = Math.max(58, Math.round(groundY * 0.18));

  if (player.grounded || player.y === 0) {
    player.y = groundY - player.h;
    player.grounded = true;
  }
}

window.addEventListener("resize", resize);
resize();

function setDuck(active) {
  if (!isStarted || isGameOver || isLevelWon || isPaused) return;
  if (active && !isDucking) playDuckSound();
  isDucking = active;

  if (player.grounded) {
    player.w = active ? player.duckW : player.normalW;
    player.h = active ? player.duckH : player.normalH;
    player.y = groundY - player.h;
  } else if (active) {
    player.vy = Math.max(player.vy + 3.5, 11.5);
  }
}

function jump() {
  if (!isStarted || isGameOver || isLevelWon || isPaused) return;
  if (player.grounded) {
    isDucking = false;
    player.w = player.normalW;
    player.h = player.normalH;
    player.vy = player.jumpForce;
    player.grounded = false;
    playJumpSound();
  }
}

function scheduleNextFrame() {
  if (!animId) animId = requestAnimationFrame(loop);
}

function startGame() {
  if (animId) {
    cancelAnimationFrame(animId);
    animId = null;
  }

  const cfg = LEVELS[selectedLevel - 1] || LEVELS[0];

  isStarted = true;
  isGameOver = false;
  isLevelWon = false;
  isDucking = false;
  shieldActive = false;
  coffeeBoostTimer = 0;
  setPaused(false);

  rawScore = 0;
  bonusScore = 0;
  distanceMeters = 0;
  runCandyCollected = 0;
  runCoffeeCollected = 0;
  runShieldCollected = 0;

  baseSpeed = gameMode === "level" ? cfg.speed : 7.2;
  currentSpeed = baseSpeed;

  if (gameMode === "level") {
    activeLevelGreeting = cfg.greeting;
    levelBannerTimer = 180;
  } else {
    activeLevelGreeting = "";
    levelBannerTimer = 0;
  }

  finishRibbon.active = false;
  finishRibbon.passed = false;
  finishRibbon.x = 0;
  finishRibbon.wave = 0;

  obstacles = [];
  treats = [];
  particles = [];
  obstacleTimer = 50;
  treatTimer = 145;

  santa.active = false;
  santa.cooldown = 140;

  player.w = player.normalW;
  player.h = player.normalH;
  player.y = groundY - player.h;
  player.vy = 0;
  player.grounded = true;
  player.winJumpTimer = 0;

  if (modeNameEl) modeNameEl.textContent = gameMode === "level" ? `Lv ${selectedLevel}` : "Endless";
  if (scoreEl) scoreEl.textContent = "0";
  updateSceneLabel();
  updateLevelProgressUI();

  startScreenEl?.classList.add("hidden");
  guideScreenEl?.classList.add("hidden");
  gameOverEl?.classList.add("hidden");
  levelWinEl?.classList.add("hidden");

  startZoneMusic(true);
  scheduleNextFrame();
}

function openMenu() {
  if (animId) {
    cancelAnimationFrame(animId);
    animId = null;
  }
  setPaused(false);
  stopWinterMusic();
  isStarted = false;
  isGameOver = false;
  isLevelWon = false;
  isDucking = false;
  levelProgressEl?.classList.add("hidden");
  gameOverEl?.classList.add("hidden");
  levelWinEl?.classList.add("hidden");
  startScreenEl?.classList.remove("hidden");
  renderQuestsAndBadges();
  refreshLevelButtons();
  scheduleNextFrame();
}

function triggerLevelWin() {
  if (isLevelWon || isGameOver) return;
  isLevelWon = true;
  isDucking = false;
  finishRibbon.passed = true;
  player.w = player.normalW;
  player.h = player.normalH;
  player.winJumpTimer = 45;
  stopWinterMusic();
  playWinFanfare();
  addCandy(15);

  for (let i = 0; i < 42; i++) {
    particles.push({
      x: player.x + player.w * 0.5 + (Math.random() - 0.5) * 90,
      y: player.y + (Math.random() - 0.5) * 65,
      vx: (Math.random() - 0.5) * 9.5,
      vy: -2.5 - Math.random() * 7.5,
      life: 44,
      color: ["#fde047", "#38bdf8", "#a5f3fc", "#f472b6"][i % 4]
    });
  }

  if (selectedLevel < LEVELS.length && unlockedLevel < selectedLevel + 1) {
    unlockedLevel = selectedLevel + 1;
    saveUnlockedLevels();
    refreshLevelButtons();
  }

  const sc = SCENES[getSceneIndex()] || SCENES[0];
  const finalScore = getTotalScore();
  if (finalScore > bestScore) {
    bestScore = finalScore;
    safeStorageSet("winterHeroesBest", bestScore);
    if (bestEl) bestEl.textContent = bestScore;
  }
  renderQuestsAndBadges();

  if (winTitleEl) winTitleEl.textContent = `Lv ${selectedLevel} Yutildi! (${sc.name})`;
  if (selectedLevel < LEVELS.length) {
    if (winDescEl) winDescEl.textContent = `${sc.name} marrasidan o‘tdingiz! Ball: ${finalScore}, +15 🍭. Lv ${selectedLevel + 1} ochildi!`;
    if (nextLevelBtn) {
      nextLevelBtn.textContent = `Keyingi bosqich (Lv ${selectedLevel + 1})`;
      nextLevelBtn.classList.remove("hidden");
    }
  } else {
    if (winDescEl) winDescEl.textContent = `Tabriklaymiz! Barcha 6 ta bosqichni yakunladingiz! Ball: ${finalScore}.`;
    nextLevelBtn?.classList.add("hidden");
  }

  levelWinEl?.classList.remove("hidden");
}

startBtn?.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); startGame(); });
restartBtn?.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); startGame(); });
replayWinBtn?.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); startGame(); });
nextLevelBtn?.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); if (selectedLevel < LEVELS.length) { selectedLevel += 1; startGame(); } });
menuBtn?.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); openMenu(); });

jumpBtn?.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  e.stopPropagation();
  if (!isStarted) startGame();
  else if (!isGameOver && !isLevelWon && !isPaused) jump();
});

duckBtn?.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  e.stopPropagation();
  setDuck(true);
});

window.addEventListener("pointerup", () => setDuck(false));

window.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
    e.preventDefault();
    if (guideScreenEl && !guideScreenEl.classList.contains("hidden")) return;
    if (isPaused) return;
    if (!isStarted) startGame();
    else if (isGameOver) startGame();
    else if (isLevelWon && selectedLevel < LEVELS.length) { selectedLevel += 1; startGame(); }
    else if (!isLevelWon) jump();
  } else if (e.code === "ArrowDown" || e.code === "KeyS") {
    e.preventDefault();
    setDuck(true);
  }
});

window.addEventListener("keyup", (e) => {
  if (e.code === "ArrowDown" || e.code === "KeyS") setDuck(false);
});

function lerpColor(hexA, hexB, t) {
  const clamped = Math.max(0, Math.min(1, t));
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const rA = (a >> 16) & 255, gA = (a >> 8) & 255, bA = a & 255;
  const rB = (b >> 16) & 255, gB = (b >> 8) & 255, bB = b & 255;
  return `rgb(${Math.round(rA + (rB - rA) * clamped)}, ${Math.round(gA + (gB - gA) * clamped)}, ${Math.round(bA + (bB - bA) * clamped)})`;
}

function getDayNightFactor() {
  const cycleLength = 220;
  const phase = (getTotalScore() % cycleLength) / cycleLength;
  return phase <= 0.5 ? phase * 2 : (1 - phase) * 2;
}

// --- FON VA OB'YEKTLAR (QISHKI SHAHAR BINOLARI VA KO'CHALARI BILAN) ---
function updateAndDrawSanta() {
  if (!santa.active) {
    if (isStarted && !isGameOver && !isLevelWon && !isPaused) {
      santa.cooldown--;
      if (santa.cooldown <= 0) {
        santa.active = true;
        santa.x = -240;
        santa.y = Math.max(55, Math.round(groundY * (0.14 + Math.random() * 0.14)));
      }
    }
    return;
  }

  if (!isGameOver && !isLevelWon && !isPaused) santa.x += isStarted ? santa.speed : 1.5;

  ctx.save();
  ctx.translate(santa.x, santa.y);
  ctx.fillStyle = "#0284c7";
  ctx.beginPath();
  ctx.roundRect(10, 4, 46, 16, 6);
  ctx.fill();
  ctx.fillStyle = "#fde68a";
  ctx.beginPath();
  ctx.arc(33, -8, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  if (santa.x > width + 200) {
    santa.active = false;
    santa.cooldown = 320 + Math.floor(Math.random() * 220);
  }
}

function drawTree(x, y, prop, night, decorated = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(prop.scale, prop.scale);
  ctx.fillStyle = "#5c3a21";
  ctx.fillRect(-5, -18, 10, 18);

  const green = lerpColor("#15803d", "#0b3b2c", night);
  const snowCap = lerpColor("#ffffff", "#cbd5e1", night);
  const tiers = prop.type === "tallTree" ? 4 : 3;

  for (let i = 0; i < tiers; i++) {
    const topY = -24 - (tiers - i) * 21;
    const halfW = (prop.type === "wideTree" ? 24 : 18) + i * (prop.type === "wideTree" ? 10 : 8);
    ctx.fillStyle = green;
    ctx.beginPath();
    ctx.moveTo(0, topY);
    ctx.lineTo(-halfW, topY + 28);
    ctx.lineTo(halfW, topY + 28);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = snowCap;
    ctx.beginPath();
    ctx.moveTo(0, topY);
    ctx.lineTo(-halfW * 0.72, topY + 12);
    ctx.quadraticCurveTo(0, topY + 7, halfW * 0.72, topY + 12);
    ctx.closePath();
    ctx.fill();

    if (decorated && decorEnabled) {
      const colors = ["#facc15", "#38bdf8", "#f472b6", "#34d399"];
      for (let b = -1; b <= 1; b++) {
        ctx.fillStyle = colors[(i + b + 2) % colors.length];
        ctx.beginPath();
        ctx.arc(b * (halfW * 0.45), topY + 21, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

function drawSnowman(x, y, prop, night) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(prop.scale * 0.9, prop.scale * 0.9);
  ctx.fillStyle = lerpColor("#ffffff", "#dbeafe", night);
  ctx.strokeStyle = lerpColor("#cbd5e1", "#64748b", night);
  ctx.lineWidth = 2;

  [[-18, 18], [-44, 13], [-64, 9.5]].forEach(([cy, r]) => {
    ctx.beginPath();
    ctx.arc(0, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  ctx.fillStyle = prop.accent;
  ctx.fillRect(-10, -74, 20, 4);
  ctx.fillRect(-7, -84, 14, 11);
  ctx.restore();
}

function drawCityBuildings(night, sc) {
  const span = 16 * 155;
  for (let i = 0; i < cityBuildings.length; i++) {
    const b = cityBuildings[i];
    const bx = (((b.offset - bgScroll * 0.55) % span) + span) % span - 160;
    if (bx < -140 || bx > width + 140) continue;

    ctx.save();
    ctx.fillStyle = lerpColor(b.color, "#090d16", night);
    ctx.strokeStyle = "rgba(186, 230, 253, 0.25)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(bx, groundY - b.h, b.w, b.h, [8, 8, 0, 0]);
    ctx.fill();
    ctx.stroke();

    // Qorli tom
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath();
    ctx.roundRect(bx - 2, groundY - b.h - 4, b.w + 4, 8, 4);
    ctx.fill();

    // Yoritilgan derazalar
    const cols = Math.max(2, Math.floor((b.w - 16) / 18));
    const rows = Math.max(2, Math.floor((b.h - 24) / 22));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const lit = (i + r + c) % 2 === 0;
        ctx.fillStyle = lit ? "#fde047" : "rgba(148, 163, 184, 0.22)";
        ctx.fillRect(bx + 10 + c * 17, groundY - b.h + 14 + r * 20, 9, 11);
      }
    }

    // Shahar ko'cha chirog'i
    if (decorEnabled) {
      const lampX = bx + b.w + 18;
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(lampX, groundY);
      ctx.lineTo(lampX, groundY - 38);
      ctx.stroke();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(lampX, groundY - 40, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Shahar ko'cha chizig'i
  ctx.save();
  ctx.strokeStyle = "rgba(254, 240, 138, 0.45)";
  ctx.setLineDash([18, 16]);
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, groundY + 18);
  ctx.lineTo(width, groundY + 18);
  ctx.stroke();
  ctx.restore();
}

function drawWinterBackground() {
  const night = getDayNightFactor();
  const sceneIdx = getSceneIndex();
  const sc = SCENES[sceneIdx] || SCENES[0];

  const sky = ctx.createLinearGradient(0, 0, 0, groundY);
  sky.addColorStop(0, lerpColor(sc.skyTop, "#040914", night));
  sky.addColorStop(0.65, lerpColor(sc.skyMid, "#0f1e38", night));
  sky.addColorStop(1, lerpColor(sc.skyBot, "#1e293b", night));
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, groundY);

  const starAlpha = sceneIdx === 5 || sceneIdx === 7 ? 0.95 : Math.max(0.14, Math.min(0.9, night * 1.05));
  for (const s of stars) {
    if (!isGameOver && !isLevelWon && !isPaused) s.twinkle += 0.04;
    const blink = 0.55 + 0.45 * Math.sin(s.twinkle);
    ctx.fillStyle = `rgba(255, 255, 255, ${starAlpha * blink})`;
    ctx.beginPath();
    ctx.arc(s.x * width, s.y * groundY, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  updateAndDrawSanta();

  if (sc.detail === "city") {
    drawCityBuildings(night, sc);
  } else {
    const totalSpan = 18 * 190;
    for (let idx = 0; idx < bgProps.length; idx++) {
      const prop = bgProps[idx];
      const drawX = (((prop.offset - bgScroll * 0.7) % totalSpan) + totalSpan) % totalSpan - 160;
      if (drawX < -140 || drawX > width + 140) continue;
      if (prop.type === "snowman") drawSnowman(drawX, groundY, prop, night);
      else drawTree(drawX, groundY, prop, night, prop.type === "decoratedTree");
    }
  }

  ctx.fillStyle = lerpColor(sc.groundDay, sc.groundNight, night);
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, groundY);
  for (let x = 0; x <= width + 50; x += 50) {
    const wave = Math.sin((x + bgScroll * 0.8) * 0.02) * 3;
    ctx.lineTo(x, groundY + wave);
  }
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  const activeSnowCount = snowDensity === "festive" ? 120 : snowDensity === "heavy" ? 105 : 65;
  for (let i = 0; i < activeSnowCount; i++) {
    const flake = snow[i];
    if (!isGameOver && !isLevelWon && !isPaused) {
      flake.y += flake.v * (snowDensity === "heavy" ? 1.35 : 1);
      flake.sway += 0.04;
      flake.x -= currentSpeed * (0.1 + flake.layer * 0.08) + Math.sin(flake.sway) * 0.5;
      if (flake.y > groundY) {
        flake.y = -8;
        flake.x = Math.random() * width;
      }
      if (flake.x < 0) flake.x = width;
    }

    ctx.fillStyle = `rgba(255, 255, 255, ${flake.layer === 2 ? 0.88 : 0.65})`;
    ctx.beginPath();
    ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
    ctx.fill();
  }

  if (levelBannerTimer > 0 && activeLevelGreeting && isStarted && !isGameOver && !isLevelWon) {
    if (!isPaused) levelBannerTimer--;
    const alpha = Math.min(1, levelBannerTimer / 30);
    ctx.save();
    ctx.globalAlpha = alpha;
    const bw = Math.min(width - 40, 560);
    const bx = (width - bw) / 2;
    const by = Math.max(76, groundY * 0.24);
    ctx.fillStyle = "rgba(15, 23, 42, 0.84)";
    ctx.strokeStyle = "rgba(186, 230, 253, 0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, 44, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#f0f9ff";
    ctx.font = "700 13px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(activeLevelGreeting, width / 2, by + 22);
    ctx.restore();
  }
}

function updateAndDrawFinishRibbon() {
  if (gameMode !== "level" || !isStarted) return;
  const cfg = LEVELS[selectedLevel - 1] || LEVELS[0];
  const remainingMeters = cfg.goalMeters - distanceMeters;

  if (!finishRibbon.active && remainingMeters <= 18 && !isLevelWon) {
    finishRibbon.active = true;
    finishRibbon.x = width + Math.max(40, remainingMeters * 14);
  }
  if (!finishRibbon.active) return;

  if (!isGameOver && !isLevelWon && !isPaused) {
    finishRibbon.x -= currentSpeed;
    finishRibbon.wave += 0.14;
  }

  const rx = finishRibbon.x;
  const topPostY = groundY - 110;
  ctx.save();
  ctx.fillStyle = "#0284c7";
  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(rx - 8, topPostY, 10, 110, 4);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(rx - 3, topPostY + 26);
  ctx.lineTo(rx + 20, topPostY + 56);
  ctx.stroke();
  ctx.restore();

  if (!finishRibbon.passed && !isGameOver && player.x + player.w >= rx - 4) {
    triggerLevelWin();
  }
}

function drawCharacter() {
  const { char, category } = findCharacterById(selectedChar);
  if (!isGameOver && !isLevelWon && !isPaused) {
    player.blinkTimer--;
    if (player.blinkTimer <= 0) {
      player.isBlinking = !player.isBlinking;
      player.blinkTimer = player.isBlinking ? 8 : 85 + Math.floor(Math.random() * 65);
    }
  }

  drawCharacterSprite(ctx, char, category, {
    x: player.x,
    y: player.y,
    w: player.w,
    h: player.h,
    step: player.grounded ? Math.sin(player.runFrame) * 7 : 0,
    isDuck: isDucking,
    isDead: isGameOver,
    isBlink: player.isBlinking,
    outfit: activeOutfit,
    hasShield: shieldActive
  });
}

function drawAnimalOrObstacle(obs) {
  ctx.save();
  if (obs.kind === "reindeer" || obs.kind === "bird") {
    ctx.translate(obs.x + obs.w / 2, obs.y + obs.h / 2);
    ctx.fillStyle = obs.kind === "bird" ? "#0ea5e9" : "#b45309";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(-20, -10, 40, 20, 8);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.fillStyle = obs.boxColor || "#1e3a8a";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(obs.x, obs.y, obs.w, obs.h, 7);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function spawnParticles(x, y, color) {
  for (let i = 0; i < 14; i++) {
    particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 6.5,
      vy: (Math.random() - 0.8) * 6.5,
      life: 24,
      color
    });
  }
}

function updateParticles() {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    if (!isGameOver && !isPaused) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.25;
      p.life--;
    }
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fill();
    if (p.life <= 0) particles.splice(i, 1);
  }
}

// --- ERTAK KONFETI (🍭), KOFE (☕️), QALQON (🛡️) VA BEZAK SHIRINLIKLAR ---
function drawTreat(t) {
  ctx.save();
  ctx.translate(t.x + t.w / 2, t.y + t.h / 2);
  ctx.font = "24px system-ui";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (t.type === "candy") {
    ctx.fillText("🍭", 0, 0);
  } else if (t.type === "coffee") {
    ctx.fillText("☕️", 0, 0);
  } else if (t.type === "shield") {
    ctx.fillText("🛡️", 0, 0);
  } else {
    // Faqat bezak shirinliklar (balansga qo'shilmaydi)
    ctx.fillText(t.decorIcon || "🍩", 0, 0);
  }
  ctx.restore();
}

function updateTreats() {
  if (isPaused) {
    treats.forEach((t) => drawTreat(t));
    return;
  }

  treatTimer--;
  if (treatTimer <= 0) {
    const roll = Math.random();
    let type = "candy";
    let decorIcon = "🍩";
    if (roll < 0.42) type = "candy";
    else if (roll < 0.62) type = "coffee";
    else if (roll < 0.8) type = "shield";
    else {
      type = "decor";
      const decorPool = ["🍩", "🍬", "🧁", "🍪"];
      decorIcon = decorPool[Math.floor(Math.random() * decorPool.length)];
    }

    const onGround = Math.random() < 0.5;
    const y = onGround ? groundY - 34 : groundY - 96 - Math.random() * 24;
    treats.push({ type, decorIcon, x: width + 30, y, w: 28, h: 28, phase: Math.random() * Math.PI * 2 });
    treatTimer = Math.floor(140 + Math.random() * 90);
  }

  for (let i = treats.length - 1; i >= 0; i--) {
    const t = treats[i];
    t.x -= currentSpeed;
    t.phase += 0.08;
    const floatY = t.y + Math.sin(t.phase) * 4;
    drawTreat({ ...t, y: floatY });

    const collected =
      player.x < t.x + t.w &&
      player.x + player.w > t.x &&
      player.y < floatY + t.h &&
      player.y + player.h > floatY;

    if (collected) {
      if (t.type === "candy") {
        bonusScore += 40;
        runCandyCollected += 1;
        addCandy(1);
        playTreatSound(false);
        spawnParticles(t.x + 14, floatY + 14, "#f472b6");
        checkRealtimeQuests();
      } else if (t.type === "coffee") {
        bonusScore += 25;
        runCoffeeCollected += 1;
        coffeeBoostTimer = 150; // Mo'tadil, boshqariladigan tezlik
        playCoffeeSound();
        spawnParticles(t.x + 14, floatY + 14, "#fbbf24");
        checkRealtimeQuests();
      } else if (t.type === "shield") {
        bonusScore += 25;
        runShieldCollected += 1;
        shieldActive = true;
        playTreatSound(true);
        spawnParticles(t.x + 14, floatY + 14, "#7dd3fc");
        checkRealtimeQuests();
      } else {
        // Bezak shirinlik — Ertak Konfeti balansiga qo'shilmaydi
        playTone(520, 0.08, "sine", 0.06, 0);
        spawnParticles(t.x + 14, floatY + 14, "#fda4af");
      }
      treats.splice(i, 1);
      continue;
    }

    if (t.x + t.w < -40) treats.splice(i, 1);
  }
}

function updateObstacles() {
  if (isPaused) {
    obstacles.forEach((obs) => drawAnimalOrObstacle(obs));
    return;
  }

  const cfg = LEVELS[selectedLevel - 1] || LEVELS[0];
  const difficulty = gameMode === "level" ? (selectedLevel - 1) / 5 : Math.min(1, getTotalScore() / 650);
  const nearFinish = gameMode === "level" && cfg.goalMeters - distanceMeters < 22;

  obstacleTimer--;
  if (obstacleTimer <= 0 && !nearFinish) {
    const spawnFlyer = Math.random() < (gameMode === "level" ? cfg.flyerChance : 0.36);
    if (spawnFlyer) {
      obstacles.push({
        kind: Math.random() < 0.5 ? "bird" : "reindeer",
        x: width + 25,
        y: groundY - 74,
        w: 56,
        h: 28
      });
    } else {
      const h = 36 + Math.random() * (20 + difficulty * 14);
      const w = 24 + Math.random() * 14;
      obstacles.push({ kind: "ice", x: width + 20, y: groundY - h, w, h });
    }

    const minGap = gameMode === "level" ? cfg.spawnMin : Math.max(48, Math.round(84 - difficulty * 32));
    const maxGap = gameMode === "level" ? cfg.spawnMax : Math.max(80, Math.round(142 - difficulty * 45));
    obstacleTimer = Math.floor(minGap + Math.random() * (maxGap - minGap));
  }

  for (let i = obstacles.length - 1; i >= 0; i--) {
    const obs = obstacles[i];
    obs.x -= currentSpeed * (obs.kind === "reindeer" ? 1.07 : 1);
    drawAnimalOrObstacle(obs);

    const hit =
      player.x < obs.x + obs.w - 6 &&
      player.x + player.w - 6 > obs.x &&
      player.y < obs.y + obs.h - 6 &&
      player.y + player.h - 6 > obs.y;

    if (hit) {
      if (shieldActive) {
        shieldActive = false;
        playShieldBreakSound();
        spawnParticles(obs.x + obs.w / 2, obs.y + obs.h / 2, "#7dd3fc");
        obstacles.splice(i, 1);
        continue;
      }

      obstacles.splice(i, 1);
      const finalScore = getTotalScore();
      isGameOver = true;
      isDucking = false;
      stopWinterMusic();
      playGameOverSound();

      if (finalScore > bestScore) {
        bestScore = finalScore;
        safeStorageSet("winterHeroesBest", bestScore);
        if (bestEl) bestEl.textContent = bestScore;
      }
      renderQuestsAndBadges();
      if (finalStatsEl) finalStatsEl.textContent = `Ball: ${finalScore} | Rekord: ${bestScore} | 🍭: ${runCandyCollected}`;
      gameOverEl?.classList.remove("hidden");
      return;
    }

    if (obs.x + obs.w < -60) obstacles.splice(i, 1);
  }
}

function loop() {
  animId = null;

  if (isGameOver) {
    drawWinterBackground();
    drawCharacter();
    updateParticles();
    if (particles.length > 0) scheduleNextFrame();
    return;
  }

  if (isLevelWon) {
    drawWinterBackground();
    updateAndDrawFinishRibbon();
    if (player.winJumpTimer > 0) {
      player.winJumpTimer--;
      player.y = groundY - player.h - Math.abs(Math.sin(player.winJumpTimer * 0.25)) * 18;
      player.runFrame += 0.3;
    } else {
      player.y = groundY - player.h;
    }
    drawCharacter();
    updateParticles();
    if (particles.length > 0 || player.winJumpTimer > 0) scheduleNextFrame();
    return;
  }

  if (isPaused) {
    drawWinterBackground();
    updateAndDrawFinishRibbon();
    treats.forEach((t) => drawTreat(t));
    obstacles.forEach((obs) => drawAnimalOrObstacle(obs));
    drawCharacter();
    updateParticles();

    ctx.save();
    ctx.fillStyle = "rgba(7, 17, 36, 0.45)";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#fef08a";
    ctx.font = "800 28px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("⏸️ PAUZA", width / 2, height * 0.45);
    ctx.restore();
    return;
  }

  if (isStarted) {
    const totalScore = getTotalScore();
    if (gameMode === "level") {
      currentSpeed = baseSpeed;
    } else {
      currentSpeed = Math.min(14.5, baseSpeed + totalScore * 0.01);
    }

    // Kofe (☕️) mo'tadil, boshqariladigan tezligi (+1.8)
    if (coffeeBoostTimer > 0) {
      coffeeBoostTimer--;
      currentSpeed = Math.min(15.5, currentSpeed + 1.8);
    }

    bgScroll += currentSpeed;
    rawScore += 1;
    distanceMeters += currentSpeed * 0.045;

    if (scoreEl) scoreEl.textContent = getTotalScore();
    updateSceneLabel();
    startZoneMusic(false);
    checkRealtimeQuests();

    if (gameMode === "level") updateLevelProgressUI();
  } else {
    bgScroll += 1.3;
  }

  drawWinterBackground();
  updateAndDrawFinishRibbon();

  if (!isStarted) {
    player.w = player.normalW;
    player.h = player.normalH;
    player.y = groundY - player.h;
    player.runFrame += 0.08;
    drawCharacter();
    scheduleNextFrame();
    return;
  }

  player.vy += player.gravity;
  player.y += player.vy;

  if (player.y >= groundY - player.h) {
    player.y = groundY - player.h;
    player.vy = 0;
    player.grounded = true;
    player.w = isDucking ? player.duckW : player.normalW;
    player.h = isDucking ? player.duckH : player.normalH;
    player.y = groundY - player.h;
    player.runFrame += 0.25;
  }

  updateTreats();
  updateObstacles();
  drawCharacter();
  updateParticles();

  if (!isGameOver && !isLevelWon && !isPaused) {
    scheduleNextFrame();
  }
}

scheduleNextFrame();
