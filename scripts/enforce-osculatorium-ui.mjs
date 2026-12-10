/** Preserve the minimal student home during every publication. */
import fs from 'node:fs';
const paths=['quartz.ts','quartz.config.yaml','content/index.md','quartz/styles/custom.scss'];
const landing=`---
title: "Mathematics"
publish: true
type: "page"
---

- [**Diploma Preparation** *Prepare for the Math 30-1 or Math 30-2 diploma exam with focused, diploma-style practice by course and topic.* **Practise for your diploma →**](https://mariopineda.github.io/poetry-of-logical-ideas/static/diploma-preparation/)
- [**Learning Path** *Discover how mathematical ideas connect, identify what to review and find your next steps in learning.* **Explore the Learning Path →**](<./Math/QOD Map.md>)
`;
const css=`/* BEGIN STUDENT HOME NAVIGATION */
body[data-slug="index"] .page-header::before { content: none !important; display: none !important; }
.sidebar .explorer { display: none !important; }
body[data-slug="index"] article ul:has(> li > a > strong),
body[data-slug="index"] article ul:has(> li > p > a > strong) {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(0.85rem, 2vw, 1.4rem);
  list-style: none;
  padding: 0;
  margin: 1.5rem 0 0;
  align-items: stretch;
}
body[data-slug="index"] article ul:has(> li > a > strong) > li,
body[data-slug="index"] article ul:has(> li > p > a > strong) > li {
  --home-accent: #284b63;
  --home-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.65' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m2 9 10-5 10 5-10 5-10-5Z'/%3E%3Cpath d='M6 11v6c3 3 9 3 12 0v-6M22 9v7'/%3E%3C/svg%3E");
  min-width: 0;
  margin: 0;
  padding: 0;
  display: flex;
}
body[data-slug="index"] article ul:has(> li > a > strong) > li:nth-child(2),
body[data-slug="index"] article ul:has(> li > p > a > strong) > li:nth-child(2) {
  --home-accent: #416b54;
  --home-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.65' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='9' y='2' width='6' height='6' rx='1'/%3E%3Crect x='2' y='16' width='6' height='6' rx='1'/%3E%3Crect x='16' y='16' width='6' height='6' rx='1'/%3E%3Cpath d='M12 8v4M5 16v-4h14v4'/%3E%3C/svg%3E");
}
html[saved-theme="dark"] body[data-slug="index"] article ul > li { --home-accent: #a8c7dc; }
html[saved-theme="dark"] body[data-slug="index"] article ul > li:nth-child(2) { --home-accent: #a7cbb3; }
body[data-slug="index"] article ul > li > p:has(> a > strong) { display: flex; flex: 1; margin: 0; }
body[data-slug="index"] article ul > li > a:has(> strong + em),
body[data-slug="index"] article ul > li > p > a:has(> strong + em) {
  position: relative;
  isolation: isolate;
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.8rem;
  box-sizing: border-box;
  min-height: 16rem;
  min-width: 0;
  padding: clamp(1.1rem, 2.8vw, 1.65rem);
  border: 1px solid color-mix(in srgb, var(--home-accent) 32%, var(--lightgray));
  border-top: 4px solid var(--home-accent);
  border-radius: 0.85rem;
  background: color-mix(in srgb, var(--light) 97%, var(--home-accent));
  color: var(--home-accent);
  box-shadow: 0 3px 12px rgba(0,0,0,0.06);
  font-weight: 400;
  text-decoration: none;
  transition: transform 160ms ease, box-shadow 160ms ease, border-color 160ms ease;
}
body[data-slug="index"] article ul > li a:has(> strong + em)::before {
  content: "";
  width: 3rem;
  height: 3rem;
  border-radius: 0.65rem;
  background: color-mix(in srgb, var(--home-accent) 12%, var(--light));
  flex: 0 0 auto;
}
body[data-slug="index"] article ul > li a:has(> strong + em)::after {
  content: "";
  position: absolute;
  top: calc(clamp(1.1rem, 2.8vw, 1.65rem) + 0.66rem);
  left: calc(clamp(1.1rem, 2.8vw, 1.65rem) + 0.66rem);
  width: 1.68rem;
  height: 1.68rem;
  background: var(--home-accent);
  mask: var(--home-icon) center / contain no-repeat;
  -webkit-mask: var(--home-icon) center / contain no-repeat;
  pointer-events: none;
}
body[data-slug="index"] article ul > li a:has(> strong + em) > strong:first-of-type {
  font-family: var(--headerFont);
  color: var(--home-accent);
  font-size: clamp(1.25rem, 2.2vw, 1.65rem);
  font-weight: 700;
  line-height: 1.22;
}
body[data-slug="index"] article ul > li a:has(> strong + em) > em {
  display: block;
  color: var(--darkgray);
  font-style: normal;
  font-size: 1rem;
  line-height: 1.55;
}
body[data-slug="index"] article ul > li a:has(> strong + em) > strong:last-of-type {
  display: block;
  margin-top: auto;
  padding-top: 0.75rem;
  color: var(--home-accent);
  font-size: 0.98rem;
  line-height: 1.35;
  font-weight: 700;
  transition: transform 160ms ease;
}
body[data-slug="index"] article ul > li a:has(> strong + em):hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 24px rgba(0,0,0,0.12);
  border-color: var(--home-accent);
  text-decoration: none;
}
body[data-slug="index"] article ul > li a:has(> strong + em):hover > strong:last-of-type { transform: translateX(4px); }
body[data-slug="index"] article ul > li a:has(> strong + em):focus-visible,
.page-title > a:focus-visible { outline: 3px solid var(--tertiary); outline-offset: 4px; }
@media (max-width: 650px) {
  body[data-slug="index"] article ul:has(> li > a > strong),
  body[data-slug="index"] article ul:has(> li > p > a > strong) { grid-template-columns: minmax(0, 1fr); }
  body[data-slug="index"] article ul > li a:has(> strong + em) { min-height: 13rem; }
}
@media (prefers-reduced-motion: reduce) {
  body[data-slug="index"] article ul > li a:has(> strong + em),
  body[data-slug="index"] article ul > li a:has(> strong + em) > strong:last-of-type { transition: none; transform: none !important; }
}
/* CHC-STUDENT-HOME-V1.4 */
body[data-slug="index"] article ul > li a:has(> strong + em) .external-icon { display: none !important; }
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
