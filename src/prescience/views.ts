import { t, tr } from '../i18n';
import { canRead, partThree } from '../reading';
import type { Access, Requirement } from '../reading';
import { sources } from '../world';
import { authorNote, prescienceSections } from './chapter';
import { getLineage, kinshipLabels, lineageNodes } from './lineage';
import type { Connection, LineageView, Person } from './lineage';
import { dependencyModel, primaryRoute, scenarios, supplyNodes } from './spice';
import type { Scenario, SupplyNode } from './spice';
import { extensionSources } from './sources';
import type { ExtensionSourceId } from './sources';

const button = (action: string, value: string | number, text: string, active?: boolean) =>
  `<button type="button" data-action="${action}" data-value="${value}"${active === undefined ? '' : ` aria-pressed="${active}"`}>${text}</button>`;

const legacySourceAccess: Partial<Record<typeof sources[number][0], Requirement>> = {
  messiah: { literature: true }, novel: { literature: true }, chani: { film: 2 },
  two: { film: 2 }, empire: { literature: true },
};
const newSource = (id: string) => Object.hasOwn(extensionSources,id) ? extensionSources[id as ExtensionSourceId] : undefined;

export function registeredSource(id: string) {
  return newSource(id) ?? sources.find(source => source[0] === id);
}

export function evidenceLinks(ids: readonly string[], access: Access) {
  return [...new Set(ids)].map(id => {
    const source = newSource(id);
    const original = sources.find(item => item[0] === id);
    if (!source && !original) return '';
    const allowed = canRead(access, source ? ('access' in source ? source.access : undefined) :
      original ? legacySourceAccess[original[0]] : undefined);
    const title = source ? tr(source.title) : t(original![1]);
    return allowed
      ? `<a data-cite="${id}" href="${source?.url ?? original![2]}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`
      : `<span class="citation-gate" data-cite="${id}">${t('Source {id} · reading permission required', {id})}</span>`;
  }).join('');
}

export function extensionBibliography(access: Access) {
  return `<p class="muted">Outside links may contain spoilers. Mixed film and novel sources require both permissions.</p>
    <ul class="source-grid">${Object.entries(extensionSources).filter(([,source]) =>
      canRead(access,'access' in source ? source.access : undefined)).map(([id,source]) =>
        `<li id="source-${id}"><a href="${source.url}" target="_blank" rel="noopener noreferrer">${tr(source.title)} ↗</a><p>${tr(source.note)}</p><small class="overline">${id}</small></li>`).join('')}</ul>`;
}

const kindLabel = {
  film:'Theatrical film', novel:'Herbert’s novels', analysis:'Editorial interpretation', filmmaker:'Filmmaker account',
} as const;

export function spoilerGate() {
  return `<section class="prose-band reading-gate"><p class="overline">Reading permissions</p><h2>Part Three spoilers ahead</h2>
    <p>This link opens material about the third film. Enabling film spoilers leaves your book preference as it is.</p>
    <div class="actions"><button type="button" class="primary" data-action="allow-three">Continue with Part Three spoilers</button>
    <a class="quiet" href="#/victory">Stay with the earlier films</a></div></section>`;
}

