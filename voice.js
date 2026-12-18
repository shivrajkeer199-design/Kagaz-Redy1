// =========================================================
// CROSS-PLATFORM PHONETIC VOICE ENGINE (iOS, Android & Desktop)
// Fixes "Jan Aadhaar" -> "Janvari Aadhaar" pronunciation bug
// =========================================================
let currentLang = localStorage.getItem("kagaz_lang") || "hi";
let speechRate = parseFloat(localStorage.getItem("kagaz_rate") || "0.94");
let isSpeaking = false;
let availableVoices = [];
let speechQueue = [];
let queueIndex = 0;
let keepAliveInterval = null;
let fallbackTimer = null;
let onSpeechStateChange = null;
let onDocHighlightChange = null;
window._activeUtterance = null;

function refreshVoices() {
  if (!("speechSynthesis" in window)) return;
  try {
    const list = window.speechSynthesis.getVoices();
    if (list && list.length > 0) {
      availableVoices = list;
    }
  } catch (e) {}
}

if ("speechSynthesis" in window) {
  refreshVoices();
  window.speechSynthesis.onvoiceschanged = refreshVoices;
  setTimeout(refreshVoices, 200);
  setTimeout(refreshVoices, 900);
}

function getBestVoice(lang) {
  refreshVoices();
  if (!availableVoices || availableVoices.length === 0) return null;

  if (lang === "hi") {
    return (
      availableVoices.find((v) => v.lang.toLowerCase().includes("hi-in")) ||
      availableVoices.find((v) => v.lang.toLowerCase().startsWith("hi")) ||
      availableVoices.find((v) => v.name.toLowerCase().includes("hindi")) ||
      availableVoices.find((v) => v.name.toLowerCase().includes("lekha")) ||
      availableVoices.find((v) => v.lang.toLowerCase().includes("en-in")) ||
      availableVoices.find((v) => v.default) ||
      availableVoices[0]
    );
  }

  return (
    availableVoices.find((v) => v.lang.toLowerCase().includes("en-in")) ||
    availableVoices.find((v) => v.lang.toLowerCase().startsWith("en")) ||
    availableVoices.find((v) => v.default) ||
    availableVoices[0]
  );
}

function getVoiceLabel() {
  const v = getBestVoice(currentLang);
  if (!v) return currentLang === "hi" ? "हिंदी वॉयस (ऑटो)" : "Browser Voice (Auto)";
  return `${v.name.slice(0, 22)} (${v.lang})`;
}

// Phonetic Normalizer so TTS never misreads abbreviations like "जन" -> "जनवरी"
function prepareSpeechText(rawText, lang) {
  let s = String(rawText || "");
  if (lang === "hi") {
    s = s
      .replace(/जन[\s\-]*आधार/g, "जन् आधार")
      .replace(/ई[\s\-]*मित्र/g, "ई मित्र")
      .replace(/सीएससी/g, "सी एस सी")
      .replace(/ओटीपी/g, "ओ टी पी")
      .replace(/एनपीसीआई/g, "एन पी सी आई")
      .replace(/डीबीटी/g, "डी बी टी")
      .replace(/10वीं/g, "दसवीं")
      .replace(/12वीं/g, "बारहवीं")
      .replace(/\bAI\b/gi, "ए आई")
      .replace(/\bQR\b/gi, "क्यू आर")
      .replace(/~₹\s*(\d+)\s*-\s*₹\s*(\d+)/g, "लगभग $1 से $2 रुपये")
      .replace(/~₹\s*(\d+)/g, "लगभग $1 रुपये");
  } else {
    s = s
      .replace(/Jan[\s\-]*Aadhaar/gi, "Junn Aadhaar")
      .replace(/e[\s\-]*Mitra/gi, "ee Mitra")
      .replace(/~₹\s*(\d+)\s*-\s*₹\s*(\d+)/g, "approximately $1 to $2 rupees")
      .replace(/~₹\s*(\d+)/g, "approximately $1 rupees");
  }
  return s;
}

function playSpeakerChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === "suspended") ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.19);
  } catch (e) {}
}

function stopVoice() {
  isSpeaking = false;
  speechQueue = [];
  queueIndex = 0;
  window._activeUtterance = null;

  if (keepAliveInterval) {
    clearInterval(keepAliveInterval);
    keepAliveInterval = null;
  }
  if (fallbackTimer) {
    clearTimeout(fallbackTimer);
    fallbackTimer = null;
  }

  if ("speechSynthesis" in window) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    } catch (e) {}
  }

  if (typeof onDocHighlightChange === "function") onDocHighlightChange(-1);
  if (typeof onSpeechStateChange === "function") onSpeechStateChange(false, "");
}

