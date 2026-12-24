import { ArrowUp, MapPin } from "lucide-react";
export const Footer = () => (
  <footer className="wrap flex flex-wrap items-center justify-between py-10 gap-5">
    <strong>Sanjid Sabab Mahi</strong>
    <span className="flex gap-2 items-center">
      <MapPin size={16} />
      Sakhipur, Tangail, Bangladesh
    </span>
    <a className="round" href="#Home" aria-label="Back to top">
      <ArrowUp />
    </a>
  </footer>
);
