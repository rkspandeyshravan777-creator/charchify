(function(){
  const K = "charchify_app_v4";
  const $ = id => document.getElementById(id);
  const esc = v => String(v||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const DEF = () => ({
    posts: (window.CHARCHIFY_NEWS || []).slice(),
    saved: ["n1"], hist: [], rx: {}, cm: {},
    name: "पाठक", theme: "light", snd: true, fs: 1
  });
  let st;
  try {
    st = Object.assign(DEF(), JSON.parse(localStorage.getItem(K) || "{}"));
    if (!st.posts || !st.posts.length) st.posts = (window.CHARCHIFY_NEWS || []).slice();
  } catch(e) { st = DEF(); }
  let aCat = "TOP", aTag = "", qStr = "", sTab = "saved", ac = null;
  const sv = () => { try { localStorage.setItem(K, JSON.stringify(st)); } catch(e){} };
  const tst = m => {
    const t = $("toast"); if(!t) return;
    t.textContent = m; t.classList.remove("hid");
    clearTimeout(tst.t); tst.t = setTimeout(() => t.classList.add("hid"), 2000);
  };
  const beep = (f1, f2) => {
    if (!st.snd) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime;
      o.type = "triangle"; o.frequency.setValueAtTime(f1, n);
      o.frequency.exponentialRampToValueAtTime(f2, n + 0.14);
      g.gain.setValueAtTime(0.12, n); g.gain.exponentialRampToValueAtTime(0.001, n + 0.16);
      o.connect(g); g.connect(ac.destination); o.start(n); o.stop(n + 0.17);
    } catch(e){}
  };
  const applyPrefs = () => {
    document.body.setAttribute("data-theme", st.theme || "light");
    document.documentElement.style.setProperty("--fs", String(st.fs || 1));
    if ($("pnm")) $("pnm").textContent = st.name || "पाठक";
    if ($("uname")) $("uname").value = st.name || "पाठक";
    if ($("sndbtn")) $("sndbtn").textContent = st.snd ? "🔊 इमोजी आवाज़: चालू" : "🔇 इमोजी आवाज़: बंद";
    if ($("tk") && st.posts.length) $("tk").textContent = st.posts.slice(0,3).map(p => "● " + p.t).join("   |   ");
  };
  const rxOf = id => st.rx[id] || (st.rx[id] = { like: 0, heart: 0, clap: 0 });
  const renderFeed = () => {
    const f = $("feed"); if (!f) return;
    const q = qStr.trim().toLowerCase();
    const list = st.posts.filter(p =>
      (aCat === "TOP" || p.cat === aCat) &&
      (!aTag || (p.tags || []).includes(aTag)) &&
      (!q || (p.t + " " + p.s).toLowerCase().includes(q))
    );
    if (!list.length) { f.innerHTML = '<div class="pnl" style="text-align:center;color:var(--muted)">इस फ़िल्टर में कोई खबर नहीं मिली।</div>'; return; }
    f.innerHTML = list.map(p => {
      const r = rxOf(p.id), isS = st.saved.includes(p.id);
      const cmts = (st.cm[p.id] || []).slice(-3).map(c => `<div style="background:var(--soft);padding:6px 9px;border-radius:8px;margin-top:6px;font-size:.82rem"><b>${esc(c.u)}:</b> ${esc(c.x)}</div>`).join("");
      return `<article class="card">
        <div class="hero" data-a="read" data-id="${esc(p.id)}">
          <div class="ht"><span class="cb">${esc(p.cat)}</span><span class="tm">${esc(p.tm||"ताज़ा")}</span></div>
          <div class="hbt"><span style="font-size:.72rem;opacity:.9">${(p.tags||[]).map(esc).join(" ")}</span><span class="hem">${esc(p.e||"📰")}</span></div>
        </div>
        <div class="cbody">
          <h2 class="ct" data-a="read" data-id="${esc(p.id)}">${esc(p.t)}</h2>
          <p class="cs">${esc(p.s)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">
            <button class="cat" data-a="rx" data-k="like" data-id="${esc(p.id)}">👍 ${r.like}</button>
            <button class="cat" data-a="rx" data-k="heart" data-id="${esc(p.id)}">❤️ ${r.heart}</button>
            <button class="cat" data-a="rx" data-k="clap" data-id="${esc(p.id)}">👏 ${r.clap}</button>
            <button class="cat ${isS?"on":""}" data-a="save" data-id="${esc(p.id)}">${isS?"🔖 सेव्ड":"🔖 सेव"}</button>
            <button class="cat" data-a="read" data-id="${esc(p.id)}">पूरी खबर →</button>
          </div>
          <form data-cf="${esc(p.id)}" style="display:flex;gap:6px;margin-top:10px">
            <input placeholder="अपनी राय लिखें..." required style="flex:1;padding:8px 10px;border-radius:9px;border:1px solid var(--line);background:var(--soft);color:var(--ink)"/>
            <button class="hb" type="submit" style="background:var(--brand);color:#fff;border:none;padding:0 12px">भेजें</button>
          </form>${cmts}
        </div>
      </article>`;
    }).join("");
  };
  const renderSH = () => {
    const sp = st.saved.map(id => st.posts.find(p => p.id === id)).filter(Boolean);
    if ($("ssb")) $("ssb").textContent = "सेव (" + sp.length + ")";
    if ($("hsb")) $("hsb").textContent = "हिस्ट्री (" + st.hist.length + ")";
    if ($("slist")) $("slist").innerHTML = sp.length ? sp.map(p => `<div style="display:flex;justify-content:space-between;gap:8px;padding:9px;background:var(--soft);border-radius:10px;margin-bottom:8px"><span data-a="read" data-id="${esc(p.id)}" style="cursor:pointer;font-weight:700">${esc(p.t)}</span><button class="hb" data-a="unsave" data-id="${esc(p.id)}">हटाएं</button></div>`).join("") : '<p style="color:var(--muted)">अभी कोई खबर सेव नहीं है।</p>';
    const hi = st.hist.map(h => st.posts.find(p => p.id === h.id)).filter(Boolean);
    if ($("hlist")) $("hlist").innerHTML = hi.length ? hi.map(p => `<div data-a="read" data-id="${esc(p.id)}" style="padding:9px;background:var(--soft);border-radius:10px;margin-bottom:8px;cursor:pointer;font-weight:700">${esc(p.t)}</div>`).join("") : '<p style="color:var(--muted)">अभी कोई हिस्ट्री नहीं है।</p>';
  };
  const renderAdm = () => {
    if ($("alist")) $("alist").innerHTML = st.posts.map(p => `<div style="display:flex;justify-content:space-between;gap:8px;padding:9px;background:var(--soft);border-radius:10px;margin-bottom:8px"><span>${esc(p.t)}</span><button class="hb" data-a="del" data-id="${esc(p.id)}">डिलीट</button></div>`).join("");
  };
  const go = tab => {
    ["home","saved","admin","profile"].forEach(t => { if ($("v-"+t)) $("v-"+t).classList.toggle("hid", t !== tab); });
    document.querySelectorAll(".nbtn").forEach(b => b.classList.toggle("on", b.dataset.t === tab));
    if (tab === "saved") renderSH();
    if (tab === "admin") renderAdm();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const openR = id => {
    const p = st.posts.find(x => x.id === id); if (!p) return;
    st.hist = [{ id }].concat(st.hist.filter(x => x.id !== id)).slice(0, 25); sv();
    const body = Array.isArray(p.b) ? p.b : [p.b || p.s];
    const pts = (p.pts || []).map(x => `<li>${esc(x)}</li>`).join("");
    $("rCon").innerHTML = `<h2 style="margin:0 0 8px">${esc(p.t)}</h2>
      <div style="font-size:.75rem;color:var(--muted);margin-bottom:10px">${esc(p.by||"डेस्क")} • ${esc(p.loc||"बलरामपुर")} • ${esc(p.tm||"ताज़ा")}</div>
      <button class="hb" data-a="speak" data-id="${esc(p.id)}" style="background:var(--brand);color:#fff;border:none;margin-bottom:12px">🔊 खबर सुनें</button>
      <p style="font-weight:600;line-height:1.6">${esc(p.s)}</p>
      ${pts ? `<ul style="background:var(--soft);padding:10px 10px 10px 26px;border-radius:10px;line-height:1.6">${pts}</ul>` : ""}
      ${body.map(x => `<p style="line-height:1.7;color:var(--body)">${esc(x)}</p>`).join("")}`;
    $("rMod").classList.remove("hid");
  };
  document.addEventListener("click", e => {
    const nb = e.target.closest(".nbtn"); if (nb) return go(nb.dataset.t);
    const ct = e.target.closest(".cat[data-c]");
    if (ct) { aCat = ct.dataset.c; document.querySelectorAll(".cat[data-c]").forEach(x => x.classList.toggle("on", x === ct)); return renderFeed(); }
    const tg = e.target.closest(".tag");
    if (tg) { aTag = aTag === tg.dataset.g ? "" : tg.dataset.g; document.querySelectorAll(".tag").forEach(x => x.classList.toggle("on", x.dataset.g === aTag)); return renderFeed(); }
    const sb = e.target.closest("[data-sub]");
    if (sb) { sTab = sb.dataset.sub; $("slist").classList.toggle("hid", sTab !== "saved"); $("hlist").classList.toggle("hid", sTab !== "history"); return; }
    const th = e.target.closest("[data-th]");
    if (th) { st.theme = th.dataset.th; sv(); applyPrefs(); return tst("थीम बदल गई!"); }
    const a = e.target.closest("[data-a]"); if (!a) return;
    const acn = a.dataset.a, id = a.dataset.id;
    if (acn === "read") openR(id);
    else if (acn === "rx") { const r = rxOf(id); r[a.dataset.k] = (r[a.dataset.k]||0)+1; sv(); beep(460, 780); renderFeed(); }
    else if (acn === "save") { const i = st.saved.indexOf(id); if (i>=0) { st.saved.splice(i,1); tst("सेव से हटाया"); } else { st.saved.unshift(id); beep(560,860); tst("खबर सेव हुई!"); } sv(); renderFeed(); }
    else if (acn === "unsave") { st.saved = st.saved.filter(x => x !== id); sv(); renderSH(); renderFeed(); }
    else if (acn === "del") { st.posts = st.posts.filter(x => x.id !== id); sv(); renderAdm(); renderFeed(); tst("खबर हटाई गई"); }
    else if (acn === "speak") {
      const p = st.posts.find(x => x.id === id);
      if (p && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(p.t + "। " + p.s + "। " + (Array.isArray(p.b)?p.b.join("। "):(p.b||"")));
        u.lang = "hi-IN"; window.speechSynthesis.speak(u); tst("ऑडियो शुरू हुआ...");
      }
    }
  });
  document.addEventListener("submit", e => {
    const cf = e.target.closest("[data-cf]");
    if (cf) {
      e.preventDefault(); const inp = cf.querySelector("input"), v = inp.value.trim(); if (!v) return;
      (st.cm[cf.dataset.cf] = st.cm[cf.dataset.cf] || []).push({ u: st.name || "पाठक", x: v });
      sv(); beep(500, 760); tst("कमेंट जुड़ गया!"); return renderFeed();
    }
    if (e.target.id === "aform") {
      e.preventDefault(); const t = $("at").value.trim(), s = $("as").value.trim(); if (!t || !s) return;
      st.posts.unshift({ id:"n"+Date.now(), cat:$("ac").value, tags:[$("ag").value], t, s, b:$("ab").value.trim()||s, pts:[], by:"एडमिन डेस्क", loc:"बलरामपुर", tm:"अभी-अभी", e:"📰" });
      sv(); e.target.reset(); applyPrefs(); renderFeed(); renderAdm(); tst("नई खबर प्रकाशित!"); go("home");
    }
  });
  if ($("brand")) $("brand").onclick = () => go("home");
  if ($("fm")) $("fm").onclick = () => { st.fs = Math.max(.85, st.fs - .1); sv(); applyPrefs(); };
  if ($("fp")) $("fp").onclick = () => { st.fs = Math.min(1.3, st.fs + .1); sv(); applyPrefs(); };
  if ($("q")) $("q").oninput = () => { qStr = $("q").value; renderFeed(); };
  if ($("rCls")) $("rCls").onclick = () => { if("speechSynthesis" in window) window.speechSynthesis.cancel(); $("rMod").classList.add("hid"); };
  if ($("sname")) $("sname").onclick = () => { st.name = $("uname").value.trim() || "पाठक"; sv(); applyPrefs(); tst("नाम सेव हुआ!"); };
  if ($("sndbtn")) $("sndbtn").onclick = () => { st.snd = !st.snd; sv(); applyPrefs(); };
  if ($("rstbtn")) $("rstbtn").onclick = () => { if (confirm("लोकल डेटा रीसेट करें?")) { localStorage.removeItem(K); st = DEF(); applyPrefs(); renderFeed(); tst("रीसेट हो गया"); } };
  if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
  applyPrefs(); renderFeed();
})();
