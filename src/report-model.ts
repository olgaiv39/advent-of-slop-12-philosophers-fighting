import type { Answer, Side } from './progress.js';

export type Scope = 'original' | 'new' | 'all';
export const reportScopes = ['original','new','all'] as const;
export type DebateRecord = { id: string; title: string; positions: readonly [string, string] };
export const sideName = (item: DebateRecord, side: Side) => side === 'both' ? 'Hold both in view' : item.positions[side === 'a' ? 0 : 1];

const themes = [
  ['Individual autonomy',['designing-humanity','free-will']],
  ['Collective responsibility',['liberation-becomes-empire','survival','burden-of-foresight']],
  ['Predictive authority',['burden-of-foresight','free-will']],
  ['Political legitimacy',['liberation-becomes-empire','charisma','faith']],
  ['Resource dependency',['breaking-monopoly','survival']],
  ['Institutional control',['designing-humanity','breaking-monopoly','liberation']],
] as const;

export function makeReport(scope: Scope, original: readonly DebateRecord[], extension: readonly DebateRecord[],
  answers: Readonly<Record<string, Answer>>, allowExtension: boolean) {
  const availableScope = allowExtension ? scope : 'original';
  const items = (availableScope === 'original' ? original : availableScope === 'new' ? extension : [...original,...extension])
    .map(item => ({item, answer:answers[item.id]}));
  const finished = items.flatMap(({item,answer}) => answer?.final && answer.round === 3 ?
    [{item,initial:answer.initial,final:answer.final,rounds:[answer.roundChoices?.[0],answer.roundChoices?.[1],answer.roundChoices?.[2]]}] : []);
  const changed = finished.filter(choice => choice.initial !== choice.final).length;
  return { scope:availableScope, items, finished, changed, ready:items.length > 0 && items.length === finished.length,
    themes: themes.map(([label,ids]) => ({label,choices:finished.filter(choice => ids.some(id => id === choice.item.id))}))
      .filter(theme => theme.choices.length > 0) };
}
export type ReportModel = ReturnType<typeof makeReport>;