const editorialPlate = `<figure class="prescience-plate" aria-hidden="true">
  <svg viewBox="0 0 1100 375" preserveAspectRatio="xMidYMid slice">
    <defs><pattern id="plate-grid" width="31" height="31" patternUnits="userSpaceOnUse"><path d="M31 0H0V31"/></pattern>
      <radialGradient id="plate-wash"><stop stop-color="#544137"/><stop offset="1" stop-color="#1b1b20"/></radialGradient>
      <linearGradient id="plate-flare"><stop stop-color="#d6a86e" stop-opacity="0"/><stop offset=".50" stop-color="#e4b782"/><stop offset="1" stop-color="#d6a86e" stop-opacity=".1"/></linearGradient></defs>
    <rect width="1100" height="375" fill="url(#plate-wash)"/>
    <rect width="1100" height="375" fill="url(#plate-grid)" class="plate-grid"/>
    <g class="plate-orbits" transform="translate(550 188)">
      <ellipse rx="254" ry="104" transform="rotate(-13)"/><ellipse rx="233" ry="130" transform="rotate(19)"/>
      <ellipse rx="201" ry="134" transform="rotate(44)"/><circle r="122"/><circle r="96"/><circle r="69"/><circle r="43"/>
      <path d="M-419 0H419M0-165V165M-323-89 323 89M-323 89 323-89"/>
      <path class="plate-axis" d="M-438 143Q-249 117-167 45T-67 12Q18 17 106-32T435-143"/>
      <path class="plate-fork" d="M-68 12Q29-18 104-86T348-138M-68 12Q59 51 164 30T357 61"/>
      <path class="plate-fork muted-fork" d="M-68 12Q47 107 180 109T423 105M-68 12Q21-54 70-105T131-164"/>
      <circle class="plate-point" cx="-68" cy="12" r="6"/><circle class="plate-point" cx="105" cy="-32" r="4"/>
      <circle class="plate-point" cx="275" cy="-124" r="3"/><circle class="plate-point" cx="-160" cy="129" r="3"/>
    </g>
    <path d="M14 54V14H54m992 0h40v40M14 321v40h40m992 0h40v-40" class="plate-corners"/>
  </svg>
</figure>`;

const warPlate = `<figure class="war-plate">
  <svg viewBox="0 0 640 120" preserveAspectRatio="none" aria-hidden="true">
    <path class="war-command" d="M58 60h134m0 0c75 0 82-39 155-39h77M192 60h232m-232 0c75 0 82 39 155 39h77"/>
    <path class="war-reach" d="M424 21c58 0 78-9 159-9m-159 9c58 0 78 22 159 22m-159 17h159m-159 39c58 0 78-22 159-22m-159 22c58 0 78 9 159 9"/>
    <circle cx="58" cy="60" r="13"/><circle cx="58" cy="60" r="3"/>
    <g class="war-reach"><circle cx="583" cy="12" r="3"/><circle cx="583" cy="43" r="3"/><circle cx="583" cy="60" r="3"/><circle cx="583" cy="77" r="3"/><circle cx="583" cy="108" r="3"/></g>
  </svg>
  <figcaption><span>Imperial command</span><span>People living through war</span></figcaption>
</figure>`;

export function prescienceChapter(access: Access, scenario: Scenario, node: SupplyNode) {
  if (!canRead(access,partThree)) return spoilerGate();
  const index = prescienceSections.map((section,i) => `<a href="#/prescience/${section.id}"><span class="overline">0${i+1}</span> ${tr(section.title)}</a>`).join('');
  return `${editorialPlate}
    <nav class="dossier-index" aria-label="Dossier contents"><p class="overline">Six sections</p>${index}</nav>
    ${prescienceSections.map((section,i) => {
      const blocks = section.passages.filter(p => canRead(access, 'access' in p ? p.access : undefined));
      return `<section class="dossier-section" id="dossier-${section.id}" tabindex="-1">
        <header><span class="overline dossier-number">0${i+1}</span><div><h2>${tr(section.title)}</h2><p class="dossier-deck">${tr(section.deck)}</p></div></header>
        <div class="dossier-copy">${blocks.map(p => `<div class="dossier-passage"><span class="claim-kind claim-${p.kind}">${kindLabel[p.kind]}</span>
          <div><p>${tr(p.text)}</p>${'sources' in p ? `<div class="inline-evidence" aria-label="Source notes">${evidenceLinks(p.sources,access)}</div>` : ''}</div></div>`).join('')}</div>
        ${section.id === 'war' ? `${warPlate}<aside class="author-note"><p class="overline">Author’s note · project creator</p><p>${tr(authorNote)}</p><div class="inline-evidence">${evidenceLinks(['come-and-see'],access)}</div></aside>` : ''}
        ${section.id === 'monopoly' ? spiceDiagram(scenario,node) : ''}
        ${section.id === 'programme' ? `<a class="quiet" href="#/lineage">Compare the bloodlines →</a>` : ''}
      </section>`;
    }).join('')}
    <div class="actions"><a class="primary" href="#/debate/burden-of-foresight">The Burden of Foresight →</a></div>`;
}

