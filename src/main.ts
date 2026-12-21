import './style.css';
import { isLanguage, language, languages, localize, setLanguage, t } from './i18n';
import { debates, type Debate } from './debates';
import { comparison, files, levels, nodes, people, relations, shortLevels, sources, type Fact, type Level } from './world';

type Side = 'a' | 'b' | 'both';
type Answer = { initial: 'a' | 'b'; round: number; final?: Side; roundChoices?: Partial<Record<number, Side>> };
type Progress = { level: Level; follow: boolean; answers: Record<string, Answer> };
const sides = ['a', 'b', 'both'] as const;
const isSide = (value: unknown): value is Side => value === 'a' || value === 'b' || value === 'both';
const key = 'architecture-of-power-v1';
const empty = (): Progress => ({ level: 0, follow: false, answers: {} });
function readProgress(): Progress {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
    const result = empty();
    if (!saved) return result;
    result.level = [0, 1, 2, 3].includes(saved.level) ? saved.level : 0;
    result.follow = saved.follow === true;
    for (const { id } of debates) {
      const row = saved.answers?.[id];
      if (!row || !['a','b'].includes(row.initial) || !Number.isInteger(row.round)) continue;
      const round = Math.max(0, Math.min(3, row.round));
      const roundChoices: NonNullable<Answer['roundChoices']> = {};
      for (let i = 0; i <= Math.min(round, 2); i++) {
        const choice = row.roundChoices?.[i];
        if (isSide(choice)) roundChoices[i] = choice;
      }
      result.answers[id] = { initial: row.initial, round, final: round === 3 && isSide(row.final) ? row.final : undefined, roundChoices };
    }
    return result;
  } catch { return empty(); }
}

let state = readProgress();
const app = document.querySelector<HTMLElement>('#app')!;
const chapters = [
  ['imperium','The Imperium'], ['sisterhood','The Invisible Empire'],
  ['debates','Philosophers Fighting'], ['victory','The Cost of Victory'],
  ['people','People & Motives'], ['report','Your Political Philosophy'], ['sources','Sources & Method'],
] as const;
let nodeId: string = 'arrakis';
let relationIndex = -1;
let relationKind = 'All relationships';
let lineage = 'actual';
let topic = 0;
let person = 0;
let roundView = -1;
let previousPath = '';

function save() {
  try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* The session remains available in memory. */ }
}

