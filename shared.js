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
  ["ti-hammer", "Carpenter"], ["ti-stethoscope", "Clinic"], ["ti-first-aid-kit", "Doctor"], ["ti-paw", "Pets"], ["ti-camera", "Photographer"],
  ["ti-baby-bottle", "Baby care"], ["ti-spray", "Cleaning / maid"], ["ti-chef-hat", "Cook"], ["ti-wash-machine", "Laundry"],
  ["ti-barbell", "Gym"], ["ti-confetti", "Event / decoration"], ["ti-truck-delivery", "Grocery delivery"]
];

// Where the service happens (small tag on the card)
export const WHERE = {
  home: { icon: "ti-home", en: "From home", hi: "घर से", mr: "घरून", gu: "ઘરેથી" },
  visit: { icon: "ti-motorbike", en: "At your home", hi: "आपके घर पर", mr: "तुमच्या घरी", gu: "તમારા ઘરે" },
  shop: { icon: "ti-building-store", en: "At shop", hi: "दुकान पर", mr: "दुकानात", gu: "દુકાને" }
};
export const WHERE_Q = { en: "Where is the service?", hi: "सेवा कहाँ मिलती है?", mr: "सेवा कुठे मिळते?", gu: "સેવા ક્યાં મળે છે?" };
export function whereLabel(w, lang) { return WHERE[w] ? (WHERE[w][lang] || WHERE[w].en) : ""; }

export const LANGS = { en: "English", hi: "हिंदी", mr: "मराठी", gu: "ગુજરાતી" };

// Customer app labels
export const T = {
  en: {
    near: "Near you", within: r => `within ${r} km`, search: "Search anything: tiffin, AC, kurti",
    adsNear: n => n === 1 ? "1 ad near you" : `${n} ads near you`, matching: n => `${n} matching`, noAdsYet: "No ads near you yet.", playing: "Playing · touch to pause", paused: "Paused",
    call: "Call", share: "Share", shareMore: "See more local ads near you:", report: "Report this ad", updated: d => d < 1 ? "Price updated today" : `Price updated ${d} days ago`,
    away: d => `${d} km away`, verified: "Verified seller", noAds: "No ads for that yet near you.", loading: "Loading ads…",
    chooseLang: "Choose your language", radius: "Show ads within", back: "Back", reportTitle: "Why are you reporting this ad?",
    reasons: ["Wrong price or details", "Fake or fraud", "Number not working", "Bad content"], reportThanks: "Thanks. We'll check this ad.",
    waText: "Hi, I saw your ad on My Local AD.", locOff: "Location is off", cancel: "Cancel", demo: "Demo mode · sample ads"
  },
  hi: {
    near: "आपके पास", within: r => `${r} किमी के अंदर`, search: "कुछ भी खोजें: टिफ़िन, AC, कुर्ती",
    adsNear: n => `आपके पास ${n} विज्ञापन`, matching: n => `${n} मिले`, noAdsYet: "अभी आपके पास कोई विज्ञापन नहीं है।", playing: "चल रहा है · रोकने के लिए छुएं", paused: "रुका हुआ",
    call: "कॉल करें", share: "शेयर करें", shareMore: "अपने पास के और विज्ञापन देखें:", report: "इस विज्ञापन की शिकायत करें", updated: d => d < 1 ? "कीमत आज अपडेट हुई" : `कीमत ${d} दिन पहले अपडेट हुई`,
    away: d => `${d} किमी दूर`, verified: "सत्यापित विक्रेता", noAds: "आपके पास अभी इसका कोई विज्ञापन नहीं है।", loading: "विज्ञापन लोड हो रहे हैं…",
    chooseLang: "अपनी भाषा चुनें", radius: "इतनी दूरी तक के विज्ञापन", back: "वापस", reportTitle: "शिकायत का कारण चुनें",
    reasons: ["गलत कीमत या जानकारी", "नकली या धोखा", "नंबर नहीं लग रहा", "गलत सामग्री"], reportThanks: "धन्यवाद। हम इस विज्ञापन की जांच करेंगे।",
    waText: "नमस्ते, मैंने आपका विज्ञापन My Local AD पर देखा।", locOff: "लोकेशन बंद है", cancel: "रद्द करें", demo: "डेमो · नमूना विज्ञापन"
  },
  mr: {
    near: "तुमच्या जवळ", within: r => `${r} किमीच्या आत`, search: "काहीही शोधा: टिफिन, AC, कुर्ती",
    adsNear: n => `तुमच्या जवळ ${n} जाहिराती`, matching: n => `${n} सापडल्या`, noAdsYet: "अजून तुमच्या जवळ कोणतीही जाहिरात नाही.", playing: "सुरू आहे · थांबवण्यासाठी स्पर्श करा", paused: "थांबवले",
    call: "कॉल करा", share: "शेअर करा", shareMore: "तुमच्या जवळच्या आणखी जाहिराती पहा:", report: "या जाहिरातीची तक्रार करा", updated: d => d < 1 ? "किंमत आज अपडेट केली" : `किंमत ${d} दिवसांपूर्वी अपडेट केली`,
    away: d => `${d} किमी दूर`, verified: "पडताळलेला विक्रेता", noAds: "तुमच्या जवळ अजून याची जाहिरात नाही.", loading: "जाहिराती लोड होत आहेत…",
    chooseLang: "तुमची भाषा निवडा", radius: "इतक्या अंतरातील जाहिराती", back: "मागे", reportTitle: "तक्रारीचे कारण निवडा",
    reasons: ["चुकीची किंमत किंवा माहिती", "बनावट किंवा फसवणूक", "नंबर लागत नाही", "अयोग्य मजकूर"], reportThanks: "धन्यवाद. आम्ही ही जाहिरात तपासू.",
    waText: "नमस्कार, मी तुमची जाहिरात My Local AD वर पाहिली.", locOff: "लोकेशन बंद आहे", cancel: "रद्द करा", demo: "डेमो · नमुना जाहिराती"
  },
  gu: {
    near: "તમારી નજીક", within: r => `${r} કિમીની અંદર`, search: "કંઈ પણ શોધો: ટિફિન, AC, કુર્તી",
    adsNear: n => `તમારી નજીક ${n} જાહેરાતો`, matching: n => `${n} મળી`, noAdsYet: "હજી તમારી નજીક કોઈ જાહેરાત નથી.", playing: "ચાલુ છે · રોકવા માટે સ્પર્શ કરો", paused: "રોકેલું",
    call: "કૉલ કરો", share: "શેર કરો", shareMore: "તમારી નજીકની વધુ જાહેરાતો જુઓ:", report: "આ જાહેરાતની ફરિયાદ કરો", updated: d => d < 1 ? "કિંમત આજે અપડેટ થઈ" : `કિંમત ${d} દિવસ પહેલાં અપડેટ થઈ`,
    away: d => `${d} કિમી દૂર`, verified: "ચકાસાયેલ વેચનાર", noAds: "તમારી નજીક હજી આની કોઈ જાહેરાત નથી.", loading: "જાહેરાતો લોડ થઈ રહી છે…",
    chooseLang: "તમારી ભાષા પસંદ કરો", radius: "આટલા અંતર સુધીની જાહેરાતો", back: "પાછા", reportTitle: "ફરિયાદનું કારણ પસંદ કરો",
    reasons: ["ખોટી કિંમત અથવા માહિતી", "નકલી અથવા છેતરપિંડી", "નંબર લાગતો નથી", "અયોગ્ય સામગ્રી"], reportThanks: "આભાર. અમે આ જાહેરાત તપાસીશું.",
    waText: "નમસ્તે, મેં તમારી જાહેરાત My Local AD પર જોઈ.", locOff: "લોકેશન બંધ છે", cancel: "રદ કરો", demo: "ડેમો · નમૂના જાહેરાતો"
  }
};

