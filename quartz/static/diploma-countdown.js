/* OSC-DIPLOMA-COUNTDOWN-V1 */
(() => {
  if (window.oscDiplomaCountdown) return;
  window.oscDiplomaCountdown = true;
  const base = '/poetry-of-logical-ideas/static/';
  const configUrl = base + 'diploma-countdown.json';
  let config, target;
  const courseName = c => 'Math ' + c;
  const stages = [[30,'green','Build your confidence, one question at a time.'],[14,'blue','Consistency is the key to success.'],[6,'gold','Make every practice session count.'],[1,'orange','Stay focused. You\'re almost there.'],[-1,'red','Today is the day. Trust your preparation.']];
  function formatRemaining(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const days = Math.floor(total / 86400);
    const hours = Math.floor(total / 3600) % 24;
    const minutes = Math.floor(total / 60) % 60;
    const seconds = total % 60;
    const parts = [];
    if (days) parts.push(`${days} ${days === 1 ? 'day' : 'days'}`);
    if (hours) parts.push(`${hours} ${hours === 1 ? 'hour' : 'hours'}`);
    if (minutes) parts.push(`${minutes} min`);
    // Keep seconds visible even at zero so every tick is apparent.
    parts.push(`${seconds} sec`);
    if (parts.length === 1) return parts[0];
    return parts.slice(0, -1).join(', ') + ' and ' + parts.at(-1);
  }
  function eligible(el) {
    const kind = el.dataset.oscCountdown;
    if (!config?.enabled) return false;
    if (kind === 'home') return config.showHome;
    if (kind === 'prep') return config.showPrep;
    return config.showQods && (el.dataset.courses || '').split('|').some(c => config.courses.includes(c));
  }
  function render(el, now) {
    const left = target - now;
    if (!eligible(el) || !Number.isFinite(left) || left <= 0) {el.hidden=true; return;}
    const kind = el.dataset.oscCountdown;
    const courses = kind==='qod'||kind==='projection' ? config.courses.filter(c=>(el.dataset.courses||'').split('|').includes(c)) : config.courses;
    const stage = stages.find(s => left / 86400000 >= (s[0] < 0 ? 0 : s[0]+1)) || stages.at(-1);
    el.dataset.stage=stage[1];
    if (!el.firstChild) {
      const title=document.createElement('strong');title.className='osc-countdown-title';
      const clock=document.createElement('span');clock.className='osc-countdown-clock';
      const message=document.createElement('span');message.className='osc-countdown-message';
      const date=document.createElement('span');date.className='osc-countdown-date';
      el.append(title,clock,message,date);
      // CHC-STUDENT-HOME-V1.4: Diploma preparation has its own permanent card.
      // CHC-DIPLOMA-CLASSROOM-INVITATION-V2.2
      if(kind==='home'||kind==='qod') {
        const link=document.createElement('a');
        link.className='osc-countdown-practice-cta';
        link.href=base+'diploma-preparation/';
        link.textContent='Make every day count — practise for your diploma →';
        link.style.cssText='display:inline-flex;align-items:center;justify-content:center;max-width:100%;box-sizing:border-box;min-height:44px;padding:9px 16px;margin:4px 0 0;border-radius:8px;background:#175b67;color:#fff;text-decoration:none;font-size:.88rem;font-weight:700;line-height:1.4;text-align:center;white-space:normal;overflow-wrap:anywhere;';
        el.append(link);
      }
    }
    const updateText = (selector, value) => {
      const node = el.querySelector(selector);
      if (node.textContent !== value) node.textContent = value;
    };
    updateText('.osc-countdown-title', courses.map(courseName).join(' & ')+' Diploma Countdown');
    updateText('.osc-countdown-clock', formatRemaining(left));
    updateText('.osc-countdown-message', config.messages?stage[2]:'');
    if (!el.querySelector('.osc-countdown-date').textContent) {
      updateText('.osc-countdown-date', new Intl.DateTimeFormat('en-CA',{dateStyle:'long',timeStyle:'short',timeZone:'UTC'}).format(target-6*3600000)+' · Alberta Time (ABT)');
    }
    el.hidden=false;
  }
  function sync() {
    if(!config)return;
    // Quartz renders the article title outside the Markdown body. Move the
    // existing mount, not a clone, immediately before the actual page title.
    const original = [...document.querySelectorAll('[data-osc-countdown="qod"]')]
      .find(el => !el.closest('dialog.qod-present-dialog'));
    const heading = [...document.querySelectorAll('h1.article-title, .article-title')]
      .find(el => !el.closest('dialog, .popover'));
    if (original && heading && original.nextElementSibling !== heading) {
      heading.before(original);
    }
    const sheet=document.querySelector('dialog.qod-present-dialog[open] .qod-present-sheet');
    if(sheet && original && !sheet.querySelector('[data-osc-countdown="projection"]')) {
      const el=document.createElement('aside');el.className='osc-diploma-countdown';el.dataset.oscCountdown='projection';el.dataset.courses=original.dataset.courses;el.hidden=true;sheet.prepend(el);
      // The presentation collector can copy the original mount. Suppress any copied instance.
      sheet.querySelectorAll('[data-osc-countdown="qod"]').forEach(n=>n.remove());
    }
    const now=Date.now();document.querySelectorAll('[data-osc-countdown]').forEach(el=>render(el,now));
  }
  function start(){fetch(configUrl,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Countdown configuration unavailable');return r.json();}).then(c=>{if(c.utcOffset!=='-06:00'||c.examDate<'2026-11-01')throw Error('Invalid Alberta Time configuration');config=c;target=Date.parse(c.examDate+'T'+c.examTime+':00'+c.utcOffset);sync();setInterval(sync,1000);document.addEventListener('nav',sync);document.addEventListener('visibilitychange',sync);document.addEventListener('click',()=>requestAnimationFrame(sync));}).catch(()=>{});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