const escape = (text: string) => text.replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]!));
const line = (label: string, text: string) => `<div class="fact"><span class="overline">${label}</span><p>${text}</p></div>`;
const facts = (values: readonly Fact[]) => values.filter(([level]) => state.level >= level).map(([,label,text]) => line(label,text)).join('');
const thread = (text: string) => state.follow ? `<aside class="thread"><span class="overline">Bene Gesserit layer</span><p>${text}</p></aside>` : '';
const button = (action: string, value: string | number, label: string, active?: boolean, cls = '') => `<button class="${cls}" data-action="${action}" data-value="${escape(String(value))}"${active === undefined ? '' : ` aria-pressed="${active}"`}>${label}</button>`;
const sourceLinks = (ids: readonly string[]) => ids.map(id => sources.find(source => source[0] === id)).filter(source => source !== undefined).map(([,title,url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`).join('');
const completed = () => debates.filter(({ id }) => state.answers[id]?.final).length;
const href = (path: string) => `#/${path}`;
function header(path: string) {
  const active = path.startsWith('debate/') ? 'debates' : path;
  return `<a class="skip" href="#chapter-title" data-action="skip">Skip to content</a><header class="masthead">
    <div class="mast-top"><a class="wordmark" href="#/" aria-label="Dune, home"><span class="mark" aria-hidden="true">◈</span> DUNE</a>
    <div class="reading-controls">
      <label class="spoiler-select"><span>Spoilers</span><select id="spoiler-level" aria-label="Spoiler level">${levels.map((name,i) => `<option value="${i}" ${i === state.level ? 'selected' : ''}>${name}</option>`).join('')}</select></label>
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
  const mapKinds = ['All relationships', ...new Set(relations.map(edge => edge.kind))];
  const visible = relations.map((edge,index) => ({...edge,index})).filter(edge =>
    edge.fact[0] <= state.level && (!edge.hidden || state.follow) && (relationKind === mapKinds[0] || relationKind === edge.kind));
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
  const [name,caption,mark,motives,details] = people[person] ?? people[0];
  return chapter('people','Read each figure through the aims they pursue, the means they possess and the costs their decisions pass to others.', `
    <div class="profile-tabs" aria-label="Choose a figure">${people.map(([label],i) => button('person',i,label,i === person)).join('')}</div>
    <section class="profile-sheet"><div class="profile-name">${emblem(mark)}<span class="overline">${caption}</span><h2>${name}</h2></div>
    <dl>${motives.map((text,i) => `<div><dt>${personNames[i]}</dt><dd>${text}</dd></div>`).join('')}</dl></section>
    <div class="story-notes">${facts(details)}</div>
    ${thread('Read Jessica, Mohiam and Irulan together. The same training gives each of them access to power and binds them to duties they understand differently.')}
    <div class="references">${sourceLinks(['novel','one','two','chani', ...(name === 'Chani' && state.level === 3 ? ['messiah'] : [])])}</div>`);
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
  const planned = lineage === 'planned' && state.level >= 3;
  const exposed = state.level >= 2;
  const member = (name: string, note: string) => `<div class="member"><strong>${name}</strong><span>${note}</span></div>`;
  return `<section class="lineage"><div class="section-top"><div><p class="overline">Genealogical diagram</p><h2>The bloodline they wanted</h2></div><div class="actions compact">${button('lineage','actual','Actual descent',!planned)}${state.level >= 3 ? button('lineage','planned','Intended union',planned) : ''}</div></div>
  ${planned ? `<div class="genealogy planned"><div class="kin-row">${member('Intended Atreides daughter','Never born')}${member('Feyd-Rautha','Harkonnen heir')}</div><div class="gene-bond">Proposed marriage</div><div class="kin-row single">${member('Future generation','Desired convergence of bloodlines')}</div></div>` :
    `<div class="genealogy">${exposed ? `<div class="kin-row single">${member('Baron Harkonnen','Jessica’s biological father')}</div><div class="gene-bond">Descent through Jessica</div>` : ''}<div class="kin-row">${member('Jessica','Bene Gesserit')}${member('Duke Leto','House Atreides')}</div><div class="gene-bond">Parents</div><div class="kin-row single">${member('Paul','Atreides heir')}</div></div>`}
  <p class="muted">${planned ? 'The arrangement appears in the novel as a plan. The dashed link denotes a marriage that never occurred.' : exposed ? 'Conflicting houses meet in the same family. Solid lines show documented descent.' : 'Additional connections are available at higher spoiler levels.'}</p></section>`;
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
    <section><p class="overline">After</p>${state.level >= 2 ? `<h2>${label}</h2><p>${after}</p>` : '<h2>Part Two spoilers</h2><p>Select Part Two or Novels in the spoiler control to compare both sides.</p>'}</section></div>
    ${state.level === 3 ? `<div class="prose-band"><h2>Dune Messiah</h2><p>${consequence}</p></div>` : ''}
    ${thread('Compare marriage and religious legitimacy. Both reveal how a new ruler can inherit and repurpose tools used by the regime that came before.')}${state.level >= 2 ? '<blockquote class="closing-question">If the throne remains, what exactly was overthrown?</blockquote>' : ''}
    <div class="references">${sourceLinks(['novel','two','messiah'])}</div>`);
}

function arena() {
  return chapter('debates','Take a position, hear both sides through three rounds and decide what would change your mind.', `
    <div class="debate-list">${debates.map((item,i) => `<a class="debate-entry" href="#/debate/${item.id}"><span class="overline">${String(i+1).padStart(2,'0')}</span><div><h2>${item.title}</h2><p>${item.question}</p></div><span class="debate-status">${state.answers[item.id]?.final ? 'Revisit' : state.answers[item.id] ? 'Resume' : 'Enter'} <span aria-hidden="true">↗</span></span></a>`).join('')}</div>
    ${thread('Each confrontation includes a Sisterhood reading. Question who controls the information on which either argument depends.')}
    <div class="actions"><a class="primary" href="#/report">${t('Your report · {count} / {total} complete', { count: completed(), total: debates.length })}</a></div>`);
}
const sideName = (item: Debate, side: Side) => side === 'both' ? 'Hold both in view' : item.positions[side === 'a' ? 0 : 1];
const displayedRound = (answer: Answer) => Math.min(answer.round, 2, roundView < 0 ? 2 : roundView);
function roundHistory(item: Debate, answer: Answer) {
  return item.rounds.flatMap((_, index) => {
    const choice = answer.roundChoices?.[index];
    return choice ? [`<li><span>${t('Round {number}', { number: index+1 })}</span> ${sideName(item,choice)}</li>`] : [];
  }).join('');
}

function debatePage(item: Debate) {
  const answer = state.answers[item.id];
  const limit = answer ? Math.min(answer.round, 2) : 0;
  const displayed = answer ? displayedRound(answer) : 0;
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

function findings() {
  const [free, religion, empire, survival, leader] = debates.map(({id}) => state.answers[id]?.final);
  const tension = [
    free === 'a' && survival === 'b' ? 'You leave room for foresight to expand a person’s choices, while requiring that the people affected can refuse what the future demands of them.' :
      free === 'b' && survival === 'a' ? 'You doubt that a seer can choose freely, yet are prepared to act on a forecast for the sake of collective survival. Who gets to test that forecast?' :
      free === 'both' || survival === 'both' ? 'You suspended judgment on at least one question about foresight or survival. Separate what a leader can reasonably know from what they can ask others to give up.' :
      'Your judgments on foresight and collective survival raise the same practical question: how can other people contest a claim that only one person can see the consequences?',
    religion === 'a' && leader === 'b' ? 'You allow a community to make meaning from a planted story, while insisting that its leader remain removable. What would let the community keep its story if it removed the leader?' :
      religion === 'b' && leader === 'a' ? 'You distrust the authority of a planted story, but would coordinate around an exceptional leader. The leader’s authority may still depend on a story their followers tell.' :
      religion === 'both' || leader === 'both' ? 'Your open judgment on faith or charisma leaves room to ask whether a shared belief can support cooperation without putting its interpreter above scrutiny.' :
      'Read your choices about faith and charisma together. How easily could believers question their leader without losing standing in their community?',
    empire === 'a' && leader === 'b' ? 'You accept that a liberation movement may use the institutions it inherits, while keeping authority revocable. The new ruler would need to surrender some of the very leverage that won the struggle.' :
      empire === 'b' && leader === 'a' ? 'You favor dismantling the old instruments of rule while trusting an exceptional leader to coordinate resistance. When would that leader’s emergency authority end?' :
      empire === 'both' || leader === 'both' ? 'You leave a question open about institutions or leadership. What would show that an emergency arrangement had become a permanent form of rule?' :
      'Your choices about a new empire and its leader invite one final test: who could stop a popular ruler from using the institutions that defeated the old one?',
  ];
  return tension;
}

function report() {
  const ready = completed() === debates.length;
  return chapter('report', ready ? 'A reading of the judgments you made in these five dilemmas.' : 'Complete the five confrontations to bring your judgments into conversation.', `
    <ol class="report-list">${debates.map(item => {
      const answer = state.answers[item.id];
      const history = answer ? roundHistory(item,answer) : '';
      return `<li><a href="#/debate/${item.id}">${item.title} ↗</a><div>
        ${answer ? `<small>${t('Initial · {choice}', { choice: t(sideName(item,answer.initial)) })}</small>` : ''}
        ${history ? `<ol class="round-history" aria-label="Round choices">${history}</ol>` : ''}
        ${answer?.final ? `<strong>${sideName(item,answer.final)}</strong>` : '<small>Awaiting judgment</small>'}
      </div></li>`;
    }).join('')}</ol>
    ${ready ? `<section class="report-reading"><h2>Tensions across your choices</h2>${findings().map(value => `<p>${value}</p>`).join('')}</section>
      <div class="actions">${button('download','','Download report as PNG',undefined,'primary')}<a class="quiet" href="#/debates">Revisit the debates</a></div><p id="export-status" class="muted" role="status"></p>
      <p class="closing-question report-closing">You were looking for a hero.<br>Who taught you to look for one?</p>` : '<a class="primary" href="#/debates">Return to the confrontations</a>'}
    <div class="reset-row">${button('reset','','Reset saved progress')}</div>`);
}

function bibliography() {
  return chapter('sources','Plot descriptions, film choices and philosophical reconstructions are identified by their source or by the kind of claim they make.', `
    <div class="method"><h2>Reading the atlas</h2><p><strong>Novel canon and film adaptation.</strong> Canonical details refer to Frank Herbert’s first two novels. Adaptation labels describe Denis Villeneuve’s films. The films’ ending and the novel’s ending are treated separately where they give characters different choices.</p>
    <p><strong>Historical philosophy.</strong> The sources below document the thinkers and traditions. Debate arguments and dilemmas were written for this publication. They are reconstructions and editorial thought experiments, including where the circumstances resemble a plot event.</p>
    <p><strong>Editorial interpretation.</strong> “There are no heroes” describes the reading adopted here. Herbert’s own essay and interviews give evidence of his concern with charismatic authority. The report compares your stated choices within the five dilemmas.</p>
    <p><strong>Reading level.</strong> Your selection governs plot details inside the atlas. External links can contain spoilers.</p></div>
    <ul class="source-grid">${sources.map(([,title,url,description]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${title} ↗</a><p>${description}</p></li>`).join('')}</ul>`);
}

function currentPath() { return location.hash.replace(/^#\/?/, ''); }
function render(focus?: string) {
  const path = currentPath();
  const item = path.startsWith('debate/') ? debates.find(entry => entry.id === path.slice(7)) : undefined;
  const route = path === 'chapters' ? '' : path;
  const views: Record<string, () => string> = { '':home,primer,imperium,sisterhood,debates:arena,victory,people:profiles,report,sources:bibliography };
  const view = Object.hasOwn(views, route) ? views[route]! : home;
  const validRoute = item || view !== home ? route : '';
  app.innerHTML = header(validRoute) + (item ? debatePage(item) : view());
  localize(app);
  document.body.dataset.view = validRoute ? 'chapter' : 'cover';
  document.body.dataset.follow = String(state.follow);
  if (focus) {
    const element = document.getElementById(focus);
    element?.focus({ preventScroll: true });
    if (focus === 'round-heading' || focus === 'result-heading') element?.scrollIntoView({ block: 'center' });
  }
}
function redrawControl(action: string, value: string) {
  render();
  Array.from(app.querySelectorAll<HTMLButtonElement>('button[data-action]')).find(el => el.dataset.action === action && el.dataset.value === value)?.focus({ preventScroll: true });
}

function downloadReport() {
  if (completed() !== debates.length) return;
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1380;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = '#171412'; ctx.fillRect(0,0,1200,1380);
  ctx.strokeStyle = '#9b7955'; ctx.strokeRect(44,44,1112,1292);
  const draw = (str: string, x: number, y: number, size: number, color: string, font = 'Georgia') => {
    ctx.fillStyle = color; ctx.font = `${size}px ${font}`; ctx.fillText(str,x,y,1012);
  };
  draw(t('DUNE   /   THE ARCHITECTURE OF POWER'),94,113,22,'#ddba89','monospace');
  draw(t('Your Political Philosophy'),94,208,74,'#fff0d6');
  let y = 307;
  for (const item of debates) {
    const answer = state.answers[item.id]!;
    draw(t(item.title),94,y,32,'#fff0d6');
    draw(`${t(sideName(item,answer.initial))}  →  ${t(sideName(item,answer.final!))}`,94,y+38,25,'#d7bca0');
    y += 97;
  }
  draw(t('Tensions across your choices'),94,y+19,40,'#fff0d6');
  y += 78;
  for (const text of findings().map(value => t(value))) {
    let row = '';
    for (const word of text.split(' ')) {
      const next = row ? row + ' ' + word : word;
      ctx.font = '27px Georgia';
      if (row && ctx.measureText(next).width > 1005) {
        draw(row,94,y,27,'#eddbbd');
        row = word; y += 36;
      } else row = next;
    }
    draw(row,94,y,27,'#eddbbd');
    y += 64;
  }
  draw(t('Five fictional confrontations · A record of choices made in this atlas'),94,1280,22,'#ddba89','monospace');
  canvas.toBlob(blob => {
    const status = document.getElementById('export-status');
    if (!blob) { if (status) status.textContent = t('Could not produce the image. Please try again.'); return; }
    const url = URL.createObjectURL(blob);
    const anchor = Object.assign(document.createElement('a'), { href: url, download: 'dune-political-philosophy.png' });
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    if (status) status.textContent = t('Report image prepared.');
  }, 'image/png');
}

app.addEventListener('change', event => {
  const control = event.target as HTMLSelectElement;
  if (control.id === 'spoiler-level') {
    state.level = Number(control.value) as Level; relationIndex = -1; save(); render(control.id);
  } else if (control.id === 'relation-kind') {
    relationKind = control.value; relationIndex = -1; render(control.id);
  }
});
app.addEventListener('click', event => {
  const el = (event.target as Element).closest<HTMLElement>('[data-action]');
  if (!el) return;
  const action = el.dataset.action!;
  const value = el.dataset.value ?? '';
  const item = debates.find(entry => currentPath() === `debate/${entry.id}`);
  const answer = item ? state.answers[item.id] : undefined;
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
    case 'lineage': lineage = value; break;
    case 'topic': topic = Number(value); break;
    case 'person': person = Number(value); break;
    case 'initial':
      if (!item || (value !== 'a' && value !== 'b')) return;
      state.answers[item.id] = { initial: value, round: 0 };
      roundView = -1; save(); render('round-heading'); return;
    case 'round': roundView = Number(value); render('round-heading'); return;
    case 'round-choice':
      if (!answer || !isSide(value)) return;
      (answer.roundChoices ??= {})[displayedRound(answer)] = value;
      save(); break;
    case 'next':
      if (!answer) return;
      if (roundView >= 0 && roundView < Math.min(answer.round, 2)) roundView++;
      else { answer.round = Math.min(3, answer.round + 1); roundView = -1; save(); }
      render('round-heading'); return;
    case 'final':
      if (!answer || answer.round !== 3 || !isSide(value)) return;
      answer.final = value; roundView = -1; save(); render('result-heading'); return;
    case 'reconsider':
      if (!answer) return; delete answer.final; roundView = -1; save(); render('round-heading'); return;
    case 'download': downloadReport(); return;
    case 'reset':
      if (!window.confirm(t('Reset your debate progress and reading preferences?'))) return;
      state = empty(); roundView = -1; save(); render('chapter-title'); return;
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
render();
