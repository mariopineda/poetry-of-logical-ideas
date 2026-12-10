/**
 * OSC-MENTAL-MATH-RACE-TEACHER-ONLY-V1
 * This always runs AFTER the worksheet-generator guard, so even a stale
 * publishing script cannot reintroduce the generator to student navigation.
 * No authentication is claimed: the direct generator URL remains accessible.
 */
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const root = process.cwd()
const MARK = 'OSC-MENTAL-MATH-RACE-TEACHER-ONLY-V1'
const PANEL_MARK = 'data-osc-teacher-race-tool="true"'
const PANEL_SNIPPET = `
<section aria-label="Teaching resources" data-osc-teacher-race-tool="true" data-classroom-tools-layout="ministry-v1" style="display:flex;flex-wrap:wrap;gap:12px;margin:0 0 18px;align-items:stretch;">
  <div style="flex:3 1 520px;min-width:0;padding:14px;border:1px solid var(--border);border-radius:11px;background:var(--panel);">
    <h2 style="font-size:1.05rem;line-height:1.3;margin:0 0 10px;">Classroom Tools</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,155px),1fr));gap:9px;align-items:stretch;">
      <a href="../../mental-math-race" target="_blank" rel="noopener noreferrer" style="display:flex;flex-direction:column;gap:6px;padding:12px 13px;border-radius:8px;background:var(--text);color:var(--bg);font-weight:700;line-height:1.25;text-decoration:none;white-space:normal;min-width:0;box-sizing:border-box;"><span>Open Mental Math Race Generator</span><span style="font-size:0.78rem;font-weight:400;line-height:1.35;opacity:0.86;">Create and print race worksheets.</span></a>
      <a href="../../static/chess-teaching-board/index.html" target="_blank" rel="noopener noreferrer" style="display:flex;flex-direction:column;gap:6px;padding:12px 13px;border-radius:8px;background:var(--text);color:var(--bg);font-weight:700;line-height:1.25;text-decoration:none;white-space:normal;min-width:0;box-sizing:border-box;"><span>Open Chess Teaching Board</span><span style="font-size:0.78rem;font-weight:400;line-height:1.35;opacity:0.86;">Demonstrate chess on the Smart Board.</span></a>
      <a href="../../static/chess-clock/index.html" target="_blank" rel="noopener noreferrer" style="display:flex;flex-direction:column;gap:6px;padding:12px 13px;border-radius:8px;background:var(--text);color:var(--bg);font-weight:700;line-height:1.25;text-decoration:none;white-space:normal;min-width:0;box-sizing:border-box;"><span>Open Classroom Timer</span><span style="font-size:0.78rem;font-weight:400;line-height:1.35;opacity:0.86;">Time two-player activities.</span></a>
      <a data-osc-dots-boxes="true" href="../../static/mathematical-games/dots-and-boxes/index.html" target="_blank" rel="noopener noreferrer" style="display:flex;flex-direction:column;gap:6px;padding:12px 13px;border-radius:8px;background:var(--text);color:var(--bg);font-weight:700;line-height:1.25;text-decoration:none;white-space:normal;min-width:0;box-sizing:border-box;"><span>Open Dots &amp; Boxes</span><span style="font-size:0.78rem;font-weight:400;line-height:1.35;opacity:0.86;">Play two-player strategy games; project the game QR code.</span></a>
    </div>
  </div>
  <div style="flex:2 1 350px;min-width:0;padding:14px;border:1px solid var(--border);border-radius:11px;background:var(--panel);">
    <h2 style="font-size:1.05rem;line-height:1.3;margin:0 0 10px;">Instruction &amp; Assessment</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,155px),1fr));gap:9px;align-items:stretch;">
      <a data-osc-diploma-prep-button="true" href="../../static/diploma-preparation/" target="_blank" rel="noopener noreferrer" style="display:flex;flex-direction:column;gap:6px;padding:12px 13px;border-radius:8px;background:var(--text);color:var(--bg);font-weight:700;line-height:1.25;text-decoration:none;white-space:normal;min-width:0;box-sizing:border-box;"><span>Open Diploma Prep Centre</span><span style="font-size:0.78rem;font-weight:400;line-height:1.35;opacity:0.86;">Practise diploma-style questions.</span></a>
      <a id="qod-graph-view-link" href="../../qod-graph" target="_blank" rel="noopener noreferrer" style="display:flex;flex-direction:column;gap:6px;padding:12px 13px;border-radius:8px;background:var(--text);color:var(--bg);font-weight:700;line-height:1.25;text-decoration:none;white-space:normal;min-width:0;box-sizing:border-box;"><span>Open QOD Graph View</span><span style="font-size:0.78rem;font-weight:400;line-height:1.35;opacity:0.86;">Explore QOD connections.</span></a>
    </div>
  </div>
</section>


`
// BEGIN MINISTRY PRESENTATION GUARD
function ministryWrapper(source) {
  return source.replace(/(title[:=]\s*")Teacher QOD Control Panel(")/g, '$1The Ministry of Dubious Pedagogy$2');
}
function ministryLayout(source) {
  const name = 'The Ministry of Dubious Pedagogy';
  // Restrict renaming to the page's actual title, h1 and wrapper title metadata.
  source = source.replace(/(<(?:title|h1)>\s*)Teacher QOD Control Panel(\s*<\/(?:title|h1)>)/g, '$1'+name+'$2');
  source = ministryWrapper(source);
  // The title's old description belongs with QOD management, not the whole ministry.
  source = source.replace(/<p class="sub">\s*Filter all QOD source files by course and topic,\s*then review publication, solution, and relationship status\.\s*<\/p>/, '<p class="sub" style="font-style:italic;">Officially unofficial since its inception.</p>');
  if (!source.includes('id="ministry-qod-management"')) {
    const stampRx=/<div class="stamp">[\s\S]*?<\/div>/g;
    const summaryRx=/<div\s+id="summary"\s+class="summary"\s*>\s*<\/div>/g;
    const stamps=[...source.matchAll(stampRx)], summaries=[...source.matchAll(summaryRx)];
    const anchor='<section class="filters">';
    if(stamps.length!==1||summaries.length!==1||source.split(anchor).length!==2) throw new Error('Unexpected QOD header, summary or filters. Refusing to change layout.');
    const stamp=stamps[0][0].replace('class="stamp"','class="stamp" style="float:none;margin:0;white-space:normal;"');
    const summary=summaries[0][0];
    source=source.replace(stampRx,'').replace(summaryRx,'');
    const header='<div id="ministry-qod-management" style="display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:6px 16px;margin:0 0 5px;">\n  <h2 style="font-size:1.25rem;margin:0;">QOD Management</h2>\n  '+stamp+'\n</div>\n\n';
    source=source.replace(anchor,()=>header+summary+'\n\n'+anchor);
  }
  if(!source.includes(name)||!source.includes('Officially unofficial since its inception.')||source.split('id="ministry-qod-management"').length!==2||source.split('id="summary"').length!==2) throw new Error('Ministry layout verification failed');
  return source;
}
// END MINISTRY PRESENTATION GUARD
function fail(message) { throw new Error(MARK + ': ' + message) }
function read(name) {
  const file = path.join(root, name)
  if (!fs.existsSync(file)) fail('Missing ' + name)
  return fs.readFileSync(file, 'utf8')
}
function write(name, content) {
  const file = path.join(root, name)
  const before = read(name)
  if (content !== before) {
    fs.writeFileSync(file, content, 'utf8')
    console.log('Teacher-only navigation updated: ' + name)
  }
}
function once(text, search, replacement, label) {
  const i = text.indexOf(search)
  if (i < 0 || text.indexOf(search, i + search.length) >= 0) {
    fail('Expected one ' + label + '. Refusing to alter unexpected source.')
  }
  return text.slice(0, i) + replacement + text.slice(i + search.length)
}

