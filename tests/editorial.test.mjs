import test from 'node:test';
import assert from 'node:assert/strict';
import { canRead, legacyRequirement, novels, partThree } from '../.atlas-test/reading.js';
import { emptyProgress, migrateProgress } from '../.atlas-test/progress.js';
import { debateTransition } from '../.atlas-test/debate-progress.js';
import { debates } from '../.atlas-test/debates.js';
import { sources } from '../.atlas-test/world.js';
import { makeReport } from '../.atlas-test/report-model.js';
import { extensionSources } from '../.atlas-test/prescience/sources.js';
import { authorNote, prescienceSections } from '../.atlas-test/prescience/chapter.js';
import { extensionDebates, newDebates } from '../.atlas-test/prescience/debates.js';
import { dependencyModel, supplyNodes, scenarios } from '../.atlas-test/prescience/spice.js';
import { getLineage, lineages, lineageNodes } from '../.atlas-test/prescience/lineage.js';
import { phaseTwo } from '../.atlas-test/i18n/phase-two.js';

const english = extensionDebates(row => row[0]);
const ids = [...debates,...english].map(debate => debate.id);
const cases = [0,1,2,3].flatMap(film => [false,true].map(literature => ({film,literature})));

test('all eight reading combinations are independent', () => {
  for (const access of cases) {
    assert.equal(canRead(access,partThree),access.film === 3);
    assert.equal(canRead(access,novels),access.literature);
    assert.equal(canRead(access,{film:3,literature:true}),access.film === 3 && access.literature);
    assert.equal(canRead(access,legacyRequirement(3)),access.literature);
    for (const level of [0,1,2]) assert.equal(canRead(access,legacyRequirement(level)),access.film >= level);
  }
});

test('legacy saved answers and settings survive migration, without film three', () => {
  const prior = Object.fromEntries(debates.map(({id}) => [id, {initial:'a',round:3,final:'both',roundChoices:{0:'a',1:'b',2:'both'}}]));
  for (const level of [0,1,2,3]) {
    const next = migrateProgress({level,follow:true,answers:prior},ids);
    assert.equal(next.version,2);
    assert.deepEqual(next.access,{film:Math.min(level,2),literature:level === 3});
    assert.equal(next.follow,true);
    assert.deepEqual(next.answers,prior);
    assert.deepEqual(migrateProgress(JSON.parse(JSON.stringify(next)),ids),next);
  }
  assert.deepEqual(migrateProgress({version:2,access:{film:3,literature:false}},ids).access,{film:3,literature:false});
  assert.deepEqual(migrateProgress({version:8,level:3},ids),emptyProgress());
  const invalid = migrateProgress({level:42,answers:{'free-will':{initial:'a',round:-99,final:'b',roundChoices:{0:'a',1:'b'}},faith:{initial:'both',round:3},unknown:{initial:'a',round:3}}},ids);
  assert.deepEqual(invalid.answers,{'free-will':{initial:'a',round:0,roundChoices:{0:'a'},final:undefined}});
});

test('all nine debates support three rounds and reconsideration', () => {
  assert.equal(new Set(ids).size,9);
  for (const debate of [...debates,...english]) {
    assert.equal(debate.rounds.length,3);
    let result = debateTransition(undefined,-1,'initial','a');
    assert.equal(debateTransition(result.answer,-1,'final','b'),undefined);
    assert.equal(debateTransition(result.answer,-1,'round','2'),undefined);
    for (const choice of ['a','b','both']) {
      result = debateTransition(result.answer,result.viewed,'round-choice',choice);
      result = debateTransition(result.answer,result.viewed,'next','');
    }
    result = debateTransition(result.answer,-1,'final','b');
    assert.equal(result.answer.final,'b');
    assert.deepEqual(result.answer.roundChoices,{0:'a',1:'b',2:'both'});
    result = debateTransition(result.answer,-1,'reconsider','');
    assert.equal(result.answer.initial,'a');
    assert.equal(result.answer.final,undefined);
    assert.equal(debateTransition(result.answer,-1,'final','both').answer.final,'both');
  }
});

