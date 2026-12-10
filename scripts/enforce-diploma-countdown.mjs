// OSC-DIPLOMA-COUNTDOWN-V1: persistent publisher/build integration.
import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd();
const p=x=>path.join(root,x);
const read=x=>fs.readFileSync(p(x),'utf8');
const write=(x,s)=>{if(!fs.existsSync(p(x))||read(x)!==s)fs.writeFileSync(p(x),s,'utf8')};
const prefix='quartz/static/';
const config=JSON.parse(read(prefix+'diploma-countdown.json').replace(/^\uFEFF/,''));
for(const k of ['enabled','showHome','showQods','showPrep','messages'])if(typeof config[k]!=='boolean')throw Error('Invalid boolean '+k);
if(!Array.isArray(config.courses)||!config.courses.length||config.courses.some(c=>!['30-1','30-2'].includes(c)))throw Error('Invalid courses');
// Alberta Time (ABT) is permanently UTC-06:00 from 2026-11-01.
// Do not depend on host ICU/tzdata: old runtimes may still apply seasonal offsets.
const exam=config.examDate+'T'+config.examTime+':00'+config.utcOffset;
const target=Date.parse(exam);
if(!/^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:00-06:00$/.test(exam)||!Number.isFinite(target)||config.examDate<'2026-11-01')throw Error('Invalid exam timestamp: expected Alberta Time UTC-06:00 on or after 2026-11-01');
const civil=new Date(target-6*3600000).toISOString().slice(0,16);
if(civil!==config.examDate+'T'+config.examTime)throw Error('Invalid Alberta civil date/time: '+exam);
console.log('Alberta Time verified: '+config.examDate+' '+config.examTime+' (ABT, UTC-06:00); UTC target '+new Date(target).toISOString());
const start='// BEGIN OSC-DIPLOMA-COUNTDOWN-V1',end='// END OSC-DIPLOMA-COUNTDOWN-V1';
const block=`${start}
config.plugins.transformers.push({
  name: "OscDiplomaCountdown",
  htmlPlugins() {
    return [() => (tree: any, file: any) => {
      const fm = file.data.frontmatter ?? {};
      const slug = String(file.data.slug ?? "").toLowerCase();
      const isHome = slug === "index";
      if (!isHome && fm.type !== "qod") return;
      const courses = stringList(fm.course ?? fm.courses).flatMap(c => {
        const m = c.normalize("NFKC").replace(/[\\u2010-\\u2015\\u2212]/g, "-").match(/(?:^|\\s)(30-[12])$/);
        return m ? [m[1]] : [];
      });
      if (!isHome && !courses.length) return;
      const children = tree.children ?? (tree.children = []);
      children.unshift({type:"element",tagName:"aside",properties:{className:["osc-diploma-countdown"],hidden:true,"data-osc-countdown":isHome?"home":"qod","data-courses":courses.join("|")},children:[]});
    }];
  },
  externalResources() {
    return {
      js: [{script:fs.readFileSync(path.resolve("quartz/static/diploma-countdown.js"),"utf8"),loadTime:"afterDOMReady",contentType:"inline"}],
      css: [{content:fs.readFileSync(path.resolve("quartz/static/diploma-countdown.css"),"utf8"),inline:true}],
    };
  },
} as any);
${end}`;
function replaceBlock(s,begin,end,replacement,anchor){const a=s.indexOf(begin),b=s.indexOf(end);if(a>=0||b>=0){if(a<0||b<a||s.indexOf(begin,a+begin.length)>=0||s.indexOf(end,b+end.length)>=0)throw Error('Inconsistent markers '+begin);return s.slice(0,a)+replacement+s.slice(b+end.length)}if(s.split(anchor).length!==2)throw Error('Expected one anchor: '+anchor);return s.replace(anchor,replacement+'\n'+anchor)}
let quartz=read('quartz.ts');if(!quartz.includes('function stringList(')||!quartz.includes('import fs from "node:fs"')||!quartz.includes('import path from "node:path"'))throw Error('Quartz integration prerequisites missing');quartz=replaceBlock(quartz,start,end,block,'export default config');
let prep=read(prefix+'diploma-preparation/index.html');prep=replaceBlock(prep,'<!-- BEGIN OSC-DIPLOMA-COUNTDOWN-ASSETS -->','<!-- END OSC-DIPLOMA-COUNTDOWN-ASSETS -->','<!-- BEGIN OSC-DIPLOMA-COUNTDOWN-ASSETS -->\n<link rel="stylesheet" href="../diploma-countdown.css"><script defer src="../diploma-countdown.js"></script>\n<!-- END OSC-DIPLOMA-COUNTDOWN-ASSETS -->','</head>');
const prepAnchor='<main class="shell">';if(!prep.includes('data-osc-countdown="prep"')){if(prep.split(prepAnchor).length!==2)throw Error('Prep mount anchor missing');prep=prep.replace(prepAnchor,prepAnchor+'\n<aside class="osc-diploma-countdown" data-osc-countdown="prep" hidden></aside>')}
let panel=read(prefix+'teacher-control-panel/index.html');const button='<a data-osc-countdown-settings="true" href="../diploma-countdown-settings/" target="_blank" rel="noopener noreferrer" style="display:block;padding:12px 13px;border:1px solid var(--border);border-radius:8px;font-weight:700;text-decoration:none;">Diploma Countdown Settings</a>';
if(!panel.includes('data-osc-countdown-settings="true"')){const anchor='<div id="ministry-qod-management"';if(panel.split(anchor).length!==2)throw Error('Teacher panel anchor missing');panel=panel.replace(anchor,button+'\n'+anchor)}
let workflow=read('.github/workflows/deploy.yml');const hook='      - name: Enforce Diploma Countdown\n        run: node scripts/enforce-diploma-countdown.mjs\n\n';if(!workflow.includes('node scripts/enforce-diploma-countdown.mjs')){const anchor='      - name: Build Quartz';if(workflow.split(anchor).length!==2)throw Error('Deployment build anchor missing');workflow=workflow.replace(anchor,hook+anchor)}
for(const [file,source] of [['quartz.ts',quartz],[prefix+'diploma-preparation/index.html',prep],[prefix+'teacher-control-panel/index.html',panel],['.github/workflows/deploy.yml',workflow]])write(file,source);
console.log('Diploma countdown guard passed: '+exam+'; enabled='+config.enabled);
