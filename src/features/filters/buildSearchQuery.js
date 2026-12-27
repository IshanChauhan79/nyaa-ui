import { CODECS } from "./options/codecs";
import { RESOLUTIONS } from "./options/resolutions";

const anyOf = (options, selected) => {
  const terms = options.filter(({ value }) => selected.includes(value)).flatMap((option) => option.terms);

  return terms.length ? `(${terms.join("|")})` : "";
};

const noneOf = (words) =>
  words
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => `-${word}`)
    .join(" ");

export const buildSearchQuery = (search, filter) =>
  [
    filter.text,
    search,
    anyOf(RESOLUTIONS, filter.resolutions),
    anyOf(CODECS, filter.codecs),
    noneOf(filter.exclude),
  ]
    .filter(Boolean)
    .join(" ");