test('five-, four- and nine-debate reports unlock independently', () => {
  const answer = {initial:'a',round:3,final:'b',roundChoices:{0:'a',2:'both'}};
  const old = Object.fromEntries(debates.map(({id}) => [id,answer]));
  const additional = Object.fromEntries(english.map(({id}) => [id,answer]));
  assert.equal(makeReport('original',debates,english,old,false).ready,true);
  assert.equal(makeReport('all',debates,english,old,false).scope,'original');
  assert.equal(makeReport('all',debates,english,old,true).ready,false);
  assert.equal(makeReport('new',debates,english,additional,true).ready,true);
  const extended = makeReport('all',debates,english,{...old,...additional},true);
  assert.equal(extended.finished.length,9);
  assert.equal(extended.changed,9);
  assert.deepEqual(extended.finished[0].rounds,['a',undefined,'both']);
  assert(extended.themes.every(theme=>theme.choices.length>0));
  assert.equal(makeReport('new',debates,english,additional,false).finished.length,0);
});

test('ecological viability does not create supply until the third threshold', () => {
  for (const stage of [0,1,2,3,4]) {
    const result = dependencyModel(stage);
    assert.equal(result.branch.length,stage);
    assert.equal(result.alternativeSupply,stage>=3);
    assert.equal(result.accessDiversified,stage===4);
    assert.equal(result.edges.some(e=>e.from==='independent' && e.to==='guild'),stage>=3);
    assert.equal(result.edges.some(e=>e.from==='buyers'),stage===4);
    for (const {from,to} of result.edges) {
      assert.notEqual(from,to);
      assert(supplyNodes[from] && supplyNodes[to]);
    }
  }
});

test('genealogical edges and alternatives obey their own permissions', () => {
  for (const access of cases) {
    const planned = getLineage(access,'planned');
    assert.equal(planned.view==='planned',access.literature);
    assert.equal(getLineage(access,'contingency').view==='contingency',access.film>=2);
    const actual = getLineage(access,'actual');
    assert.equal(actual.edges.some(e=>e.from==='baron'),access.film>=2);
    assert.equal(actual.edges.some(e=>e.to==='daughter'),access.literature);
    for (const edge of actual.edges) assert(canRead(access,edge.access));
  }
  for(const view of lineages)for(const e of view.edges) assert(lineageNodes[e.from] && lineageNodes[e.to] && e.from!==e.to);
});

test('new factual passages and debate annotations reference the registry', () => {
  const keys = new Set(sources.map(item => item[0]));
  for (const [id,entry] of Object.entries(extensionSources)) {
    assert(!keys.has(id),id);
    assert.equal(new URL(entry.url).protocol,'https:');
    keys.add(id);
  }
  for (const section of prescienceSections) for (const passage of section.passages) {
    if (passage.kind !== 'analysis') assert(passage.sources?.length>0,section.id);
    for (const id of passage.sources ?? []) assert(keys.has(id),id);
    if (passage.kind === 'novel') assert(passage.access?.literature);
  }
  for (const item of newDebates) for (const id of item.reading) assert(keys.has(id),id);
});

test('all new copy is present for English, Polish and Russian', () => {
  const required = [
    authorNote, ...phaseTwo,
    ...Object.values(extensionSources).flatMap(source=>[source.title,source.note]),
    ...prescienceSections.flatMap(section=>[section.title,section.deck,...section.passages.map(p=>p.text)]),
    ...scenarios.flatMap(item=>Object.values(item)),...Object.values(supplyNodes),...Object.values(lineageNodes),
    ...lineages.flatMap(view=>[view.title,view.summary,...view.edges.map(edge=>edge.text)]),
    ...newDebates.flatMap(debate=>[debate.title,debate.question,debate.dilemma,...debate.positions,...debate.rounds.flat(),debate.lens,debate.sisterhood,debate.link]),
  ];
  for (const row of required) {
    assert.equal(row.length,3);
    for (const s of row) assert.equal(typeof s,'string');
    assert(row.every(s=>s.trim().length));
    for (const translation of row.slice(1)) assert.deepEqual(translation.match(/\{\w+\}/g)?.sort(),row[0].match(/\{\w+\}/g)?.sort(),row[0]);
  }
});