const relationNames = {supply:'Active dependency',conditional:'Conditional step',contested:'Contested leverage'};
const judgments = [
  ['concentration','Power concentration'],['bargaining','Bargaining positions'],['beneficiaries','Potential beneficiaries'],
  ['vulnerability','Potential vulnerabilities'],['question','Open question'],
] as const;
function spiceDiagram(scenario: Scenario, selected: SupplyNode) {
  const model = dependencyModel(scenario);
  const copy = scenarios[scenario];
  const visible = new Set<SupplyNode>([...primaryRoute, ...model.branch,'fremen']);
  const focus = visible.has(selected) ? selected : 'arrakis';
  const nodeButton = (id: SupplyNode) => button('spice-node',id,tr(supplyNodes[id]),focus === id);
  const edges = (model.edges.filter(e => e.from === focus || e.to === focus));
  const readableEdges = (rows: typeof model.edges) => `<ul class="dependency-edges">${rows.map(e =>
    `<li><span>${tr(supplyNodes[e.from])} → ${tr(supplyNodes[e.to])}</span><small>${relationNames[e.relation]}</small></li>`).join('')}</ul>`;
  return `<section class="spice-diagram" aria-labelledby="spice-heading">
    <header><div><span class="overline">Conceptual counterfactual model</span><h3 id="spice-heading">The Spice Monopoly</h3></div>${button('spice-reset','','Reset model')}</header>
    <p>The gold route shows current supply. The second route opens only when its required conditions are met.</p>
    <div class="scenario-switch" role="group" aria-label="Choose a supply condition">${scenarios.map((option,i) =>
      `<button type="button" data-action="spice" data-value="${i}" aria-pressed="${scenario === i}"><small>0${i+1}</small><span>${tr(option.title)}</span></button>`).join('')}</div>
    <div class="power-route" aria-label="Current routes and dependencies">
      <div class="route-header"><span class="overline">Arrakis supply</span><strong>${tr(copy.title)}</strong></div>
      <ol class="supply-path">${primaryRoute.map(id => `<li>${nodeButton(id)}</li>`).join('')}</ol>
      <div class="alternative-route ${model.alternativeSupply ? 'productive' : ''}">
        <div class="route-header"><span class="overline">Off-world possibility</span>
        <small>${model.alternativeSupply ? 'Supplies the Guild' : 'No dependable supply'}</small></div>
        ${model.branch.length ? `<ol class="supply-path">${model.branch.map(id => `<li>${nodeButton(id)}</li>`).join('')}</ol>` : '<p class="muted">No alternative branch yet</p>'}
      </div>
      <div class="autonomy-route"><span class="overline">Competing political claims</span>${nodeButton('fremen')}</div>
      <div class="node-reading" aria-live="polite"><strong>${tr(supplyNodes[focus])}</strong>${readableEdges(edges)}</div>
    </div>
    <p class="model-summary" aria-live="polite">${tr(copy.summary)}</p>
    <dl class="model-findings">${judgments.map(([key,label]) => `<div><dt>${label}</dt><dd>${tr(copy[key])}</dd></div>`).join('')}</dl>
    <details class="graph-description"><summary>Read the dependencies as text</summary>${readableEdges(model.edges)}</details>
    <p class="model-assumption"><strong>Assumptions</strong> Interstellar traffic still depends on the Guild in this model. A dependable alternative needs repeated harvests and transport. Fremen self-rule depends on enforceable rights and cannot be inferred from the number of sources.</p>
  </section>`;
}

