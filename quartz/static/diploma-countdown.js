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
    const m = Math.max(0, Math.floor(ms / 60000));
    const days = Math.floor(m / 1440);
    const hours = Math.floor(m / 60) % 24;
    const minutes = m % 60;
    const parts = [];
    if (days) parts.push(`${days} ${days === 1 ? 'day' : 'days'}`);
    if (hours) parts.push(`${hours} ${hours === 1 ? 'hour' : 'hours'}`);
    if (minutes) parts.push(`${minutes} min`);
    if (!parts.length) return 'Less than 1 min';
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
      if(kind==='home'){const link=document.createElement('a');link.href=base+'diploma-preparation/';link.textContent='Practise for your diploma →';el.append(link);}
    }
    el.querySelector('.osc-countdown-title').textContent=courses.map(courseName).join(' & ')+' Diploma Countdown';
    el.querySelector('.osc-countdown-clock').textContent=formatRemaining(left);
    el.querySelector('.osc-countdown-message').textContent=config.messages?stage[2]:'';
    el.querySelector('.osc-countdown-date').textContent=new Intl.DateTimeFormat('en-CA',{dateStyle:'long',timeStyle:'short',timeZone:'UTC'}).format(target-6*3600000)+' · Alberta Time (ABT)';
    el.hidden=false;
  }
  function sync() {
    if(!config)return;
    const original=document.querySelector('article [data-osc-countdown="qod"]') || document.querySelector('[data-osc-countdown="qod"]');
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
