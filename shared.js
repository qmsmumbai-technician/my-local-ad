// My Local AD - code shared by the customer app and the admin panel

export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export const PLANS = { "Free": 1, "Basic": 1, "Silver": 2, "Gold": 4 };
export const repeatsFor = plan => PLANS[plan] || 1;

export const ICONS = [
  ["ti-building-store", "Shop"], ["ti-tools-kitchen-2", "Food / tiffin"], ["ti-cake", "Bakery / sweets"],
  ["ti-apple", "Fruits / vegetables"], ["ti-shopping-cart", "Grocery"], ["ti-shirt", "Clothes"],
  ["ti-needle-thread", "Tailor"], ["ti-brush", "Beauty / mehendi"], ["ti-scissors", "Salon"],
  ["ti-bolt", "Electrician"], ["ti-droplet", "Plumber / RO"], ["ti-air-conditioning", "AC service"],
  ["ti-tool", "Repair"], ["ti-device-mobile", "Mobile repair"], ["ti-device-laptop", "Computer"],
  ["ti-school", "Classes / tuition"], ["ti-yoga", "Yoga / fitness"], ["ti-car", "Car / driver"],
  ["ti-truck", "Transport"], ["ti-home", "Property / rent"], ["ti-paint", "Painter"],
  ["ti-hammer", "Carpenter"], ["ti-stethoscope", "Clinic"], ["ti-paw", "Pets"], ["ti-camera", "Photographer"]
];

export const LANGS = { en: "English", hi: "हिंदी", mr: "मराठी", gu: "ગુજરાતી" };

