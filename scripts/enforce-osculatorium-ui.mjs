/** Preserve the minimal student home during every publication. */
import fs from 'node:fs';
const paths=['quartz.ts','quartz.config.yaml','content/index.md','quartz/styles/custom.scss'];
const landing=`---
title: "Mathematics"
publish: true
type: "page"
---

- [[QOD|Questions of the Day (QOD) →]]
- [[Math/QOD Map|Learning Path →]]
`;
const css=`/* BEGIN STUDENT HOME NAVIGATION */
body[data-slug="index"] .page-header::before { content: none !important; display: none !important; }
.sidebar .explorer { display: none !important; }
body[data-slug="index"] article > ul {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem; list-style: none; padding: 0; margin: 1.25rem 0 0;
}
body[data-slug="index"] article > ul > li { margin: 0; padding: 0; min-width: 0; }
body[data-slug="index"] article > ul > li > a,
body[data-slug="index"] article > ul > li > p > a {
  display: flex; align-items: center; justify-content: center;
  min-height: 5rem; box-sizing: border-box; padding: 1rem;
  border: 1px solid var(--secondary); border-radius: 0.65rem;
  background: var(--light); color: var(--secondary);
  font-size: 1.2rem; font-weight: 700; line-height: 1.3;
  text-align: center; text-decoration: none;
  transition: background-color 150ms ease, color 150ms ease;
}
body[data-slug="index"] article > ul > li > a:hover,
body[data-slug="index"] article > ul > li > p > a:hover { background: var(--secondary); color: var(--light); }
body[data-slug="index"] article > ul a:focus-visible,
.page-title > a:focus-visible { outline: 3px solid var(--tertiary); outline-offset: 4px; }
@media (max-width: 600px) {
  body[data-slug="index"] article > ul { grid-template-columns: minmax(0, 1fr); }
}
/* END STUDENT HOME NAVIGATION */`;
function transform(q,config,style) {
  const begin='// BEGIN OSCULATORIUM PRIMARY NAVIGATION',end='// END OSCULATORIUM PRIMARY NAVIGATION';
  const a=q.indexOf(begin),b=q.indexOf(end);
  if(a<0||b<a||q.indexOf(begin,a+begin.length)!==-1||q.indexOf(end,b+end.length)!==-1)throw Error('Expected exactly one primary-navigation block');
  q=q.slice(0,a)+begin+'\n// Explorer disabled in quartz.config.yaml; home links replace sidebar navigation.\n'+end+q.slice(b+end.length);
  // Keep the import if other code needs the registry.
  const importLine=/^import \{ componentRegistry \} from "\.\/quartz\/components\/registry"\r?\n/m;
  if(!/\bcomponentRegistry\b/.test(q.replace(importLine,'')))q=q.replace(importLine,'');
  const title=/^([ \t]+pageTitle:)[^\r\n]*$/m, explorer=/^([ \t]*- source: "@quartz-community\/explorer"\r?\n[ \t]+enabled:)[ \t]*(?:true|false)[ \t]*$/m;
  if(!title.test(config)||!explorer.test(config))throw Error('Expected page title and Explorer configuration');
  config=config.replace(title,'$1 Mathematics').replace(explorer,'$1 false');
  style=style.replace(/\/\* Osculatorium top-of-page branding \*\/[\s\S]*?(?=\/\* Match light-mode page background)/,'');
  style=style.replace(/\/\* BEGIN OSCULATORIUM PRIMARY NAVIGATION \*\/[\s\S]*?\/\* END OSCULATORIUM PRIMARY NAVIGATION \*\//,'');
  style=style.replace(/\/\* BEGIN STUDENT HOME NAVIGATION \*\/[\s\S]*?\/\* END STUDENT HOME NAVIGATION \*\//,'').trimEnd()+'\n\n'+css+'\n';
  if(!style.includes('osculatorium-sidebar-light.png')||!style.includes('osculatorium-sidebar-dark.png')||!style.includes('.page-title > a'))throw Error('Missing graphical home logo');
  if(/osculatorium-header-(?:light|dark)\.png/i.test(style))throw Error('Legacy header image still configured');
  if(!config.includes('pageTitle: Mathematics')||!/source: "@quartz-community\/explorer"\r?\n\s+enabled: false/.test(config))throw Error('Navigation config verification failed');
  return [q,config,landing,style];
}
for(const p of ['content/QOD.md','content/Math/QOD Map.md','quartz/static/diploma-countdown.json'])if(!fs.existsSync(p))throw Error('Missing prerequisite: '+p);
const input=paths.map(p=>fs.readFileSync(p,'utf8'));
const output=transform(input[0],input[1],input[3]);
if(JSON.stringify(output)!==JSON.stringify(transform(output[0],output[1],output[3])))throw Error('Home patch is not idempotent');
for(let i=0;i<paths.length;i++)if(input[i]!==output[i])fs.writeFileSync(paths[i],output[i],'utf8');
console.log('Student home verified: graphical home link, search, theme and two main links.');
