import { isFilmLevel } from './reading.js';
import type { Access } from './reading.js';

export const progressKey = 'architecture-of-power-v1';
export const sides = ['a', 'b', 'both'] as const;
export type Side = typeof sides[number];
export type Answer = {
  initial: 'a' | 'b';
  round: number;
  final?: Side;
  roundChoices?: Partial<Record<number, Side>>;
};
export type Progress = {
  version: 2;
  access: Access;
  follow: boolean;
  answers: Record<string, Answer>;
};
export const isSide = (value: unknown): value is Side => value === 'a' || value === 'b' || value === 'both';
export const emptyProgress = (): Progress => ({ version: 2, access: { film: 0, literature: false }, follow: false, answers: {} });

function object(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

export function migrateProgress(raw: unknown, ids: readonly string[]): Progress {
  const saved = object(raw);
  const next = emptyProgress();
  if (saved.version !== undefined && saved.version !== 1 && saved.version !== 2) return next;
  if (saved.version === 2) {
    const access = object(saved.access);
    if (isFilmLevel(access.film)) next.access.film = access.film;
    next.access.literature = access.literature === true;
  } else if (isFilmLevel(saved.level)) {
    next.access.film = saved.level === 3 ? 2 : saved.level;
    next.access.literature = saved.level === 3;
  }
  next.follow = saved.follow === true;
  const answers = object(saved.answers);
  for (const id of ids) {
    const row = object(answers[id]);
    if ((row.initial !== 'a' && row.initial !== 'b') || typeof row.round !== 'number' || !Number.isInteger(row.round)) continue;
    const round = Math.max(0, Math.min(3, row.round));
    const roundChoices: NonNullable<Answer['roundChoices']> = {};
    const choices = object(row.roundChoices);
    for (let i = 0; i <= Math.min(round, 2); i++) {
      const choice = choices[i];
      if (isSide(choice)) roundChoices[i] = choice;
    }
    const final = round === 3 && isSide(row.final) ? row.final : undefined;
    next.answers[id] = { initial: row.initial, round, final, roundChoices };
  }
  return next;
}

export function readProgress(storage: Pick<Storage, 'getItem'>, ids: readonly string[]): Progress {
  try { return migrateProgress(JSON.parse(storage.getItem(progressKey) ?? 'null'), ids); }
  catch { return emptyProgress(); }
}
