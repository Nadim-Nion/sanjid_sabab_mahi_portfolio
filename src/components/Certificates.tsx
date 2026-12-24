import { Expand } from "lucide-react";
import { records, type RecordItem } from "../data";
export const Certificates = ({ show }: { show: (r: RecordItem) => void }) => (
  <section id="Certificates" className="soft">
    <div className="wrap blockspace">
      <div className="label">04 / Documents</div>
      <h2>Certificates</h2>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {records.map((r) => (
          <button key={r.title} className="card" onClick={() => show(r)}>
            <span className="relative block bg-white">
              <img
                className="aspect-[4/3] w-full object-contain"
                src={r.image}
                alt=""
                loading="lazy"
              />
              <Expand
                className="absolute right-2 top-2 bg-white text-black rounded-full p-2"
                size={34}
              />
            </span>
            <span className="block p-5">
              <time>{r.award}</time>
              <strong className="block mt-2">{r.title}</strong>
            </span>
          </button>
        ))}
      </div>
    </div>
  </section>
);