function startVoiceQueue(items) {
  stopVoice();
  playSpeakerChime();
  if (!items || items.length === 0) return;

  speechQueue = items;
  queueIndex = 0;
  isSpeaking = true;

  if (!("speechSynthesis" in window)) {
    runVisualSubtitleFallback();
    return;
  }

  keepAliveInterval = setInterval(() => {
    try {
      if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.pause();
        window.speechSynthesis.resume();
      }
    } catch (e) {}
  }, 8000);

  speakCurrentQueueItem();
}

function runVisualSubtitleFallback() {
  if (!isSpeaking || queueIndex >= speechQueue.length) {
    stopVoice();
    return;
  }
  const item = speechQueue[queueIndex];
  if (typeof onSpeechStateChange === "function") onSpeechStateChange(true, item.text);
  if (typeof onDocHighlightChange === "function") {
    onDocHighlightChange(typeof item.docIndex === "number" ? item.docIndex : -1);
  }
  fallbackTimer = setTimeout(() => {
    queueIndex++;
    runVisualSubtitleFallback();
  }, 3200);
}

function speakCurrentQueueItem() {
  if (!isSpeaking || queueIndex >= speechQueue.length) {
    stopVoice();
    return;
  }

  const item = speechQueue[queueIndex];
  // Display clean text in subtitle box
  if (typeof onSpeechStateChange === "function") onSpeechStateChange(true, item.text);
  if (typeof onDocHighlightChange === "function") {
    onDocHighlightChange(typeof item.docIndex === "number" ? item.docIndex : -1);
  }

  // Speak phonetically corrected text so "जन आधार" never sounds like "जनवरी आधार"
  const spokenText = prepareSpeechText(item.text, currentLang);
  const utter = new SpeechSynthesisUtterance(spokenText);
  window._activeUtterance = utter;

  const voice = getBestVoice(currentLang);
  if (voice) {
    utter.voice = voice;
    utter.lang = voice.lang;
  } else {
    utter.lang = currentLang === "hi" ? "hi-IN" : "en-IN";
  }

  utter.rate = speechRate;
  utter.pitch = 1.0;
  utter.volume = 1.0;

  let advanced = false;
  function advanceNext() {
    if (advanced || !isSpeaking) return;
    advanced = true;
    if (fallbackTimer) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
    queueIndex++;
    speakCurrentQueueItem();
  }

  const estMs = Math.max(3000, spokenText.length * 85);
  fallbackTimer = setTimeout(advanceNext, estMs);

  utter.onend = advanceNext;
  utter.onerror = advanceNext;

  try {
    window.speechSynthesis.speak(utter);
  } catch (e) {
    advanceNext();
  }
}

function testSpeakerQuick() {
  const msg =
    currentLang === "hi"
      ? "नमस्ते! कागज़ रेडी की हिंदी आवाज़ और जन आधार उच्चारण बिल्कुल सही काम कर रहा है।"
      : "Hello! Kagaz Ready speaker test and Jan Aadhaar pronunciation are working properly.";
  startVoiceQueue([{ text: msg, docIndex: -1 }]);
}

function setSpeechSpeed(rate) {
  speechRate = rate;
  try { localStorage.setItem("kagaz_rate", String(rate)); } catch (e) {}
}

function saveLanguagePref(lang) {
  currentLang = lang;
  try { localStorage.setItem("kagaz_lang", lang); } catch (e) {}
}

function applySharedHeaderFooter() {
  const t = UI_TEXT[currentLang];
  const btnHi = document.getElementById("btn-hi");
  const btnEn = document.getElementById("btn-en");
  if (btnHi) btnHi.classList.toggle("active", currentLang === "hi");
  if (btnEn) btnEn.classList.toggle("active", currentLang === "en");

  const map = {
    "brand-title-text": t.brandName,
    "creator-chip": t.creatorBadge,
    "app-subtitle": t.subtitle,
    "nav-home": t.navHome,
    "nav-scanner": t.navScanner,
    "nav-form-guide": t.navFormGuide,
    "nav-wizard": t.navWizard,
    "nav-calc": t.navCalc,
    "nav-centers": t.navCenters,
    "nav-guide": t.navGuide,
    "footer-text": t.footerText,
    "footer-credit": t.footerCredit
  };

  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });
}
