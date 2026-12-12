// My Local AD - "Post your ad" screen (sellers post themselves)
import { pickPhoto } from "./photo.js";
import { PT, T, WHERE, WHERE_Q, esc, cardHtml, hasBlockedWord, toMillis, autoIcon, round3 } from "./shared.js";

let C = null;          // context from index.html: { app, db, fs, lang, toast, isDemo, onClose }
let A = null;          // firebase-auth module
let auth = null, user = null, sellerInfo = null, myAds = [];
let goForm = false, loadErr = "";     // after a guest's first sign-in, open the form straight away
const isAnon = () => !!(user && user.isAnonymous);
let mode = "choose";   // choose | list | form | guest
let editing = null;    // ad being edited (signed-in sellers)
let loc = null;        // {lat,lng}
let photoNew = null, photoOld = null, photoRemove = false; // data URLs; a new photo always waits for approval
function resetPhoto() { photoNew = null; photoOld = null; photoRemove = false; }
const $ = id => document.getElementById(id);
const P = () => PT[C.lang] || PT.en;
const DAY = 864e5;

const box = () => $("post");

export async function openPost(ctx) {
  C = ctx;
  box().style.display = "flex";
  if (C.isDemo || !C.db) { shell(`<div class="pmsg">${esc(P().demo)}</div>`); return; }
  if (!A) {
    A = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js");
    auth = A.getAuth(C.app);
    A.getRedirectResult(auth).catch(() => {});
    A.onAuthStateChanged(auth, async u => {
      // an old admin login left in the app's slot is not a seller: clear it
      if (u && !u.isAnonymous && (u.providerData || []).length && u.providerData.every(p => p.providerId === "password")) { await A.signOut(auth); return; }
      user = u || null;
      if (box().style.display === "none") return;
      if (user) { registerCode(); saveProfile(); await loadMine(); mode = goForm && !myAds.length ? "form" : (isAnon() && !myAds.length ? "choose" : "list"); goForm = false; }
      else mode = "choose";
      draw();
    });
  } else {
    if (user) { await loadMine(); mode = isAnon() && !myAds.length ? "choose" : "list"; } else mode = "choose";
    draw();
  }
}
export function closePost() { box().style.display = "none"; editing = null; loc = null; }

function shell(inner) {
  const p = P();
  box().innerHTML = `<div class="dtop"><div class="row"><button class="ibtn" id="pBack" aria-label="${esc(p.back)}"><i class="ti ti-arrow-left"></i></button>
    <div style="font-size:18px;font-weight:700">${esc(p.title)}</div></div></div>
    <div class="dbody">${inner}<div class="hint2">${esc(p.contact)}</div></div>`;
  $("pBack").onclick = () => {
    if (mode === "form" && user) { mode = "list"; editing = null; draw(); }
    else { closePost(); C.onClose && C.onClose(); }
  };
}

