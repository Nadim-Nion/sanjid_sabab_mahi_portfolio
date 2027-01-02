import { ArrowUp, MapPin } from "lucide-react";
export const Footer = () => (
  <><div className="marquee" aria-label="Science, leadership and community service"><div aria-hidden="true">{[0,1].map(i=><span key={i}>SCIENCE · LEADERSHIP · COMMUNITY SERVICE · ONE DAY ONE HOPE · SCIENCE · LEADERSHIP · COMMUNITY SERVICE · ONE DAY ONE HOPE · </span>)}</div></div><footer className="wrap flex flex-wrap items-center justify-between py-10 gap-5">
    <strong>Sanjid Sabab Mahi</strong>
    <span className="flex gap-2 items-center">
      <MapPin size={16} />
      Sakhipur, Tangail, Bangladesh
    </span>
    <a className="round" href="#Home" aria-label="Back to top">
      <ArrowUp />
    </a>
  </footer></>
);
