// import {
//   ArrowDownRight,
//   ArrowUpRight,
//   CodeXml,
//   Orbit as Ring,
//   UsersRound,
// } from "lucide-react";
// import { THeroProps } from "../types";
// import { Orbit } from "./Orbit";
// // import { resume } from "../data";

// export const Hero = ({ onOpenResume }: THeroProps) => (
//   <section id="Home">
//     <div className="wrap hero">
//       <div>
//         <div className="label flex items-center gap-3">
//           <i />
//           Academic portfolio
//         </div>
//         <h1>
//           Sanjid
//           <br />
//           Sabab Mahi<span>.</span>
//         </h1>
//         <p>
//           I’m a science student from Tangail, Bangladesh, exploring computer
//           science and astrophysics through international competitions and
//           robotics.
//         </p>
//         <div className="flex flex-wrap gap-3 mt-8">
//           <a className="btn" href="#Honors">
//             Explore honors <ArrowDownRight size={19} />
//           </a>
//           {/* <a
//             className="btn outlineBtn"
//             href={resume}
//             target="_blank"
//             rel="noopener"
//           >
//             View résumé <ArrowUpRight size={18} />
//           </a> */}
//           <button
//             type="button"
//             className="btn outlineBtn"
//             onClick={onOpenResume}
//           >
//             View résumé
//             <ArrowUpRight size={18} />
//           </button>
//         </div>
//       </div>
//       <Orbit />
//     </div>
//     <div className="band">
//       <div className="wrap grid sm:grid-cols-3">
//         {(
//           [
//             [CodeXml, "Top 5%", "Computer science"],
//             [Ring, "Top 8%", "Astronomy & astrophysics"],
//             [UsersRound, "60+", "Volunteers managed"],
//           ] as const
//         ).map(([Icon, value, label]) => (
//           <div className="stat" key={String(label)}>
//             <Icon />
//             <div>
//               <strong>{String(value)}</strong>
//               <div>{String(label)}</div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   </section>
// );


import {
  ArrowDownRight,
  ArrowUpRight,
  CodeXml,
  Orbit as Ring,
  UsersRound,
} from "lucide-react";

import type { THeroProps } from "../types";
import { HeroPortrait } from "./HeroPortrait";

export const Hero = ({ onOpenResume }: THeroProps) => (
  <section id="Home">
    <div className="wrap hero">
      {/* Hero Content */}
      <div>
        <div className="label flex items-center gap-3">
          <i />
          Academic portfolio
        </div>

        <h1>
          Sanjid
          <br />
          Sabab Mahi<span>.</span>
        </h1>

        <p>
          I’m a science student from Tangail, Bangladesh, exploring computer
          science and astrophysics through international competitions and
          robotics.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn" href="#Honors">
            Explore honors
            <ArrowDownRight size={19} />
          </a>

          <button
            type="button"
            className="btn outlineBtn"
            onClick={onOpenResume}
          >
            View résumé
            <ArrowUpRight size={18} />
          </button>
        </div>
      </div>

      {/* Profile Image */}
      <HeroPortrait />
    </div>

    {/* Academic Highlights */}
    <div className="band">
      <div className="wrap grid sm:grid-cols-3">
        {(
          [
            [CodeXml, "Top 5%", "Computer science"],
            [Ring, "Top 8%", "Astronomy & astrophysics"],
            [UsersRound, "60+", "Volunteers managed"],
          ] as const
        ).map(([Icon, value, label]) => (
          <div className="stat" key={label}>
            <Icon />

            <div>
              <strong>{value}</strong>
              <div>{label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);