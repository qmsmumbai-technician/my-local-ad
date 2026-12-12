// My Local AD - photo frame tool: the seller moves, zooms and rotates the photo inside a 4:3 frame.
// Only the framed part is saved, as an 800 x 600 JPEG (about 40-80 KB).
const OUT_W = 800, OUT_H = 600, MAX_BYTES = 190000;

const L = {
  en: { title: "Adjust your photo", hint: "Drag to move · pinch or slider to zoom", rotate: "Rotate", use: "Use this photo", cancel: "Cancel", bad: "This photo could not be opened. Try another one." },
  hi: { title: "अपनी फ़ोटो ठीक करें", hint: "खिसकाने के लिए खींचें · ज़ूम के लिए दो उंगलियाँ या स्लाइडर", rotate: "घुमाएँ", use: "यह फ़ोटो लगाएँ", cancel: "रद्द करें", bad: "यह फ़ोटो नहीं खुली। दूसरी फ़ोटो चुनें।" },
  mr: { title: "तुमचा फोटो जुळवा", hint: "हलवण्यासाठी ओढा · झूमसाठी दोन बोटे किंवा स्लायडर", rotate: "फिरवा", use: "हा फोटो वापरा", cancel: "रद्द करा", bad: "हा फोटो उघडला नाही. दुसरा फोटो निवडा." },
  gu: { title: "તમારો ફોટો ગોઠવો", hint: "ખસેડવા માટે ખેંચો · ઝૂમ માટે બે આંગળી અથવા સ્લાઇડર", rotate: "ફેરવો", use: "આ ફોટો વાપરો", cancel: "રદ કરો", bad: "આ ફોટો ખૂલ્યો નહીં. બીજો ફોટો પસંદ કરો." }
};

// Opens the phone's photo picker, then the frame tool. Resolves with a JPEG data URL, or null if cancelled.
// camera: true opens the phone camera straight away (sellers photograph the real product)
export function pickPhoto(lang = "en", opts = {}) {
  return new Promise(resolve => {
    const inp = document.createElement("input");
    inp.type = "file"; inp.accept = "image/*";
    if (opts.camera) inp.setAttribute("capture", "environment");
    inp.onchange = () => { const f = inp.files && inp.files[0]; if (!f) return resolve(null); openFrame(f, lang).then(resolve); };
    inp.click();
  });
}

