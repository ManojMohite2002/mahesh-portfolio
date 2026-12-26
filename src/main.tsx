import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, NavLink, Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Sun, Moon, Menu, X, Download } from "lucide-react";

import { data } from "./data/site.json";
import "./styles.css";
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
function Cards({ name }: { name: keyof typeof data }) {
  return (
    <div className="cards">
      {(data[name].slice(2) as string[][]).map(([tag, title, desc]) => (
        <article key={title}>
          <small>{tag}</small>
          <h3>{title}</h3>
          <p>{desc}</p>
        </article>
      ))}
    </div>
  );
}
function Page({ name, id }: { name: keyof typeof data; id?: string }) {
  const a = data[name];
  if (!a || id !== undefined)
    return (
      <section className="sub">
        <h1>Page not found</h1>
        <Link to="/">Return home</Link>
      </section>
    );
  return (
    <section className="sub">
      <small>{name}</small>
      <h1>
        {a[0]}
        <i>.</i>
      </h1>
      <p>{a[1]}</p>
      {name === "Résumé" && (
        <a className="pill solid" download href="Mahesh-Mohite.pdf">
          <Download size={16} /> Download PDF
        </a>
      )}
      {name === "Contact" && (
        <div className="row">
          <a className="pill solid" href="https://github.com/ManojMohite2002">
            GitHub ↗
          </a>
          <Link className="pill" to="/journal">
            Read my journal →
          </Link>
        </div>
      )}

      <Cards name={name} />
    </section>
  );
}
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
        ) : (
          <Page name={name as keyof typeof data} id={id} />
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
        <Link to="/contact">Contact ↗</Link>
      </footer>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