// Language code + "km" word + bulletin labels for each language
Object.assign(T.en, { btnPlay: "Play", btnPause: "Pause", locNeed: "To see local ads, turn on location", locBtn: "Turn on location", locHow: "Tap the button above. If nothing happens, tap the icon left of the web address → Permissions → Location → Allow, then reload the page.", widened: (n, r) => `${n} ads within ${r} km`, veryNear: "Very near", badgeUpd: "NEW PRICE", badgeNew: "NEW", badgeCut: "PRICE CUT", newToday: n => `New today (${n})`, noNewToday: "No new ads or price cuts today.", code: "en", km: "km", tabAds: "Ads", tabBul: "Bulletin", notices: n => `${n} notices`, searchBul: "Search notices", noBul: "No notices near you right now.", posted: d => d < 1 ? "Today" : d === 1 ? "Yesterday" : `${d} days ago` });
Object.assign(T.hi, { btnPlay: "चलाएँ", btnPause: "रोकें", locNeed: "स्थानीय विज्ञापन देखने के लिए लोकेशन चालू करें", locBtn: "लोकेशन चालू करें", locHow: "ऊपर का बटन दबाएँ। कुछ न हो तो वेब पते के बाईं ओर के निशान → Permissions → Location → Allow दबाएँ, फिर पेज रीलोड करें।", widened: (n, r) => `${r} किमी के अंदर ${n} विज्ञापन`, veryNear: "बहुत पास", badgeUpd: "नई कीमत", badgeNew: "नया", badgeCut: "कीमत घटी", newToday: n => `आज के नए (${n})`, noNewToday: "आज कोई नया विज्ञापन या घटी कीमत नहीं।", code: "hi", km: "किमी", tabAds: "विज्ञापन", tabBul: "सूचना", notices: n => `${n} सूचनाएं`, searchBul: "सूचना खोजें", noBul: "अभी आपके पास कोई सूचना नहीं है।", posted: d => d < 1 ? "आज" : d === 1 ? "कल" : `${d} दिन पहले` });
Object.assign(T.mr, { btnPlay: "चालू करा", btnPause: "थांबवा", locNeed: "स्थानिक जाहिराती पाहण्यासाठी लोकेशन चालू करा", locBtn: "लोकेशन चालू करा", locHow: "वरचे बटण दाबा. काही न झाल्यास वेब पत्त्याच्या डावीकडील खूण → Permissions → Location → Allow दाबा, मग पेज रीलोड करा.", widened: (n, r) => `${r} किमीच्या आत ${n} जाहिराती`, veryNear: "अगदी जवळ", badgeUpd: "नवीन किंमत", badgeNew: "नवीन", badgeCut: "किंमत कमी", newToday: n => `आजच्या नवीन (${n})`, noNewToday: "आज नवीन जाहिरात किंवा कमी केलेली किंमत नाही.", code: "mr", km: "किमी", tabAds: "जाहिराती", tabBul: "सूचना", notices: n => `${n} सूचना`, searchBul: "सूचना शोधा", noBul: "सध्या तुमच्या जवळ कोणतीही सूचना नाही.", posted: d => d < 1 ? "आज" : d === 1 ? "काल" : `${d} दिवसांपूर्वी` });
Object.assign(T.gu, { btnPlay: "ચલાવો", btnPause: "રોકો", locNeed: "સ્થાનિક જાહેરાતો જોવા માટે લોકેશન ચાલુ કરો", locBtn: "લોકેશન ચાલુ કરો", locHow: "ઉપરનું બટન દબાવો. કંઈ ન થાય તો વેબ સરનામાની ડાબી બાજુના નિશાન → Permissions → Location → Allow દબાવો, પછી પેજ રીલોડ કરો.", widened: (n, r) => `${r} કિમીની અંદર ${n} જાહેરાતો`, veryNear: "ખૂબ નજીક", badgeUpd: "નવો ભાવ", badgeNew: "નવું", badgeCut: "ભાવ ઘટ્યો", newToday: n => `આજની નવી (${n})`, noNewToday: "આજે કોઈ નવી જાહેરાત કે ઘટેલો ભાવ નથી.", code: "gu", km: "કિમી", tabAds: "જાહેરાતો", tabBul: "સૂચના", notices: n => `${n} સૂચનાઓ`, searchBul: "સૂચના શોધો", noBul: "હાલમાં તમારી નજીક કોઈ સૂચના નથી.", posted: d => d < 1 ? "આજે" : d === 1 ? "ગઈકાલે" : `${d} દિવસ પહેલાં` });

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
  if (WHERE[ad.where]) parts.push(WHERE[ad.where].en, WHERE[ad.where].hi, WHERE[ad.where].mr, WHERE[ad.where].gu);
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

