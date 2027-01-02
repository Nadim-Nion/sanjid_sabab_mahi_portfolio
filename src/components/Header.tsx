import { ArrowUpRight, FileText, Menu, Moon, Sun, X } from "lucide-react";
import { ScrollProgress } from "./Effects";

import { useEffect, useState } from "react";
import { menu, ngoWebsite } from "../data";
import type { THeaderProps } from "../types";

export const Header = ({ onOpenResume }: THeaderProps) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  useEffect(() => {
    const sections = [...menu].reverse();

    const handleScroll = () => {
      const currentSection = sections.find((name) => {
        const section = document.getElementById(name);

        return (
          section &&
          section.getBoundingClientRect().top < window.innerHeight * 0.37
        );
      });

      setActive(currentSection ?? "Home");
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleThemeToggle = () => {
    const nextTheme = !dark;

    setDark(nextTheme);

    document.documentElement.classList.toggle("dark", nextTheme);

    try {
      localStorage.setItem("theme", nextTheme ? "dark" : "light");
    } catch {
      // Storage may be unavailable.
    }
  };

  const closeMenu = () => setOpen(false);

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
    >
      <div className="wrap flex items-center justify-between">
        {/* Brand */}
        {/* <a
          href="#Home"
          className="brand flex items-center gap-2"
          onClick={closeMenu}
        >
          <img
            src={import.meta.env.BASE_URL + "logo.svg"}
            width="40"
            height="40"
            alt=""
          />
          S. Mahi
        </a> */}
        <a
          href="https://one-day-one-hope-370592.netlify.app/"
          className="brand group flex items-center gap-2 cursor-pointer"
          aria-label="Visit One Day One Hope website"
          title="Visit One Day One Hope"
        >
          <img
            src={`${import.meta.env.BASE_URL}logo.svg`}
            width={40}
            height={40}
            alt="One Day One Hope Logo"
            className="shrink-0 object-contain transition-transform duration-300 group-hover:scale-110"
          />

          <span className="transition-opacity duration-300 group-hover:opacity-75">
            One Day One Hope
          </span>
        </a>

        {/* Navigation */}
        <nav
          id="main-navigation"
          className={open ? "open" : ""}
          aria-label="Main navigation"
        >
          {menu.map((name) => (
            <a
              key={name}
              href={`#${name}`}
              aria-current={active === name ? "location" : undefined}
              onClick={closeMenu}
            >
              {name}
            </a>
          ))}

          {/* NGO Website */}
          <a
            href={ngoWebsite.url}
            className="ngo-link"
            onClick={closeMenu}
            aria-label="Visit One Day One Hope"
          >
            <span>{ngoWebsite.name}</span>

            <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
          </a>
        </nav>

        {/* Header Actions */}
        <div className="flex gap-3 items-center">
          {/* Theme Toggle */}
          <button
            type="button"
            className="round"
            aria-label={dark ? "Use day mode" : "Use night mode"}
            onClick={handleThemeToggle}
          >
            {dark ? <Sun /> : <Moon />}
          </button>

          {/* Resume */}
          {/* <button
            type="button"
            className="btn compact"
            onClick={() => {
              closeMenu();
              onOpenResume();
            }}
          >
            Résumé
            <FileText size={16} />
          </button> */}

          {/* Mobile Menu */}
          <button
            type="button"
            className="lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <ScrollProgress />
    </header>
  );
};
