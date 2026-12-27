(function(){
  const getLoc = () => { try { return JSON.parse(localStorage.getItem('ch_loc')) || { state:'उत्तर प्रदेश', city:'बलरामपुर' }; } catch(e){ return { state:'उत्तर प्रदेश', city:'बलरामपुर' }; } };
  const getLang = () => { try { return JSON.parse(localStorage.getItem('ch_lang')) || { code:'hi', name:'हिन्दी' }; } catch(e){ return { code:'hi', name:'हिन्दी' }; } };

  // 1. Android Back Button Fix (ऐप बंद होने से रोकना)
  let pushed = false;
  function pushNav(){ if(!pushed){ history.pushState({ chdb: 1 }, ''); pushed = true; } }

  document.addEventListener('click', (e) => {
    const tab = e.target.closest('.chdb-tab');
    if(tab && tab.dataset.tab !== 'home') pushNav();
    if(tab && tab.dataset.tab === 'home') pushed = false;
    if(e.target.closest('#chdb-r-loc, #chdb-r-lang, #chdb-r-topics, #chdb-r-fb')) pushNav();
    if(e.target.closest('#chdb-save-loc, #chdb-save-lang')) setTimeout(syncCityTab, 180);
  });

  window.addEventListener('popstate', () => {
    const modal = document.querySelector('.chdb-modal.open');
    if(modal){ modal.classList.remove('open'); pushNav(); return; }
    const pv = document.getElementById('chdb-profile-view');
    const vv = document.getElementById('chdb-video-view');
    if((pv && pv.classList.contains('open')) || (vv && vv.classList.contains('open'))){
      const homeBtn = document.querySelector('.chdb-tab[data-tab="home"]');
      if(homeBtn) homeBtn.click();
      pushed = false;
    }
  });

  // 2. चुने गए शहर का टैब अपडेट करना और लाइव लोकल न्यूज़ दिखाना
  let cityTab = null;
  const feedBox = document.createElement('div');
  feedBox.id = 'chdb-city-feed';
  feedBox.style.cssText = 'display:none;padding:10px 14px 80px;font-family:system-ui,-apple-system,sans-serif;';

  function findCityTab(){
    if(cityTab) return cityTab;
    const btns = Array.from(document.querySelectorAll('button, a, .cat, .tab, .pill'));
    cityTab = btns.find(b => b.textContent && b.textContent.trim() === 'बलरामपुर');
    if(cityTab){
      cityTab.setAttribute('data-city-tab', '1');
      cityTab.addEventListener('click', (e) => {
        e.stopImmediatePropagation();
        e.preventDefault();
        openCityNews();
      }, true);
    }
    return cityTab;
  }

  function syncCityTab(){
    const tab = findCityTab();
    const loc = getLoc();
    if(tab) tab.textContent = loc.city;
    if(feedBox.style.display === 'block') openCityNews();
  }

  async function openCityNews(){
    const loc = getLoc();
    const lang = getLang();
    const mainFeed = document.querySelector('#feed, #newsList, main, .feed');
    if(mainFeed && !feedBox.parentNode) mainFeed.parentNode.insertBefore(feedBox, mainFeed);
    if(mainFeed) mainFeed.style.display = 'none';
    feedBox.style.display = 'block';
    feedBox.innerHTML = `<div style="padding:18px;text-align:center;color:#64748b;font-weight:700">📍 ${loc.city}, ${loc.state} की ताज़ा ख़बरें लोड हो रही हैं...</div>`;

    try {
      const q = encodeURIComponent(`${loc.city} ${loc.state} news`);
      const hl = lang.code || 'hi';
      const rss = `https://news.google.com/rss/search?q=${q}&hl=${hl}&gl=IN&ceid=IN:${hl}`;
      const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rss)}`);
      const data = await res.json();
      const items = (data.items || []).slice(0, 15);
      if(!items.length) throw new Error('empty');
      feedBox.innerHTML = `<div style="font-weight:800;font-size:.95rem;margin-bottom:10px;color:#d32f2f">📍 ${loc.city} (${loc.state}) — ताज़ा लोकल ख़बरें</div>` +
        items.map(it => `
          <a href="${it.link}" target="_blank" style="display:block;text-decoration:none;color:inherit;background:var(--card,#fff);border:1px solid #e2e8f0;border-radius:14px;padding:13px;margin-bottom:10px;box-shadow:0 2px 8px rgba(0,0,0,.04)">
            <div style="font-size:.72rem;color:#d32f2f;font-weight:700;margin-bottom:4px">LOCAL • ${loc.city}</div>
            <div style="font-size:.96rem;font-weight:800;line-height:1.4;margin-bottom:6px">${it.title}</div>
            <div style="font-size:.74rem;color:#64748b">${(it.pubDate || '').slice(0,16)} • पूरा पढ़ें ›</div>
          </a>`).join('');
    } catch(err){
      feedBox.innerHTML = `<div style="padding:20px;text-align:center;color:#64748b">अभी ${loc.city} की ख़बरें लोड नहीं हो सकीं। कृपया इंटरनेट चेक करें और दोबारा प्रयास करें।</div>`;
    }
  }

  // दूसरे टैब (प्रमुख, देश, राजनीति, दुनिया) पर क्लिक करने पर नॉर्मल न्यूज़ वापस लाना
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button, a');
    if(!b || b === cityTab || b.closest('#chdb-nav, #chdb-profile-view, #chdb-video-view, .chdb-modal, #chdb-city-feed')) return;
    if(['प्रमुख','देश','राजनीति','दुनिया'].includes(b.textContent.trim())){
      feedBox.style.display = 'none';
      const mainFeed = document.querySelector('#feed, #newsList, main, .feed');
      if(mainFeed) mainFeed.style.display = '';
    }
  });

  window.addEventListener('load', () => setTimeout(syncCityTab, 350));
})();