// First number in a price text: "₹2,400 / month" -> 2400 (null if none)
export function priceNumber(text) {
  const t = String(text || "").replace(/,/g, "");
  const r = t.match(/(?:₹|rs\.?|inr|रु\.?|रुपये|રૂ\.?)\s*(\d+(?:\.\d+)?)/i);   // number after ₹ / Rs first
  if (r) return parseFloat(r[1]);
  const m = t.match(/\d+(?:\.\d+)?/);
  return m ? parseFloat(m[0]) : null;
}
// True when the new price is a real reduction of the old one
export function isPriceCut(oldText, newText) {
  const a = priceNumber(oldText), b = priceNumber(newText);
  return a != null && b != null && b < a;
}
const indiaDay = ms => new Date(ms + 5.5 * 36e5).toISOString().slice(0, 10);
export function isToday(t) { const ms = toMillis(t); return !!ms && indiaDay(ms) === indiaDay(Date.now()); }
export function within(t, hours) { const ms = toMillis(t); return !!ms && Date.now() - ms < hours * 36e5; }
// Posted today, or price cut today
export function isNewToday(ad) { return isToday(ad.createdAt) || isToday(ad.dropAt); }

export function km(lat1, lng1, lat2, lng2) {
  const R = 6371, r = x => x * Math.PI / 180;
  const dLat = r(lat2 - lat1), dLng = r(lng2 - lng1);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(lat1)) * Math.cos(r(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function fmtKm(d) { return d == null ? "" : (d < 10 ? d.toFixed(1) : Math.round(d).toString()); }
// distance words: under 300 m just "Very near" (locations are rounded to about 100 m)
export function distTxt(d, t) { return d == null ? "" : d < 0.3 ? (t.veryNear || "Very near") : fmtKm(d) + " " + (t.km || "km"); }
export function awayTxt(d, t) { return d == null ? "" : d < 0.3 ? (t.veryNear || "Very near") : t.away(fmtKm(d)); }
// round a location to about 100 m so nobody can find a seller's exact home
export const round3 = x => typeof x === "number" ? Math.round(x * 1000) / 1000 : x;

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
  const tag = [ad.area ? esc(ad.area) : "", distKm != null ? esc(distTxt(distKm, t)) : ""].filter(Boolean).join(" · ");
  return `<div class="ad" data-id="${esc(ad.id)}">
  <div class="hd"><div class="ic"><i class="ti ${esc(ad.icon === "ti-baby-carriage" ? "ti-baby-bottle" : (ad.icon || "ti-building-store"))}" aria-hidden="true"></i></div>
    <div class="hdt"><div class="nm">${esc(ad.name)}${ad0.hasPhoto ? ` <i class="ti ti-camera" style="font-size:.85em;opacity:.8" aria-label="Has photo"></i>` : ""}</div>${ad.what ? `<div class="wt">${esc(ad.what)}</div>` : ""}${WHERE[ad.where] ? `<div class="wt wh"><i class="ti ${WHERE[ad.where].icon}" aria-hidden="true"></i> ${esc(whereLabel(ad.where, t.code || "en"))}</div>` : ""}</div>
    ${tag ? `<span class="tag">${tag}</span>` : ""}</div>
  <div class="bd"><div class="bl">${within(ad0.dropAt, 24) ? (isPriceCut(ad0.prevPrice, ad0.priceText) ? `<span class="bdg cut">${esc(t.badgeCut || "PRICE CUT")}</span>` : `<span class="bdg upd">${esc(t.badgeUpd || "NEW PRICE")}</span>`) : within(ad0.createdAt, 24) ? `<span class="bdg">${esc(t.badgeNew || "NEW")}</span>` : ""}<div class="hl">${esc(ad.headline)}</div>
    ${ad0.prevPrice && within(ad0.dropAt, 7 * 24) && isPriceCut(ad0.prevPrice, ad0.priceText) ? `<div class="old">${esc(ad0.prevPrice)}</div>` : ""}<div class="pr">${esc(ad.priceText)}</div></div>
    <div class="bt"><button class="b bc" data-act="call"><i class="ti ti-phone" aria-hidden="true"></i> ${esc(t.call)}</button>
    <button class="b bw" data-act="wa"><i class="ti ti-brand-whatsapp" aria-hidden="true"></i> WhatsApp</button></div></div>
</div>`;
}

export const CARD_CSS = `
.bdg{display:inline-block;font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;background:#3B6D11;color:#fff;margin-bottom:4px;letter-spacing:.3px}
.bdg.cut{background:#A32D2D}.bdg.upd{background:#854F0B}
.old{font-size:13px;color:#7A5A3A;text-decoration:line-through;margin-top:3px}
.ad{background:#fff;border-radius:12px;overflow:hidden;border:1px solid #F3D9BF;margin:0 10px 10px;cursor:pointer}
.hd{background:#F28C28;color:#3A1A00;padding:7px 12px;display:flex;align-items:center;gap:8px}
.ic{width:30px;height:30px;border-radius:8px;background:#fff;color:#C2410C;display:flex;align-items:center;justify-content:center;font-size:18px;flex:none}
.hdt{min-width:0;flex:1}.nm{font-size:16px;font-weight:600;line-height:1.2;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;word-break:break-word}
.wt{font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wh{font-weight:700}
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

// ---------- "Post your ad" screen labels ----------
export const PT = {
  en: {
    photoLbl: "Photo (optional)", photoAdd: "Take photo", photoChange: "Take again", photoRemove: "Remove photo", photoNote: "Take a photo with the camera or choose one from your gallery. We check it before it shows.", photoGallery: "From gallery",
    lostLink: "Changed your phone and lost your ads? Tap here",
    codeLabel: "Your phone code", codeNote: "Send this code and your ad name to us on WhatsApp (9860046593). We will bring your ads to this phone.", priceHint: "Changing the price shows your ad as new again, once every 3 days.",
    phoneOnly: "Your ads are saved on this phone. To edit them later, open \"Post your ad\" on this same phone. Every change is checked by us before it goes live.",
    btn: "Post your ad", title: "Post your ad", back: "Back",
    chooseHow: "How do you want to post?",
    google: "Sign in with Google", googleNote: "You can edit your own ads later. After your first ad is approved, new ads go live at once.",
    guest: "Post without account", guestNote: "No Gmail needed. We check every ad before it goes live. You can edit it later from this same phone.",
    myAds: "My ads", newAd: "New ad", signedAs: "Signed in as", signOut: "Sign out",
    fName: "Shop name or your name *", fWhat: "What you do or sell (optional, e.g. Tiffin, Old TV)", fPhone: "Your mobile number *", fArea: "Area name (optional)",
    fLoc: "Shop location *", useLoc: "Use my location", locSet: "Location set", locFail: "Couldn't get location. Allow location and try again.",
    fPrice: "Price * (e.g. ₹349 each, Starting ₹500, Call for price)", fHead: "Headline * (one line about your offer)",
    fKw: "Search words (optional, e.g. tiffin, dabba)", fIcon: "Icon", preview: "Preview", submit: "Post ad", save: "Save changes",
    missing: "Please fill in: ", badWord: "This ad has words we don't allow. Please change it.",
    sentPending: "Thanks! We'll check your ad and make it live soon.", sentLive: "Your ad is live now.",
    saved: "Saved", limit: "You can have up to 3 ads. Delete one to post a new ad.",
    edit: "Edit", pause: "Pause", resume: "Make live", renew: "Renew 30 days", del: "Delete", delSure: "Tap again to delete",
    st: { pending: "Waiting for approval", live: "Live", paused: "Paused", rejected: "Not approved", expired: "Expired" },
    expires: d => `Ends on ${d}`, blocked: "Your account can't post ads. Please contact us.",
    contact: "Help or complaints: 9860046593 (call / WhatsApp) · abodedigitaltech@gmail.com",
    demo: "Posting is off in demo mode.", signInFail: "Sign-in didn't work. Please try again.", err: "Couldn't save. Check internet and try again.",
    guestLimit: "You've sent 3 ads today. Please try again tomorrow or contact us."
  },
  hi: {
    photoLbl: "फ़ोटो (ज़रूरी नहीं)", photoAdd: "फ़ोटो खींचें", photoChange: "फिर से खींचें", photoRemove: "फ़ोटो हटाएँ", photoNote: "कैमरे से फ़ोटो खींचें या गैलरी से चुनें। दिखने से पहले हम उसकी जांच करेंगे।", photoGallery: "गैलरी से",
    lostLink: "फ़ोन बदला और विज्ञापन नहीं दिख रहे? यहाँ दबाएँ",
    codeLabel: "आपका फ़ोन कोड", codeNote: "यह कोड और अपने विज्ञापन का नाम हमें WhatsApp (9860046593) पर भेजें। हम आपके विज्ञापन इस फ़ोन पर ले आएँगे।", priceHint: "कीमत बदलने पर आपका विज्ञापन फिर से नया दिखेगा, 3 दिन में एक बार।",
    phoneOnly: "आपके विज्ञापन इसी फ़ोन में सेव हैं। बाद में बदलने के लिए इसी फ़ोन पर \"विज्ञापन डालें\" खोलें। हर बदलाव हम जांचकर चालू करेंगे।",
    btn: "विज्ञापन डालें", title: "अपना विज्ञापन डालें", back: "वापस",
    chooseHow: "आप कैसे विज्ञापन डालना चाहते हैं?",
    google: "Google से साइन इन करें", googleNote: "आप बाद में अपना विज्ञापन खुद बदल सकेंगे। पहला विज्ञापन मंज़ूर होने के बाद नए विज्ञापन तुरंत चालू होंगे।",
    guest: "बिना अकाउंट के डालें", guestNote: "Gmail की ज़रूरत नहीं। हर विज्ञापन हम जांचकर चालू करेंगे। बाद में इसी फ़ोन से बदल सकते हैं।",
    myAds: "मेरे विज्ञापन", newAd: "नया विज्ञापन", signedAs: "साइन इन:", signOut: "साइन आउट",
    fName: "दुकान का नाम या आपका नाम *", fWhat: "आप क्या करते या बेचते हैं (ज़रूरी नहीं, जैसे टिफ़िन, पुराना टीवी)", fPhone: "आपका मोबाइल नंबर *", fArea: "इलाके का नाम (ज़रूरी नहीं)",
    fLoc: "दुकान की लोकेशन *", useLoc: "मेरी लोकेशन लें", locSet: "लोकेशन सेट हो गई", locFail: "लोकेशन नहीं मिली। लोकेशन की अनुमति दें और फिर कोशिश करें।",
    fPrice: "कीमत * (जैसे ₹349 प्रति पीस, शुरुआती ₹500, कीमत के लिए कॉल करें)", fHead: "हेडलाइन * (आपके ऑफ़र के बारे में एक लाइन)",
    fKw: "खोज शब्द (वैकल्पिक, जैसे टिफ़िन, डब्बा)", fIcon: "आइकन", preview: "झलक", submit: "विज्ञापन डालें", save: "बदलाव सेव करें",
    missing: "कृपया भरें: ", badWord: "इस विज्ञापन में ऐसे शब्द हैं जिनकी अनुमति नहीं है। कृपया बदलें।",
    sentPending: "धन्यवाद! हम आपका विज्ञापन जांचकर जल्द चालू करेंगे।", sentLive: "आपका विज्ञापन अब चालू है।",
    saved: "सेव हो गया", limit: "आप ज़्यादा से ज़्यादा 3 विज्ञापन रख सकते हैं। नया डालने के लिए एक हटाएं।",
    edit: "बदलें", pause: "रोकें", resume: "चालू करें", renew: "30 दिन बढ़ाएं", del: "हटाएं", delSure: "हटाने के लिए फिर दबाएं",
    st: { pending: "मंज़ूरी बाकी", live: "चालू", paused: "रुका हुआ", rejected: "मंज़ूर नहीं", expired: "समय खत्म" },
    expires: d => `${d} को खत्म`, blocked: "आपका अकाउंट विज्ञापन नहीं डाल सकता। कृपया हमसे संपर्क करें।",
    contact: "मदद या शिकायत: 9860046593 (कॉल / WhatsApp) · abodedigitaltech@gmail.com",
    demo: "डेमो में विज्ञापन डालना बंद है।", signInFail: "साइन इन नहीं हुआ। फिर कोशिश करें।", err: "सेव नहीं हुआ। इंटरनेट देखें और फिर कोशिश करें।",
    guestLimit: "आज आप 3 विज्ञापन भेज चुके हैं। कल फिर कोशिश करें या हमसे संपर्क करें।"
  },
  mr: {
    photoLbl: "फोटो (ऐच्छिक)", photoAdd: "फोटो काढा", photoChange: "पुन्हा काढा", photoRemove: "फोटो हटवा", photoNote: "कॅमेऱ्याने फोटो काढा किंवा गॅलरीमधून निवडा. दिसण्यापूर्वी आम्ही तो तपासू.", photoGallery: "गॅलरीमधून",
    lostLink: "फोन बदलला आणि जाहिराती दिसत नाहीत? इथे दाबा",
    codeLabel: "तुमचा फोन कोड", codeNote: "हा कोड आणि तुमच्या जाहिरातीचे नाव आम्हाला WhatsApp (9860046593) वर पाठवा. आम्ही तुमच्या जाहिराती या फोनवर आणू.", priceHint: "किंमत बदलल्यावर तुमची जाहिरात पुन्हा नवीन दिसेल, 3 दिवसांतून एकदा.",
    phoneOnly: "तुमच्या जाहिराती याच फोनमध्ये सेव्ह आहेत. नंतर बदल करण्यासाठी याच फोनवर \"जाहिरात टाका\" उघडा. प्रत्येक बदल आम्ही तपासून सुरू करू.",
    btn: "जाहिरात टाका", title: "तुमची जाहिरात टाका", back: "मागे",
    chooseHow: "तुम्हाला जाहिरात कशी टाकायची आहे?",
    google: "Google ने साइन इन करा", googleNote: "नंतर तुमची जाहिरात तुम्ही स्वतः बदलू शकाल. पहिली जाहिरात मंजूर झाल्यावर नवीन जाहिराती लगेच सुरू होतील.",
    guest: "अकाउंटशिवाय टाका", guestNote: "Gmail ची गरज नाही. प्रत्येक जाहिरात आम्ही तपासून सुरू करू. नंतर याच फोनवरून बदल करू शकता.",
    myAds: "माझ्या जाहिराती", newAd: "नवीन जाहिरात", signedAs: "साइन इन:", signOut: "साइन आउट",
    fName: "दुकानाचे नाव किंवा तुमचे नाव *", fWhat: "तुम्ही काय करता किंवा विकता (ऐच्छिक, उदा. डबा, जुना टीव्ही)", fPhone: "तुमचा मोबाइल नंबर *", fArea: "परिसराचे नाव (ऐच्छिक)",
    fLoc: "दुकानाचे लोकेशन *", useLoc: "माझे लोकेशन घ्या", locSet: "लोकेशन सेट झाले", locFail: "लोकेशन मिळाले नाही. परवानगी द्या आणि पुन्हा प्रयत्न करा.",
    fPrice: "किंमत * (उदा. ₹349 प्रति नग, सुरुवात ₹500, किमतीसाठी कॉल करा)", fHead: "हेडलाइन * (तुमच्या ऑफरबद्दल एक ओळ)",
    fKw: "शोध शब्द (ऐच्छिक, उदा. डबा, टिफिन)", fIcon: "आयकॉन", preview: "पूर्वावलोकन", submit: "जाहिरात टाका", save: "बदल सेव्ह करा",
    missing: "कृपया भरा: ", badWord: "या जाहिरातीत परवानगी नसलेले शब्द आहेत. कृपया बदला.",
    sentPending: "धन्यवाद! आम्ही तुमची जाहिरात तपासून लवकरच सुरू करू.", sentLive: "तुमची जाहिरात आता सुरू आहे.",
    saved: "सेव्ह झाले", limit: "तुम्ही जास्तीत जास्त 3 जाहिराती ठेवू शकता. नवीन टाकण्यासाठी एक काढा.",
    edit: "बदला", pause: "थांबवा", resume: "सुरू करा", renew: "30 दिवस वाढवा", del: "काढा", delSure: "काढण्यासाठी पुन्हा दाबा",
    st: { pending: "मंजुरी बाकी", live: "सुरू", paused: "थांबवले", rejected: "मंजूर नाही", expired: "मुदत संपली" },
    expires: d => `${d} ला संपेल`, blocked: "तुमच्या अकाउंटवरून जाहिरात टाकता येत नाही. कृपया आमच्याशी संपर्क करा.",
    contact: "मदत किंवा तक्रार: 9860046593 (कॉल / WhatsApp) · abodedigitaltech@gmail.com",
    demo: "डेमोमध्ये जाहिरात टाकणे बंद आहे.", signInFail: "साइन इन झाले नाही. पुन्हा प्रयत्न करा.", err: "सेव्ह झाले नाही. इंटरनेट तपासा आणि पुन्हा प्रयत्न करा.",
    guestLimit: "आज तुम्ही 3 जाहिराती पाठवल्या आहेत. उद्या पुन्हा प्रयत्न करा किंवा आमच्याशी संपर्क करा."
  },
  gu: {
    photoLbl: "ફોટો (મરજિયાત)", photoAdd: "ફોટો પાડો", photoChange: "ફરી પાડો", photoRemove: "ફોટો કાઢો", photoNote: "કેમેરાથી ફોટો પાડો અથવા ગેલેરીમાંથી પસંદ કરો. દેખાય તે પહેલાં અમે તેને તપાસીશું.", photoGallery: "ગેલેરીમાંથી",
    lostLink: "ફોન બદલ્યો અને જાહેરાતો દેખાતી નથી? અહીં દબાવો",
    codeLabel: "તમારો ફોન કોડ", codeNote: "આ કોડ અને તમારી જાહેરાતનું નામ અમને WhatsApp (9860046593) પર મોકલો. અમે તમારી જાહેરાતો આ ફોન પર લાવીશું.", priceHint: "કિંમત બદલવાથી તમારી જાહેરાત ફરી નવી દેખાશે, 3 દિવસમાં એક વાર.",
    phoneOnly: "તમારી જાહેરાતો આ જ ફોનમાં સેવ છે. પછી બદલવા માટે આ જ ફોન પર \"જાહેરાત મૂકો\" ખોલો. દરેક ફેરફાર અમે તપાસીને ચાલુ કરીશું.",
    btn: "જાહેરાત મૂકો", title: "તમારી જાહેરાત મૂકો", back: "પાછા",
    chooseHow: "તમે જાહેરાત કેવી રીતે મૂકવા માંગો છો?",
    google: "Google થી સાઇન ઇન કરો", googleNote: "પછીથી તમે તમારી જાહેરાત જાતે બદલી શકશો. પહેલી જાહેરાત મંજૂર થયા પછી નવી જાહેરાતો તરત ચાલુ થશે.",
    guest: "એકાઉન્ટ વગર મૂકો", guestNote: "Gmail ની જરૂર નથી. દરેક જાહેરાત અમે તપાસીને ચાલુ કરીશું. પછી આ જ ફોનથી બદલી શકો છો.",
    myAds: "મારી જાહેરાતો", newAd: "નવી જાહેરાત", signedAs: "સાઇન ઇન:", signOut: "સાઇન આઉટ",
    fName: "દુકાનનું નામ અથવા તમારું નામ *", fWhat: "તમે શું કરો છો કે વેચો છો (મરજિયાત, દા.ત. ટિફિન, જૂનું ટીવી)", fPhone: "તમારો મોબાઇલ નંબર *", fArea: "વિસ્તારનું નામ (મરજિયાત)",
    fLoc: "દુકાનનું લોકેશન *", useLoc: "મારું લોકેશન લો", locSet: "લોકેશન સેટ થયું", locFail: "લોકેશન મળ્યું નહીં. મંજૂરી આપો અને ફરી પ્રયત્ન કરો.",
    fPrice: "કિંમત * (દા.ત. ₹349 દરેક, શરૂઆત ₹500, કિંમત માટે કૉલ કરો)", fHead: "હેડલાઇન * (તમારી ઓફર વિશે એક લાઇન)",
    fKw: "શોધ શબ્દો (વૈકલ્પિક, દા.ત. ટિફિન)", fIcon: "આઇકન", preview: "પૂર્વાવલોકન", submit: "જાહેરાત મૂકો", save: "ફેરફાર સેવ કરો",
    missing: "કૃપા કરી ભરો: ", badWord: "આ જાહેરાતમાં મંજૂર ન હોય તેવા શબ્દો છે. કૃપા કરી બદલો.",
    sentPending: "આભાર! અમે તમારી જાહેરાત તપાસીને જલ્દી ચાલુ કરીશું.", sentLive: "તમારી જાહેરાત હવે ચાલુ છે.",
    saved: "સેવ થયું", limit: "તમે વધુમાં વધુ 3 જાહેરાતો રાખી શકો. નવી મૂકવા માટે એક કાઢો.",
    edit: "બદલો", pause: "રોકો", resume: "ચાલુ કરો", renew: "30 દિવસ વધારો", del: "કાઢો", delSure: "કાઢવા માટે ફરી દબાવો",
    st: { pending: "મંજૂરી બાકી", live: "ચાલુ", paused: "રોકેલી", rejected: "મંજૂર નથી", expired: "સમય પૂરો" },
    expires: d => `${d} એ પૂરી`, blocked: "તમારા એકાઉન્ટથી જાહેરાત મૂકી શકાતી નથી. કૃપા કરી અમારો સંપર્ક કરો.",
    contact: "મદદ અથવા ફરિયાદ: 9860046593 (કૉલ / WhatsApp) · abodedigitaltech@gmail.com",
    demo: "ડેમોમાં જાહેરાત મૂકવાનું બંધ છે.", signInFail: "સાઇન ઇન થયું નહીં. ફરી પ્રયત્ન કરો.", err: "સેવ થયું નહીં. ઇન્ટરનેટ તપાસો અને ફરી પ્રયત્ન કરો.",
    guestLimit: "આજે તમે 3 જાહેરાતો મોકલી છે. કાલે ફરી પ્રયત્ન કરો અથવા અમારો સંપર્ક કરો."
  }
};

// Words that block an ad from being posted (checked in the app; admin still reviews)
export const BLOCKED_WORDS = ["satta", "matka", "betting", "casino", "gambling", "lottery", "escort", "call girl", "sex", "adult", "porn", "drugs", "ganja", "charas", "weapon", "pistol", "instant loan", "loan app",
  "सट्टा", "मटका", "जुआ", "लॉटरी", "गांजा", "चरस", "सेक्स", "ड्रग्स", "જુગાર", "સટ્ટો"];
export function hasBlockedWord(text) {
  const t = String(text || "").toLowerCase();
  return BLOCKED_WORDS.some(w => t.includes(w));
}

// ---------- Services: suggestions for "What you do" + automatic icon ----------
// [icon, English, Hindi, Marathi, Gujarati, match words]
export const SERVICES = [
  ["ti-baby-bottle", "Baby sitting / baby care", "बच्चों की देखभाल", "बाळाची काळजी", "બાળકની સંભાળ", "baby babysit nanny aaya creche daycare day care playschool आया बच्चे बाळ બાળક"],
  ["ti-chef-hat", "Cook", "कुक / खाना बनाने वाली", "स्वयंपाकी", "રસોઈયા", "cook chef rasoi स्वयंपाक રસોઈ"],
  ["ti-spray", "Cleaning / maid", "सफ़ाई / कामवाली बाई", "साफसफाई / मोलकरीण", "સફાઈ / કામવાળી", "maid cleaning clean bai kaamwali safai सफ़ाई सफाई मोलकरीण કામવાળી"],
  ["ti-wash-machine", "Laundry / ironing", "कपड़े धुलाई / प्रेस", "लॉन्ड्री / इस्त्री", "લોન્ડ્રી / ઇસ્ત્રી", "laundry iron ironing press dhobi धोबी इस्त्री ઇસ્ત્રી"],
  ["ti-needle-thread", "Tailor", "दर्जी", "शिंपी", "દરજી", "tailor stitch silai blouse fall pico सिलाई दर्जी शिंपी દરજી"],
  ["ti-tools-kitchen-2", "Tiffin service", "टिफ़िन सेवा", "डबा सेवा", "ટિફિન સેવા", "tiffin dabba meal khana food snacks टिफ़िन टिफिन डबा खाना जेवण ટિફિન ભોજન"],
  ["ti-cake", "Home bakery / cakes", "होम बेकरी / केक", "होम बेकरी / केक", "હોમ બેકરી / કેક", "cake bakery biscuit sweets mithai केक मिठाई કેક"],
  ["ti-apple", "Fruits & vegetables", "फल और सब्ज़ी", "फळे आणि भाजी", "ફળ અને શાક", "fruit vegetable sabzi sabji mango hapus फल सब्ज़ी सब्जी भाजी आंबा आम ફળ શાક"],
  ["ti-shopping-cart", "Grocery store", "किराना", "किराणा", "કરિયાણું", "grocery kirana ration किराना किराणा કરિયાણું"],
  ["ti-shirt", "Clothes / boutique", "कपड़े / बुटीक", "कपडे / बुटीक", "કપડાં / બુટિક", "clothes kurti saree dress boutique garment कपड़े कुर्ती साड़ी कपडे साडी કપડાં"],
  ["ti-brush", "Beauty parlour / mehendi", "ब्यूटी पार्लर / मेहंदी", "ब्युटी पार्लर / मेहंदी", "બ્યુટી પાર્લર / મહેંદી", "beauty parlour parlor mehendi mehndi makeup bridal मेहंदी पार्लर મહેંદી"],
  ["ti-scissors", "Salon / barber", "सैलून / नाई", "सलून / न्हावी", "સલૂન / વાળંદ", "salon barber haircut nai नाई न्हावी વાળંદ"],
  ["ti-bolt", "Electrician", "इलेक्ट्रीशियन", "इलेक्ट्रिशियन", "ઇલેક્ટ્રિશિયન", "electric electrician wiring inverter बिजली वायरिंग वीज"],
  ["ti-droplet", "Plumber / RO", "प्लंबर / RO", "प्लंबर / RO", "પ્લમ્બર / RO", "plumber plumbing ro purifier tap pipe नल प्लंबर પ્લમ્બર"],
  ["ti-air-conditioning", "AC / fridge repair", "AC / फ्रिज रिपेयर", "AC / फ्रिज दुरुस्ती", "AC / ફ્રિજ રિપેર", "ac a.c. cooling fridge refrigerator"],
  ["ti-device-mobile", "Mobile repair / shop", "मोबाइल रिपेयर / दुकान", "मोबाइल दुरुस्ती / दुकान", "મોબાઇલ રિપેર / દુકાન", "mobile phone recharge मोबाइल મોબાઇલ"],
  ["ti-device-laptop", "Computer / laptop", "कंप्यूटर / लैपटॉप", "संगणक / लॅपटॉप", "કમ્પ્યુટર / લેપટોપ", "computer laptop printer cyber कंप्यूटर"],
  ["ti-school", "Tuition / classes", "ट्यूशन / क्लास", "शिकवणी / क्लास", "ટ્યુશન / ક્લાસ", "tuition class classes coaching teacher ट्यूशन क्लास शिकवणी ટ્યુશન"],
  ["ti-yoga", "Yoga", "योग", "योग", "યોગ", "yoga meditation योग યોગ"],
  ["ti-barbell", "Gym / fitness", "जिम / फिटनेस", "जिम / फिटनेस", "જીમ / ફિટનેસ", "gym fitness zumba जिम જીમ"],
  ["ti-car", "Driver / car", "ड्राइवर / कार", "ड्रायव्हर / कार", "ડ્રાઇવર / કાર", "driver car taxi cab chauffeur ड्राइवर ड्रायव्हर ડ્રાઇવર"],
  ["ti-truck", "Transport / tempo", "ट्रांसपोर्ट / टेम्पो", "वाहतूक / टेम्पो", "ટ્રાન્સપોર્ટ / ટેમ્પો", "tempo transport shifting packers movers टेम्पो ટેમ્પો"],
  ["ti-home", "Property / rent", "प्रॉपर्टी / किराया", "मालमत्ता / भाडे", "પ્રોપર્ટી / ભાડું", "rent flat room property kiraya broker किराया भाडे ભાડું"],
  ["ti-paint", "Painter", "पेंटर", "पेंटर", "પેઇન્ટર", "painter painting paint पेंटर रंग"],
  ["ti-hammer", "Carpenter", "बढ़ई", "सुतार", "સુથાર", "carpenter furniture wood बढ़ई सुतार સુથાર"],
  ["ti-stethoscope", "Clinic", "क्लिनिक", "दवाखाना", "ક્લિનિક", "clinic hospital dispensary दवाखाना ક્લિનિક"],
  ["ti-first-aid-kit", "Doctor / nurse", "डॉक्टर / नर्स", "डॉक्टर / नर्स", "ડૉક્ટર / નર્સ", "doctor nurse physio डॉक्टर ડૉક્ટર"],
  ["ti-paw", "Pets", "पालतू जानवर", "पाळीव प्राणी", "પાલતુ પ્રાણી", "pet dog cat कुत्ता"],
  ["ti-camera", "Photographer", "फ़ोटोग्राफ़र", "फोटोग्राफर", "ફોટોગ્રાફર", "photo photographer video फोटो ફોટો"],
  ["ti-confetti", "Event / decoration", "इवेंट / सजावट", "कार्यक्रम / सजावट", "ઇવેન્ટ / ડેકોરેશન", "event decoration party wedding catering सजावट डेकोरेशन"],
  ["ti-truck-delivery", "Delivery", "डिलीवरी", "डिलिव्हरी", "ડિલિવરી", "delivery courier डिलीवरी"],
  ["ti-tool", "Repair work", "रिपेयर का काम", "दुरुस्तीचे काम", "રિપેરનું કામ", "repair मरम्मत दुरुस्ती"]
];
const SV_IX = { en: 1, hi: 2, mr: 3, gu: 4 };
export function serviceSuggestions(lang) {
  const ix = SV_IX[lang] || 1;
  const seen = new Set(), out = [];
  for (const s of SERVICES) for (const v of [s[ix], s[1]]) if (!seen.has(v)) { seen.add(v); out.push(v); }
  return out;
}
// Picks an icon from what the seller wrote; general shop icon if nothing matches
// the "what you do" words decide first; the headline and name are used only if they find nothing
export function autoIcon(...texts) {
  for (let i = 1; i <= texts.length; i++) { const ic = iconFor(texts.slice(0, i)); if (ic) return ic; }
  return "ti-building-store";
}
function iconFor(texts) {
  const t = " " + texts.filter(Boolean).join(" ").toLowerCase() + " ";
  for (const s of SERVICES) {
    const words = [s[1], s[2], s[3], s[4]].map(x => x.toLowerCase()).concat(s[5].toLowerCase().split(/\s+/));
    if (words.some(w => {
      if (!w || w.length < 2) return false;
      if (/^[a-z0-9 .\/&-]+$/.test(w)) return new RegExp("(^|[^a-z])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + (w.length <= 3 ? "(?![a-z])" : ""), "i").test(t); // English: match word starts only
      return t.includes(w);
    })) return s[0];
  }
  return null;
}
