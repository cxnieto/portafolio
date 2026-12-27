import type { Tone } from "../../data/experiments";
import styles from "./Dots.module.css";

function Dots({ parts, columns, label }: { parts: [number, Tone][]; columns: number; label: string }) {
  const total = parts.reduce((sum, [n]) => sum + n, 0);
  const paths = parts.map(([n, tone], i) => {
    const from = parts.slice(0, i).reduce((sum, [m]) => sum + m, 0);
    let d = "";
    for (let k = from; k < from + n; k++) d += `M${(k % columns) + 0.14} ${Math.floor(k / columns) + 0.14}h.72v.72h-.72z`;
    return <path key={i} d={d} className={styles[tone]} />;
  });
  return (
    <svg className={styles.dots} viewBox={`0 0 ${columns} ${Math.ceil(total / columns)}`} role="img" aria-label={label}>
      {paths}
    </svg>
  );
}

export default Dots;
