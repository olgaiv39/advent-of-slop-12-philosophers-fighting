import './style.css';
import './prescience.css';
import { isLanguage, language, languages, localize, setLanguage, t, tr } from './i18n';
import { debates, type Debate } from './debates';
import { comparison, files, nodes, people, relations, sources, type Fact } from './world';
import { canRead, isFilmLevel, legacyRequirement, partThree } from './reading';
import { emptyProgress, progressKey, readProgress, sides } from './progress';
import { debateTransition, displayRound } from './debate-progress';
import { makeReport, reportScopes, sideName, type Scope } from './report-model';
import { downloadReport, reportContents, roundHistory } from './report';
import { originalFindings } from './original-findings';
import { extensionDebates, isNewDebate, newDebateIds } from './prescience/debates';
import { evidenceLinks, extensionBibliography, genealogyDiagram, prescienceChapter, spoilerGate } from './prescience/views';
import { prescienceSections } from './prescience/chapter';
import { isScenario, supplyNodes, type Scenario, type SupplyNode } from './prescience/spice';
import { views as lineageViews, type LineageView } from './prescience/lineage';
import { filmThreeProfiles } from './prescience/people';

const originalIds = debates.map(item => item.id);
const filmLevels = ['Introduction', 'Dune: Part One', 'Dune: Part Two', 'Dune: Part Three'];
let state = emptyProgress();
try { state = readProgress(localStorage,[...originalIds,...newDebateIds]); } catch { /* Continue without storage. */ }
const partThreeAllowed = () => canRead(state.access,partThree);
const getDebates = () => partThreeAllowed() ? [...debates,...extensionDebates(tr)] : debates;
const app = document.querySelector<HTMLElement>('#app')!;
const chapters = [
  ['imperium','The Imperium'], ['sisterhood','The Invisible Empire'],
  ['debates','Philosophers Fighting'], ['victory','The Cost of Victory'], ['prescience','The Cost of Prescience'],
  ['people','People & Motives'], ['report','Your Political Philosophy'], ['sources','Sources & Method'],
] as const;
let nodeId: string = 'arrakis';
let relationIndex = -1;
let relationKind = 'All relationships';
let lineage: LineageView = 'actual';
let lineageEdge = -1;
let spice: Scenario = 0;
let spiceNode: SupplyNode = 'arrakis';
let reportScope: Scope = 'original';
let topic = 0;
let person: number | 'Scytale' | 'Alia' = 0;
let roundView = -1;
let previousPath = '';

function save() {
  try { localStorage.setItem(progressKey, JSON.stringify(state)); } catch { /* The session remains available in memory. */ }
}

