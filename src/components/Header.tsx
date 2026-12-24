import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, Download } from "lucide-react";
import { menu, resume } from "../data";
export const Header = () => {
  const [open, set] = useState(false),
    [active, mark] = useState("Home"),
    [dark, toggle] = useState(
      document.documentElement.classList.contains("dark"),
    );
  useEffect(() => {
    const scroll = () =>
      mark(
        [...menu]
          .reverse()
          .find(
            (n) =>
              document.getElementById(n)!.getBoundingClientRect().top <
              innerHeight * 0.37,
          ) || "Home",
      );
    scroll();
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <a
          href="#Home"
          className="brand flex items-center gap-2"
          onClick={() => set(false)}
        >
          <img src={import.meta.env.BASE_URL + "logo.svg"} width="40" alt="" />
          S. Mahi
        </a>
        <nav className={open ? "open" : ""}>
          {menu.map((n) => (
            <a
              key={n}
              aria-current={active === n ? "location" : undefined}
              href={"#" + n}
              onClick={() => set(false)}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="flex gap-3 items-center">
          <button
            className="round"
            aria-label={dark ? "Use day mode" : "Use night mode"}
            onClick={() => {
              toggle(!dark);
              document.documentElement.classList.toggle("dark", !dark);
              try {
                localStorage.theme = dark ? "light" : "dark";
              } catch {}
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a
            href={resume}
            download="Sanjid_Sabab_Mahi_Resume.pdf"
            className="btn compact"
          >
            Résumé <Download size={16} />
          </a>
          <button
            className="lg:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
};