// Customer app labels
export const T = {
  en: {
    near: "Near you", within: r => `within ${r} km`, search: "Search anything: tiffin, AC, kurti",
    adsNear: n => n === 1 ? "1 ad near you" : `${n} ads near you`, matching: n => `${n} matching`, noAdsYet: "No ads near you yet.", playing: "Playing · touch to pause", paused: "Paused",
    call: "Call", share: "Share", report: "Report this ad", updated: d => d < 1 ? "Price updated today" : `Price updated ${d} days ago`,
    away: d => `${d} km away`, verified: "Verified seller", noAds: "No ads for that yet near you.", loading: "Loading ads…",
    chooseLang: "Choose your language", radius: "Show ads within", back: "Back", reportTitle: "Why are you reporting this ad?",
    reasons: ["Wrong price or details", "Fake or fraud", "Number not working", "Bad content"], reportThanks: "Thanks. We'll check this ad.",
    waText: "Hi, I saw your ad on My Local AD.", locOff: "Location is off · showing all ads", cancel: "Cancel", demo: "Demo mode · sample ads"
  },
  hi: {
    near: "आपके पास", within: r => `${r} किमी के अंदर`, search: "कुछ भी खोजें: टिफ़िन, AC, कुर्ती",
    adsNear: n => `आपके पास ${n} विज्ञापन`, matching: n => `${n} मिले`, noAdsYet: "अभी आपके पास कोई विज्ञापन नहीं है।", playing: "चल रहा है · रोकने के लिए छुएं", paused: "रुका हुआ",
    call: "कॉल करें", share: "शेयर करें", report: "इस विज्ञापन की शिकायत करें", updated: d => d < 1 ? "कीमत आज अपडेट हुई" : `कीमत ${d} दिन पहले अपडेट हुई`,
    away: d => `${d} किमी दूर`, verified: "सत्यापित विक्रेता", noAds: "आपके पास अभी इसका कोई विज्ञापन नहीं है।", loading: "विज्ञापन लोड हो रहे हैं…",
    chooseLang: "अपनी भाषा चुनें", radius: "इतनी दूरी तक के विज्ञापन", back: "वापस", reportTitle: "शिकायत का कारण चुनें",
    reasons: ["गलत कीमत या जानकारी", "नकली या धोखा", "नंबर नहीं लग रहा", "गलत सामग्री"], reportThanks: "धन्यवाद। हम इस विज्ञापन की जांच करेंगे।",
    waText: "नमस्ते, मैंने आपका विज्ञापन My Local AD पर देखा।", locOff: "लोकेशन बंद है · सभी विज्ञापन दिख रहे हैं", cancel: "रद्द करें", demo: "डेमो · नमूना विज्ञापन"
  },
  mr: {
    near: "तुमच्या जवळ", within: r => `${r} किमीच्या आत`, search: "काहीही शोधा: टिफिन, AC, कुर्ती",
    adsNear: n => `तुमच्या जवळ ${n} जाहिराती`, matching: n => `${n} सापडल्या`, noAdsYet: "अजून तुमच्या जवळ कोणतीही जाहिरात नाही.", playing: "सुरू आहे · थांबवण्यासाठी स्पर्श करा", paused: "थांबवले",
    call: "कॉल करा", share: "शेअर करा", report: "या जाहिरातीची तक्रार करा", updated: d => d < 1 ? "किंमत आज अपडेट केली" : `किंमत ${d} दिवसांपूर्वी अपडेट केली`,
    away: d => `${d} किमी दूर`, verified: "पडताळलेला विक्रेता", noAds: "तुमच्या जवळ अजून याची जाहिरात नाही.", loading: "जाहिराती लोड होत आहेत…",
    chooseLang: "तुमची भाषा निवडा", radius: "इतक्या अंतरातील जाहिराती", back: "मागे", reportTitle: "तक्रारीचे कारण निवडा",
    reasons: ["चुकीची किंमत किंवा माहिती", "बनावट किंवा फसवणूक", "नंबर लागत नाही", "अयोग्य मजकूर"], reportThanks: "धन्यवाद. आम्ही ही जाहिरात तपासू.",
    waText: "नमस्कार, मी तुमची जाहिरात My Local AD वर पाहिली.", locOff: "लोकेशन बंद आहे · सर्व जाहिराती दाखवत आहोत", cancel: "रद्द करा", demo: "डेमो · नमुना जाहिराती"
  },
  gu: {
    near: "તમારી નજીક", within: r => `${r} કિમીની અંદર`, search: "કંઈ પણ શોધો: ટિફિન, AC, કુર્તી",
    adsNear: n => `તમારી નજીક ${n} જાહેરાતો`, matching: n => `${n} મળી`, noAdsYet: "હજી તમારી નજીક કોઈ જાહેરાત નથી.", playing: "ચાલુ છે · રોકવા માટે સ્પર્શ કરો", paused: "રોકેલું",
    call: "કૉલ કરો", share: "શેર કરો", report: "આ જાહેરાતની ફરિયાદ કરો", updated: d => d < 1 ? "કિંમત આજે અપડેટ થઈ" : `કિંમત ${d} દિવસ પહેલાં અપડેટ થઈ`,
    away: d => `${d} કિમી દૂર`, verified: "ચકાસાયેલ વેચનાર", noAds: "તમારી નજીક હજી આની કોઈ જાહેરાત નથી.", loading: "જાહેરાતો લોડ થઈ રહી છે…",
    chooseLang: "તમારી ભાષા પસંદ કરો", radius: "આટલા અંતર સુધીની જાહેરાતો", back: "પાછા", reportTitle: "ફરિયાદનું કારણ પસંદ કરો",
    reasons: ["ખોટી કિંમત અથવા માહિતી", "નકલી અથવા છેતરપિંડી", "નંબર લાગતો નથી", "અયોગ્ય સામગ્રી"], reportThanks: "આભાર. અમે આ જાહેરાત તપાસીશું.",
    waText: "નમસ્તે, મેં તમારી જાહેરાત My Local AD પર જોઈ.", locOff: "લોકેશન બંધ છે · બધી જાહેરાતો બતાવીએ છીએ", cancel: "રદ કરો", demo: "ડેમો · નમૂના જાહેરાતો"
  }
};

