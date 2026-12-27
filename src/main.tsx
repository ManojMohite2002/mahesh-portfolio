import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, NavLink, Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Sun, Moon, Menu, X } from "lucide-react";

import { data } from "./data/site.json";
import "./styles.css";
import Contact from "./components/Contact";
import Resume from "./components/Resume";
import Journal from "./components/Journal";
import Lab from "./components/Lab";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import About from "./components/About";
import Home from "./components/Home";
const names = ["Home", ...Object.keys(data)],
  paths = [
    "/",
    "/about",
    "/experience",
    "/skills",
    "/projects",
    "/lab",
    "/journal",
    "/resume",
    "/contact",
  ];
function App() {
  const { pathname } = useLocation(),
    [dark, toggle] = useState(() => localStorage.theme === "night"),
    [open, set] = useState(false),
    reduce = useReducedMotion();
  const [, slug, id] = pathname.split("/"),
    name = names[paths.indexOf("/" + slug)];
  useEffect(() => {
    set(false);
    window.scrollTo(0, 0);
    document.title = (name || "404") + " · Mahesh Mohite";
  }, [pathname]);
  return (
    <main className={(dark ? "dark " : "") + (name === "Home" ? "front" : "")}>
      <header>
        <Link id="brand" to="/" aria-label="Mahesh Mohite home">
          MM<span>.</span>
        </Link>
        <nav className={open ? "open" : ""}>
          {names.map((n, i) => (
            <NavLink key={n} onClick={() => set(false)} to={paths[i]}>
              {n}
            </NavLink>
          ))}
        </nav>
        <button
          id="menu"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <button
          id="theme"
          aria-label="Switch theme"
          onClick={() => {
            localStorage.theme = dark ? "day" : "night";
            toggle(!dark);
          }}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
      </header>
      <motion.div
        key={pathname}
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {name === "Home" ? (
          <Home dark={dark} />
        ) : name === "About" ? (
          <About />
        ) : name === "Experience" ? (
          <Experience />
        ) : name === "Skills" ? (
          <Skills />
        ) : name === "Projects" ? (
          <Projects id={id} />
        ) : name === "NetSuite & AI" ? (
          <Lab />
        ) : name === "Journal" ? (
          <Journal id={id} />
        ) : name === "Résumé" ? (
          <Resume />
        ) : name === "Contact" && id === undefined ? (
          <Contact />
        ) : (
          <section className="sub">
            <h1>Page not found</h1>
            <Link to="/">Return home</Link>
          </section>
        )}
      </motion.div>
      <footer>
        Mahesh Mohite · Maharashtra, India
        {name === "Home" && (
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: reduce ? "instant" : "smooth",
              })
            }
          >
            Back to top ↑
          </button>
        )}
        {name === "Contact" ? (
          <Link to="/projects">Projects ↗</Link>
        ) : (
          <Link to="/contact">Contact ↗</Link>
        )}
      </footer>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
