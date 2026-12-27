(function(){
  if(document.getElementById('chcomm-css')) return;

  const st = document.createElement('style');
  st.id = 'chcomm-css';
  st.textContent = `
    .chc-wrap { padding:12px; padding-bottom:96px; font-family:system-ui,-apple-system,sans-serif; color:#0f172a; }
    body[data-theme="dark"] .chc-wrap { color:#f1f5f9; }
    .chc-card { background:#fff; border:1px solid #e2e8f0; border-radius:14px; padding:12px; margin-bottom:12px; box-shadow:0 2px 8px rgba(0,0,0,.04); }
    body[data-theme="dark"] .chc-card { background:#111827; border-color:#1f2937; }
    .chc-row { display:flex; align-items:center; gap:10px; }
    .chc-av { width:40px; height:40px; border-radius:50%; background:#d32f2f; color:#fff; display:grid; place-items:center; font-weight:800; flex-shrink:0; }
    .chc-inp, .chc-sel, .chc-ta { width:100%; box-sizing:border-box; padding:10px 12px; border-radius:10px; border:1px solid #cbd5e1; background:transparent; color:inherit; font-size:.9rem; margin-bottom:8px; }
    body[data-theme="dark"] .chc-inp, body[data-theme="dark"] .chc-sel, body[data-theme="dark"] .chc-ta { border-color:#334155; background:#0f172a; }
    .chc-btn { background:#d32f2f; color:#fff; border:none; border-radius:10px; padding:9px 14px; font-weight:700; font-size:.85rem; cursor:pointer; }
    .chc-btn.sec { background:#334155; }
    .chc-cats { display:flex; gap:6px; overflow-x:auto; padding-bottom:8px; margin-bottom:10px; }
    .chc-chip { border:1px solid #cbd5e1; background:#fff; color:#0f172a; padding:6px 12px; border-radius:99px; font-size:.78rem; font-weight:700; white-space:nowrap; cursor:pointer; }
    body[data-theme="dark"] .chc-chip { background:#111827; color:#f1f5f9; border-color:#334155; }
    .chc-chip.on { background:#d32f2f; color:#fff; border-color:#d32f2f; }
    .chc-img { width:100%; max-height:280px; object-fit:cover; border-radius:10px; margin-top:8px; display:block; }
    .chc-acts { display:flex; gap:10px; margin-top:10px; padding-top:8px; border-top:1px solid #e2e8f0; }
    body[data-theme="dark"] .chc-acts { border-color:#1f2937; }
    .chc-abtn { flex:1; background:transparent; border:none; color:inherit; font-weight:700; font-size:.84rem; padding:6px; border-radius:8px; cursor:pointer; }
    .chc-cmt-box { margin-top:8px; padding-top:8px; border-top:1px dashed #cbd5e1; }
    .chc-cmt { font-size:.82rem; padding:6px 8px; border-radius:8px; background:#f8fafc; margin-bottom:5px; }
    body[data-theme="dark"] .chc-cmt { background:#0f172a; }
    .chc-stat { display:grid; grid-template-columns:repeat(3,1fr); gap:8px; margin:10px 0; text-align:center; }
    .chc-stat div { background:#f8fafc; border-radius:10px; padding:8px; font-weight:800; }
    body[data-theme="dark"] .chc-stat div { background:#0f172a; }
  `;
  document.head.appendChild(st);

  const CATS = ['सभी', 'लोकल अलर्ट', 'देश-दुनिया', 'राजनीति', 'पढ़ाई-लिखाई', 'घर-परिवार'];
  let activeCat = 'सभी', currentUser = null, db = null, auth = null;

  function initFirebase(){
    try {
      if(window.firebase && firebase.apps && firebase.apps.length){
        auth = firebase.auth();
        db = firebase.firestore();
        auth.onAuthStateChanged(u => { currentUser = u; renderAll(); });
      }
    } catch(e){}
  }

  const localGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch(e){ return d; } };
  const localSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };

  function getLocalPosts(){ return localGet('chc_posts_v1', []); }
  function saveLocalPosts(p){ localSet('chc_posts_v1', p); }

  function getProfile(){
    return localGet('chc_profile_v1', {
      name: currentUser?.email?.split('@')[0] || 'पाठक',
      city: 'बलरामपुर',
      bio: 'Charchify कम्युनिटी सदस्य'
    });
  }

  async function addPost(text, category, photoData){
    const prof = getProfile();
    const post = {
      id: 'p_' + Date.now(),
      authorName: prof.name,
      authorCity: prof.city,
      uid: currentUser?.uid || 'guest',
      text,
      category,
      photo: photoData || '',
      likes: [],
      comments: [],
      createdAt: Date.now()
    };
    const list = getLocalPosts();
    list.unshift(post);
    saveLocalPosts(list);

    if(db){
      try { await db.collection('community_posts').doc(post.id).set(post); } catch(e){}
    }
    renderAll();
  }

  async function toggleLike(postId){
    const list = getLocalPosts();
    const actor = currentUser?.uid || getProfile().name;
    const p = list.find(x => x.id === postId);
    if(!p) return;
    p.likes = p.likes || [];
    const idx = p.likes.indexOf(actor);
    if(idx >= 0) p.likes.splice(idx, 1); else p.likes.push(actor);
    saveLocalPosts(list);
    if(db){ try { await db.collection('community_posts').doc(postId).update({ likes: p.likes }); } catch(e){} }
    renderAll();
  }

  async function addComment(postId, text){
    if(!text.trim()) return;
    const prof = getProfile();
    const list = getLocalPosts();
    const p = list.find(x => x.id === postId);
    if(!p) return;
    p.comments = p.comments || [];
    p.comments.push({ author: prof.name, text: text.trim(), time: new Date().toLocaleTimeString('hi-IN', { hour:'2-digit', minute:'2-digit' }) });
    saveLocalPosts(list);
    if(db){ try { await db.collection('community_posts').doc(postId).update({ comments: p.comments }); } catch(e){} }
    renderAll();
  }

  function ensureContainer(){
    let box = document.getElementById('chc-community-root');
    if(!box){
      box = document.createElement('div');
      box.id = 'chc-community-root';
      box.className = 'chc-wrap';
      const target = document.querySelector('#feed, #newsList, main, .feed') || document.body;
      target.parentNode ? target.parentNode.insertBefore(box, target) : document.body.appendChild(box);
      const old = document.getElementById('chpro-feed');
      if(old) old.style.display = 'none';
      if(target !== document.body) target.style.display = 'none';
    }
    return box;
  }

  function renderProfileBox(){
    const prof = getProfile();
    const posts = getLocalPosts().filter(p => p.authorName === prof.name);
    const totalLikes = posts.reduce((s, p) => s + (p.likes?.length || 0), 0);
    return `
      <div class="chc-card">
        <div class="chc-row">
          <div class="chc-av">${(prof.name || 'च')[0].toUpperCase()}</div>
          <div style="flex:1">
            <div style="font-weight:800;font-size:1rem">${prof.name}</div>
            <div style="font-size:.78rem;color:#64748b">${prof.city} • ${currentUser ? currentUser.email : 'लोकल प्रोफ़ाइल'}</div>
          </div>
          <button class="chc-btn sec" id="chc-edit-prof">प्रोफ़ाइल</button>
        </div>
        <div class="chc-stat">
          <div>${posts.length}<div style="font-size:.7rem;color:#64748b">पोस्ट</div></div>
          <div>${totalLikes}<div style="font-size:.7rem;color:#64748b">लाइक्स</div></div>
          <div>${currentUser ? 'लॉगिन' : 'गेस्ट'}<div style="font-size:.7rem;color:#64748b">स्थिति</div></div>
        </div>
        <div id="chc-prof-form" style="display:none">
          <input class="chc-inp" id="chc-pname" placeholder="आपका नाम" value="${prof.name}"/>
          <input class="chc-inp" id="chc-pcity" placeholder="आपका शहर / जिला" value="${prof.city}"/>
          <input class="chc-inp" id="chc-pbio" placeholder="बायो" value="${prof.bio}"/>
          <button class="chc-btn" id="chc-save-prof">सेव करें</button>
          ${!currentUser && auth ? `
            <hr style="margin:12px 0;border:none;border-top:1px solid #e2e8f0"/>
            <input class="chc-inp" id="chc-email" type="email" placeholder="ईमेल (लॉगिन/रजिस्टर)"/>
            <input class="chc-inp" id="chc-pass" type="password" placeholder="पासवर्ड (कम से कम 6 अक्षर)"/>
            <div style="display:flex;gap:8px">
              <button class="chc-btn" style="flex:1" id="chc-login">लॉगिन</button>
              <button class="chc-btn sec" style="flex:1" id="chc-signup">नया खाता</button>
            </div>` : (currentUser ? `<button class="chc-btn sec" style="width:100%;margin-top:8px" id="chc-logout">लॉगआउट</button>` : '')}
        </div>
      </div>`;
  }

  function renderComposer(){
    return `
      <div class="chc-card">
        <div style="font-weight:800;margin-bottom:8px">✍️ अपनी बात / घटना शेयर करें</div>
        <select class="chc-sel" id="chc-cat">
          ${CATS.slice(1).map(c => `<option value="${c}">${c}</option>`).join('')}
        </select>
        <textarea class="chc-ta" id="chc-txt" rows="3" placeholder="देश-दुनिया, राजनीति, पढ़ाई, परिवार या आज कहाँ एक्सीडेंट/चोरी हुई..."></textarea>
        <input class="chc-inp" id="chc-photo" type="file" accept="image/*"/>
        <button class="chc-btn" style="width:100%" id="chc-pub">पोस्ट पब्लिश करें</button>
      </div>`;
  }

  function renderFeed(){
    const posts = getLocalPosts().filter(p => activeCat === 'सभी' || p.category === activeCat);
    const chips = `<div class="chc-cats">${CATS.map(c => `<button class="chc-chip ${c===activeCat?'on':''}" data-cat="${c}">${c}</button>`).join('')}</div>`;
    if(!posts.length) return chips + `<div class="chc-card" style="text-align:center;color:#64748b">इस श्रेणी में अभी कोई पोस्ट नहीं है। ऊपर से पहली पोस्ट लिखें!</div>`;
    return chips + posts.map(p => `
      <div class="chc-card" data-pid="${p.id}">
        <div class="chc-row">
          <div class="chc-av">${(p.authorName||'च')[0].toUpperCase()}</div>
          <div style="flex:1">
            <div style="font-weight:800;font-size:.92rem">${p.authorName} <span style="font-size:.72rem;color:#d32f2f">• ${p.category}</span></div>
            <div style="font-size:.73rem;color:#64748b">${p.authorCity || ''} • ${new Date(p.createdAt).toLocaleString('hi-IN')}</div>
          </div>
        </div>
        <div style="margin-top:8px;line-height:1.55;white-space:pre-line">${p.text}</div>
        ${p.photo ? `<img class="chc-img" src="${p.photo}"/>` : ''}
        <div class="chc-acts">
          <button class="chc-abtn chc-like">👍 लाइक (${p.likes?.length || 0})</button>
          <button class="chc-abtn chc-cmt-tog">💬 कमेंट (${p.comments?.length || 0})</button>
          <button class="chc-abtn chc-share">📤 शेयर</button>
        </div>
        <div class="chc-cmt-box">
          ${(p.comments||[]).map(c => `<div class="chc-cmt"><b>${c.author}:</b> ${c.text} <span style="color:#94a3b8;font-size:.7rem">${c.time||''}</span></div>`).join('')}
          <div style="display:flex;gap:6px;margin-top:6px">
            <input class="chc-inp chc-cinput" style="margin:0;flex:1" placeholder="कमेंट लिखें..."/>
            <button class="chc-btn chc-csend">भेजें</button>
          </div>
        </div>
      </div>`).join('');
  }

  function renderAll(){
    const root = ensureContainer();
    root.innerHTML = renderProfileBox() + renderComposer() + renderFeed();

    root.querySelector('#chc-edit-prof').onclick = () => {
      const f = root.querySelector('#chc-prof-form');
      f.style.display = f.style.display === 'none' ? 'block' : 'none';
    };
    root.querySelector('#chc-save-prof')?.addEventListener('click', () => {
      localSet('chc_profile_v1', {
        name: root.querySelector('#chc-pname').value.trim() || 'पाठक',
        city: root.querySelector('#chc-pcity').value.trim() || 'बलरामपुर',
        bio: root.querySelector('#chc-pbio').value.trim()
      });
      renderAll();
    });
    root.querySelector('#chc-login')?.addEventListener('click', async () => {
      const e = root.querySelector('#chc-email').value.trim(), pw = root.querySelector('#chc-pass').value;
      try { await auth.signInWithEmailAndPassword(e, pw); } catch(err){ alert(err.message); }
    });
    root.querySelector('#chc-signup')?.addEventListener('click', async () => {
      const e = root.querySelector('#chc-email').value.trim(), pw = root.querySelector('#chc-pass').value;
      try { await auth.createUserWithEmailAndPassword(e, pw); } catch(err){ alert(err.message); }
    });
    root.querySelector('#chc-logout')?.addEventListener('click', () => auth.signOut());

    root.querySelector('#chc-pub').onclick = () => {
      const txt = root.querySelector('#chc-txt').value.trim();
      const cat = root.querySelector('#chc-cat').value;
      const file = root.querySelector('#chc-photo').files[0];
      if(!txt && !file) return alert('कृपया कुछ लिखें या फ़ोटो चुनें');
      if(file){
        const r = new FileReader();
        r.onload = () => addPost(txt, cat, r.result);
        r.readAsDataURL(file);
      } else addPost(txt, cat, '');
    };

    root.querySelectorAll('.chc-chip').forEach(ch => ch.onclick = () => { activeCat = ch.dataset.cat; renderAll(); });
    root.querySelectorAll('.chc-card[data-pid]').forEach(card => {
      const pid = card.dataset.pid;
      card.querySelector('.chc-like')?.addEventListener('click', () => toggleLike(pid));
      card.querySelector('.chc-csend')?.addEventListener('click', () => {
        const inp = card.querySelector('.chc-cinput');
        addComment(pid, inp.value);
      });
      card.querySelector('.chc-share')?.addEventListener('click', () => {
        const t = card.querySelector('div[style*="white-space"]')?.textContent || 'Charchify पोस्ट';
        if(navigator.share) navigator.share({ title:'Charchify', text:t }).catch(()=>{});
        else window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank');
      });
    });
  }

  window.addEventListener('load', () => { initFirebase(); setTimeout(renderAll, 400); });
})();