const escape = (text: string) => text.replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]!));
const line = (label: string, text: string) => `<div class="fact"><span class="overline">${label}</span><p>${text}</p></div>`;
const facts = (values: readonly Fact[]) => values.filter(([level]) => canRead(state.access,legacyRequirement(level))).map(([,label,text]) => line(label,text)).join('');
const thread = (text: string) => state.follow ? `<aside class="thread"><span class="overline">Bene Gesserit layer</span><p>${text}</p></aside>` : '';
const button = (action: string, value: string | number, label: string, active?: boolean, cls = '') => `<button class="${cls}" data-action="${action}" data-value="${escape(String(value))}"${active === undefined ? '' : ` aria-pressed="${active}"`}>${label}</button>`;
const sourceLinks = (ids: readonly string[]) => evidenceLinks(ids,state.access);
const completed = () => getDebates().filter(({id}) => state.answers[id]?.final).length;
const href = (path: string) => `#/${path}`;
function header(path: string) {
  const active = path.startsWith('debate/') ? 'debates' : path.startsWith('prescience') ? 'prescience' : path === 'lineage' ? 'sisterhood' : path;
  return `<a class="skip" href="#chapter-title" data-action="skip">Skip to content</a><header class="masthead">
    <div class="mast-top"><a class="wordmark" href="#/" aria-label="Dune, home"><span class="mark" aria-hidden="true">◈</span> DUNE</a>
    <div class="reading-controls">
      <div class="permission-controls" role="group" aria-label="Reading permissions">
        <label class="spoiler-select"><span>Film spoilers</span><select id="spoiler-level">${filmLevels.map((name,i) => `<option value="${i}"${i===0 ? ' aria-label="Introduction without major spoilers"' : ''} ${i === state.access.film ? 'selected' : ''}>${name}</option>`).join('')}</select></label>
        <label class="literature-toggle"><input type="checkbox" id="literature-spoilers"${state.access.literature ? ' checked' : ''}> Literary spoilers</label>
      </div>
      ${button('follow','', '<span aria-hidden="true" class="signal"></span><span>Follow the Bene Gesserit</span>', state.follow, 'follow')}
      <div class="language-switch" role="group" aria-label="Language">${languages.map((locale, index) =>
        `<button type="button" lang="${locale}" data-action="language" data-value="${locale}" aria-label="${['English', 'Polski', 'Русский'][index]}" aria-pressed="${locale === language}">${locale.toUpperCase()}</button>`).join('')}</div>
    </div></div>
    ${path ? `<nav class="chapter-nav" aria-label="Chapters">${chapters.map(([id,text]) => `<a href="${href(id)}"${active === id ? ' aria-current="page"' : ''}>${text}</a>`).join('')}</nav>` : ''}
  </header>`;
}
const home = () => `<section class="hero" aria-labelledby="chapter-title"><div class="hero-copy">
  <p class="overline">An atlas of the Imperium</p>
  <h1 id="chapter-title" tabindex="-1"><span>DUNE</span><small>The Architecture of Power</small></h1>
  <p class="subtitle">Who rules the universe when nobody rules alone?</p>
  <p class="prologue">Every empire tells a story.<br>Someone decides who gets to believe it.</p>
  <div class="actions"><a class="primary" href="#/imperium">Enter the Imperium <span aria-hidden="true">↗</span></a><a class="quiet" href="#/debates">Explore the philosophical conflicts <span aria-hidden="true">→</span></a></div>
<a class="dossier-entry" href="#/prescience">Read the new dossier →</a>
</div><a class="hero-index overline" href="#chapters" data-action="index">Chapters <span aria-hidden="true">↓</span></a><div class="hero-caption overline">Arrakis <span></span> An imagined imperial site</div></section>
<section class="chapter-index container" id="chapters" aria-label="Chapter index">
  ${thread('The Sisterhood’s influence appears as a second layer over the atlas. Follow the marked threads through rival houses, private loyalties and public beliefs.')}
  <a href="#/primer"><span class="overline">Start</span><span>Dune in 90 Seconds</span> <span aria-hidden="true">↗</span></a>
  ${chapters.map(([id,title],i) => `<a href="${href(id)}"><span class="overline">${String(i+1).padStart(2,'0')}</span><span>${title}</span> <span aria-hidden="true">↗</span></a>`).join('')}
</section>`;

function chapter(id: string, intro: string, content: string, title?: string, label?: string) {
  const index = chapters.findIndex(([path]) => path === id);
  const next = chapters[index+1];
  return `<article class="container chapter">
    <header class="chapter-heading"><p class="overline">${label ?? t('Chapter {number}', { number: String(index+1).padStart(2,'0') })}</p>
    <h1 id="chapter-title" tabindex="-1">${title ?? chapters[index]?.[1]}</h1><p class="standfirst">${intro}</p></header>
    ${content}
    <footer class="chapter-end"><a href="#/">← Atlas cover</a>${next ? `<a href="${href(next[0])}">${next[1]} →</a>` : ''}</footer></article>`;
}

function primer() {
  return chapter('primer', 'Imagine an empire of many worlds that depends on one substance from one desert planet.', `
    <section class="prose-band"><h2>One planet, one supply</h2><p>Arrakis, also called Dune, is the only known source of spice, or melange. The Spacing Guild’s Navigators use it to glimpse possible futures and chart safe routes between stars. Trade across the empire relies on those routes. Even the Emperor needs the Guild to move his armies.</p></section>
    <section class="prose-band"><h2>Who gets to rule?</h2><p>The Emperor sits above the Great Houses, noble families that govern worlds and command their own forces. Together, they can check his power. The House given Arrakis holds the right to extract spice, while the Guild controls the transport it needs to sell it. Both have leverage as long as spice keeps flowing.</p></section>
    <section class="prose-band"><h2>Who already lives there?</h2><p>The Fremen are communities with deep roots in Arrakis. They know how to survive on its scarce water and have plans for their own world. The Bene Gesserit, a Sisterhood whose members advise rulers, works over generations through family ties, training and religious stories. Its influence reaches Arrakis through beliefs that local people interpret for themselves.</p></section>
    <div class="references">${sourceLinks(['novel','one'])}</div>`, 'Dune in 90 Seconds', 'Introduction');
}

