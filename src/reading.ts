export type FilmLevel = 0 | 1 | 2 | 3;
export type Access = { film: FilmLevel; literature: boolean };
export type Requirement = { film?: FilmLevel; literature?: true };
export const partThree: Requirement = { film: 3 };
export const novels: Requirement = { literature: true };

export const canRead = (access: Access, requirement: Requirement = {}) =>
  access.film >= (requirement.film ?? 0) && (!requirement.literature || access.literature);

export function legacyRequirement(level: FilmLevel): Requirement {
  return level === 3 ? novels : { film: level };
}

export const isFilmLevel = (value: unknown): value is FilmLevel =>
  value === 0 || value === 1 || value === 2 || value === 3;
