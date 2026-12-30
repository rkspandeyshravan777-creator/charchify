/* Charchify News App v3.0 — Whole-Card Tap + Comment Like/Dislike Thumbs */
(function(){
  const firebaseConfig={
    apiKey:"AIzaSyBbJSIHM5YPHfAK5_LPY92QYlyp2pfqBhA",
    authDomain:"charchify-5258c.firebaseapp.com",
    projectId:"charchify-5258c",
    storageBucket:"charchify-5258c.firebasestorage.app",
    messagingSenderId:"578882043801",
    appId:"1:578882043801:web:4ff1423c55828f82f11d08"
  };
  let db=null,auth=null,admUser=null;
  try{
    if(window.firebase){
      if(!firebase.apps.length)firebase.initializeApp(firebaseConfig);
      db=firebase.firestore();
      auth=firebase.auth();
    }
  }catch(e){}
  const COL="charchify_news",K="charchify_app_v7",$=id=>document.getElementById(id);
  const esc=v=>String(v||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const EM=[["like","👍"],["heart","❤️"],["laugh","😂"],["wow","😮"],["sad","😢"],["angry","😡"],["pray","🙏"]];
  const PAL={LOCAL:["#14532D","#3F6212"],NATIONAL:["#1E3A8A","#2563EB"],POLITICS:["#78350F","#D97706"],WORLD:["#4C1D95","#7C3AED"],TOP:["#7F1D1D","#C81E1E"]};
  const LOC_MAP={
    "बलरामपुर":["बलरामपुर","balrampur","उतरौला","तुलसीपुर","गैंसड़ी","पचपेड़वा","श्रीदत्तगंज"],
    "लखनऊ":["लखनऊ","lucknow"],
    "मुंबई":["मुंबई","mumbai"],
    "जयपुर":["जयपुर","jaipur"],
    "दिल्ली":["दिल्ली","नई दिल्ली","delhi","new delhi"],
    "पटना":["पटना","patna"],
    "भोपाल":["भोपाल","bhopal"],
    "उत्तर प्रदेश":["उत्तर प्रदेश","यूपी","उप्र","लखनऊ","बलरामपुर","अयोध्या","गोरखपुर","वाराणसी","कानपुर","प्रयागराज","आगरा","नोएडा"],
    "महाराष्ट्र":["महाराष्ट्र","maharashtra","मुंबई","पुणे","नागपुर","नासिक"],
    "राजस्थान":["राजस्थान","rajasthan","जयपुर","जोधपुर","उदयपुर","कोटा"],
    "बिहार":["बिहार","bihar","पटना","गया","मुजफ्फरपुर"],
    "मध्य प्रदेश":["मध्य प्रदेश","एमपी","भोपाल","इंदौर","ग्वालियर"]
  };
  const getLoc=()=>{try{const v=JSON.parse(localStorage.getItem("ch_loc")||"null");if(v&&v.city)return v;}catch(e){}return{state:"उत्तर प्रदेश",city:"बलरामपुर"};};
  const syncLocBtn=()=>{const loc=getLoc();document.querySelectorAll('.cat[data-c="LOCAL"]').forEach(b=>{b.textContent=loc.city;});};
  const postTxt=p=>((p.t||"")+" "+(p.s||"")+" "+(p.loc||"")+" "+(p.tags||[]).join(" ")+" "+(Array.isArray(p.b)?p.b.join(" "):p.b||"")).toLowerCase();
  const hasKw=(txt,term)=>{if(!term)return false;const kws=LOC_MAP[term]||[term.trim()];return kws.some(k=>txt.includes(String(k).toLowerCase()));};

  const DEF_FOLDERS=()=>[
    {id:"f_imp",name:"⭐ ज़रूरी",ids:[]},
    {id:"f_biz",name:"💼 व्यापार",ids:[]},
    {id:"f_agri",name:"🌾 कृषि",ids:[]},
    {id:"f_later",name:"🕒 बाद में पढ़ें",ids:[]}
  ];
  const DEF=()=>({posts:(window.CHARCHIFY_NEWS||[]).slice(),saved:["n1"],folders:DEF_FOLDERS(),hist:[],rx:{n1:{like:28,heart:18,wow:8},n2:{like:20,heart:12}},cm:{},name:"पाठक",theme:"light",snd:true,noti:true,fs:1.06});
  let st;
  try{st=Object.assign(DEF(),JSON.parse(localStorage.getItem(K)||"{}"));if(!st.posts?.length)st.posts=(window.CHARCHIFY_NEWS||[]).slice();}catch(e){st=DEF();}

  const syncSaved=()=>{
    const set=new Set();
    (st.folders||[]).forEach(f=>(f.ids||[]).forEach(id=>set.add(id)));
    st.saved=Array.from(set);
  };
  const ensureFolders=()=>{
    if(!Array.isArray(st.folders)||!st.folders.length)st.folders=DEF_FOLDERS();
    const inAny=new Set();
    st.folders.forEach(f=>{if(!Array.isArray(f.ids))f.ids=[];f.ids=Array.from(new Set(f.ids));f.ids.forEach(id=>inAny.add(id));});
    const orphan=(st.saved||[]).filter(id=>!inAny.has(id));
    if(orphan.length){
      const lat=st.folders.find(f=>f.id==="f_later")||st.folders[0];
      lat.ids=Array.from(new Set(orphan.concat(lat.ids)));
    }
    syncSaved();
  };
  ensureFolders();

  let aCat="TOP",aTag="",qStr="",sTab="saved",curTab="home",actF="ALL",fldMode="",fldPostId="",openPick="",openCmt="",pendingImg="",ac=null,lpT=null,lpDone=false,sx=0,vTap=0,vTm=null,admOpen=false,defPrompt=null,initSnap=true,brkId="",skipPop=false,skipPopT=null;
  const safeBack=()=>{skipPop=true;clearTimeout(skipPopT);skipPopT=setTimeout(()=>{skipPop=false;},350);try{history.back();}catch(e){}};
  const sv=()=>{
    try{
      syncSaved();
      localStorage.setItem(K,JSON.stringify({saved:st.saved,folders:st.folders,hist:st.hist,rx:st.rx,cm:st.cm,name:st.name,theme:st.theme,snd:st.snd,noti:st.noti,fs:st.fs}));
      localStorage.setItem("ch_bm",JSON.stringify(st.saved||[]));
    }catch(e){}
  };
  const tst=m=>{
    document.querySelectorAll(".chdb-toast.show,.chf-toast.show").forEach(el=>el.classList.remove("show"));
    const t=$("toast");if(!t)return;
    t.textContent=m;t.classList.remove("hid");
    clearTimeout(tst.t);tst.t=setTimeout(()=>t.classList.add("hid"),2200);
  };
  const unlockAudio=()=>{try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;if(!ac)ac=new C();if(ac.state==="suspended")ac.resume();return ac;}catch(e){return null;}};
  const vib=pat=>{try{if(navigator.vibrate)navigator.vibrate(pat);}catch(e){}};
  const playTick=(freq,delay,vol)=>{if(!st.snd)return;const ctx=unlockAudio();if(!ctx)return;try{const t=ctx.currentTime+(delay||0),o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(freq*0.35,t+0.028);g.gain.setValueAtTime(vol||0.28,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.032);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+0.035);}catch(e){}};
  const hapticKir=()=>{vib([12,26,12,26,12,26,16]);[0,0.038,0.076,0.114,0.152].forEach((d,i)=>playTick(920+(i*115),d,0.22));};
  const hapticPop=()=>{vib(20);if(!st.snd)return;const ctx=unlockAudio();if(!ctx)return;try{const t=ctx.currentTime;playTick(1450,0,0.26);const o=ctx.createOscillator(),g=ctx.createGain();o.type="triangle";o.frequency.setValueAtTime(520,t+0.01);o.frequency.exponentialRampToValueAtTime(1180,t+0.075);g.gain.setValueAtTime(0.22,t+0.01);g.gain.exponentialRampToValueAtTime(0.001,t+0.09);o.connect(g);g.connect(ctx.destination);o.start(t+0.01);o.stop(t+0.095);}catch(e){}};
  const burst3D=(em,x,y)=>{for(let i=0;i<7;i++){const s=document.createElement("span");s.className="rx-fly";s.textContent=em;s.style.left=(x||window.innerWidth/2)+"px";s.style.top=(y||window.innerHeight/2)+"px";s.style.setProperty("--dx",Math.round((Math.random()-.5)*140)+"px");s.style.setProperty("--dr",Math.round((Math.random()-.5)*52)+"deg");s.style.animationDelay=(i*0.045)+"s";document.body.appendChild(s);setTimeout(()=>s.remove(),1200);}};
  const cover=(p,big)=>{if(p.img)return `<img src="${esc(p.img)}" alt="" loading="lazy" onerror="this.style.display='none'"/>`;const [c1,c2]=PAL[p.cat]||PAL.TOP;return `<svg viewBox="0 0 ${big?640:200} ${big?360:130}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g_${esc(p.id)}_${big?1:0}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g_${esc(p.id)}_${big?1:0})"/><circle cx="85%" cy="22%" r="${big?120:42}" fill="#fff" opacity=".12"/><text x="50%" y="55%" text-anchor="middle" font-size="${big?78:38}">${esc(p.e||"📰")}</text></svg>`;};

  if(!$("ch-fld-css")){
    const fst=document.createElement("style");
    fst.id="ch-fld-css";
    fst.textContent=`
      article.card[data-card-id]{cursor:pointer}
      .cmt-row{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}
      .cmt-acts-r{display:inline-flex;align-items:center;gap:6px;flex-shrink:0}
      .cmt-vt{display:inline-flex;align-items:center;gap:3px;border:1px solid rgba(148,163,184,.3);background:transparent;color:inherit;border-radius:99px;padding:2px 7px;font-size:.73rem;font-weight:700;cursor:pointer;line-height:1.25}
      .cmt-vt.on-lk{border-color:#1877f2;background:rgba(24,119,242,.12);color:#1877f2}
      .cmt-vt.on-dl{border-color:#dc2626;background:rgba(220,38,38,.12);color:#dc2626}

      .chf-bm-ov{position:fixed;inset:0;z-index:1350;background:rgba(15,23,42,.58);display:none;align-items:flex-end;justify-content:center;font-family:system-ui,-apple-system,sans-serif}
      .chf-bm-ov.open{display:flex}
      .chf-bm-sh{width:100%;max-width:520px;max-height:84vh;overflow-y:auto;background:#fff;color:#0f172a;border-radius:20px 20px 0 0;padding:16px 16px 24px;box-sizing:border-box}
      body[data-theme="dark"] .chf-bm-sh{background:#111827;color:#f8fafc}
      body[data-theme="sepia"] .chf-bm-sh{background:#fbf6e9;color:#3b2f1e}
      .chf-bm-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
      .chf-bm-hd b{font-size:1rem}
      .chf-bm-x{border:none;background:rgba(100,116,139,.15);color:inherit;width:32px;height:32px;border-radius:50%;font-size:1rem;cursor:pointer}
      .chf-bm-sub{font-size:.78rem;color:#64748b;margin-bottom:12px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
      .chf-bm-row{display:flex;align-items:center;justify-content:space-between;padding:11px 12px;border:1.5px solid #e2e8f0;border-radius:12px;margin-bottom:8px;cursor:pointer;background:transparent;color:inherit;width:100%;text-align:left;font-size:.9rem;font-weight:700}
      body[data-theme="dark"] .chf-bm-row{border-color:#1f2937}
      .chf-bm-row.on{border-color:#d32f2f;background:rgba(211,47,47,.08)}
      .chf-bm-chk{width:22px;height:22px;border-radius:6px;border:2px solid #94a3b8;display:grid;place-items:center;font-size:.82rem;font-weight:900;flex-shrink:0}
      .chf-bm-row.on .chf-bm-chk{background:#d32f2f;border-color:#d32f2f;color:#fff}
      .chf-bm-add{display:flex;gap:8px;margin-top:10px}
      .chf-bm-add input{flex:1;padding:10px 12px;border-radius:10px;border:1px solid #cbd5e1;background:transparent;color:inherit;font-size:.86rem}
      .chf-bm-add button{padding:10px 14px;border:none;border-radius:10px;background:#d32f2f;color:#fff;font-weight:700;font-size:.84rem;cursor:pointer;white-space:nowrap}
      .chf-bm-chips{display:flex;gap:7px;overflow-x:auto;padding:2px 0 10px;scrollbar-width:none}
      .chf-bm-chip{flex:0 0 auto;padding:6px 12px;border-radius:99px;border:1px solid #cbd5e1;background:transparent;color:inherit;font-size:.78rem;font-weight:700;cursor:pointer}
      .chf-bm-chip.on{background:#d32f2f;color:#fff;border-color:#d32f2f}
      .chf-bm-item{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:10px 12px;background:rgba(148,163,184,.12);border-radius:12px;margin-bottom:8px}
      .chf-bm-ftags{display:flex;flex-wrap:wrap;gap:4px;margin-top:5px}
      .chf-bm-ftag{font-size:.68rem;padding:2px 7px;border-radius:99px;background:rgba(211,47,47,.12);color:#d32f2f;font-weight:700}
    `;
    document.head.appendChild(fst);
  }
  const fldMod=document.createElement("div");
  fldMod.id="chFldMod";
  fldMod.className="chf-bm-ov";
  fldMod.innerHTML='<div class="chf-bm-sh" id="chFldSh"></div>';
  document.body.appendChild(fldMod);

  const openSB=(show,fromPop)=>{
    const sb=$("sb"),bg=$("sbBg");if(!sb||!bg)return;
    const wasOpen=sb.classList.contains("open");
    sb.classList.toggle("open",show);bg.classList.toggle("hid",!show);sb.setAttribute("aria-hidden",show?"false":"true");
    if(show){vib(10);if(!(history.state&&history.state.sb))try{history.pushState({sb:true},"");}catch(e){}}
    else if(wasOpen&&!fromPop&&history.state&&history.state.sb){safeBack();}
  };
  const closeR=fromPop=>{if("speechSynthesis"in window)window.speechSynthesis.cancel();const rm=$("rMod");if(rm&&!rm.classList.contains("hid")){rm.classList.add("hid");if(!fromPop&&history.state&&history.state.rMod)safeBack();}};
  const updNoti=()=>{const b=$("sbNoti");if(!b||(b.textContent||"").includes("सेट हो रहा"))return;const ok=("Notification"in window)&&Notification.permission==="granted"&&st.noti!==false;b.innerHTML=ok?"<span>🔔</span>ब्रेकिंग अलर्ट: चालू":"<span>🔕</span>ब्रेकिंग अलर्ट: बंद";};
  const toggleNoti=()=>{
    if(!("Notification"in window))return tst("इस ब्राउज़र में नोटिफिकेशन सपोर्ट नहीं है");
    if(Notification.permission==="granted"){st.noti=st.noti===false?true:false;sv();updNoti();return tst(st.noti?"ब्रेकिंग अलर्ट चालू!":"ब्रेकिंग अलर्ट बंद");}
    Notification.requestPermission().then(p=>{
      if(p==="granted"){st.noti=true;sv();updNoti();hapticPop();tst("ब्रेकिंग अलर्ट चालू हो गया!");}
      else tst("नोटिफिकेशन की अनुमति नहीं मिली");
    });
  };
  const doInstall=()=>{
    if(defPrompt){defPrompt.prompt();defPrompt.userChoice.then(()=>{defPrompt=null;if($("instBar"))$("instBar").classList.add("hid");});}
    else tst("Chrome मेन्यू (⋮) → Add to Home screen दबाएं");
  };
  const showBrk=p=>{
    brkId=p.id;
    if($("brkTxt"))$("brkTxt").textContent=p.t;
    if($("brkBar"))$("brkBar").classList.remove("hid");
    hapticKir();
    clearTimeout(showBrk.t);showBrk.t=setTimeout(()=>{if($("brkBar"))$("brkBar").classList.add("hid");},9000);
    if(("Notification"in window)&&Notification.permission==="granted"&&st.noti!==false){
      const opt={body:p.s,icon:"./icon-192.png.png",badge:"./icon-192.png.png",tag:p.id,vibrate:[120,60,120]};
      if("serviceWorker"in navigator)navigator.serviceWorker.ready.then(reg=>reg.showNotification("⚡ BREAKING: "+p.t,opt)).catch(()=>{});
      else{try{new Notification("⚡ BREAKING: "+p.t,opt);}catch(e){}}
    }
  };
  window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();defPrompt=e;if($("instBar"))$("instBar").classList.remove("hid");});
  window.addEventListener("appinstalled",()=>{defPrompt=null;if($("instBar"))$("instBar").classList.add("hid");tst("Charchify इंस्टॉल हो गया!");});
  const updateAdmUI=()=>{
    if($("admLoginBox"))$("admLoginBox").classList.toggle("hid",!!admUser);
    if($("admPanelBox"))$("admPanelBox").classList.toggle("hid",!admUser);
    if(admUser)renderAdm();
  };
  const applyPrefs=()=>{
    document.body.setAttribute("data-theme",st.theme||"light");
    document.documentElement.style.setProperty("--fs",String(st.fs||1.06));
    const nm=st.name||"पाठक";
    if($("pnm"))$("pnm").textContent=nm;
    if($("sbNm"))$("sbNm").textContent=nm;
    if($("uname"))$("uname").value=nm;
    if($("sndbtn"))$("sndbtn").textContent=st.snd?"🔊 इमोजी आवाज़: चालू":"🔇 इमोजी आवाज़: बंद";
    if($("tk")&&st.posts.length)$("tk").textContent=st.posts.slice(0,3).map(p=>"● "+p.t).join("   |   ");
    syncLocBtn();
    updNoti();
  };
  const closeFld=fromPop=>{
    if(!fldMod.classList.contains("open"))return;
    fldMod.classList.remove("open");
    fldMode="";
    if(!fromPop&&history.state&&history.state.fldMod)safeBack();
  };
  const openFldOverlay=()=>{
    fldMod.classList.add("open");
    if(!(history.state&&history.state.fldMod))try{history.pushState({fldMod:true},"");}catch(e){}
  };
  const createFolder=(rawName,autoId)=>{
    const nm=String(rawName||"").trim().slice(0,24);
    if(!nm){tst("कृपया फ़ोल्डर का नाम लिखें");return null;}
    const clean=nm.toLowerCase();
    const ex=st.folders.find(f=>f.name.replace(/^[^\p{L}\p{N}]+/u,"").trim().toLowerCase()===clean||f.name.toLowerCase()===clean);
    if(ex){
      if(autoId&&!ex.ids.includes(autoId)){ex.ids.unshift(autoId);sv();renderFeed();renderSH();}
      tst("यह फ़ोल्डर पहले से मौजूद है");
      return ex;
    }
    const nf={id:"f_"+Date.now(),name:"📁 "+nm,ids:autoId?[autoId]:[],custom:true};
    st.folders.push(nf);
    hapticPop();sv();renderFeed();renderSH();
    tst(autoId?`"${nm}" फ़ोल्डर बना और ख़बर सेव हुई!`:`नया फ़ोल्डर "${nm}" बन गया!`);
    return nf;
  };
  const toggleInFolder=(fid,pid)=>{
    const f=st.folders.find(x=>x.id===fid);if(!f)return;
    const i=f.ids.indexOf(pid);
    if(i>=0){f.ids.splice(i,1);tst(`"${f.name}" से हटाया`);}
    else{f.ids.unshift(pid);hapticPop();tst(`"${f.name}" में सेव हुई!`);}
    sv();renderFeed();renderSH();
  };
  const deleteFolder=fid=>{
    const f=st.folders.find(x=>x.id===fid&&x.custom);if(!f)return;
    if(!confirm(`क्या "${f.name}" फ़ोल्डर हटाना चाहते हैं?`))return;
    st.folders=st.folders.filter(x=>x.id!==fid);
    if(actF===fid)actF="ALL";
    sv();renderFeed();renderSH();tst("फ़ोल्डर हटा दिया गया");
  };
  const renderFolderPicker=()=>{
    const sh=$("chFldSh");if(!sh)return;
    const p=st.posts.find(x=>x.id===fldPostId);
    sh.innerHTML=`
      <div class="chf-bm-hd"><b>🔖 फ़ोल्डर में सेव करें</b><button class="chf-bm-x" data-a="f-close">✕</button></div>
      ${p?`<div class="chf-bm-sub">${esc(p.t)}</div>`:""}
      ${st.folders.map(f=>{
        const on=f.ids.includes(fldPostId);
        return `<button class="chf-bm-row ${on?"on":""}" data-a="f-tog" data-fid="${esc(f.id)}" data-id="${esc(fldPostId)}">
          <span>${esc(f.name)} <small style="opacity:.65;font-weight:600">(${f.ids.length})</small></span>
          <span class="chf-bm-chk">${on?"✓":""}</span>
        </button>`;
      }).join("")}
      <form class="chf-bm-add" id="chFldForm" data-auto="${esc(fldPostId)}">
        <input id="chFldInp" maxlength="24" placeholder="नया फ़ोल्डर नाम (जैसे: सरकारी योजना)..."/>
        <button type="submit">+ बनाएँ</button>
      </form>
      <button class="chf-bm-row" data-a="f-open-all" style="margin-top:10px;justify-content:center;border-style:dashed;color:#d32f2f">📂 सभी सेव फ़ोल्डर देखें (${st.saved.length})</button>
    `;
  };
  const buildSavedBlock=()=>{
    const chips=`<div class="chf-bm-chips">
      <button class="chf-bm-chip ${actF==="ALL"?"on":""}" data-a="f-tab" data-fid="ALL">सभी (${st.saved.length})</button>
      ${st.folders.map(f=>`<button class="chf-bm-chip ${actF===f.id?"on":""}" data-a="f-tab" data-fid="${esc(f.id)}">${esc(f.name)} (${f.ids.length})</button>`).join("")}
    </div>`;
    const curObj=actF==="ALL"?null:st.folders.find(f=>f.id===actF);
    const idList=curObj?curObj.ids:st.saved;
    const sp=idList.map(id=>st.posts.find(p=>p.id===id)).filter(Boolean);
    const delBtn=curObj&&curObj.custom?`<div style="text-align:right;margin-bottom:8px"><button class="hb" data-a="f-del" data-fid="${esc(curObj.id)}" style="font-size:.76rem;color:#d32f2f">🗑️ यह फ़ोल्डर हटाएँ</button></div>`:"";
    const items=sp.length?sp.map(p=>{
      const ftags=st.folders.filter(f=>f.ids.includes(p.id)).map(f=>`<span class="chf-bm-ftag">${esc(f.name)}</span>`).join("");
      return `<div class="chf-bm-item">
        <div style="flex:1;min-width:0">
          <div data-a="read" data-id="${esc(p.id)}" style="cursor:pointer;font-weight:700;font-size:.88rem;line-height:1.4">${esc(p.t)}</div>
          ${ftags?`<div class="chf-bm-ftags">${ftags}</div>`:""}
        </div>
        <button class="hb" data-a="unsave" data-id="${esc(p.id)}" data-fid="${esc(actF)}" style="flex-shrink:0">हटाएं</button>
      </div>`;
    }).join(""):'<p style="color:var(--muted,#64748b);text-align:center;padding:18px 8px;font-size:.86rem">इस फ़ोल्डर में अभी कोई खबर सेव नहीं है।</p>';
    const addForm=`<form class="chf-bm-add" id="chFldForm" style="margin-bottom:10px">
      <input id="chFldInp" maxlength="24" placeholder="+ नया फ़ोल्डर बनाएँ..."/>
      <button type="submit">जोड़ें</button>
    </form>`;
    return chips+addForm+delBtn+items;
  };
  const renderSavedModal=()=>{
    const sh=$("chFldSh");if(!sh)return;
    sh.innerHTML=`<div class="chf-bm-hd"><b>📂 सेव की गई ख़बरें (${st.saved.length})</b><button class="chf-bm-x" data-a="f-close">✕</button></div>${buildSavedBlock()}`;
  };
  const openFolderPicker=pid=>{fldPostId=pid;fldMode="pick";renderFolderPicker();openFldOverlay();};
  const openSavedFolders=()=>{fldMode="list";renderSavedModal();openFldOverlay();};
  fldMod.onclick=e=>{if(e.target===fldMod)closeFld(false);};
  window.openCharchifyFolders=openSavedFolders;

  const voterId=()=>{try{let u=window.CHF&&window.CHF.me&&window.CHF.me();if(u)return u;let v=localStorage.getItem("ch_vid_v1");if(!v){v="v_"+Date.now()+"_"+Math.floor(Math.random()*99999);localStorage.setItem("ch_vid_v1",v);}return v;}catch(e){return "local";}};
  const cmtVoteArr=(c,k)=>Array.isArray(c[k])?c[k]:[];
  const rxOf=id=>st.rx[id]||(st.rx[id]={like:0,heart:0,laugh:0,wow:0,sad:0,angry:0,pray:0});
  const topBubs=r=>{const top=EM.filter(([k])=>(r[k]||0)>0).sort((a,b)=>(r[b[0]]||0)-(r[a[0]]||0)).slice(0,3);return (top.length?top:EM.slice(0,3)).map(([,e])=>`<span>${e}</span>`).join("");};
  const renderFeed=()=>{
    const f=$("feed");if(!f)return;
    const q=qStr.trim().toLowerCase();
    const base=st.posts.filter(p=>(!aTag||(p.tags||[]).includes(aTag))&&(!q||(p.t+" "+p.s+" "+(p.loc||"")).toLowerCase().includes(q)));
    let list=[],banner="";
    if(aCat==="LOCAL"){
      const loc=getLoc();
      const cityList=base.filter(p=>hasKw(postTxt(p),loc.city)||(loc.city==="बलरामपुर"&&p.cat==="LOCAL"&&(!p.loc||p.loc==="बलरामपुर")));
      if(cityList.length){
        list=cityList;
      }else{
        const stateList=base.filter(p=>hasKw(postTxt(p),loc.state));
        if(stateList.length){
          list=stateList;
          banner=`📍 <b>${esc(loc.city)}</b> की सीधी खबर अभी नहीं है — <b>${esc(loc.state)}</b> की प्रमुख खबरें:`;
        }else if(!q&&base.length){
          list=base.slice(0,12);
          banner=`📍 <b>${esc(loc.city)} (${esc(loc.state)})</b> की स्थानीय खबरें अगले अपडेट में जुड़ेंगी — अभी प्रमुख खबरें पढ़ें:`;
        }
      }
    }else{
      list=base.filter(p=>aCat==="TOP"||p.cat===aCat);
    }
    if(!list.length){f.innerHTML='<div class="pnl" style="text-align:center;color:var(--muted)">इस फ़िल्टर में कोई खबर नहीं मिली।</div>';return;}
    const bannerHtml=banner?`<div class="pnl" style="margin-bottom:10px;padding:10px 12px;font-size:.82rem;line-height:1.45;border-left:3px solid var(--brand,#d32f2f)">${banner}</div>`:"";
    f.innerHTML=bannerHtml+list.map((p,idx)=>{
      const isLead=idx===0,r=rxOf(p.id),isS=st.saved.includes(p.id),cs=st.cm[p.id]||[];
      const tot=EM.reduce((s,[k])=>s+(r[k]||0),0),showCmt=isLead||openCmt===p.id;
      const dock=openPick===p.id?`<div class="rx-dock">${EM.map(([k,e],i)=>`<button style="animation-delay:${i*35}ms" data-a="rx" data-k="${k}" data-em="${e}" data-id="${esc(p.id)}">${e}</button>`).join("")}</div>`:"";
      const cmts=showCmt?`<form class="cmt-form" data-cf="${esc(p.id)}"><input placeholder="अपनी राय लिखें..." required/><button class="hb" type="submit" style="background:var(--brand);color:#fff;border:none;padding:0 12px">भेजें</button></form>${cs.slice(-4).map((c,i)=>{const ci=Math.max(0,cs.length-4)+i;const vid=voterId(),lkA=cmtVoteArr(c,"likes"),dlA=cmtVoteArr(c,"dislikes"),onLk=lkA.includes(vid),onDl=dlA.includes(vid);const canMod=c.own||c.u===(st.name||"पाठक")||!!admUser;return `<div class="cmt-item"><div class="cmt-row"><div style="flex:1;min-width:0"><b>${esc(c.u)}:</b> <span>${esc(c.x)}</span></div><span class="cmt-acts-r"><button type="button" class="cmt-vt ${onLk?"on-lk":""}" data-a="cmt-like" data-id="${esc(p.id)}" data-ci="${ci}" aria-label="लाइक">👍${lkA.length?` <span>${lkA.length}</span>`:""}</button><button type="button" class="cmt-vt ${onDl?"on-dl":""}" data-a="cmt-dislike" data-id="${esc(p.id)}" data-ci="${ci}" aria-label="अनलाइक">👎${dlA.length?` <span>${dlA.length}</span>`:""}</button></span></div>${canMod?`<div style="display:flex;gap:10px;margin-top:4px"><button type="button" data-a="cmt-edit" data-id="${esc(p.id)}" data-ci="${ci}" style="border:none;background:none;color:var(--brand,#dc2626);font-size:.73rem;font-weight:700;cursor:pointer;padding:2px 0">✏️ एडिट</button><button type="button" data-a="cmt-del" data-id="${esc(p.id)}" data-ci="${ci}" style="border:none;background:none;color:#64748b;font-size:.73rem;font-weight:700;cursor:pointer;padding:2px 0">🗑️ डिलीट</button></div>`:""}</div>`;}).join("")}`:"";
      const locLbl=p.loc||(p.cat==="LOCAL"?getLoc().city:"चर्चिफ़ाई डेस्क");
      return `<article class="card ${isLead?"lead-card":""}" data-cat="${esc(p.cat)}" data-card-id="${esc(p.id)}"><div class="cbody">
        <div class="meta-row"><span class="meta-cat">${esc(p.cat)}</span><span>${esc(locLbl)} • ${esc(p.tm||"ताज़ा")}</span></div>
        <h2 class="ct" data-a="read" data-id="${esc(p.id)}">${esc(p.t)}</h2>
        ${isLead?`<div class="lead-media" data-a="read" data-id="${esc(p.id)}">${cover(p,true)}</div><p class="cs">${esc(p.s)}</p>`:`<div class="sub-row" data-a="read" data-id="${esc(p.id)}"><p class="cs">${esc(p.s)}</p><div class="sub-thumb">${cover(p,false)}</div></div>`}
        <div class="fb-bar">${dock}
          <button class="fb-left" data-a="pick" data-id="${esc(p.id)}"><span class="fb-bubs">${topBubs(r)}</span><span>${tot}</span></button>
          <div class="fb-right">
            <button class="fb-act" data-a="cmt" data-id="${esc(p.id)}">💬 कमेंट (${cs.length})</button>
            <button class="fb-act" data-a="share" data-id="${esc(p.id)}">↗ शेयर</button>
            <button class="fb-act ${isS?"on":""}" data-a="save" data-id="${esc(p.id)}">${isS?"🔖 सेव्ड":"🔖 सेव"}</button>
          </div>
        </div>${cmts}
      </div></article>`;
    }).join("");
  };
  const renderSH=()=>{
    if($("ssb"))$("ssb").textContent="सेव ("+st.saved.length+")";
    if($("hsb"))$("hsb").textContent="हिस्ट्री ("+st.hist.length+")";
    if($("slist"))$("slist").innerHTML=buildSavedBlock();
    const hi=st.hist.map(h=>st.posts.find(p=>p.id===h.id)).filter(Boolean);
    if($("hlist"))$("hlist").innerHTML=hi.length?hi.map(p=>`<div data-a="read" data-id="${esc(p.id)}" style="padding:9px;background:var(--soft);border-radius:10px;margin-bottom:8px;cursor:pointer;font-weight:700">${esc(p.t)}</div>`).join(""):'<p style="color:var(--muted)">अभी कोई हिस्ट्री नहीं है।</p>';
  };
  const renderAdm=()=>{if($("alist"))$("alist").innerHTML=st.posts.map(p=>`<div style="display:flex;justify-content:space-between;gap:8px;padding:9px;background:var(--soft);border-radius:10px;margin-bottom:8px"><span>${esc(p.t)}</span><button class="hb" data-a="del" data-id="${esc(p.id)}">डिलीट</button></div>`).join("");};
  const go=(tab,fromPop)=>{
    if(tab==="admin"&&!admOpen&&!admUser)return;
    const prevTab=curTab;curTab=tab;
    if(tab!=="home"&&prevTab==="home"&&!fromPop){try{history.pushState({appTab:tab},"");}catch(e){}}
    else if(tab==="home"&&prevTab!=="home"&&!fromPop&&history.state&&history.state.appTab){safeBack();}
    ["home","saved","admin","profile"].forEach(t=>{if($("v-"+t))$("v-"+t).classList.toggle("hid",t!==tab);});
    document.querySelectorAll(".nbtn").forEach(b=>b.classList.toggle("on",b.dataset.t===tab));
    if(tab==="saved")renderSH();
    if(tab==="admin")updateAdmUI();
    window.scrollTo({top:0,behavior:"smooth"});
  };
  const openR=id=>{
    const p=st.posts.find(x=>x.id===id);if(!p)return;
    if(fldMod.classList.contains("open")){fldMod.classList.remove("open");fldMode="";}
    st.hist=[{id}].concat(st.hist.filter(x=>x.id!==id)).slice(0,25);sv();
    const body=Array.isArray(p.b)?p.b:[p.b||p.s],pts=(p.pts||[]).map(x=>`<li>${esc(x)}</li>`).join("");
    const im=p.img?`<img src="${esc(p.img)}" style="width:100%;border-radius:12px;margin-bottom:12px;max-height:260px;object-fit:cover" onerror="this.style.display='none'"/>`:"";
    const vid=p.video?`<div style="margin-bottom:12px;border-radius:12px;overflow:hidden;aspect-ratio:16/9"><iframe src="${esc(p.video)}" style="width:100%;height:100%;border:0" allowfullscreen loading="lazy"></iframe></div>`:"";
    const locLbl=p.loc||(p.cat==="LOCAL"?getLoc().city:"चर्चिफ़ाई डेस्क");
    $("rCon").innerHTML=`${vid||im}<h2 style="margin:0 0 8px">${esc(p.t)}</h2><div style="font-size:.78rem;color:var(--muted);margin-bottom:10px">${esc(p.by||"डेस्क")} • ${esc(locLbl)} • ${esc(p.tm||"ताज़ा")}</div><button class="hb" data-a="speak" data-id="${esc(p.id)}" style="background:var(--brand);color:#fff;border:none;margin-bottom:12px">🔊 खबर सुनें</button><p style="font-weight:600;line-height:1.6">${esc(p.s)}</p>${pts?`<ul style="background:var(--soft);padding:10px 10px 10px 26px;border-radius:10px;line-height:1.6">${pts}</ul>`:""}${body.map(x=>`<p style="line-height:1.7;color:var(--body)">${esc(x)}</p>`).join("")}`;
    $("rMod").classList.remove("hid");
    if(!(history.state&&history.state.rMod))try{history.pushState({rMod:true},"");}catch(e){}
  };
  const syncDoc=(id,data)=>{if(db&&String(id).startsWith("live_"))db.collection(COL).doc(id).update(data).catch(()=>{});};
  if(auth){auth.onAuthStateChanged(u=>{admUser=u;updateAdmUI();});}
  if(db){
    db.collection(COL).orderBy("ts","desc").onSnapshot(snap=>{
      if(!initSnap){
        snap.docChanges().forEach(ch=>{
          if(ch.type==="added"){
            const d=ch.doc.data();d.id=ch.doc.id;
            if(d.brk||(d.tags||[]).includes("#ब्रेकिंग"))showBrk(d);
          }
        });
      }
      initSnap=false;
      const live=[];
      snap.forEach(d=>{const x=d.data();x.id=d.id;live.push(x);if(x.rx)st.rx[d.id]=x.rx;if(x.cm)st.cm[d.id]=x.cm;});
      const base=(window.CHARCHIFY_NEWS||[]).slice();
      st.posts=live.length?live.concat(base):base;
      applyPrefs();renderFeed();if(admUser)renderAdm();
    },()=>{});
  }
  window.addEventListener("charchify-city-changed",()=>{syncLocBtn();renderFeed();});
  document.addEventListener("pointerdown",e=>{
    unlockAudio();
    const b=e.target.closest(".fb-left[data-a='pick']");if(!b)return;
    lpDone=false;clearTimeout(lpT);vib(8);
    lpT=setTimeout(()=>{lpDone=true;openPick=b.dataset.id;hapticKir();renderFeed();},360);
  });
  ["pointerup","pointercancel","pointerleave"].forEach(ev=>document.addEventListener(ev,()=>clearTimeout(lpT)));
  document.addEventListener("contextmenu",e=>{if(e.target.closest(".fb-left"))e.preventDefault();});
  if($("sb")){$("sb").addEventListener("touchstart",e=>{sx=e.touches[0].clientX;},{passive:true});$("sb").addEventListener("touchend",e=>{if(sx-e.changedTouches[0].clientX>55)openSB(false,false);},{passive:true});}
  if($("sbVer"))$("sbVer").onclick=()=>{
    vTap++;clearTimeout(vTm);vTm=setTimeout(()=>{vTap=0;},2200);
    if(vTap>=5){vTap=0;admOpen=true;vib([15,30,15]);openSB(false,false);go("admin");}
  };
  if($("alock"))$("alock").onclick=()=>{if(auth)auth.signOut();admOpen=false;go("home");tst("लॉगआउट हो गया!");};
  document.addEventListener("click",e=>{
    unlockAudio();
    if(openPick&&!e.target.closest(".rx-dock")&&!e.target.closest(".fb-left")){openPick="";renderFeed();}
    const sc=e.target.closest("[data-sc]");if(sc){aCat=sc.dataset.sc;aTag="";document.querySelectorAll(".cat[data-c]").forEach(x=>x.classList.toggle("on",x.dataset.c===aCat));document.querySelectorAll(".tag").forEach(x=>x.classList.remove("on"));go("home");renderFeed();return openSB(false,false);}
    const sg=e.target.closest("[data-sg]");if(sg){aCat="TOP";aTag=sg.dataset.sg;document.querySelectorAll(".cat[data-c]").forEach(x=>x.classList.toggle("on",x.dataset.c==="TOP"));document.querySelectorAll(".tag").forEach(x=>x.classList.toggle("on",x.dataset.g===aTag));go("home");renderFeed();return openSB(false,false);}
    const sba=e.target.closest("[data-sb]");if(sba){
      const v=sba.dataset.sb;if(v!=="theme")openSB(false,false);
      if(v==="profile")return go(v);
      if(v==="saved"){
        go("saved");
        if(!$("v-saved")||$("v-saved").offsetParent===null){openSavedFolders();return;}
        sTab="saved";$("slist").classList.toggle("hid",false);$("hlist").classList.toggle("hid",true);$("ssb").classList.toggle("on",true);$("hsb").classList.toggle("on",false);return;
      }
      if(v==="history"){sTab="history";go("saved");$("slist").classList.toggle("hid",true);$("hlist").classList.toggle("hid",false);$("ssb").classList.toggle("on",false);$("hsb").classList.toggle("on",true);return;}
      if(v==="search"){go("home");setTimeout(()=>{if($("q"))$("q").focus();},250);return;}
      if(v==="theme"){const order=["light","sepia","dark"];st.theme=order[(order.indexOf(st.theme||"light")+1)%3];sv();applyPrefs();return tst("थीम: "+st.theme);}
      if(v==="talk")return tst("सुझाव के लिए Charchify डेस्क से जुड़ें!");
    }
    const nb=e.target.closest(".nbtn");if(nb)return go(nb.dataset.t);
    const ct=e.target.closest(".cat[data-c]");if(ct){aCat=ct.dataset.c;document.querySelectorAll(".cat[data-c]").forEach(x=>x.classList.toggle("on",x===ct));return renderFeed();}
    const tg=e.target.closest(".tag");if(tg){aTag=aTag===tg.dataset.g?"":tg.dataset.g;document.querySelectorAll(".tag").forEach(x=>x.classList.toggle("on",x.dataset.g===aTag));return renderFeed();}
    const sb=e.target.closest("[data-sub]");if(sb){sTab=sb.dataset.sub;$("slist").classList.toggle("hid",sTab!=="saved");$("hlist").classList.toggle("hid",sTab!=="history");$("ssb").classList.toggle("on",sTab==="saved");$("hsb").classList.toggle("on",sTab==="history");return;}
    const th=e.target.closest("[data-th]");if(th){st.theme=th.dataset.th;sv();applyPrefs();return tst("थीम बदल गई!");}
    const a=e.target.closest("[data-a]");
    if(!a){
      const cardEl=e.target.closest("article.card[data-card-id]");
      if(cardEl&&!e.target.closest("button,a,input,textarea,select,form,.fb-bar,.rx-dock,.cmt-form,.cmt-item,.chf-nbar,.chf-rxbar,.chf-tr-wrap")){
        openR(cardEl.dataset.cardId);
      }
      return;
    }
    const acn=a.dataset.a,id=a.dataset.id;
    if(acn==="read")openR(id);
    else if(acn==="pick"){if(lpDone){lpDone=false;return;}const r=rxOf(id);r.like=(r.like||0)+1;sv();syncDoc(id,{rx:r});hapticPop();const rc=a.getBoundingClientRect();burst3D("👍",rc.left+20,rc.top);renderFeed();}
    else if(acn==="rx"){const k=a.dataset.k||"like",em=a.dataset.em||"👍",r=rxOf(id);r[k]=(r[k]||0)+1;openPick="";sv();syncDoc(id,{rx:r});hapticPop();const rc=a.getBoundingClientRect();burst3D(em,rc.left+14,rc.top);renderFeed();}
    else if(acn==="cmt"){openCmt=openCmt===id?"":id;renderFeed();const inp=document.querySelector(`form[data-cf="${id}"] input`);if(inp)inp.focus();}
    else if(acn==="cmt-edit"){const ci=Number(a.dataset.ci);const arr=st.cm[id]||[];if(arr[ci]){const nv=prompt("कमेंट संपादित करें:",arr[ci].x||"");if(nv!==null&&nv.trim()){arr[ci].x=nv.trim();sv();syncDoc(id,{cm:arr});renderFeed();tst("कमेंट अपडेट हो गया!");}}}
    else if(acn==="cmt-like"||acn==="cmt-dislike"){e.stopPropagation();const ci=Number(a.dataset.ci);const arr=st.cm[id]||[];const c=arr[ci];if(c){const vid=voterId();if(!Array.isArray(c.likes))c.likes=[];if(!Array.isArray(c.dislikes))c.dislikes=[];const isL=acn==="cmt-like",pri=isL?c.likes:c.dislikes,sec=isL?c.dislikes:c.likes;const si=sec.indexOf(vid);if(si>=0)sec.splice(si,1);const pi=pri.indexOf(vid);if(pi>=0)pri.splice(pi,1);else{pri.push(vid);vib(10);}sv();syncDoc(id,{cm:arr});renderFeed();}}
    else if(acn==="cmt-del"){const ci=Number(a.dataset.ci);const arr=st.cm[id]||[];if(arr[ci]&&confirm("क्या आप यह कमेंट डिलीट करना चाहते हैं?")){arr.splice(ci,1);sv();syncDoc(id,{cm:arr});renderFeed();tst("कमेंट डिलीट हो गया!");}}
    else if(acn==="share"){const p=st.posts.find(x=>x.id===id);const txt=(p?p.t+"\n":"")+location.href;if(navigator.share)navigator.share({text:txt,url:location.href}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>tst("लिंक कॉपी हो गया!")).catch(()=>{});}
    else if(acn==="save"){e.stopPropagation();openFolderPicker(id);}
    else if(acn==="f-close"){closeFld(false);}
    else if(acn==="f-tog"){toggleInFolder(a.dataset.fid,id);renderFolderPicker();}
    else if(acn==="f-open-all"){openSavedFolders();}
    else if(acn==="f-tab"){actF=a.dataset.fid||"ALL";if(fldMode==="list")renderSavedModal();renderSH();}
    else if(acn==="f-del"){deleteFolder(a.dataset.fid);if(fldMode==="list")renderSavedModal();}
    else if(acn==="unsave"){
      const fid=a.dataset.fid||"ALL";
      if(fid==="ALL"){st.folders.forEach(f=>{f.ids=f.ids.filter(x=>x!==id);});}
      else{const f=st.folders.find(x=>x.id===fid);if(f)f.ids=f.ids.filter(x=>x!==id);}
      sv();renderSH();renderFeed();if(fldMode==="list")renderSavedModal();tst("खबर हटाई गई");
    }
    else if(acn==="del"){
      if(!admUser)return;
      if(db&&String(id).startsWith("live_")){db.collection(COL).doc(id).delete().then(()=>tst("लाइव खबर डिलीट हुई")).catch(()=>tst("डिलीट नहीं हो सका"));}
      else{st.posts=st.posts.filter(x=>x.id!==id);renderAdm();renderFeed();tst("खबर हटाई गई");}
    }
    else if(acn==="speak"){const p=st.posts.find(x=>x.id===id);if(p&&"speechSynthesis"in window){window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(p.t+"। "+p.s);u.lang="hi-IN";window.speechSynthesis.speak(u);tst("ऑडियो शुरू हुआ...");}}
  });
  const resetImg=()=>{pendingImg="";if($("aimg"))$("aimg").value="";if($("apwrap"))$("apwrap").classList.add("hid");if($("aprev"))$("aprev").src="";};
  if($("aimg"))$("aimg").onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const max=720,sc=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext("2d").drawImage(im,0,0,c.width,c.height);pendingImg=c.toDataURL("image/jpeg",0.72);if($("aprev"))$("aprev").src=pendingImg;if($("apwrap"))$("apwrap").classList.remove("hid");tst("फ़ोटो तैयार है!");};im.src=rd.result;};rd.readAsDataURL(f);};
  if($("aclr"))$("aclr").onclick=resetImg;
  document.addEventListener("submit",e=>{
    if(e.target.id==="chFldForm"){
      e.preventDefault();
      const inp=e.target.querySelector("input");
      const autoId=e.target.dataset.auto||"";
      const created=createFolder(inp?inp.value:"",autoId);
      if(created){
        if(inp)inp.value="";
        if(fldMode==="pick")renderFolderPicker();
        else if(fldMode==="list"){actF=created.id;renderSavedModal();}
      }
      return;
    }
    const cf=e.target.closest("[data-cf]");
    if(cf){e.preventDefault();const inp=cf.querySelector("input"),v=inp.value.trim();if(!v)return;const arr=(st.cm[cf.dataset.cf]=st.cm[cf.dataset.cf]||[]);arr.push({u:st.name||"पाठक",x:v,own:true,ts:Date.now(),likes:[],dislikes:[]});sv();syncDoc(cf.dataset.cf,{cm:arr});hapticPop();tst("कमेंट जुड़ गया!");return renderFeed();}
    if(e.target.id==="lform"){
      e.preventDefault();if(!auth)return tst("Firebase लोड नहीं हुआ");
      auth.signInWithEmailAndPassword($("lemail").value.trim(),$("lpass").value).then(()=>{hapticPop();tst("एडमिन लॉगिन सफल!");e.target.reset();}).catch(()=>tst("ईमेल या पासवर्ड गलत है!"));
      return;
    }
    if(e.target.id==="aform"){
      e.preventDefault();if(!admUser||!db)return tst("पहले एडमिन लॉगिन करें!");
      const t=$("at").value.trim(),s=$("as").value.trim();if(!t||!s)return;
      const btn=$("pubBtn");if(btn)btn.textContent="प्रकाशित हो रहा है...";
      const id="live_"+Date.now(),dt=new Date().toLocaleTimeString("hi-IN",{hour:"2-digit",minute:"2-digit"});
      const post={id,ts:Date.now(),cat:$("ac").value,tags:[$("ag").value],brk:!!($("abrk")&&$("abrk").checked),t,s,b:$("ab").value.trim()||s,pts:[],by:"एडमिन डेस्क",loc:getLoc().city||"बलरामपुर",tm:"आज, "+dt,e:"📰",img:pendingImg,rx:{like:1,heart:0,laugh:0,wow:0,sad:0,angry:0,pray:0},cm:[]};
      db.collection(COL).doc(id).set(post).then(()=>{
        e.target.reset();resetImg();if(btn)btn.textContent="लाइव प्रकाशित करें";
        hapticPop();tst("खबर सभी के लिए लाइव हो गई!");go("home");
      }).catch(()=>{if(btn)btn.textContent="लाइव प्रकाशित करें";tst("सेव नहीं हुई — Firestore Rules चेक करें");});
    }
  });
  if($("mbtn"))$("mbtn").onclick=()=>openSB(true,false);
  if($("sbCls"))$("sbCls").onclick=()=>openSB(false,false);
  if($("sbBg"))$("sbBg").onclick=()=>openSB(false,false);
  if($("sbInst"))$("sbInst").onclick=()=>{openSB(false,false);doInstall();};
  if($("instNow"))$("instNow").onclick=doInstall;
  if($("instHide"))$("instHide").onclick=()=>{if($("instBar"))$("instBar").classList.add("hid");};
  if($("sbNoti")&&!$("sbNoti").onclick)$("sbNoti").onclick=toggleNoti;
  if($("brkBar"))$("brkBar").onclick=()=>{if($("brkBar"))$("brkBar").classList.add("hid");if(brkId)openR(brkId);};
  if($("brkCls"))$("brkCls").onclick=e=>{e.stopPropagation();if($("brkBar"))$("brkBar").classList.add("hid");};
  if($("brand"))$("brand").onclick=()=>go("home");
  if($("fm"))$("fm").onclick=()=>{st.fs=Math.max(.9,+(st.fs-.08).toFixed(2));sv();applyPrefs();};
  if($("fp"))$("fp").onclick=()=>{st.fs=Math.min(1.35,+(st.fs+.08).toFixed(2));sv();applyPrefs();};
  if($("q"))$("q").oninput=()=>{qStr=$("q").value;renderFeed();};
  if($("rCls"))$("rCls").onclick=()=>closeR(false);
  window.addEventListener("popstate",()=>{
    if(skipPop){skipPop=false;return;}
    const fm=$("chFldMod"),rm=$("rMod"),sb=$("sb");
    if(fm&&fm.classList.contains("open")){closeFld(true);return;}
    if(rm&&!rm.classList.contains("hid")){closeR(true);return;}
    if(sb&&sb.classList.contains("open")){openSB(false,true);return;}
    if(curTab!=="home"){go("home",true);return;}
  });
  if($("sname"))$("sname").onclick=()=>{st.name=$("uname").value.trim()||"पाठक";sv();applyPrefs();tst("नाम सेव हुआ!");};
  if($("sndbtn"))$("sndbtn").onclick=()=>{st.snd=!st.snd;sv();applyPrefs();};
  if($("rstbtn"))$("rstbtn").onclick=()=>{if(confirm("लोकल डेटा रीसेट करें?")){localStorage.removeItem(K);localStorage.removeItem("ch_bm");st=DEF();ensureFolders();applyPrefs();renderFeed();tst("रीसेट हो गया");}};
  if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
  window.CharchifyAppSync={openStory:openR,refresh:()=>{try{const d=JSON.parse(localStorage.getItem(K)||"{}");if(d.rx)st.rx=d.rx;if(d.cm)st.cm=d.cm;if(d.folders)st.folders=d.folders;if(d.saved)st.saved=d.saved;ensureFolders();renderFeed();renderSH();}catch(e){}},openFolders:openFolderPicker};
  sv();applyPrefs();renderFeed();
})();
