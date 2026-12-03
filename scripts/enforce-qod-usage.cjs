'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const TITLE = 'Officially unofficial since its inception.';
const OLD = 'We apologize for any learning that may occur.';
const DESCRIPTION = 'Search and filter the question bank; review publication, solutions and relationships.';
const marker = 'QOD-USAGE-FILTERS-V1';
const paths = { generator:'scripts/generate-teacher-control-panel.mjs', panel:'quartz/static/teacher-control-panel/index.html', guard:'scripts/enforce-mental-math-race-teacher-only.cjs' };
function fail(s){throw Error(marker+': '+s)}
function once(s,needle,replacement){if(s.split(needle).length!==2)fail('Expected exactly one anchor: '+needle.slice(0,85));return s.replace(needle,()=>replacement)}
function removeDescriptions(s){return s.replaceAll(OLD,TITLE).replace(/<p[^>]*>\s*Filter all QOD source files by course and topic,\s*then review publication, solution, and relationship status\.\s*<\/p>/g,'').replace(/<p[^>]*>\s*Search and filter the question bank; review publication, solutions and relationships\.\s*<\/p>/g,'')}
const controls = `<div class="field">
<label for="usage-block">Block used</label>
<select id="usage-block"><option value="">All blocks</option><option value="B1">Block 1</option><option value="B2">Block 2</option><option value="B3">Block 3</option><option value="B4">Block 4</option><option value="B5">Block 5</option><option value="unused">No recorded use</option></select>
</div>
<div class="field">
<label for="usage-sort">Sort order</label>
<select id="usage-sort"><option value="">Topic / unit</option><option value="date-desc">Date used — newest first</option><option value="date-asc">Date used — oldest first</option><option value="other" hidden>Column sort</option></select>
</div>`;
// Deliberately no backslashes or template interpolation in this client code,
// so it can be inserted unchanged into the generator's HTML template.
const client = `// ${marker}
const usageBlock = el("usage-block")
const usageSort = el("usage-sort")
function usageEntries(record) {
  const raw = Array.isArray(record.usedIn) ? record.usedIn : [];
  const entries = [];
  const seen = new Set();
  for (const item of raw) {
    const m = String(item).trim().match(/^([0-9]{4}-[0-9]{2}-[0-9]{2})[ ]*[|][ ]*(B[1-9][0-9]*)$/i);
    if (!m) continue;
    const date = m[1], block = m[2].toUpperCase();
    const parsed = new Date(date+'T00:00:00Z');
    if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0,10)!==date) continue;
    const key=date+'|'+block;
    if (!seen.has(key)) { entries.push({date,block}); seen.add(key); }
  }
  return entries.sort((a,b)=>b.date.localeCompare(a.date)||Number(a.block.slice(1))-Number(b.block.slice(1)));
}
function relevantUsage(record) {
  const all = usageEntries(record);
  return usageBlock.value && usageBlock.value !== 'unused' ? all.filter(e=>e.block===usageBlock.value) : all;
}
function usageDate(record) { return relevantUsage(record)[0]?.date || ''; }
function usageCell(record) {
  const entries=relevantUsage(record), date=entries[0]?.date;
  if (!date) return '<span class="path">Not recorded</span>';
  const blocks=entries.filter(e=>e.date===date).map(e=>e.block);
  const history=entries.map(e=>e.date+' | '+e.block).join('; ');
  return '<span title="'+esc(history)+'" style="white-space:nowrap;">'+esc(date)+'</span><span class="path">'+esc(blocks.join(', '))+(entries.length>blocks.length?' · +'+(entries.length-blocks.length)+' earlier':'')+'</span>';
}
function fillUsageBlocks() {
  const blocks = new Set(Array.from(usageBlock.options).map(o=>o.value));
  const extras = [...new Set(records.flatMap(r=>usageEntries(r).map(e=>e.block)))].filter(b=>!blocks.has(b)).sort((a,b)=>Number(a.slice(1))-Number(b.slice(1)));
  for (const b of extras) {
    const option = document.createElement('option'); option.value=b; option.textContent='Block '+b.slice(1);
    usageBlock.insertBefore(option,usageBlock.querySelector('option[value="unused"]'));
  }
}
function syncUsageSort() {
  usageSort.value = sortKey==='usageDate' ? (sortDir<0?'date-desc':'date-asc') : (sortKey==='topic'&&sortDir===1?'':'other');
}
`;
function patchUI(s){
  s=removeDescriptions(s);
  if(!s.includes(TITLE))fail('Expected Ministry tagline');
  if(s.includes('// '+marker))return s;
  // Existing filters, summary, table, course-map repair and event handlers remain intact.
  s=once(s,'<button\n  id="reset"',controls+'\n\n<button\n  id="reset"');
  s=once(s,'<th data-sort="published">','<th data-sort="usageDate" title="Click to sort by date used">Last used ↕</th>\n\n<th data-sort="published">');
  s=once(s,'let sortDir =\n  1','let sortDir =\n  1\n\n'+client);
  s=once(s,'    (record) => {\n\n      if (\n        course.value','    (record) => {\n\n      if (usageBlock.value === "unused" ? usageEntries(record).length > 0 : usageBlock.value && !relevantUsage(record).length) return false;\n\n      if (\n        course.value');
  s=once(s,'    (a, b) => {\n\n      const A =','    (a, b) => {\n\n      if (sortKey === "usageDate") {\n        const ad=usageDate(a), bd=usageDate(b);\n        if (!ad || !bd) return ad ? -1 : bd ? 1 : a.title.localeCompare(b.title);\n        return ad.localeCompare(bd)*sortDir || a.title.localeCompare(b.title);\n      }\n\n      const A =');
  s=once(s,'            "<td>" +\n            yesno(\n              record.published','            "<td>" + usageCell(record) + "</td>" +\n\n            "<td>" +\n            yesno(\n              record.published');
  s=once(s,'function render() {\n\n  const visible','function render() {\n  syncUsageSort();\n\n  const visible');
  s=once(s,'el("reset")\n  .addEventListener',`fillUsageBlocks();
usageBlock.addEventListener("change", render);
usageSort.addEventListener("change", () => {
  sortKey = usageSort.value.startsWith('date-') ? 'usageDate' : 'topic';
  sortDir = usageSort.value === 'date-desc' ? -1 : 1;
  render();
});

el("reset")
  .addEventListener`);
  s=once(s,'      search.value =\n        ""\n\n      sortKey','      search.value =\n        ""\n      usageBlock.value = "";\n      usageSort.value = "";\n\n      sortKey');
  s=once(s,'            sortDir =\n              1\n          }','            sortDir =\n              key === "usageDate" ? -1 : 1\n          }');
  // Responsive filter grid: automatic wrapping instead of forcing eight columns.
  const gridRx=/(\.filters\s*\{\s*display:\s*grid;\s*grid-template-columns:)\s*repeat\(\s*5,\s*minmax\(\s*120px,\s*1fr\s*\)\s*\)\s*auto;/;
  if(!gridRx.test(s))fail('Unexpected filter grid CSS');
  s=s.replace(gridRx,'$1 repeat(auto-fit,minmax(min(100%,145px),1fr));');
  return s;
}
function patchGenerator(s){
  if(!s.includes('usedIn: arr(fm.used_in),'))s=once(s,'    const record = {','    const record = {\n      usedIn: arr(fm.used_in),');
  return patchUI(s);
}
// Read the same simple YAML grammar as the native generator for existing rows.
// No regeneration: preserve the complete embedded record model and course-map repair.
function yamlParser(generator){
  const i=generator.indexOf('function parseScalar(value)'),j=generator.indexOf('function frontmatter(text)',i);
  if(i<0||j<0)fail('Native YAML parser not found');
  return vm.runInNewContext(generator.slice(i,j)+'\nparseSimpleYaml;',Object.create(null),{timeout:1000});
}
function refreshData(html,generator,root){
  const rx=/(const records\s*=\s*)(\[[^\r\n]*\])/g;
  const matches=[...html.matchAll(rx)];if(matches.length!==1)fail('Expected one native JSON record array');
  const records=JSON.parse(matches[0][2]); if(!Array.isArray(records)||!records.length)fail('No QOD records');
  const parse=yamlParser(generator);
  const qodRoot=path.resolve(process.env.TEACHER_QOD_SOURCE||path.join(root,'content','Math'));
  let found=0, retained=0, used=0;
  for(const record of records){
    const rel=String(record.path||'').replaceAll('\\','/');
    if(!rel.startsWith('content/Math/'))fail('Unexpected record path '+rel);
    const filename=path.resolve(qodRoot,rel.slice('content/Math/'.length));
    if(!filename.startsWith(qodRoot+path.sep))fail('QOD path outside source root');
    if(fs.existsSync(filename)){
      const m=fs.readFileSync(filename,'utf8').replace(/^\uFEFF/,'').match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)/);
      if(!m)fail('Missing frontmatter: '+rel);
      const v=parse(m[1]).used_in;
      record.usedIn=(Array.isArray(v)?v:v==null||v===''?[]:[v]).filter(x=>x!=null).map(String);
      found++;
    }else { // An unpublished record from the full vault may not exist in the Git checkout.
      if(!Array.isArray(record.usedIn))record.usedIn=[];
      retained++;
    }
    if(record.usedIn.length)used++;
  }
  if(!found)fail('No record paths match the source tree');
  console.log(`${marker}: ${records.length} QODs; ${found} source notes read; ${retained} unavailable notes retained; ${used} with usage metadata.`);
  const data=JSON.stringify(records).replaceAll('<','\\u003c');
  return html.replace(rx,(_,prefix)=>prefix+data);
}
function run(root=process.cwd()){
  const g=path.join(root,paths.generator),h=path.join(root,paths.panel);
  const gs=fs.readFileSync(g,'utf8'), hs=fs.readFileSync(h,'utf8');
  const generator=patchGenerator(gs), html=refreshData(patchUI(hs),generator,root);
  // Check the actual inline executable script before changing any files.
  const scripts=[...html.matchAll(/<script(?:\s[^>]*)?>\s*([\s\S]*?)<\/script>/g)].filter(m=>!m[0].startsWith('<script type="application/json"'));
  const native=scripts.find(m=>m[1].includes('const records ='));
  if(!native)fail('Native dashboard script not found');
  new vm.Script(native[1]);
  for(const s of [generator,html]){
    if(!s.includes(TITLE)||s.includes(OLD)||s.includes(DESCRIPTION)||s.split('id="usage-block"').length!==2||s.split('id="usage-sort"').length!==2||!s.includes('data-sort="usageDate"'))fail('UI verification failed');
  }
  if(gs!==generator)fs.writeFileSync(g,generator,'utf8');
  if(hs!==html)fs.writeFileSync(h,html,'utf8');
}
function install(root=process.cwd()){
  const p=path.join(root,paths.guard);const before=fs.readFileSync(p,'utf8');
  if(!before.includes('BEGIN MINISTRY PRESENTATION GUARD'))fail('Install the previous Ministry layout first');
  // The old guard enforces the previous tagline, including when a stale generator runs.
  let guard=before.replaceAll(OLD,TITLE).replaceAll('<p style="font-size:0.85rem;color:var(--muted);margin:0 0 8px;">'+DESCRIPTION+'</p>','');
  const call="require('./enforce-qod-usage.cjs').run(root)";
  if(!guard.includes(call))guard=guard.trimEnd()+'\n\n// Preserve QOD usage controls and refresh metadata on each deployment.\n'+call+'\n';
  new vm.Script(guard);
  run(root);
  if(guard!==before)fs.writeFileSync(p,guard,'utf8');
}
module.exports={run,install,patchUI,patchGenerator,refreshData};
if(require.main===module)install(process.argv[2]||process.cwd());
