import { ArrowUpRight } from "lucide-react";
import { records, type RecordItem } from "../data";
export const Honors = ({ show }: { show: (r: RecordItem) => void }) => (
  <section id="Honors" className="wrap blockspace">
    <div className="label">01 / Recognition</div>
    <h2>Honors & awards</h2>
    {records.slice(0, 3).map((r) => (
      <article key={r.title} className="row">
        <div>
          <time>{r.date}</time>
          <h3>{r.award}</h3>
        </div>
        <div>
          <h3>{r.title}</h3>
          <p>{r.description}</p>
        </div>
        <button
          className="round"
          aria-label={"Preview " + r.title}
          onClick={() => show(r)}
        >
          <ArrowUpRight />
        </button>
      </article>
    ))}
  </section>
);