function imperium() {
  const accessible = relations.map((edge,index) => ({...edge,index})).filter(edge =>
    canRead(state.access,legacyRequirement(edge.fact[0])) && (!edge.hidden || state.follow));
  const mapKinds = ['All relationships', ...new Set(accessible.map(edge => edge.kind))];
  if (!mapKinds.includes(relationKind)) relationKind = 'All relationships';
  const visible = accessible.filter(edge => relationKind === mapKinds[0] || relationKind === edge.kind);
  const selectedNode = nodes.find(([id]) => id === nodeId) ?? nodes[10];
  const attached = visible.filter(edge => edge.from === selectedNode[0] || edge.to === selectedNode[0]);
  const selected = attached.find(edge => edge.index === relationIndex);
  return chapter('imperium','The throne commands armies. The Guild moves them. Arrakis supplies the substance that makes the whole arrangement possible.', `
    <p class="primer-link"><a href="#/primer">New to the Imperium? Read Dune in 90 Seconds →</a></p>
    <div class="map-toolbar"><label>Relationships <select id="relation-kind">${mapKinds.map(kind => `<option value="${escape(kind)}"${kind === relationKind ? ' selected' : ''}>${kind}</option>`).join('')}</select></label>
    <div class="map-key"><span class="dot">Public</span><span class="dot economic">Economic</span><span class="dot hidden">Sisterhood</span></div></div>
    <div class="map-layout"><section class="map" aria-label="Political relationship map">
      <svg viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
        ${visible.map(edge => {
          const start = nodes.find(([id]) => id === edge.from)!;
          const end = nodes.find(([id]) => id === edge.to)!;
          return `<line x1="${start[3]*10}" y1="${start[4]*5}" x2="${end[3]*10}" y2="${end[4]*5}" class="${edge.hidden ? 'hidden' : edge.kind === 'Economic dependency' ? 'economic' : ''} ${selected?.index === edge.index ? 'edge-selected' : ''}"/>`;
        }).join('')}
      </svg>
      ${nodes.map(([id,label,kind,x,y]) => `<button data-action="node" data-value="${id}" class="map-node" data-kind="${kind}" aria-pressed="${nodeId === id}" style="--x:${x}%;--y:${y}%"><span>${kind}</span>${label}</button>`).join('')}
    </section>
    <aside class="map-details" aria-label="Selected node and connections">
      <span class="overline">${selectedNode[2]}</span><h2>${selectedNode[1]}</h2><p>${selectedNode[5]}</p>
      ${selected ? `<div class="selected-relation">${facts([selected.fact])}</div>` : ''}
      <div class="relation-list">${attached.map(edge => button('edge',edge.index,`<span>${edge.title}</span><small>${edge.kind}</small>`,selected?.index === edge.index)).join('') || '<p class="muted">No connections at this filter and spoiler level.</p>'}</div>
    </aside></div>
    <div class="prose-band"><h2>Why spice matters</h2><p>Melange comes from Arrakis. In the novels, the Guild’s Navigators use the prescience it affords them to chart safe interstellar routes. Whoever can stop the flow can make the Guild, merchants and ruling houses bargain on different terms. Arrakis is an economic chokepoint whose inhabitants have aims of their own.</p></div>
    ${thread('Trace the dotted links from the Bene Gesserit outward. Counsel grants access to the throne, inherited traits pass between political rivals, and beliefs can circulate long before the adviser who hopes to use them arrives.')}
    <div class="references">${sourceLinks(['novel','one','empire'])}</div>`);
}

