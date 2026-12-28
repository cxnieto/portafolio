const ORDINAL = (i) => (i < 0 ? (i === -1 ? "last" : `${-i}${["th", "st", "nd", "rd"][-i] ?? "th"} from the end`) : `${i + 1}${["th", "st", "nd", "rd"][i + 1] ?? "th"}`);
const NAMES = { digits: "number", number: "amount", letters: "word", word: "word", name: "capitalized word", capitals: "run of capitals", lower: "lowercase run", code: "code", chunk: "block without spaces", symbols: "symbol" };
const CASE = { lower: "in lowercase", upper: "in capitals", title: "With Capital Initials", sentence: "with a first capital", first: "first letter only", firstUpper: "first letter, in capitals", firstLower: "first letter, in lowercase", plain: "without accents", slug: "as a web address", noSpaces: "without spaces", oneSpace: "with single spaces", digits: "digits only", letters: "letters only", alnum: "letters and digits only", initials: "initials", capitals: "capitals only", noZeros: "without leading zeros" };
const show = (s) => (s === " " ? "a space" : s === "\t" ? "a tab" : s === "\n" ? "a line break" : `“${s}”`);

const piece = (p, columns) => {
  if (p.op === "text") return show(p.value);
  const from = columns[p.column];
  const base = {
    cell: () => from,
    split: () => `${ORDINAL(p.index)} part of ${from} split by ${show(p.by)}`,
    token: () => `${ORDINAL(p.index)} ${NAMES[p.token]} in ${from}`,
    before: () => `${from} before the ${p.last ? "last" : "first"} ${show(p.mark)}`,
    after: () => `${from} after the ${p.last ? "last" : "first"} ${show(p.mark)}`,
    between: () => `${from} between ${show(p.from)} and ${show(p.to)}`,
    slice: () => `${p.length} characters of ${from}, from the ${p.index < 0 ? `${-p.index} before the end` : ORDINAL(p.index)}`,
    date: () => `${from} as a date: ${p.part}${p.floor ? `, in blocks of ${p.floor} minutes` : ""}${p.plus ? ` plus ${p.plus}` : ""}${p.order === "dmy" ? ", day first" : ""}`,
    number: () => `${from} as a number${p.step ? `, rounded ${{ down: "down", up: "up", near: "to the nearest" }[p.to]}${p.to === "near" ? "" : " to a multiple of"} ${p.step}` : ""}${p.plus ? ` plus ${p.plus}` : ""}${p.times ? ` times ${p.times}` : ""}${/two/.test(p.format) ? ", two decimals" : ""}${/rouped/.test(p.format) ? ", with commas" : ""}`,
  }[p.op]();
  return base + (p.take ? `, first ${p.take} letters` : "") + (p.pad ? `, filled with zeros to ${p.pad} digits` : "") + (p.case ? `, ${CASE[p.case]}` : "");
};
const condition = (w, columns) => {
  const c = columns[w.column], not = w.not;
  return { empty: `${c} is ${not ? "not " : ""}empty`, contains: `${c} ${not ? "does not contain" : "contains"} ${show(w.value ?? "")}`, equals: `${c} is ${not ? "not " : ""}${show(w.value ?? "")}`, count: `${c} ${not ? "does not have" : "has"} ${w.value} ${NAMES[w.token]}${w.value === 1 ? "" : "s"}`, starts: `${c} ${not ? "does not start" : "starts"} with a ${NAMES[w.token]}` }[w.test];
};

/** The program in words. */
export const describe = (program, columns) =>
  program.cases.map(({ when, pieces }, i) => (when ? `${i ? "Otherwise, if" : "If"} ${condition(when, columns)}: ` : i ? "Otherwise: " : "") + pieces.map((p) => piece(p, columns)).join(" + "));
