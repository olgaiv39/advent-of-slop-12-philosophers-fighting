import { isSide } from './progress.js';
import type { Answer } from './progress.js';

export const displayRound = (answer: Answer, viewed: number) =>
  Math.min(answer.round, 2, viewed < 0 ? 2 : viewed);

export function debateTransition(answer: Answer | undefined, viewed: number, action: string, value: string) {
  if (action === 'initial') {
    return !answer && (value === 'a' || value === 'b')
      ? { answer: { initial: value, round: 0 } satisfies Answer, viewed: -1, focus: 'round-heading' }
      : undefined;
  }
  if (!answer) return;
  if (action === 'round') {
    const next = Number(value);
    if (!Number.isInteger(next) || next < 0 || next > Math.min(answer.round, 2)) return;
    return {answer,viewed:next,focus:'round-heading'};
  }
  if (action === 'round-choice' && isSide(value) && (answer.round < 3 || viewed >= 0)) {
    return {answer:{...answer,roundChoices:{...answer.roundChoices,[displayRound(answer,viewed)]:value}},viewed};
  }
  if (action === 'next' && !answer.final) {
    if (viewed >= 0 && viewed < Math.min(answer.round, 2)) return {answer,viewed:viewed+1,focus:'round-heading'};
    if (answer.round < 3) return {answer:{...answer,round:answer.round+1},viewed:-1,focus:'round-heading'};
  }
  if (action === 'final' && answer.round === 3 && !answer.final && viewed < 0 && isSide(value)) {
    return {answer:{...answer,final:value},viewed:-1,focus:'result-heading'};
  }
  if (action === 'reconsider' && answer.final) {
    return {answer:{...answer,final:undefined},viewed:-1,focus:'round-heading'};
  }
}
