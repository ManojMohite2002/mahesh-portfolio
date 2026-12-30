import Ask from "./chat/Ask";
import { lazy, Suspense, useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, NavLink, Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Sun, Moon, Menu, X } from "lucide-react";

import { data } from "./data/site.json";
import "./styles.css";
import "./components/contact.css";
import "./components/resume.css";
import "./components/journal.css";
import "./components/lab.css";
import "./components/projects.css";
import "./components/skills.css";
import "./components/career.css";
import "./components/about.css";
import "./components/home.css";

const Contact = lazy(() => import("./components/Contact"));
const Resume = lazy(() => import("./components/Resume"));
const Journal = lazy(() => import("./components/Journal"));
const Lab = lazy(() => import("./components/Lab"));
const Projects = lazy(() => import("./components/Projects"));
const Skills = lazy(() => import("./components/Skills"));
const Experience = lazy(() => import("./components/Experience"));
const About = lazy(() => import("./components/About"));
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
    entry =
      slug === "projects"
        ? data.Projects
        : slug === "journal"
          ? data.Journal
          : undefined,
    detail = slug === "projects" && id === "suitemind" ? "SuiteMind AI" :
      id !== undefined && /^(0|[1-9]\d*)$/.test(id)
        ? entry?.[Number(id) + 2]?.[1]
        : undefined,
    name =
      pathname.split("/").length > 3 || (id !== undefined && !detail)
        ? undefined
        : names[paths.indexOf("/" + slug)];
  const menu = useRef<HTMLButtonElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const previous = useRef(pathname);
  useEffect(() => {
    if (!open) return;
    function dismiss(e: KeyboardEvent) {
      if (e.key === "Escape") {
        set(false);
        menu.current?.focus();
      }
    }
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [open]);
  useEffect(() => {
    set(false);
    window.scrollTo(0, 0);
    if (previous.current !== pathname)
      content.current?.focus({ preventScroll: true });
    previous.current = pathname;
    document.title = (detail || name || "404") + " · Mahesh Mohite";
  }, [pathname]);
  return (
    <main className={(dark ? "dark " : "") + (name === "Home" ? "front" : "")}>
      <a
        className="skipContent"
        href="#content"
        onClick={(e) => {
          e.preventDefault();
          content.current?.focus();
        }}
      >
        Skip to content
      </a>
      <header
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) set(false);
        }}
      >
        <Link
          id="brand"
          to="/"
          aria-label="MM. Mahesh Mohite home"
          onClick={() => set(false)}
        >
          MM<span>.</span>
        </Link>
        <button
          id="menu"
          ref={menu}
          aria-controls="primary"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="primary" aria-label="Primary" className={open ? "open" : ""}>
          {names.map((n, i) => (
            <NavLink key={n} onClick={() => set(false)} to={paths[i]}>
              {n}
            </NavLink>
          ))}
        </nav>
        <button
          id="theme"
          aria-label="Dark theme"
          aria-pressed={dark}
          onClick={() => {
            localStorage.theme = dark ? "day" : "night";
            toggle(!dark);
          }}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
      </header>
      <motion.div
        id="content"
        ref={content}
        tabIndex={-1}
        key={pathname}
        initial={reduce || pathname === "/" ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Suspense
          fallback={
            <p role="status" className="sub">
              Loading page…
            </p>
          }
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
              <small>404 · Mahesh Mohite</small>
              <h1>Page not found</h1>
              <p>
                This link may be out of date. Explore my{" "}
                <Link className="read" to="/projects">
                  projects
                </Link>{" "}
                or{" "}
                <Link className="read" to="/journal">
                  journal
                </Link>
                .
              </p>
              <Link to="/">Return home</Link>
            </section>
          )}
        </Suspense>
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
      <Ask
        dark={dark}
        changeTheme={(value) => {
          toggle(value);
          localStorage.theme = value ? "night" : "day";
        }}
      />
    </main>
  );
}
createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