// 1) Keep exactly the two student-facing navigation destinations.
const builder = read('quartz.ts')
const start = '// BEGIN OSCULATORIUM PRIMARY NAVIGATION'
const end = '// END OSCULATORIUM PRIMARY NAVIGATION'
const i = builder.indexOf(start)
const j = builder.indexOf(end, i + start.length)
if (i < 0 || j < i || builder.indexOf(start, i + start.length) >= 0 ||
    builder.indexOf(end, j + end.length) >= 0) fail('Invalid primary navigation markers')
let nav = builder.slice(i, j + end.length)
const raceLocator = `    const race = rootChildren.find(
      (child: any) =>
        !child.isFolder &&
        child.slugSegment?.toLowerCase() === "mental-math-race",
    )

`
nav = nav.replace(raceLocator, '')
nav = nav.replace('node.children = [qod, learningPath, race].filter(Boolean)',
  'node.children = [qod, learningPath].filter(Boolean)')
nav = nav.replace('    if (race) race.displayName = "Mental Math Race"\n', '')
nav = nav.replace('const preferredOrder = ["qod", "learning path", "mental math race"]',
  'const preferredOrder = ["qod", "learning path"]')
// STUDENT-HOME-V1.1 NAVIGATION COMPATIBILITY
function validStudentNavigation(block) {
  // The new home has no Explorer at all. Accept this only when the
  // actual Quartz configuration disables it and the block is exactly inert.
  const minimal = [start, '// Explorer disabled in quartz.config.yaml; home links replace sidebar navigation.', end].join('\n');
  const explorerDisabled = /^\s*- source: "@quartz-community\/explorer"\r?\n[ \t]+enabled: false[ \t]*$/m.test(read('quartz.config.yaml'));
  if (block.replace(/\r\n/g, '\n') === minimal) return explorerDisabled;
  // Retain the previous safeguard for legacy two-link navigation.
  return block.includes('node.children = [qod, learningPath].filter(Boolean)') &&
    !block.includes('mental-math-race') && !block.includes('race.displayName');
}
if (!validStudentNavigation(nav)) {
  fail('Unexpected student navigation; cannot safely remove the race link')
}
write('quartz.ts', builder.slice(0, i) + nav + builder.slice(j + end.length))

