import { lazy, Suspense, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, NavLink, Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Sun, Moon, Menu, X, Download, Box, Search } from "lucide-react";
import Markdown from "react-markdown";
import { data, notes } from "./data/site.json";
import "./styles.css";
const Scene = lazy(() => import("./components/Scene"));
const posts = import.meta.glob("./content/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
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
const groups = [
  "Enterprise",
  "Enterprise",
  "Academic",
  "Enterprise",
  "Personal",
  "Personal",
];
function Cards({
  name,
  featured = false,
}: {
  name: keyof typeof data;
  featured?: boolean;
}) {
  const [filter, set] = useState("All"),
    [search, query] = useState("");
  const project = name === "Projects",
    blog = name === "Journal";
  const rows = (data[name].slice(2) as string[][])
    .map((row, i) => ({ row, i }))
    .filter(
      ({ row, i }) =>
        (!featured || i < 3) &&
        (filter === "All" || groups[i] === filter) &&
        row.join(" ").toLowerCase().includes(search.toLowerCase()),
    );
  return (
    <>
      {project && !featured && (
        <div className="row">
          {["All", "Enterprise", "Academic", "Personal"].map((x) => (
            <button
              key={x}
              className={"pill " + (filter === x ? "solid" : "")}
              aria-pressed={filter === x}
              onClick={() => set(x)}
            >
              {x}
            </button>
          ))}
        </div>
      )}
      {blog && (
        <label className="row">
          <Search />
          <input
            type="search"
            aria-label="Search journal"
            placeholder="Search journal"
            value={search}
            onChange={(e) => query(e.target.value)}
          />
        </label>
      )}
      {!rows.length && <p>No entries match. Try another topic.</p>}
      <div className={"cards " + (name === "Experience" ? "timeline" : "")}>
        {rows.map(({ row: [tag, title, desc], i }) => (
          <article key={title}>
            <small>{tag}</small>
            <h3>{title}</h3>
            <p>{desc}</p>
            {(project || blog) && (
              <Link
                className="read"
                to={(project ? "/projects/" : "/journal/") + i}
              >
                {project ? "View case study" : "Read entry"} ↗
              </Link>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
function Home({ dark }: { dark: boolean }) {
  const [live, set] = useState(false);
  return (
    <>
      <section className="hero">
        <div>
          <small>Maharashtra, India</small>
          <h1>
            Hi, I’m
            <br />
            Mahesh <em>Mohite.</em>
          </h1>
          <div className="role">NetSuite Developer & Software Engineer</div>
          <p>
            I build integrations that keep business systems in sync. Right now,
            I’m exploring how AI can help developers work with NetSuite.
          </p>
          <div className="row">
            <Link className="pill solid" to="/projects">
              View projects　↗
            </Link>
            <Link className="pill" to="/resume">
              Résumé　→
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="art">
            {live ? (
              <Suspense fallback={<p>Loading workspace…</p>}>
                <Scene dark={dark} />
              </Suspense>
            ) : (
              <img
                src={dark ? "night.png" : "day.png"}
                alt="Mahesh waving from a walnut desk with a chess knight and journal"
              />
            )}
          </div>
          <button className="switch" onClick={() => set(!live)}>
            <Box size={16} />
            {live ? "Back to portrait" : "Explore in 3D"}
          </button>
        </div>
      </section>
      <div className="band">
        <section>
          <small>Project highlights</small>
          <h2>
            Selected <em style={{ color: "#edb786" }}>work.</em>
          </h2>
          <Cards name="Projects" featured />
          <Link className="pill" to="/projects">
            All projects →
          </Link>
        </section>
      </div>
    </>
  );
}
function Page({ name, id }: { name: keyof typeof data; id?: string }) {
  const a = data[name];
  if (!a)
    return (
      <section className="sub">
        <h1>Page not found</h1>
        <Link to="/">Return home</Link>
      </section>
    );
  if (id !== undefined) {
    const i = Number(id),
      row = a[2 + i],
      blog = name === "Journal";
    if (!Array.isArray(row) || (!blog && name !== "Projects"))
      return (
        <section className="sub">
          <Link to="/">Return home</Link>
        </section>
      );
    return (
      <section className="sub story">
        <small>{row[0]}</small>
        <h1>{row[1]}</h1>
        <h3>{row[2]}</h3>
        {blog ? (
          <Markdown>{posts["./content/" + id + ".md"]}</Markdown>
        ) : (
          notes[i].map((s, j) => (
            <p className={j === 0 ? "flow" : ""} key={s}>
              {s}
            </p>
          ))
        )}
        <Link className="read" to={blog ? "/journal" : "/projects"}>
          ← All {name.toLowerCase()}
        </Link>
      </section>
    );
  }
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
      {name === "NetSuite & AI" && (
        <a
          className="read"
          href="https://github.com/ManojMohite2002/NetSuite-Learning"
        >
          Browse 35 lessons ↗
        </a>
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
    <main className={dark ? "dark" : ""}>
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
        ) : (
          <Page name={name as keyof typeof data} id={id} />
        )}
      </motion.div>
      <footer>
        Mahesh Mohite · Maharashtra, India<Link to="/contact">Contact ↗</Link>
      </footer>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
