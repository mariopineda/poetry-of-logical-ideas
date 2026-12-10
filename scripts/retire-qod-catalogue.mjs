/** CHC-STUDENT-HOME-V1.4: retain questions; retire only the public catalogue. */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const site='https://mariopineda.github.io/poetry-of-logical-ideas/';
const sitePath=new URL(site).pathname;
const retired=['content/QOD.md','content/Math/index.md'];
const legacy=new Set(['qod','math','math/index','math/qod browser','qod browser']);
const normalize=s=>{try{return decodeURIComponent(s).replace(/\\/g,'/').replace(/^\/+|\/+$/g,'').replace(/\.(md|html|base)$/i,'').replace(/-/g,' ').toLowerCase()}catch{return ''}};
const isWiki=s=>legacy.has(normalize(s.split('#')[0].trim().replace(/^\.\//,'')))||normalize(s)==='qod practice questions';
function siteUrl(href,source){try{const u=new URL(href,new URL(source,site));return u.origin===new URL(site).origin&&u.pathname.startsWith(sitePath)?u:null}catch{return null}}
function isOldHref(href,source){if(!href||/^(#|mailto:|javascript:|data:)/i.test(href))return false;const u=siteUrl(href,source);return !!u&&legacy.has(normalize(u.pathname.slice(sitePath.length)));}
const wiki='[[Math/QOD Map|Learning Path]]';
const notice='---\ntitle: "Practice catalogue retired"\npublish: true\nunlisted: true\ntype: "page"\n---\n\nThe practice catalogue has been retired. Use the '+wiki+' to find questions by course, topic and recommended progression.\n';
const read=p=>fs.readFileSync(p,'utf8');
function write(p,s){if(!fs.existsSync(p)||read(p)!==s){fs.writeFileSync(p,s,'utf8');return true}return false}
function walk(d){return fs.existsSync(d)?fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>{const p=path.join(d,e.name);return e.isDirectory()?walk(p):e.isFile()?[p]:[]}):[]}
const slash=p=>p.split(path.sep).join('/');
function replaceMarkdown(s,source){
  // Generated topic pages already have a Learning Path link: remove the duplicate catalogue link.
  s=s.replace(/\[\[Math\/index\|Browse all QODs\]\]\s*·\s*(\[\[Math\/QOD Map\|[^\]\r\n]+\]\])/gi,'$1');
  s=s.replace(/!?\[\[([^\]|\r\n]+)(?:\|[^\]\r\n]*)?\]\]/g,(all,target)=>isWiki(target)?wiki:all);
  return s.replace(/!?\[([^\]\r\n]+)\]\(\s*(?:<([^>\r\n]+)>|([^\s)]+))\s*(?:"[^"\r\n]*")?\)/g,(all,label,angle,bare)=>isOldHref(angle||bare,source)?wiki:all);
}
function prepare(){
  assert(fs.existsSync('content/Math/QOD Map.md'),'Learning Path missing');
  assert(fs.existsSync('quartz/static/diploma-preparation/index.html'),'Diploma Preparation missing');
  const home=read('content/index.md');assert(home.includes('**Diploma Preparation**')&&home.includes('**Learning Path**')&&!home.includes('./QOD.md'),'Expected new homepage cards');
  for(const p of retired)write(p,notice);
  const base='content/Math/QOD Browser.base';if(fs.existsSync(base))fs.unlinkSync(base);
  let count=0;for(const f of walk('content')){const p=slash(f);if(!p.endsWith('.md')||retired.includes(p))continue;const s=read(p);if(write(p,replaceMarkdown(s,p.slice('content/'.length))))count++;}
  const countdown='quartz/static/diploma-countdown.js';let s=read(countdown);
  const old="      if(kind==='home'){const link=document.createElement('a');link.href=base+'diploma-preparation/';link.textContent='Practise for your diploma →';el.append(link);}";
  const marker='      // CHC-STUDENT-HOME-V1.4: Diploma preparation has its own permanent card.';
  if(s.includes(old)){assert.equal(s.split(old).length,2);s=s.replace(old,marker);}
  assert(s.includes(marker)&&!s.includes('Practise for your diploma →'),'Countdown implementation changed; review rather than overwrite');write(countdown,s);
  console.log(`PASS: retired two public catalogue pages and their Bases view; updated ${count} published notes with legacy links; countdown link removed.`);
}
function test(){
  assert(isWiki('Math/index'));assert(isWiki('QOD'));assert(!isWiki('Math/QOD Map'));assert(!isWiki('Math/Combinatorics/QOD 1'));
  assert(isOldHref('../QOD','Math/QOD-Map.html'));assert(isOldHref('./Math/','index.html'));assert(isOldHref('/poetry-of-logical-ideas/math/index.html','index.html'));assert(!isOldHref('https://example.org/QOD','index.html'));
  assert(!isOldHref('./Math/QOD-Map','index.html'));assert(!isOldHref('../Math/Combinatorics/QOD-1','index.html'));
  assert.equal(replaceMarkdown('[[Math/index|Browse all QODs]] · [[Math/QOD Map|View Learning Path]]','Math/Combinatorics/index.md'),'[[Math/QOD Map|View Learning Path]]');
  assert.equal(replaceMarkdown('[[QOD|Old]] and [[Math/Algebra/QOD 1]]','index.md'),wiki+' and [[Math/Algebra/QOD 1]]');
  console.log('PASS: exact-route and Markdown regression tests.');
}
const escapeAttr=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
function walkNodes(node,fn){fn(node);for(const child of node.children??[])walkNodes(child,fn);}
function isPage(p){return /\.html$/i.test(p)}
function rel(p){return slash(path.relative('public',p))}
function pageRoute(p){return p.replace(/index\.html$/i,'').replace(/\.html$/i,'');}
function redirect(dest){return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0; url='+escapeAttr(dest)+'"><title>Learning Path</title></head><body><p>This practice catalogue has been retired. <a href="'+escapeAttr(dest)+'">Continue to the Learning Path</a>.</p></body></html>\n'}
async function finalize(){
  // The actual installed Quartz HTML parser supplies exact source offsets. Do not
  // reserialize entire pages or modify scripts, MathML, question text or solutions.
  const {fromHtml}=await import('hast-util-from-html');
  assert(fs.existsSync('public/index.html'),'Quartz output missing');
  const all=walk('public');const html=all.filter(isPage);assert(html.length>100,'Incomplete production build');
  const map=html.filter(f=>/^math\/qod-map(?:\.html|\/index\.html)$/i.test(rel(f)));assert.equal(map.length,1,'Expected one built Learning Path');
  const destination=sitePath+pageRoute(rel(map[0]));
  assert(fs.existsSync('public/static/diploma-preparation/index.html'),'Built Diploma Preparation missing');
  const home=read('public/index.html');let links=[];walkNodes(fromHtml(home,{fragment:false}),n=>{if(n.tagName==='a')links.push(n.properties?.href??'')});
  assert(home.includes('Diploma Preparation')&&home.includes('Learning Path')&&!home.includes('Strengthen your mathematical skills'),'Wrong homepage');
  assert(links.some(h=>siteUrl(h,'index.html')?.pathname===sitePath+'static/diploma-preparation/'),'Diploma card does not resolve to application');
  assert(links.some(h=>{const u=siteUrl(h,'index.html');return u&&normalize(u.pathname.slice(sitePath.length))===normalize(pageRoute(rel(map[0])))}),'Learning Path card missing');
  // Keep old bookmarks working without exposing the old catalogue. Replace the actual
  // emitted files, then add compatibility spellings only where not already present.
  let redirects=0;for(const f of html){if(legacy.has(normalize(rel(f)))){write(f,redirect(destination));redirects++;}}
  for(const f of ['public/qod.html','public/QOD.html','public/math/index.html','public/Math/index.html']){
    if(!fs.existsSync(f)){fs.mkdirSync(path.dirname(f),{recursive:true});write(f,redirect(destination));redirects++;}
  }
  let changed=0, rewritten=0;
  for(const f of walk('public').filter(isPage)){
    const p=rel(f),s=read(f),edits=[];
    walkNodes(fromHtml(s,{fragment:false}),n=>{
      if(n.tagName!=='a'||!isOldHref(String(n.properties?.href??''),p))return;
      const start=n.position?.start?.offset,end=n.position?.end?.offset;
      assert(Number.isInteger(start)&&Number.isInteger(end)&&end>start,'Missing anchor source position: '+p);
      const raw=s.slice(start,end);assert(/^<a\b/i.test(raw)&&/<\/a\s*>$/i.test(raw),'Unexpected catalogue anchor: '+p);
      // Replace only the legacy anchor; all unrelated markup is byte-identical.
      edits.push({start,end,value:'<a href="'+escapeAttr(destination)+'" class="internal">Learning Path</a>'});
    });
    let out=s;for(const e of edits.sort((a,b)=>b.start-a.start))out=out.slice(0,e.start)+e.value+out.slice(e.end);
    if(write(f,out)){changed++;rewritten+=edits.length;}
  }
  // Remove retired routes from search, even if the unlisted-pages plugin changes.
  const indexFile='public/static/contentIndex.json';assert(fs.existsSync(indexFile),'Content index missing');
  const index=JSON.parse(read(indexFile));let removed=0;
  for(const key of Object.keys(index)){if(legacy.has(normalize(key))){delete index[key];removed++;continue;}const entry=index[key];if(Array.isArray(entry?.links))entry.links=entry.links.filter(link=>!legacy.has(normalize(String(link))));}
  write(indexFile,JSON.stringify(index));
  // Validate the final deployable artifact, not the source or a hypothetical build.
  const finalFiles=walk('public');for(const f of finalFiles.filter(isPage))walkNodes(fromHtml(read(f),{fragment:false}),n=>{if(n.tagName==='a')assert(!isOldHref(String(n.properties?.href??''),rel(f)),'Retired catalogue link in '+rel(f));});
  assert(!finalFiles.some(f=>/qod[ -]browser\.(?:html|base)$/i.test(f)),'Retired Bases view emitted');
  assert(!read('quartz/static/diploma-countdown.js').includes('Practise for your diploma →'),'Countdown still links to practice');
  console.log(`PASS: ${finalFiles.filter(isPage).length} HTML pages audited; ${rewritten} legacy links redirected in ${changed} pages; ${redirects} retired routes; ${removed} obsolete search entries removed; both cards verified.`);
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  test();const mode=process.argv[2];if(mode==='--prepare')prepare();else if(mode==='--finalize')await finalize();else assert.equal(mode,'--test','Use --prepare, --finalize or --test');
}
