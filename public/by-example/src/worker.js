import { describe } from "./describe.js";
import { fill, run } from "./synth.js";

onmessage = ({ data: { id, examples, rows, columns } }) => {
  const sample = rows.length > 1500 ? rows.filter((_, i) => i % Math.ceil(rows.length / 1500) === 0) : rows;
  const { program, doubts } = fill(examples, sample);
  const step = rows.length > 1500 ? Math.ceil(rows.length / 1500) : 1;
  postMessage({ id, program, values: program ? rows.map((r) => run(program, r)) : null, doubts: doubts.map((d) => ({ ...d, row: d.row * step })), words: program ? describe(program, columns) : [] });
};