const personNames = ['What do they want?','What do they believe?','What power do they possess?','Who benefits?','Who pays?'];
function profiles() {
  const filmPerson = typeof person === 'string' && partThreeAllowed() ? person : undefined;
  const [name,caption,mark,motives,details] = people[typeof person === 'number' ? person : 0] ?? people[0];
  const cinematic = partThreeAllowed() ? filmThreeProfiles[filmPerson ?? name] : undefined;
  const filmOnly = partThreeAllowed() ? ['Scytale','Alia'] as const : [];
  return chapter('people','Read each figure through the aims they pursue, the means they possess and the costs their decisions pass to others.', `
    <div class="profile-tabs" aria-label="Choose a figure">${people.map(([label],i) => button('person',i,label,i === person)).join('')}
      ${filmOnly.map(label => button('person',label,label,label === person)).join('')}</div>
    ${filmPerson ? `<section class="profile-sheet"><div class="profile-name">${emblem(filmPerson === 'Alia' ? 'thread' : 'seal')}<span class="overline">Part Three portraits</span><h2>${filmPerson}</h2></div><div><p>${cinematic ? tr(cinematic) : ''}</p>
      <div class="references">${sourceLinks(['three-production','three-wbur'])}</div></div></section>` : `
      <section class="profile-sheet"><div class="profile-name">${emblem(mark)}<span class="overline">${caption}</span><h2>${name}</h2></div>
      <dl>${motives.map((text,i) => `<div><dt>${personNames[i]}</dt><dd>${text}</dd></div>`).join('')}</dl></section>
      <div class="story-notes">${facts(details)}${cinematic ? line('Theatrical film',tr(cinematic)) : ''}</div>
      ${thread('Read Jessica, Mohiam and Irulan together. The same training gives each of them access to power and binds them to duties they understand differently.')}
      <div class="references">${sourceLinks(['novel','one','two','chani', ...(state.access.literature ? ['messiah'] : []), ...(cinematic ? ['three-production','three-adaptation'] : [])])}</div>`}`);
}
function emblem(mark: string) {
  const shapes: Record<string,string> = {
    blade:'M60 14 74 66 60 108 46 66Z M30 68H90 M60 14V108',
    thread:'M30 22C92 22 17 96 87 96 M86 22C20 22 103 96 34 96 M42 43H77 M42 77H77',
    water:'M60 11C48 34 33 51 33 72a27 27 0 0054 0c0-21-15-38-27-61Z M50 86c8 7 19 5 24-2',
    circle:'M60 18 98 94H22Z M60 34C31 34 31 84 60 84s29-50 0-50Z',
    seal:'M24 24H96V96H24Z M60 33 87 60 60 87 33 60Z M60 18V102 M18 60H102',
    weight:'M32 44H88L102 96H18Z M44 44V29h32v15 M42 67h36 M60 55v30',
  };
  return `<svg class="emblem" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><path d="${shapes[mark] ?? shapes.seal}"/></svg>`;
}

function genealogy() {
  return genealogyDiagram(state.access,lineage,lineageEdge);
}
function lineageChapter() {
  return chapter('sisterhood','Use the same family relationships to compare the Sisterhood’s intention with the choices that interrupted it.',
    genealogyDiagram(state.access,lineage,lineageEdge,true),'The Plan That Failed','Genealogical diagram');
}
function prescience() {
  return chapter('prescience','What becomes of freedom when a ruler can foresee catastrophe but no one can challenge his forecast?',
    prescienceChapter(state.access,spice,spiceNode),'The Cost of Prescience','Part Three dossier');
}
function sisterhood() {
  return chapter('sisterhood','An imperial order appears to be ruled from its throne. The Sisterhood works through the people and institutions that make the throne durable.', `
    <div class="file-grid">${files.map(file => `<section class="file"><p class="overline">${t('Sisterhood file {number}', { number: file.mark })}</p><h2>${file.title}</h2>${facts(file.facts)}</section>`).join('')}</div>
    ${state.follow ? genealogy() : `<div class="prose-band"><h2>Trace the family strategy</h2><p>Activate the Sisterhood layer to examine the difference between actual descent and an intended marriage.</p>${button('follow','','Follow the Bene Gesserit',false,'primary')}</div>`}
    ${thread('Read the failure through three separate actors: Jessica changes the timetable, Paul acquires authority, and Fremen communities interpret the prophecy in ways the Sisterhood cannot dictate.')}
    <div class="references">${sourceLinks(['novel','two','messiah'])}</div>`);
}