const lineagePositions: Record<LineageView, Partial<Record<Person, readonly [number, number]>>> = {
  actual:{order:[24,12],baron:[74,12],jessica:[29,39],leto:[72,39],daughter:[17,65],paul:[53,65],irulan:[75,88]},
  planned:{order:[26,12],leto:[72,12],jessica:[26,37],daughter:[26,62],feyd:[72,62],future:[49,88]},
  contingency:{order:[50,12],margot:[50,38],feyd:[24,74],reported:[76,74]},
};

function lineageChart(view: LineageView, edges: readonly Connection[], selected: number) {
  const positions = lineagePositions[view];
  const people = [...new Set(edges.flatMap(edge => [edge.from,edge.to]))];
  return `<figure class="lineage-chart" aria-hidden="true">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      ${edges.map((item,index) => {
        const [x1,y1] = positions[item.from]!;
        const [x2,y2] = positions[item.to]!;
        const middle = (y1+y2)/2;
        const path = y1 === y2 ? `M${x1} ${y1}H${x2}` : `M${x1} ${y1}V${middle}H${x2}V${y2}`;
        return `<path class="${item.kind}${index===selected ? ' selected' : ''}" d="${path}" vector-effect="non-scaling-stroke"/>`;
      }).join('')}
    </svg>
    ${people.map(person => {
      const [x,y] = positions[person]!;
      return `<span style="left:${x}%;top:${y}%">${tr(lineageNodes[person])}</span>`;
    }).join('')}
  </figure>`;
}

export function genealogyDiagram(access: Access, requested: LineageView, edgeIndex: number, standalone = false) {
  const result = getLineage(access,requested);
  const edge = result.edges[edgeIndex];
  const planned = result.available.some(v => v.view === 'planned');
  const sourceIds = result.view === 'planned' ? ['dune-programme','novel'] :
    result.view === 'contingency' ? ['two','two-margot','two-fenring'] : ['one','two','dune-programme'];
  const relations = [...new Set(result.edges.map(e => e.kind))];
  return `<section class="lineage editorial-lineage" aria-labelledby="${standalone ? 'chapter-title' : 'lineage-heading'}">
    <header class="section-top">${standalone ? '' : '<div><p class="overline">Genealogical diagram</p><h2 id="lineage-heading">The Plan That Failed</h2></div>'}
      <div class="actions compact lineage-tabs" role="group" aria-label="Choose a family view">${result.available.map(view => button('lineage',view.view,tr(view.title),result.view === view.view)).join('')}</div></header>
    <p class="lineage-summary">${tr(result.summary)}</p>
    <div class="kin-styles">${relations.map(r => `<span><i class="kin-wire ${r}" aria-hidden="true"></i>${tr(kinshipLabels[r])}</span>`).join('')}</div>
    ${lineageChart(result.view,result.edges,edgeIndex)}
    <ol class="lineage-plates" aria-label="Family paths and institutional ties">${result.edges.map((item,i) => `<li>
      <button type="button" class="lineage-edge ${item.kind}" data-action="lin-edge" data-value="${i}" aria-pressed="${edgeIndex===i}">
        <span class="lineage-person">${tr(lineageNodes[item.from])}</span><span class="lineage-bond"><i aria-hidden="true"></i><small>${tr(kinshipLabels[item.kind])}</small></span><span class="lineage-person">${tr(lineageNodes[item.to])}</span>
      </button></li>`).join('')}</ol>
    ${edge ? `<p class="lineage-note" aria-live="polite">${tr(edge.text)}</p>` : ''}
    ${planned ? `<div class="actions">${button('lineage',result.view === 'planned' ? 'actual':'planned',result.view === 'planned' ? 'Jessica’s decision':'Follow the planned branch')}</div>` : ''}
    <details class="graph-description"><summary>Show relationship notes</summary><ul>${result.edges.map(item =>
      `<li><strong>${tr(lineageNodes[item.from])} → ${tr(lineageNodes[item.to])}</strong> ${tr(item.text)}</li>`).join('')}</ul></details>
    <div class="inline-evidence" aria-label="Source notes">${evidenceLinks(sourceIds,access)}</div>
  </section>`;
}