// 2) Never promote this teacher-only tool on the student landing page.
let homepage = read('content/index.md')
const heading = /^## Mental Math Race\s*$/m
const headingMatch = heading.exec(homepage)
if (headingMatch) {
  const from = headingMatch.index
  const nextHeading = /^## /gm
  nextHeading.lastIndex = from + headingMatch[0].length
  const next = nextHeading.exec(homepage)
  const to = next ? next.index : homepage.length
  homepage = homepage.slice(0, from).trimEnd() + (next ? '\n\n' + homepage.slice(to) : '\n')
}
if (homepage.includes('[[Mental Math Race|') || /^## Mental Math Race\s*$/m.test(homepage)) {
  fail('The homepage still promotes Mental Math Race')
}
write('content/index.md', homepage)

// 3) Unlisted is not a password; it simply keeps this page out of listings.
let racePage = read('content/Mental Math Race.md')
const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(racePage)
if (!fm || !/^type:\s*mental-math-race\s*$/m.test(fm[1])) fail('Unexpected race frontmatter')
if (!/^unlisted:\s*true\s*$/m.test(fm[1])) {
  if (/^unlisted:/m.test(fm[1])) fail('Unexpected unlisted frontmatter')
  racePage = once(racePage, 'type: mental-math-race\n',
    'type: mental-math-race\nunlisted: true\n', 'race frontmatter field')
}
write('content/Mental Math Race.md', racePage)

// 4) The actual teacher panel is inside an iframe, generated from this source.
// Keep the link in BOTH the generator template and the current generated HTML.
const anchor = '<section class="filters">'
for (const name of ['scripts/generate-teacher-control-panel.mjs',
                    'quartz/static/teacher-control-panel/index.html']) {
  let source = read(name)
  if (!source.includes(PANEL_MARK)) source = once(source, anchor,
    PANEL_SNIPPET + anchor, 'teacher tools insertion in ' + name)
  else {
    const section = /<section\b[^>]*data-osc-teacher-race-tool="true"[^>]*>[\s\S]*?<\/section>/g
    const matches = [...source.matchAll(section)]
    if (matches.length !== 1) fail('Unexpected classroom tools section in ' + name)
    source = source.replace(section, () => PANEL_SNIPPET.trim())
  }
  if (source.split(PANEL_MARK).length !== 2) fail('Teacher tools duplicated in ' + name)
  if (!source.includes('href="../../mental-math-race"')) fail('Missing relative generator URL in ' + name)
  source = ministryLayout(source)
  write(name, source)
}

write('content/teacher-control-panel.md', ministryWrapper(read('content/teacher-control-panel.md')))

// Independent assertions: no extra navigation or homepage link, intact plugin,
// published/hidden generator, teacher panel has exactly one working link.
const built = read('quartz.ts')
const navNow = built.slice(built.indexOf(start), built.indexOf(end) + end.length)
if (!built.includes('name: "MentalMathRaceGenerator"') ||
    !validStudentNavigation(navNow) ||
    navNow.includes('mental-math-race') ||
    !read('content/Mental Math Race.md').includes('unlisted: true') ||
    read('content/index.md').includes('[[Mental Math Race|') ||
    !read('quartz/static/teacher-control-panel/index.html').includes(PANEL_MARK) ||
    !read('scripts/generate-teacher-control-panel.mjs').includes(PANEL_MARK)) {
  fail('Post-write verification failed')
}
console.log('Teacher-only Mental Math Race verified: student links removed, generator unlisted, teacher dashboard linked.')

// OSCULATORIUM-DIPLOMA-PREP-REFRESH-V1
// This existing deployment step runs after teacher panel generation and before
// Quartz builds, so the diploma catalogue updates on EVERY normal deployment.
const { execFileSync: runDiplomaBuild } = require('node:child_process')
runDiplomaBuild(process.execPath, [path.join(root, 'scripts', 'generate-diploma-preparation.mjs')], { stdio: 'inherit' })

// Preserve QOD usage controls and refresh metadata on each deployment.
require('./enforce-qod-usage.cjs').run(root)