function victory() {
  const [label,before,after,consequence] = comparison[topic] ?? comparison[0];
  return chapter('victory','Use the same lens on two political orders. Which institutions survive a change of ruler?', `
    <div class="profile-tabs" aria-label="Comparison lens">${comparison.map(([name],i) => button('topic',i,name,i === topic)).join('')}</div>
    <div class="compare"><section><p class="overline">Before</p><h2>${label}</h2><p>${before}</p></section>
    <section><p class="overline">After</p>${state.access.film >= 2 ? `<h2>${label}</h2><p>${after}</p>` : '<h2>Part Two spoilers</h2><p>Select Part Two in the film spoiler control to compare both sides.</p>'}</section></div>
    ${state.access.literature ? `<div class="prose-band"><h2>Dune Messiah</h2><p>${consequence}</p></div>` : ''}
    ${thread('Compare marriage and religious legitimacy. Both reveal how a new ruler can inherit and repurpose tools used by the regime that came before.')}${state.access.film >= 2 ? '<blockquote class="closing-question">If the throne remains, what exactly was overthrown?</blockquote>' : ''}
    <div class="references">${sourceLinks(['novel','two','messiah'])}</div>`);
}

function arena() {
  const visible = getDebates();
  return chapter('debates','Take a position, hear both sides through three rounds and decide what would change your mind.', `
    <div class="debate-list">${visible.map((item,i) => `<a class="debate-entry" href="#/debate/${item.id}"><span class="overline">${String(i+1).padStart(2,'0')}</span><div><h2>${item.title}</h2><p>${item.question}</p></div><span class="debate-status">${state.answers[item.id]?.final ? 'Revisit' : state.answers[item.id] ? 'Resume' : 'Enter'} <span aria-hidden="true">↗</span></span></a>`).join('')}</div>
    ${!partThreeAllowed() ? '<p class="muted debate-permission">Four additional confrontations are available with Part Three permission. <a href="#/prescience">Read the new dossier →</a></p>' : ''}
    ${thread('Each confrontation includes a Sisterhood reading. Question who controls the information on which either argument depends.')}
    <div class="actions"><a class="primary" href="#/report">${t('Your report · {count} / {total} complete', { count: completed(), total: visible.length })}</a></div>`);
}
function debatePage(item: Debate) {
  const answer = state.answers[item.id];
  const limit = answer ? Math.min(answer.round, 2) : 0;
  const displayed = answer ? displayRound(answer,roundView) : 0;
  const round = item.rounds[displayed]!;
  const decide = answer?.round === 3 && !answer.final && roundView < 0;
  const result = answer?.final;
  return chapter('debates',item.question, `
   <a class="backlink" href="#/debates">← All confrontations</a>
   <div class="dilemma"><p class="overline">Fictional dilemma</p><p>${item.dilemma}</p></div>
   ${!answer ? `<section class="decision"><h2>Where do you stand?</h2><div class="actions">${button('initial','a',item.positions[0],undefined,'primary')}${button('initial','b',item.positions[1],undefined,'primary')}</div></section>` : `
      <div class="rounds" aria-label="Argument rounds">${item.rounds.map((_,i) => i <= limit ? button('round',i,t('Round {number}', { number: i+1 }),!decide && displayed === i) : `<button disabled>${t('Round {number}', { number: i+1 })}</button>`).join('')}</div>
      ${!decide ? `<section class="round-content"><p class="overline">${t('Round {number} · Reconstructed arguments', { number: displayed+1 })}</p><h2 id="round-heading" tabindex="-1">${round[0]}</h2>
      <div class="compare arguments"><section><h3>${item.positions[0]}</h3><p>${round[1]}</p></section><section><h3>${item.positions[1]}</h3><p>${round[2]}</p></section></div>
      <div class="round-choice" role="group" aria-labelledby="round-choice-label">
        <p id="round-choice-label">Which position do you find more convincing right now?</p>
        <div class="actions compact">${sides.map(side => button('round-choice',side,sideName(item,side),answer.roundChoices?.[displayed] === side)).join('')}</div>
      </div></section>` : ''}
      <ol class="round-history" aria-label="Your positions">
        <li><span>Initial</span> ${sideName(item,answer.initial)}</li>${roundHistory(item,answer)}${result ? `<li><span>Final</span> ${sideName(item,result)}</li>` : ''}
      </ol>
      ${!result && !decide ? `<div class="actions">${button('next','',displayed === 2 ? 'Reconsider your position →' : 'Next round →',undefined,'primary')}</div>` : ''}
      ${decide ? `<section class="decision"><p class="overline">After three rounds</p><h2 id="round-heading" tabindex="-1">Where do you stand now?</h2><div class="actions">${sides.map(side => button('final',side,sideName(item,side),undefined,'primary')).join('')}</div></section>` : ''}
      ${result ? `<section class="decision"><p class="overline">Judgment recorded</p><h2 id="result-heading" tabindex="-1">${sideName(item,result)}</h2><div class="actions"><a class="primary" href="#/report">Read your report</a>${button('reconsider','','Reconsider this judgment')}</div></section>` : ''}
      ${result || decide ? `<div class="prose-band"><h2>Philosophical lens</h2><p>${item.lens}</p></div><div class="story-notes">${facts(item.facts)}</div>${thread(item.sisterhood)}<div class="references">${sourceLinks(item.reading)}</div>` : ''}
   `}`, item.title, 'Philosophers Fighting');
}

