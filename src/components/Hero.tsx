import { motion } from "framer-motion";

import {
  ArrowDownRight,
  ArrowUpRight,
  CodeXml,
  Orbit as Ring,
  UsersRound,
} from "lucide-react";

import type { THeroProps } from "../types";
import { HeroPortrait } from "./HeroPortrait";

const entrance = {hidden:{opacity:0,y:20},visible:{opacity:1,y:0,transition:{duration:.7}}};
export const Hero = ({ onOpenResume }: THeroProps) => (
  <section id="Home">
    <div className="wrap hero">
      {/* Hero Content */}
      <motion.div initial="hidden" animate="visible" variants={{hidden:{},visible:{transition:{staggerChildren:.12}}}}>
        <motion.div variants={entrance} className="label flex items-center gap-3">
          <i />
          Science · Leadership · Service
        </motion.div>

        <motion.h1 variants={entrance}>
          Sanjid
          <br />
          Sabab Mahi<span>.</span>
        </motion.h1>

        <motion.p variants={entrance}>
          I’m a science student from Tangail, Bangladesh, exploring computer
          science and astrophysics through international competitions and
          robotics.
        </motion.p>

        <motion.div variants={entrance} className="mt-8 flex flex-wrap gap-3">
          <a className="btn" href="#Story">
            Explore my story
            <ArrowDownRight size={19} />
          </a>

          {/* <button
            type="button"
            className="btn outlineBtn"
            onClick={onOpenResume}
          >
            View résumé
            <ArrowUpRight size={18} />
          </button> */}
        </motion.div>
      </motion.div>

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