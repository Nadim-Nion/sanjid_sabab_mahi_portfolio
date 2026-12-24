import { useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import profileImage from "../assets/sanjid-dp.webp";

gsap.registerPlugin(ScrollTrigger);

export const HeroPortrait = () => {
  const portraitRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const portrait = portraitRef.current;

    if (!portrait || reduceMotion) return;

    const mm = gsap.matchMedia();

    // Desktop and tablet parallax
    mm.add("(min-width: 801px)", () => {
      gsap.fromTo(
        portrait,
        {
          y: 0,
        },
        {
          y: -60,
          ease: "none",
          scrollTrigger: {
            trigger: "#Home",
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        },
      );
    });

    // Mobile parallax
    mm.add("(max-width: 800px)", () => {
      gsap.fromTo(
        portrait,
        {
          y: 0,
        },
        {
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: "#Home",
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, [reduceMotion]);

  return (
    <div ref={portraitRef} className="hero-portrait">
      <motion.div
        className="portrait-frame"
        initial={
          reduceMotion
            ? false
            : {
                opacity: 0,
                y: 35,
              }
        }
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.85,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <img
          src={profileImage}
          alt="Sanjid Sabab Mahi"
          width={211}
          height={269}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="portrait-image"
        />
      </motion.div>
    </div>
  );
};