// Language code + "km" word + bulletin labels for each language
Object.assign(T.en, { code: "en", km: "km", tabAds: "Ads", tabBul: "Bulletin", notices: n => `${n} notices`, searchBul: "Search notices", noBul: "No notices near you right now.", posted: d => d < 1 ? "Today" : d === 1 ? "Yesterday" : `${d} days ago` });
Object.assign(T.hi, { code: "hi", km: "किमी", tabAds: "विज्ञापन", tabBul: "सूचना", notices: n => `${n} सूचनाएं`, searchBul: "सूचना खोजें", noBul: "अभी आपके पास कोई सूचना नहीं है।", posted: d => d < 1 ? "आज" : d === 1 ? "कल" : `${d} दिन पहले` });
Object.assign(T.mr, { code: "mr", km: "किमी", tabAds: "जाहिराती", tabBul: "सूचना", notices: n => `${n} सूचना`, searchBul: "सूचना शोधा", noBul: "सध्या तुमच्या जवळ कोणतीही सूचना नाही.", posted: d => d < 1 ? "आज" : d === 1 ? "काल" : `${d} दिवसांपूर्वी` });
Object.assign(T.gu, { code: "gu", km: "કિમી", tabAds: "જાહેરાતો", tabBul: "સૂચના", notices: n => `${n} સૂચનાઓ`, searchBul: "સૂચના શોધો", noBul: "હાલમાં તમારી નજીક કોઈ સૂચના નથી.", posted: d => d < 1 ? "આજે" : d === 1 ? "ગઈકાલે" : `${d} દિવસ પહેલાં` });

// A bulletin notice's text in a given language
export function localizeBul(b, lang) {
  const tr = (b.tr && b.tr[lang]) || {};
  return { title: tr.title || b.title || "", body: tr.body || b.body || "" };
}
export function bulSearchText(b) {
  const parts = [b.title, b.body, b.area];
  if (b.tr) for (const k of Object.keys(b.tr)) parts.push(b.tr[k].title, b.tr[k].body);
  return parts.filter(Boolean).join(" ").toLowerCase();
}

// Common price words, switched to the customer's language automatically (longest phrases first)
const PRICE_WORDS = [
  ["call for price", "कीमत के लिए कॉल करें", "किमतीसाठी कॉल करा", "કિંમત માટે કૉલ કરો"],
  ["call for best rate", "बेस्ट रेट के लिए कॉल करें", "सर्वोत्तम दरासाठी कॉल करा", "શ્રેષ્ઠ ભાવ માટે કૉલ કરો"],
  ["rate as per work", "काम के अनुसार रेट", "कामानुसार दर", "કામ પ્રમાણે ભાવ"],
  ["as per work", "काम के अनुसार", "कामानुसार", "કામ પ્રમાણે"],
  ["visit charge", "विज़िट चार्ज", "व्हिजिट चार्ज", "વિઝિટ ચાર્જ"],
  ["starting from", "शुरुआती", "सुरुवात", "શરૂઆત"],
  ["per month", "प्रति महीना", "प्रति महिना", "પ્રતિ મહિનો"],
  ["per day", "प्रति दिन", "प्रति दिवस", "પ્રતિ દિવસ"],
  ["per hour", "प्रति घंटा", "प्रति तास", "પ્રતિ કલાક"],
  ["per kg", "प्रति किलो", "प्रति किलो", "પ્રતિ કિલો"],
  ["per piece", "प्रति पीस", "प्रति नग", "પ્રતિ પીસ"],
  ["starting", "शुरुआती", "सुरुवात", "શરૂઆત"],
  ["from", "शुरुआती", "सुरुवात", "શરૂઆત"],
  ["months", "महीने", "महिने", "મહિના"],
  ["month", "महीना", "महिना", "મહિનો"],
  ["weeks", "हफ़्ते", "आठवडे", "અઠવાડિયાં"],
  ["week", "हफ़्ता", "आठवडा", "અઠવાડિયું"],
  ["days", "दिन", "दिवस", "દિવસ"],
  ["day", "दिन", "दिवस", "દિવસ"],
  ["hours", "घंटे", "तास", "કલાક"],
  ["hour", "घंटा", "तास", "કલાક"],
  ["each", "प्रति पीस", "प्रति नग", "દરેક"],
  ["pieces", "पीस", "नग", "પીસ"],
  ["piece", "पीस", "नग", "પીસ"],
  ["visit", "विज़िट", "व्हिजिट", "વિઝિટ"],
  ["checkup", "जांच", "तपासणी", "તપાસ"],
  ["kg", "किलो", "किलो", "કિલો"],
  ["dozen", "दर्जन", "डझन", "ડઝન"],
  ["litre", "लीटर", "लिटर", "લિટર"],
  ["only", "सिर्फ़", "फक्त", "ફક્ત"],
  ["free", "मुफ़्त", "मोफत", "મફત"],
  ["onwards", "से शुरू", "पासून", "થી શરૂ"],
  ["per", "प्रति", "प्रति", "પ્રતિ"]
];
const LANG_IX = { hi: 1, mr: 2, gu: 3 };
export function translatePrice(text, lang) {
  const ix = LANG_IX[lang]; if (!ix || !text) return text || "";
  let out = String(text);
  for (const row of PRICE_WORDS) {
    const re = new RegExp("(^|[^A-Za-z])" + row[0].replace(/ /g, "\\s+") + "(?![A-Za-z])", "gi");
    out = out.replace(re, (m, pre) => pre + row[ix]);
  }
  return out;
}