function openFrame(file, lang) {
  const t = L[lang] || L.en;
  return new Promise(resolve => {
    const ov = document.createElement("div");
    ov.style.cssText = "position:fixed;inset:0;z-index:60;background:rgba(20,10,0,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;font-family:inherit";
    ov.innerHTML = `
      <div style="width:100%;max-width:520px;color:#fff">
        <div style="font-size:17px;font-weight:700;margin-bottom:10px">${t.title}</div>
        <div class="pf-frame" style="position:relative;width:100%;aspect-ratio:4/3;border-radius:12px;overflow:hidden;background:#333;touch-action:none;outline:2px solid #F28C28">
          <img class="pf-img" alt="" style="position:absolute;left:0;top:0;transform-origin:0 0;max-width:none;user-select:none;-webkit-user-drag:none;display:none">
        </div>
        <div style="font-size:12.5px;opacity:.85;text-align:center;margin:8px 0">${t.hint}</div>
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
          <i class="ti ti-zoom-out" aria-hidden="true"></i><input class="pf-zoom" type="range" min="100" max="400" value="100" step="1" style="flex:1" aria-label="Zoom"><i class="ti ti-zoom-in" aria-hidden="true"></i>
        </div>
        <div class="pf-err" style="color:#FFB4A0;font-size:13px;min-height:16px;margin-bottom:6px"></div>
        <div style="display:flex;gap:8px">
          <button class="pf-cancel" style="flex:1;font:inherit;font-size:15px;padding:11px 0;border-radius:10px;border:1px solid #fff;background:transparent;color:#fff">${t.cancel}</button>
          <button class="pf-rot" style="flex:1;font:inherit;font-size:15px;padding:11px 0;border-radius:10px;border:1px solid #fff;background:transparent;color:#fff"><i class="ti ti-rotate-clockwise" aria-hidden="true"></i> ${t.rotate}</button>
          <button class="pf-ok" style="flex:1.4;font:inherit;font-size:15px;font-weight:700;padding:11px 0;border-radius:10px;border:0;background:#C2410C;color:#fff"><i class="ti ti-check" aria-hidden="true"></i> ${t.use}</button>
        </div>
      </div>`;
    document.body.appendChild(ov);
    const q = s => ov.querySelector(s), fr = q(".pf-frame"), pic = q(".pf-img"), zm = q(".pf-zoom");
    let src = null, rot = 0, base = 1, z = 1, x = 0, y = 0;
    const pts = new Map(); let gesture = null;

    const dims = () => (rot % 180 ? { w: src.height, h: src.width } : { w: src.width, h: src.height });
    const clamp = () => { const F = fr.clientWidth, H = fr.clientHeight, d = dims(), s = base * z; x = Math.min(0, Math.max(F - d.w * s, x)); y = Math.min(0, Math.max(H - d.h * s, y)); };
    const rotTx = () => rot === 90 ? ` translate(${src.height}px,0) rotate(90deg)` : rot === 180 ? ` translate(${src.width}px,${src.height}px) rotate(180deg)` : rot === 270 ? ` translate(0,${src.width}px) rotate(270deg)` : "";
    const draw = () => { clamp(); pic.style.width = src.width + "px"; pic.style.height = src.height + "px"; pic.style.transform = `translate(${x}px,${y}px) scale(${base * z})` + rotTx(); };
    const fit = () => { const F = fr.clientWidth, H = fr.clientHeight, d = dims(); base = Math.max(F / d.w, H / d.h); z = 1; zm.value = 100; x = (F - d.w * base) / 2; y = (H - d.h * base) / 2; draw(); };
    const zoomTo = (nz, cx, cy) => { nz = Math.max(1, Math.min(4, nz)); const old = base * z; z = nz; const s = base * z; x = cx - (cx - x) * s / old; y = cy - (cy - y) * s / old; zm.value = Math.round(z * 100); draw(); };

    const url = URL.createObjectURL(file), im = new Image();
    im.onload = () => { src = im; pic.src = url; pic.style.display = "block"; fit(); };
    im.onerror = () => { q(".pf-err").textContent = t.bad; };
    im.src = url;

    zm.oninput = () => { if (src) zoomTo(zm.value / 100, fr.clientWidth / 2, fr.clientHeight / 2); };
    fr.addEventListener("pointerdown", e => { if (!src) return; fr.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); gesture = null; });
    fr.addEventListener("pointermove", e => {
      if (!src || !pts.has(e.pointerId)) return;
      const prev = pts.get(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 1) { x += e.clientX - prev.x; y += e.clientY - prev.y; draw(); return; }
      const [a, b] = [...pts.values()], r = fr.getBoundingClientRect();
      const dist = Math.hypot(a.x - b.x, a.y - b.y), cx = (a.x + b.x) / 2 - r.left, cy = (a.y + b.y) / 2 - r.top;
      if (!gesture) gesture = { dist, z, cx, cy };
      x += cx - gesture.cx; y += cy - gesture.cy; gesture.cx = cx; gesture.cy = cy;
      zoomTo(gesture.z * dist / gesture.dist, cx, cy);
    });
    const up = e => { pts.delete(e.pointerId); gesture = null; };
    fr.addEventListener("pointerup", up); fr.addEventListener("pointercancel", up);

    const close = v => { ov.remove(); URL.revokeObjectURL(url); resolve(v); };
    q(".pf-cancel").onclick = () => close(null);
    q(".pf-rot").onclick = () => { if (src) { rot = (rot + 90) % 360; fit(); } };
    q(".pf-ok").onclick = () => {
      if (!src) return;
      const k = OUT_W / fr.clientWidth, s = base * z, c = document.createElement("canvas");
      c.width = OUT_W; c.height = OUT_H;
      const g = c.getContext("2d");
      g.fillStyle = "#fff"; g.fillRect(0, 0, OUT_W, OUT_H);
      g.setTransform(s * k, 0, 0, s * k, x * k, y * k);
      if (rot === 90) { g.translate(src.height, 0); g.rotate(Math.PI / 2); }
      if (rot === 180) { g.translate(src.width, src.height); g.rotate(Math.PI); }
      if (rot === 270) { g.translate(0, src.width); g.rotate(-Math.PI / 2); }
      g.drawImage(src, 0, 0);
      let qv = 0.65, data = c.toDataURL("image/jpeg", qv);
      while (data.length > MAX_BYTES && qv > 0.3) { qv -= 0.1; data = c.toDataURL("image/jpeg", qv); }
      close(data);
    };
  });
}