function selectedReport() {
  const allow = partThreeAllowed();
  return makeReport(reportScope,debates,allow ? extensionDebates(tr) : [],state.answers,allow);
}
function report() {
  const model = selectedReport();
  const intro = model.scope === 'original' ? (model.ready ? 'A reading of the judgments you made in these five dilemmas.' :
    'Complete the five confrontations to bring your judgments into conversation.') : 'Your judgments across the selected confrontations.';
  return chapter('report',intro,reportContents(model,originalFindings(originalIds,state.answers),partThreeAllowed()));
}
function bibliography() {
  return chapter('sources','Plot descriptions, film choices and philosophical reconstructions are identified by their source or by the kind of claim they make.', `
    <div class="method"><h2>Reading the atlas</h2><p><strong>Novel canon and film adaptation.</strong> Canonical details refer to Frank Herbert’s first two novels. Adaptation labels describe Denis Villeneuve’s films. The films’ ending and the novel’s ending are treated separately where they give characters different choices.</p>
    <p><strong>Historical philosophy.</strong> The sources below document the thinkers and traditions. Debate arguments and dilemmas were written for this publication. They are reconstructions and editorial thought experiments, including where the circumstances resemble a plot event.</p>
    <p><strong>Editorial interpretation.</strong> “There are no heroes” describes the reading adopted here. Herbert’s own essay and interviews give evidence of his concern with charismatic authority. The report compares your stated choices within fictional dilemmas.</p>
    <p><strong>Reading level.</strong> Your selection governs plot details inside the atlas. External links can contain spoilers.</p></div>
    <ul class="source-grid">${sources.filter(([id]) => !['novel','messiah','empire'].includes(id) || state.access.literature).filter(([id]) => !['two','chani'].includes(id) || state.access.film >= 2).map(([,title,url,description]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${title} ↗</a><p>${description}</p></li>`).join('')}</ul>${extensionBibliography(state.access)}`);
}

function currentPath() { return location.hash.replace(/^#\/?/, ''); }
function render(focus?: string) {
  const path = currentPath();
  const id = path.startsWith('debate/') ? path.slice(7) : '';
  const locked = isNewDebate(id) && !partThreeAllowed();
  const item = id ? getDebates().find(entry => entry.id === id) : undefined;
  const section = path.startsWith('prescience/') ? prescienceSections.find(item => path === 'prescience/' + item.id) : undefined;
  const route = path === 'chapters' ? '' : section ? 'prescience' : path;
  const views: Record<string, () => string> = { '':home,primer,imperium,sisterhood,debates:arena,victory,people:profiles,report,sources:bibliography,prescience,lineage:lineageChapter };
  const view = Object.hasOwn(views, route) ? views[route]! : home;
  const validRoute = item || locked || view !== home ? route : '';
  app.innerHTML = header(validRoute) + (locked ? chapter('debates','Four additional confrontations are available with Part Three permission.',spoilerGate()) :
    item ? debatePage(item) : view());
  localize(app);
  document.body.dataset.view = validRoute ? 'chapter' : 'cover';
  document.body.dataset.follow = String(state.follow);
  if (focus) {
    const target = section && partThreeAllowed() && focus === 'chapter-title' ? 'dossier-' + section.id : focus;
    const element = document.getElementById(target);
    element?.focus({ preventScroll: true });
    if (target.startsWith('dossier-') || ['round-heading','result-heading'].includes(target)) element?.scrollIntoView({ block: 'center' });
  }
}
function redrawControl(action: string, value: string) {
  render();
  Array.from(app.querySelectorAll<HTMLButtonElement>('button[data-action]')).find(el => el.dataset.action === action && el.dataset.value === value)?.focus({ preventScroll: true });
}

app.addEventListener('change', event => {
  const control = event.target;
  if (control instanceof HTMLSelectElement && control.id === 'spoiler-level') {
    const level = Number(control.value);
    if (!isFilmLevel(level)) return;
    state.access.film = level;
    if (!partThreeAllowed() && typeof person === 'string') person = 0;
    if (!partThreeAllowed()) reportScope = 'original';
    relationIndex = -1; lineageEdge = -1; save(); render(control.id);
  } else if (control instanceof HTMLInputElement && control.id === 'literature-spoilers') {
    state.access.literature = control.checked;
    relationIndex = -1; lineageEdge = -1; save(); render(control.id);
  } else if (control instanceof HTMLSelectElement && control.id === 'relation-kind') {
    relationKind = control.value; relationIndex = -1; render(control.id);
  }
});
app.addEventListener('click', event => {
  const el = (event.target as Element).closest<HTMLElement>('[data-action]');
  if (!el) return;
  const action = el.dataset.action!;
  const value = el.dataset.value ?? '';
  const item = getDebates().find(entry => currentPath() === `debate/${entry.id}`);
  switch (action) {
    case 'language':
      if (isLanguage(value)) {
        setLanguage(value);
        redrawControl(action, value);
      }
      return;
    case 'skip': event.preventDefault(); document.getElementById('chapter-title')?.focus(); return;
    case 'index': event.preventDefault(); document.getElementById('chapters')?.scrollIntoView(); document.querySelector<HTMLElement>('#chapters a')?.focus({preventScroll:true}); return;
    case 'follow': state.follow = !state.follow; relationIndex = -1; save(); break;
    case 'node': nodeId = value; relationIndex = -1; break;
    case 'edge': relationIndex = Number(value); break;
    case 'lineage':
      if (lineageViews.some(entry => entry === value)) {lineage = value as LineageView; lineageEdge = -1;}
      break;
    case 'lin-edge': lineageEdge = Number(value); break;
    case 'spice': {
      const selection = Number(value);
      if (partThreeAllowed() && isScenario(selection)) spice = selection;
      break;
    }
    case 'spice-node':
      if (partThreeAllowed() && Object.hasOwn(supplyNodes,value)) spiceNode = value as SupplyNode;
      break;
    case 'spice-reset': spice = 0; spiceNode = 'arrakis'; break;
    case 'topic': topic = Number(value); break;
    case 'person':
      if (partThreeAllowed() && (value === 'Scytale' || value === 'Alia')) person = value;
      else if (Number.isInteger(Number(value))) person = Number(value);
      break;
    case 'allow-three':
      state.access.film = 3; save(); render('chapter-title'); return;
    case 'report-scope':
      if (reportScopes.some(scope => scope === value) && (partThreeAllowed() || value === 'original')) reportScope = value as Scope;
      break;
    case 'initial':
    case 'round':
    case 'round-choice':
    case 'next':
    case 'final':
    case 'reconsider': {
      if (!item) return;
      const next = debateTransition(state.answers[item.id],roundView,action,value);
      if (!next) return;
      state.answers[item.id] = next.answer; roundView = next.viewed; save();
      if (next.focus) { render(next.focus); return; }
      break;
    }
    case 'download': downloadReport(selectedReport(),originalFindings(originalIds,state.answers)); return;
    case 'reset':
      if (!window.confirm(t('Reset your debate progress and reading preferences?'))) return;
      state = emptyProgress(); roundView = -1; person = 0; spice = 0; spiceNode = 'arrakis'; lineage = 'actual'; lineageEdge = -1; reportScope = 'original'; save(); render('chapter-title'); return;
    default: return;
  }
  redrawControl(action,value);
});
window.addEventListener('hashchange', () => {
  const next = currentPath();
  if (next !== previousPath) {
    roundView = -1; previousPath = next;
    window.scrollTo(0,0); render('chapter-title');
  }
});
previousPath = currentPath();
render(previousPath ? 'chapter-title' : undefined);