// The ad's text in a given language: admin translations where given, otherwise the original
export function localize(ad, lang) {
  const tr = (ad.tr && ad.tr[lang]) || {};
  return {
    what: tr.what || ad.what || "",
    headline: tr.headline || ad.headline || "",
    priceText: lang === "en" ? (ad.priceText || "") : translatePrice(ad.priceText, lang)
  };
}

// All text of an ad in every language (used by search)
export function searchText(ad) {
  const parts = [ad.name, ad.what, ad.headline, ad.keywords, ad.area, ad.priceText];
  if (ad.tr) for (const k of Object.keys(ad.tr)) parts.push(ad.tr[k].what, ad.tr[k].headline);
  return parts.filter(Boolean).join(" ").toLowerCase();
}

// Messages the admin sends to sellers, in the seller's language
export const SELLER_MSG = {
  approval: {
    en: n => `Namaste ${n}! Your free ad on My Local AD is ready (picture attached).\n\nReply YES to publish it, or tell us what to change.`,
    hi: n => `नमस्ते ${n}! My Local AD पर आपका मुफ़्त विज्ञापन तैयार है (फोटो साथ में है)।\n\nइसे चालू करने के लिए YES लिखकर भेजें, या बताएं क्या बदलना है।`,
    mr: n => `नमस्कार ${n}! My Local AD वर तुमची मोफत जाहिरात तयार आहे (फोटो सोबत आहे).\n\nती सुरू करण्यासाठी YES असे उत्तर पाठवा, किंवा काय बदलायचे ते सांगा.`,
    gu: n => `નમસ્તે ${n}! My Local AD પર તમારી મફત જાહેરાત તૈયાર છે (ફોટો સાથે છે).\n\nતેને ચાલુ કરવા માટે YES લખીને મોકલો, અથવા શું બદલવું છે તે જણાવો.`
  },
  live: {
    en: a => `Your ad is now live on My Local AD. Customers near ${a} can see it and call you.`,
    hi: a => `आपका विज्ञापन अब My Local AD पर चालू है। ${a} के पास के ग्राहक इसे देखकर आपको कॉल कर सकते हैं।`,
    mr: a => `तुमची जाहिरात आता My Local AD वर सुरू आहे. ${a} जवळचे ग्राहक ती पाहून तुम्हाला कॉल करू शकतात.`,
    gu: a => `તમારી જાહેરાત હવે My Local AD પર ચાલુ છે. ${a} નજીકના ગ્રાહકો તેને જોઈને તમને કૉલ કરી શકે છે.`
  },
  weekly: {
    en: (n, v, c, w) => `My Local AD weekly report for ${n}: in the last 7 days your ad was seen ${v} times, and you got ${c} calls and ${w} WhatsApp messages.`,
    hi: (n, v, c, w) => `${n} के लिए My Local AD साप्ताहिक रिपोर्ट: पिछले 7 दिनों में आपका विज्ञापन ${v} बार देखा गया, ${c} कॉल और ${w} WhatsApp संदेश आए।`,
    mr: (n, v, c, w) => `${n} साठी My Local AD साप्ताहिक अहवाल: मागील 7 दिवसांत तुमची जाहिरात ${v} वेळा पाहिली गेली, ${c} कॉल आणि ${w} WhatsApp संदेश आले.`,
    gu: (n, v, c, w) => `${n} માટે My Local AD સાપ્તાહિક રિપોર્ટ: છેલ્લા 7 દિવસમાં તમારી જાહેરાત ${v} વખત જોવાઈ, ${c} કૉલ અને ${w} WhatsApp સંદેશા આવ્યા.`
  }
};

