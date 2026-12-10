/** CHC-STUDENT-HOME-V1.4: retain questions; retire only the public catalogue. */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const site='https://mariopineda.github.io/poetry-of-logical-ideas/';
const sitePath=new URL(site).pathname;
const retired=['content/QOD.md','content/Math/index.md'];
const legacy=new Set(['qod','qod/index','math','math/index','math/qod browser','math/qod browser/index','qod browser','qod browser/index']);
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
  assert(isOldHref('/poetry-of-logical-ideas/QOD/index.html','index.html'));
  const a={route:'Math/QOD-Map.html',interactive:true},b={route:'Math/QOD-Map/index.html',interactive:false};
  assert.equal(selectMap('./Math/QOD-Map',[a,b]).route,a.route);
  assert.equal(selectMap('./Math/QOD-Map',[b,a]).href,sitePath+'Math/QOD-Map.html');
  assert.equal(selectMap('./Math/QOD-Map',[a]).repair,false);
  assert.equal(selectMap('./Math/QOD-Map/',[a,b]).repair,true);
  assert.equal(selectMap('./Math/QOD-Map/',[a,{...b,interactive:true}]).route,b.route);
  assert.equal(selectMap('./math/qod-map',[a,b]).href,sitePath+'Math/QOD-Map.html');
  assert.throws(()=>selectMap('./Math/QOD-Map',[{...a,interactive:false},b]));
  assert.throws(()=>selectMap('./Math/QOD-Map/Extra',[a,b]));
  assert(mapMarkup('<select id="qod-map-course-filter"></select><select id="qod-map-topic-filter"></select>'));
  assert(!mapMarkup('<meta http-equiv="refresh" content="0; url=QOD-Map.html">'));
  const fakeCard={tagName:'a',children:[{tagName:'strong',children:[{type:'text',value:'Learning Path'}]}]};
  assert(isCard(fakeCard,'Learning Path'));assert(!isCard(fakeCard,'Diploma Preparation'));
  const fixture='<a class="internal" href="./Math/QOD-Map/">card</a>';
  assert.equal(updateCardHref(fixture,{position:{start:{offset:0},end:{offset:fixture.length}}},sitePath+'Math/QOD-Map.html'),'<a class="internal" href="'+sitePath+'Math/QOD-Map.html">card</a>');
  console.log('PASS: exact-route, duplicate-output, interactive-page, card-link and Markdown regression tests.');
}
const escapeAttr=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
function walkNodes(node,fn){fn(node);for(const child of node.children??[])walkNodes(child,fn);}
function isPage(p){return /\.html$/i.test(p)}
function rel(p){return slash(path.relative('public',p))}
// CHC-STUDENT-HOME-V1.4.1: resolve the actual rendered card, not a file count.
function mapRoute(p){return /^math\/qod-map(?:\.html|\/index\.html)$/i.test(p)}
function publicRoute(href,source='index.html'){
  const u=siteUrl(href,source);if(!u)return null;
  try{return decodeURIComponent(u.pathname.slice(sitePath.length))}catch{return null}
}
function routeFiles(route){
  if(route===null)return [];
  if(route.endsWith('/'))return [route+'index.html'];
  if(/\.html$/i.test(route))return [route];
  return [route+'.html',route+'/index.html'];
}
function mapMarkup(s){return /\bid\s*=\s*(["'])qod-map-course-filter\1/i.test(s)&&/\bid\s*=\s*(["'])qod-map-topic-filter\1/i.test(s)}
function selectMap(href,candidates){
  const route=publicRoute(href);
  assert(route!==null&&/^math\/qod-map(?:\.html|\/index\.html|\/)?$/i.test(route),'Unexpected Learning Path card URL: '+href);
  const files=routeFiles(route);
  // Prefer exactly the URL's spelling and file shape. Quartz may emit both a
  // content page and an index/alias. Never choose a redirect or case-fold blindly.
  const matches=files.flatMap(f=>candidates.filter(c=>c.route===f&&c.interactive));
  if(matches.length){
    const chosen=matches[0];
    // If both clean-URL spellings exist, use an explicit file URL so Pages
    // cannot choose a competing directory index or alias.
    if(files.filter(f=>candidates.some(c=>c.route===f)).length>1)return {route:chosen.route,href:sitePath+chosen.route.split('/').map(encodeURIComponent).join('/'),repair:true};
    return {route:chosen.route,href:siteUrl(href,'index.html').pathname,repair:false};
  }
  const actual=candidates.filter(c=>c.interactive);
  // If the card points at an alias or obsolete casing, use a proven interactive
  // page. Prefer the canonical source spelling when multiple copies exist.
  const canonical=actual.find(c=>c.route==='Math/QOD-Map.html')||actual.find(c=>c.route==='Math/QOD-Map/index.html');
  const selected=canonical||(actual.length===1?actual[0]:null);
  assert(selected,'Cannot identify interactive Learning Path for '+href+'; emitted: '+JSON.stringify(candidates));
  return {route:selected.route,href:sitePath+selected.route.split('/').map(encodeURIComponent).join('/'),repair:true};
}
function nodeText(n){return n.type==='text'?(n.value??''):(n.children??[]).map(nodeText).join('')}
function homeLinks(tree){const links=[];walkNodes(tree,n=>{if(n.tagName==='a')links.push(n)});return links}
function isCard(n,title){return (n.children??[]).some(c=>c.tagName==='strong'&&nodeText(c).trim()===title)}
function verifyCards(tree){
  const links=homeLinks(tree), diploma=links.filter(n=>isCard(n,'Diploma Preparation')), map=links.filter(n=>isCard(n,'Learning Path'));
  assert.equal(diploma.length,1,'Expected exactly one Diploma Preparation card');
  assert.equal(map.length,1,'Expected exactly one Learning Path card');
  assert.equal(siteUrl(String(diploma[0].properties?.href??''),'index.html')?.pathname,sitePath+'static/diploma-preparation/','Diploma card does not resolve to application');
  return map[0];
}
function updateCardHref(s,n,dest){
  const start=n.position?.start?.offset,end=n.position?.end?.offset;
  assert(Number.isInteger(start)&&Number.isInteger(end)&&end>start,'Missing Learning Path card source position');
  const raw=s.slice(start,end),opening=raw.match(/^<a\b[^>]*>/i)?.[0];
  assert(opening,'Unexpected Learning Path card markup');
  const rx=/\bhref\s*=\s*(["'])(.*?)\1/i;
  assert(rx.test(opening),'Learning Path card href missing');
  const next=opening.replace(rx,()=> 'href="'+escapeAttr(dest)+'"');
  return s.slice(0,start)+next+raw.slice(opening.length)+s.slice(end);
}
function redirect(dest){return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0; url='+escapeAttr(dest)+'"><title>Learning Path</title></head><body><p>This practice catalogue has been retired. <a href="'+escapeAttr(dest)+'">Continue to the Learning Path</a>.</p></body></html>\n'}
async function finalize(){
  // The actual installed Quartz HTML parser supplies exact source offsets. Do not
  // reserialize entire pages or modify scripts, MathML, question text or solutions.
  const {fromHtml}=await import('hast-util-from-html');
  assert(fs.existsSync('public/index.html'),'Quartz output missing');
  const all=walk('public');const html=all.filter(isPage);assert(html.length>100,'Incomplete production build');
  const candidates=html.filter(f=>mapRoute(rel(f))).map(f=>({route:rel(f),interactive:mapMarkup(read(f))}));
  assert(candidates.length,'No Learning Path output found');
  assert(fs.existsSync('public/static/diploma-preparation/index.html'),'Built Diploma Preparation missing');
  let home=read('public/index.html');
  assert(home.includes('Diploma Preparation')&&home.includes('Learning Path')&&!home.includes('Strengthen your mathematical skills'),'Wrong homepage');
  let card=verifyCards(fromHtml(home,{fragment:false}));
  const selected=selectMap(String(card.properties?.href??''),candidates);
  const destination=selected.href;
  if(selected.repair){home=updateCardHref(home,card,destination);write('public/index.html',home);card=verifyCards(fromHtml(home,{fragment:false}));}
  assert(routeFiles(publicRoute(String(card.properties?.href??''))).includes(selected.route),'Learning Path card does not resolve to verified interactive page');
  console.log('Learning Path outputs: '+JSON.stringify(candidates)+'; verified destination: '+destination);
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
