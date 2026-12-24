import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import planet from "../assets/saturn.webp";
export const Orbit = () => {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.to(".planet", {
          yPercent: -2.8,
          duration: 4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
        gsap.to(".star", {
          opacity: 0.35,
          stagger: 0.45,
          duration: 2,
          repeat: -1,
          yoyo: true,
        });
      },
      ref,
    );
    return () => mm.revert();
  }, []);
  return (
    <div ref={ref} className="art" aria-hidden="true">
      <svg viewBox="0 0 600 520" fill="none" stroke="currentColor">
        <g opacity=".36" strokeWidth=".8">
          <circle cx="300" cy="260" r="227" strokeDasharray="3 5" />
          <ellipse
            cx="300"
            cy="260"
            rx="291"
            ry="112"
            transform="rotate(38 300 260)"
          />
          <path d="M300 6V514M26 260H574" strokeDasharray="2 6" />
        </g>
        <circle cx="457" cy="96" r="31" fill="var(--orange)" stroke="none" />
        <circle cx="131" cy="412" r="9" fill="currentColor" />
        {[
          [96, 127, 1],
          [196, 65, 0.5],
          [539, 341, 0.65],
          [389, 460, 0.6],
          [48, 300, 0.42],
          [510, 203, 0.42],
          [231, 476, 0.3],
        ].map(([x, y, s]) => (
          <path
            className="star"
            key={x}
            transform={"translate(" + x + " " + y + ") scale(" + s + ")"}
            fill="currentColor"
            d="M0 -22Q1 -1 17 0Q1 1 0 22Q-1 1 -17 0Q-1 -1 0 -22"
          />
        ))}
      </svg>
      <img className="planet" fetchPriority="high" src={planet} alt="" />
    </div>
  );
};