// Simple headline ideas (placeholder until a real AI writer is connected)
export const HEADLINE_IDEAS = {
  en: (w, a) => [`Trusted ${w} in ${a}`, `${w} near you, call today`, `Good ${w} at the right price`],
  hi: (w, a) => [`${a} में भरोसेमंद ${w}`, `आपके पास ${w}, आज ही कॉल करें`, `सही दाम पर ${w}`],
  mr: (w, a) => [`${a} मध्ये विश्वासू ${w}`, `तुमच्या जवळ ${w}, आजच कॉल करा`, `योग्य दरात ${w}`],
  gu: (w, a) => [`${a}માં ભરોસાપાત્ર ${w}`, `તમારી નજીક ${w}, આજે જ કૉલ કરો`, `યોગ્ય ભાવે ${w}`]
};

export function km(lat1, lng1, lat2, lng2) {
  const R = 6371, r = x => x * Math.PI / 180;
  const dLat = r(lat2 - lat1), dLng = r(lng2 - lng1);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(lat1)) * Math.cos(r(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function fmtKm(d) { return d == null ? "" : (d < 10 ? d.toFixed(1) : Math.round(d).toString()); }

// Accepts "19.41, 72.82" or a Google Maps link containing @19.41,72.82 or ?q=19.41,72.82
export function parseLatLng(text) {
  const m = String(text || "").match(/(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/);
  if (!m) return null;
  const lat = parseFloat(m[1]), lng = parseFloat(m[2]);
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return { lat, lng };
}

export const toMillis = t => t ? (typeof t.toMillis === "function" ? t.toMillis() : (t.seconds ? t.seconds * 1000 : +t)) : 0;

// The ad card as customers see it
export function cardHtml(ad0, distKm, t) {
  const ad = { ...ad0, ...localize(ad0, t.code || "en") };
  const tag = esc(ad.area) + (distKm != null ? ` · ${fmtKm(distKm)} ${esc(t.km || "km")}` : "");
  return `<div class="ad" data-id="${esc(ad.id)}">
  <div class="hd"><div class="ic"><i class="ti ${esc(ad.icon || "ti-building-store")}" aria-hidden="true"></i></div>
    <div class="hdt"><div class="nm">${esc(ad.name)}</div><div class="wt">${esc(ad.what)}</div></div>
    <span class="tag">${tag}</span></div>
  <div class="bd"><div class="bl"><div class="hl">${esc(ad.headline)}</div><div class="pr">${esc(ad.priceText)}</div></div>
    <div class="bt"><button class="b bc" data-act="call"><i class="ti ti-phone" aria-hidden="true"></i> ${esc(t.call)}</button>
    <button class="b bw" data-act="wa"><i class="ti ti-brand-whatsapp" aria-hidden="true"></i> WhatsApp</button></div></div>
</div>`;
}

export const CARD_CSS = `
.ad{background:#fff;border-radius:12px;overflow:hidden;border:1px solid #F3D9BF;margin:0 10px 10px;cursor:pointer}
.hd{background:#F28C28;color:#3A1A00;padding:7px 12px;display:flex;align-items:center;gap:8px}
.ic{width:30px;height:30px;border-radius:8px;background:#fff;color:#C2410C;display:flex;align-items:center;justify-content:center;font-size:18px;flex:none}
.hdt{min-width:0;flex:1}.nm{font-size:16px;font-weight:600;line-height:1.2;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;word-break:break-word}
.wt{font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tag{font-size:11px;padding:2px 8px;border-radius:999px;background:#fff;color:#9A3412;font-weight:600;white-space:nowrap;flex:none}
.bd{padding:8px 12px 10px;display:flex;align-items:flex-end;gap:10px}.bl{flex:1;min-width:0}
.hl{font-size:14px;color:#2B1A0A;line-height:1.35}.pr{font-size:22px;font-weight:700;color:#C2410C;line-height:1.2;margin-top:4px;word-break:break-word}
.bt{display:flex;flex-direction:column;gap:6px}
.b{font:inherit;font-size:13px;padding:7px 10px;border-radius:8px;font-weight:600;white-space:nowrap;cursor:pointer;border:1px solid #C2410C}
.bc{background:#C2410C;color:#fff}.bw{background:#fff;color:#9A3412}
`;

// Draws the ad card as a picture (for sending to the seller on WhatsApp)
export function drawCardImage(ad) {
  const W = 1080, pad = 56, F = "'Noto Sans','Noto Sans Devanagari','Noto Sans Gujarati',sans-serif";
  const c = document.createElement("canvas"), x = c.getContext("2d");
  const wrap = (text, font, maxW) => {
    x.font = font; const words = String(text || "").split(/\s+/); const lines = []; let line = "";
    for (const w of words) { const test = line ? line + " " + w : w; if (x.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test; }
    if (line) lines.push(line); return lines;
  };
  const headFont = `500 52px ${F}`, priceFont = `bold 96px ${F}`;
  c.width = W; c.height = 10;
  const hl = wrap(ad.headline, headFont, W - pad * 2), pr = wrap(ad.priceText, priceFont, W - pad * 2);
  const topH = 300, H = topH + 50 + hl.length * 68 + 30 + pr.length * 110 + 60 + 110;
  c.width = W; c.height = H;
  const rr = (x0, y0, w, h, r) => { x.beginPath(); x.moveTo(x0 + r, y0); x.arcTo(x0 + w, y0, x0 + w, y0 + h, r); x.arcTo(x0 + w, y0 + h, x0, y0 + h, r); x.arcTo(x0, y0 + h, x0, y0, r); x.arcTo(x0, y0, x0 + w, y0, r); x.closePath(); };
  x.fillStyle = "#FFFFFF"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#F28C28"; x.fillRect(0, 0, W, topH);
  // area tag
  x.font = `600 36px ${F}`; const tag = ad.area || ""; const tw = x.measureText(tag).width + 48;
  x.fillStyle = "#FFFFFF"; rr(W - pad - tw, 40, tw, 60, 30); x.fill();
  x.fillStyle = "#9A3412"; x.textBaseline = "middle"; x.fillText(tag, W - pad - tw + 24, 71);
  // initial badge
  x.fillStyle = "#FFFFFF"; rr(pad, 40, 96, 96, 20); x.fill();
  x.fillStyle = "#C2410C"; x.font = `bold 56px ${F}`; x.textAlign = "center"; x.fillText((ad.name || "?").trim().charAt(0).toUpperCase(), pad + 48, 90); x.textAlign = "left";
  // name + what
  x.textBaseline = "alphabetic"; x.fillStyle = "#3A1A00";
  const nameLines = wrap(ad.name, `bold 72px ${F}`, W - pad * 2).slice(0, 1);
  x.font = `bold 72px ${F}`; x.fillText(nameLines[0] || "", pad, 222);
  x.font = `400 38px ${F}`; x.fillText(wrap(ad.what, `400 38px ${F}`, W - pad * 2)[0] || "", pad, 272);
  // headline
  let y = topH + 50 + 52; x.fillStyle = "#2B1A0A"; x.font = headFont;
  for (const l of hl) { x.fillText(l, pad, y); y += 68; }
  y += 30 + 70; x.fillStyle = "#C2410C"; x.font = priceFont;
  for (const l of pr) { x.fillText(l, pad, y); y += 110; }
  // footer
  const fy = H - 110; x.fillStyle = "#F28C28"; x.fillRect(0, fy, W, 8);
  x.fillStyle = "#7A5A3A"; x.font = `400 34px ${F}`; x.fillText("Call / WhatsApp in the app", pad, fy + 68);
  x.fillStyle = "#C2410C"; x.font = `bold 38px ${F}`; x.textAlign = "right"; x.fillText("My Local AD", W - pad, fy + 68); x.textAlign = "left";
  return c;
}