function draw() {
  const p = P();
  if (mode === "choose") {
    shell(`<div class="ph3">${esc(p.chooseHow)}</div>
      <button class="choice" id="cGoogle"><i class="ti ti-brand-google" aria-hidden="true"></i><span><b>${esc(p.google)}</b><small>${esc(p.googleNote)}</small></span></button>
      <button class="choice" id="cGuest"><i class="ti ti-user" aria-hidden="true"></i><span><b>${esc(p.guest)}</b><small>${esc(p.guestNote)}</small></span></button>
      <div class="perr" id="pErr"></div>`);
    $("cGoogle").onclick = signIn;
    $("cGuest").onclick = async () => {
      editing = null; loc = null;
      if (isAnon()) { mode = "form"; draw(); return; } // already has a no-login account (e.g. made when reporting an ad)
      goForm = true;
      try { await A.signInAnonymously(auth); } catch (e) { goForm = false; const el = $("pErr"); if (el) el.textContent = P().signInFail; }
    };
    return;
  }
  if (mode === "list") {
    if (sellerInfo && sellerInfo.blocked) { shell(`<div class="pmsg">${esc(p.blocked)}</div>${signedLine()}`); bindSignOut(); return; }
    const now = Date.now();
    const items = myAds.map(a => {
      const exp = toMillis(a.expiresAt), expired = exp && exp < now;
      const st = expired ? "expired" : a.status;
      const endTxt = exp ? p.expires(new Date(exp).toLocaleDateString("en-IN")) : "";
      return `<div class="mine"><div class="row" style="margin-bottom:6px"><span class="pill2 s2-${esc(st)}">${esc(p.st[st] || st)}</span><span class="hint2" style="margin:0 0 0 auto">${esc(endTxt)}</span></div>
        ${cardHtml(a, null, T[C.lang])}
        <div class="macts"><button class="sb" data-m="edit" data-id="${esc(a.id)}">${esc(p.edit)}</button>
        ${st === "live" ? `<button class="sb" data-m="pause" data-id="${esc(a.id)}">${esc(p.pause)}</button>` : ""}
        ${st === "paused" && trusted() ? `<button class="sb" data-m="resume" data-id="${esc(a.id)}">${esc(p.resume)}</button>` : ""}
        ${exp && exp - now < 7 * DAY ? `<button class="sb" data-m="renew" data-id="${esc(a.id)}">${esc(p.renew)}</button>` : ""}
        <button class="sb" data-m="del" data-id="${esc(a.id)}">${esc(p.del)}</button></div></div>`;
    }).join("");
    shell(`${signedLine()}<div class="row" style="margin:14px 0 8px"><div class="ph3" style="margin:0">${esc(p.myAds)} (${myAds.length}/3)</div>
      <button class="b bc" id="pNew" style="margin-left:auto"><i class="ti ti-plus" aria-hidden="true"></i> ${esc(p.newAd)}</button></div>
      <div class="perr" id="pErr">${esc(loadErr)}</div>${items}${isAnon() ? `<div id="pLost" style="margin-top:14px">${showCode ? codeBox() : `<button class="sb" id="pLostB" style="border:none;background:none;padding:0;text-decoration:underline;color:#8A4B12">${esc(p.lostLink)}</button>`}</div>` : ""}`);
    bindSignOut();
    if ($("pLostB")) $("pLostB").onclick = () => { showCode = true; $("pLost").innerHTML = codeBox(); };
    $("pNew").onclick = () => { if (myAds.length >= 3) { $("pErr").textContent = p.limit; return; } editing = null; loc = null; resetPhoto(); mode = "form"; draw(); };
    box().querySelectorAll("[data-m]").forEach(b => b.onclick = () => mineAction(b));
    return;
  }
  // form (signed-in) or guest form
  const a = editing || {};
  if (editing && !loc && typeof a.lat === "number") loc = { lat: a.lat, lng: a.lng };
  shell(`${user ? signedLine() : `<div class="hint2" style="margin-top:0">${esc(p.guestNote)}</div>`}
    <label class="pl">${esc(p.fName)}</label><input class="pi" id="f-name" maxlength="60" value="${esc(a.name || "")}">
    <label class="pl">${esc(p.fWhat)}</label><input class="pi" id="f-what" maxlength="60" value="${esc(a.what || "")}">
    <label class="pl">${esc(p.photoLbl)}</label><div id="phBox"></div>
    <label class="pl">${esc(p.fPhone)}</label><input class="pi" id="f-phone" inputmode="numeric" maxlength="10" value="${esc(a.phone || "")}">
    <label class="pl">${esc(p.fArea)}</label><input class="pi" id="f-area" maxlength="40" value="${esc(a.area || "")}">
    <label class="pl">${esc(p.fLoc)}</label><button class="b bw" id="f-loc" type="button" style="width:100%;padding:10px 0"><i class="ti ti-current-location" aria-hidden="true"></i> ${esc(p.useLoc)}</button>
    <div class="hint2" id="locHint" style="margin-top:4px">${loc ? esc(p.locSet) + ` ✓` : ""}</div>
    <label class="pl">${esc(p.fPrice)}</label><input class="pi" id="f-price" maxlength="50" value="${esc(a.priceText || "")}">${editing ? `<div class="hint2" style="margin-top:2px">${esc(p.priceHint)}</div>` : ""}
    <label class="pl">${esc(p.fHead)}</label><input class="pi" id="f-head" maxlength="120" value="${esc(a.headline || "")}">
    <label class="pl">${esc(WHERE_Q[C.lang] || WHERE_Q.en)}</label><select class="pi" id="f-where"><option value="">—</option>${Object.entries(WHERE).map(([k, w]) => `<option value="${k}" ${k === a.where ? "selected" : ""}>${esc(w[C.lang] || w.en)}</option>`).join("")}</select>
    <div class="ph3" style="margin-top:16px">${esc(p.preview)}</div><div id="pPrev"></div>
    <div class="perr" id="pErr"></div>
    <button class="b bc" id="pSubmit" style="width:100%;padding:13px 0;font-size:16px;margin-top:8px">${esc(editing ? p.save : p.submit)}</button>`);
  if (user) bindSignOut();
  const prev = () => {
    const d = readForm();
    $("pPrev").innerHTML = cardHtml({ ...d, id: "pv", hasPhoto: !!(photoNew || (photoOld && !photoRemove)), name: d.name || "…", headline: d.headline || "…", priceText: d.priceText || "…", area: d.area }, null, T[C.lang]);
  };
  box().querySelectorAll(".pi").forEach(el => el.addEventListener("input", prev));
  $("f-where").addEventListener("change", prev);
  $("f-loc").onclick = () => {
    $("locHint").textContent = "…";
    if (!navigator.geolocation) { $("locHint").textContent = p.locFail; return; }
    navigator.geolocation.getCurrentPosition(pos => { loc = { lat: round3(pos.coords.latitude), lng: round3(pos.coords.longitude) }; $("locHint").textContent = p.locSet + " ✓"; },
      () => { $("locHint").textContent = p.locFail; }, { enableHighAccuracy: true, timeout: 15000 });
  };
  $("pSubmit").onclick = submit;
  drawPhotoBox();
  prev();
}
function drawPhotoBox() {
  const p = P(), box2 = $("phBox"); if (!box2) return;
  const shown = photoNew || (photoRemove ? null : photoOld);
  box2.innerHTML = `${shown ? `<img src="${shown}" alt="" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;display:block;margin-bottom:6px">` : ""}
    <div class="row" style="gap:6px"><button class="b bw" id="phPick" type="button" style="flex:1;padding:9px 0"><i class="ti ti-camera" aria-hidden="true" style="font-size:18px"></i> ${esc(shown ? p.photoChange : p.photoAdd)}</button>
    <button class="b bw" id="phGal" type="button" style="flex:1;padding:9px 0"><i class="ti ti-photo" aria-hidden="true" style="font-size:18px"></i> ${esc(p.photoGallery)}</button></div>
    ${shown ? `<button class="b bw" id="phDel" type="button" style="width:100%;padding:8px 0;margin-top:6px"><i class="ti ti-trash" aria-hidden="true"></i> ${esc(p.photoRemove)}</button>` : ""}
    <div class="hint2" style="margin-top:4px">${esc(p.photoNote)}</div>`;
  const use = d => { if (d) { photoNew = d; photoRemove = false; drawPhotoBox(); $("f-name").dispatchEvent(new Event("input")); } };
  $("phPick").onclick = async () => use(await pickPhoto(C.lang, { camera: true }));
  $("phGal").onclick = async () => use(await pickPhoto(C.lang));
  if ($("phDel")) $("phDel").onclick = () => { photoNew = null; photoRemove = true; drawPhotoBox(); $("f-name").dispatchEvent(new Event("input")); };
}

function signedLine() {
  const p = P();
  if (isAnon()) return `<div class="hint2" style="margin-top:0"><i class="ti ti-device-mobile" aria-hidden="true"></i> ${esc(p.phoneOnly)}</div>
`;
  return `<div class="row hint2" style="margin-top:0"><span>${esc(p.signedAs)} ${esc(user ? user.email : "")}</span><button class="sb" id="pOut" style="margin-left:auto">${esc(p.signOut)}</button></div>`;
}
function bindSignOut() { const b = $("pOut"); if (b) b.onclick = async () => { await A.signOut(auth); user = null; mode = "choose"; draw(); }; }
// short code for moving a phone account's ads to a new phone (admin looks it up)
let showCode = false;
const codeBox = () => `<div class="hint2" style="background:#fff;border:1px dashed #E0A060;border-radius:10px;padding:8px 10px;margin:0">${esc(P().codeLabel)}: <b style="font-family:monospace;font-size:20px;letter-spacing:2px;user-select:all">${esc(phoneCode())}</b><br>${esc(P().codeNote)}</div>`;
const phoneCode = () => user ? user.uid.slice(0, 8) : "";
async function registerCode() {
  if (!isAnon() || !C.db) return;
  const k = "mla-code-" + user.uid;
  try { if (localStorage.getItem(k)) return; } catch (e) {}
  try {
    await C.fs.setDoc(C.fs.doc(C.db, "phoneCodes", phoneCode()), { uid: user.uid, createdAt: C.fs.serverTimestamp() });
    try { localStorage.setItem(k, "1"); } catch (e) {}
  } catch (e) { if (e.code === "permission-denied") try { localStorage.setItem(k, "1"); } catch (e2) {} }
}
// a Google seller's email is kept in a private record that only he and the admin can read
async function saveProfile() {
  if (!user || isAnon() || !user.email || !C.db) return;
  try { await C.fs.setDoc(C.fs.doc(C.db, "profiles", user.uid), { email: user.email, updatedAt: C.fs.serverTimestamp() }); } catch (e) { console.warn(e); }
}
// tells customers' phones to drop an ad that is no longer live
async function markGone(id) {
  try { await C.fs.setDoc(C.fs.doc(C.db, "gone", id), { at: C.fs.serverTimestamp() }); } catch (e) { console.warn("gone", e); }
}
const trusted = () => !isAnon() && !!(sellerInfo && sellerInfo.trusted && !sellerInfo.blocked);

async function signIn() {
  const prov = new A.GoogleAuthProvider();
  prov.setCustomParameters({ prompt: "select_account" });
  try { await A.signInWithPopup(auth, prov); }
  catch (e) {
    if (["auth/popup-blocked", "auth/operation-not-supported-in-this-environment", "auth/cancelled-popup-request"].includes(e.code)) {
      try { await A.signInWithRedirect(auth, prov); return; } catch {}
    }
    if (e.code !== "auth/popup-closed-by-user") { const el = $("pErr"); if (el) el.textContent = P().signInFail; }
  }
}

async function loadMine() {
  const { fs, db } = C;
  try {
    const s = await fs.getDoc(fs.doc(db, "sellers", user.uid));
    sellerInfo = s.exists() ? s.data() : null;
  } catch { sellerInfo = null; }
  try {
    const snap = await fs.getDocs(fs.query(fs.collection(db, "ads"), fs.where("ownerUid", "==", user.uid)));
    myAds = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((x, y) => x.id.localeCompare(y.id));
    loadErr = "";
  } catch (e) { console.warn(e); myAds = []; loadErr = (P().err) + " (" + (e.code || "list") + ")"; }
}

function readForm() {
  const v = id => ($(id) ? $(id).value.trim() : "");
  return { name: v("f-name"), what: v("f-what"), phone: v("f-phone").replace(/\D/g, "").slice(-10), area: v("f-area"),
    priceText: v("f-price"), headline: v("f-head"), keywords: editing ? (editing.keywords || "") : "", icon: autoIcon(v("f-what"), v("f-head"), v("f-name")), where: $("f-where") ? $("f-where").value : "" };
}

async function submit() {
  const p = P(), d = readForm(), err = $("pErr");
  const miss = [];
  if (!d.name) miss.push(p.fName.replace(" *", ""));
  if (!/^\d{10}$/.test(d.phone)) miss.push(p.fPhone.replace(" *", ""));
  if (!loc) miss.push(p.fLoc.replace(" *", ""));
  if (!d.priceText) miss.push(p.fPrice.split(" *")[0]);
  if (!d.headline) miss.push(p.fHead.split(" *")[0]);
  if (miss.length) { err.textContent = p.missing + miss.join(", "); return; }
  if (hasBlockedWord([d.name, d.what, d.headline, d.priceText].join(" "))) { err.textContent = p.badWord; return; }
  const { fs, db } = C;
  const btn = $("pSubmit"); btn.disabled = true;
  const content = { ...d, lat: round3(loc.lat), lng: round3(loc.lng), lang: C.lang };
  try {
    if (editing) {
      // trusted sellers stay live, unless they change the phone number or name (bait and switch check)
      const keepLive = editing.status === "live" && trusted() && content.phone === editing.phone && content.name === editing.name;
      const photoChanged = !!photoNew, photoGone = !photoNew && photoRemove && !!editing.hasPhoto;
      const status = photoChanged ? "pending" : editing.status === "paused" ? "paused" : keepLive ? "live" : "pending"; // a new photo always waits for approval
      // any price change counts as new, but the badge comes back at most once every 3 days
      const lastDrop = toMillis(editing.dropAt), canBadge = !lastDrop || Date.now() - lastDrop > 3 * DAY;
      const extra = canBadge && (editing.priceText || "").trim() !== content.priceText.trim() ? { dropAt: fs.serverTimestamp(), prevPrice: editing.priceText || "" } : {};
      const upd = { ...content, ...extra, status, updatedAt: fs.serverTimestamp() };
      if (photoChanged) { upd.hasPhoto = true; upd.photoAt = fs.serverTimestamp(); }
      if (photoGone) upd.hasPhoto = false;
      if (photoChanged) {
        const batch = fs.writeBatch(db);
        batch.update(fs.doc(db, "ads", editing.id), upd);
        batch.set(fs.doc(db, "adPhotos", editing.id), { data: photoNew, at: fs.serverTimestamp() });
        await batch.commit();
      } else {
        await fs.updateDoc(fs.doc(db, "ads", editing.id), upd);
        if (photoGone) try { await fs.deleteDoc(fs.doc(db, "adPhotos", editing.id)); } catch (e) { console.warn(e); }
      }
      if (editing.status === "live" && status !== "live") await markGone(editing.id);
      C.toast(status === "live" ? p.saved : p.sentPending);
    } else {
      const used = new Set(myAds.map(a => a.id));
      const slot = [1, 2, 3].map(i => `${user.uid}_${i}`).find(id => !used.has(id));
      if (!slot || myAds.length >= 3) { err.textContent = p.limit; btn.disabled = false; return; }
      const status = trusted() && !photoNew ? "live" : "pending"; // an ad with a photo always waits for approval
      const adDoc = { ...content, status, ownerUid: user.uid, ...(isAnon() ? { guest: true } : {}), plan: "Free", repeats: 1, verified: false, reportCount: 0,
        createdAt: fs.serverTimestamp(), updatedAt: fs.serverTimestamp(), expiresAt: fs.Timestamp.fromMillis(Date.now() + 30 * DAY) };
      if (photoNew) {
        adDoc.hasPhoto = true; adDoc.photoAt = fs.serverTimestamp();
        const batch = fs.writeBatch(db);
        batch.set(fs.doc(db, "ads", slot), adDoc);
        batch.set(fs.doc(db, "adPhotos", slot), { data: photoNew, at: fs.serverTimestamp() });
        await batch.commit();
      } else await fs.setDoc(fs.doc(db, "ads", slot), adDoc);
      C.toast(status === "live" ? p.sentLive : p.sentPending);
    }
    editing = null; loc = null; resetPhoto(); await loadMine(); mode = "list"; draw();
  } catch (e) { console.error(e); err.textContent = p.err; btn.disabled = false; }
}

function thanks(msg) {
  shell(`<div class="pmsg"><i class="ti ti-circle-check" style="font-size:44px;color:#3B6D11" aria-hidden="true"></i><div style="margin-top:8px">${esc(msg)}</div></div>
    <button class="b bw" id="pAgain" style="width:100%;padding:11px 0;margin-top:12px">${esc(P().newAd)}</button>`);
  $("pAgain").onclick = () => { loc = null; mode = "guest"; draw(); };
}

async function mineAction(b) {
  const p = P(), id = b.dataset.id, a = myAds.find(x => x.id === id), { fs, db } = C;
  if (!a) return;
  try {
    if (b.dataset.m === "edit") {
      editing = a; loc = null; resetPhoto(); mode = "form"; draw();
      if (a.hasPhoto) try { const ph = await fs.getDoc(fs.doc(db, "adPhotos", a.id)); if (ph.exists() && editing === a) { photoOld = ph.data().data || null; drawPhotoBox(); } } catch (e) { console.warn(e); }
      return;
    }
    if (b.dataset.m === "pause") { await fs.updateDoc(fs.doc(db, "ads", id), { status: "paused", updatedAt: fs.serverTimestamp() }); await markGone(id); }
    if (b.dataset.m === "resume") await fs.updateDoc(fs.doc(db, "ads", id), { status: "live", updatedAt: fs.serverTimestamp() });
    if (b.dataset.m === "renew") {
      const st = a.status === "live" && !trusted() ? "pending" : a.status;
      await fs.updateDoc(fs.doc(db, "ads", id), { expiresAt: fs.Timestamp.fromMillis(Date.now() + 30 * DAY), status: st === "rejected" ? "pending" : st, updatedAt: fs.serverTimestamp() });
      if (a.status === "live" && st !== "live") await markGone(id);
    }
    if (b.dataset.m === "del") {
      if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = p.delSure; setTimeout(() => { b.dataset.sure = ""; b.textContent = p.del; }, 4000); return; }
      if (a.status === "live") await markGone(id); // before deleting: the rule checks the owner on the ad
      if (a.hasPhoto) try { await fs.deleteDoc(fs.doc(db, "adPhotos", id)); } catch (e) { console.warn(e); }
      await fs.deleteDoc(fs.doc(db, "ads", id));
    }
    await loadMine(); draw();
  } catch (e) { console.error(e); const el = $("pErr"); if (el) el.textContent = p.err; }
}
