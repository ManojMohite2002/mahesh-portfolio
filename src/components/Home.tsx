import { lazy, Suspense, useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useInView, animate } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  Box,
  MapPin,
  FileText,
  Database,
  CodeXml,
  Workflow,
  FlaskConical,
  Users,
  RefreshCw,
  MessagesSquare,
  FileCheck,
  MapPinned,
  LocateFixed,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { data } from "../data/site.json";

const Scene = lazy(() => import("./Scene"));
const work = [
  {
    i: 0,
    from: Users,
    to: Database,
    via: RefreshCw,
    stack: "SuiteScript 2.1 · Map/Reduce",
  },
  {
    i: 1,
    from: FileCheck,
    to: MessagesSquare,
    via: Workflow,
    stack: "RESTlet · Slack API",
  },
  {
    i: 2,
    from: LocateFixed,
    to: MapPinned,
    via: MapPin,
    stack: "React · Places API",
  },
];
function Stat({
  value,
  label,
  to,
}: {
  value: number;
  label: string;
  to: string;
}) {
  const ref = useRef<HTMLSpanElement>(null),
    visible = useInView(ref, { once: true }),
    reduce = useReducedMotion();
  useEffect(() => {
    if (!visible || reduce) return;
    const handle = animate(0, value, {
      duration: 0.9,
      onUpdate: (n) => {
        if (ref.current)
          ref.current.textContent = String(Math.round(n)).padStart(2, "0");
      },
    });
    return () => handle.stop();
  }, [visible, value, reduce]);
  return (
    <Link to={to}>
      <span ref={ref}>{String(value).padStart(2, "0")}</span>
      {label}
    </Link>
  );
}
export default function Home({ dark }: { dark: boolean }) {
  const [live, set] = useState(false),
    reduce = useReducedMotion();
  const reveal = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.55 },
      };
  return (
    <div className="folio">
      <section className="hero">
        <div className="intro">
          <small>
            <MapPin size={15} /> Maharashtra, India
          </small>
          <h1>
            Hi, I’m
            <br />
            Mahesh <em>Mohite.</em>
          </h1>
          <div className="role">NetSuite Developer &amp; Software Engineer</div>
          <p>
            At Saturo Technology, I build NetSuite integrations that keep
            employee records in sync and automate financial workflows. I’m
            exploring how AI can help developers debug SuiteScript.
          </p>
          <div className="row">
            <Link className="pill solid" to="/projects">
              View projects <ArrowUpRight />
            </Link>
            <Link className="pill" to="/resume">
              <FileText /> Résumé
            </Link>
          </div>
        </div>
        <div className="studio">
          <div className="art">
            {live ? (
              <Suspense fallback={<p role="status">Loading workspace…</p>}>
                <Scene dark={dark} />
              </Suspense>
            ) : (
              <img
                src={dark ? "night-1200.webp" : "day-1200.webp"}
                srcSet={
                  dark
                    ? "night-640.webp 640w, night-1200.webp 1200w"
                    : "day-640.webp 640w, day-1200.webp 1200w"
                }
                sizes="(max-width: 760px) 92vw, (max-width: 1250px) 46vw, 580px"
                width="1254"
                height="1254"
                fetchPriority="high"
                alt="Mahesh waving at his desk beside a brass chess knight and journal"
              />
            )}
          </div>
          {!live && (
            <>
              <Link
                className="floatCode"
                aria-label="Explore development skills"
                to="/skills"
              >
                <CodeXml />
              </Link>
              <Link
                className="floatData"
                aria-label="Explore NetSuite and AI"
                to="/lab"
              >
                <Sparkles />
              </Link>
            </>
          )}
          <button
            className="switch"
            aria-pressed={live}
            onClick={() => set(!live)}
          >
            <Box size={16} />
            {live ? "Back to portrait" : "Explore in 3D"}
          </button>
        </div>
      </section>
      <section className="figures" aria-label="Portfolio in numbers">
        <Stat
          value={data.Experience.length - 2}
          label="Professional roles"
          to="/experience"
        />
        <Stat
          value={data.Projects.length - 2}
          label="Case studies"
          to="/projects"
        />
        <Stat value={35} label="NetSuite lessons" to="/lab" />
        <Stat value={1} label="Research paper" to="/about" />
      </section>
      <div className="band">
        <section>
          <small>Featured projects</small>
          <div className="spread">
            <h2>
              Selected <em>work.</em>
            </h2>
            <Link to="/projects">
              All projects <ArrowRight />
            </Link>
          </div>
          <div className="tiles">
            {work.map(({ i, from: From, to: To, via: Via, stack }) => {
              const [category, title, desc] = data.Projects[i + 2] as string[];
              return (
                <motion.div key={title} {...reveal}>
                  <Link className="tile" to={"/projects/" + i}>
                    <div className={"diagram tone" + i} aria-hidden="true">
                      <From />
                      <span />
                      <Via />
                      <span />
                      <To />
                    </div>
                    <small>{category}</small>
                    <h3>
                      {title} <ArrowUpRight />
                    </h3>
                    <p>{desc}</p>
                    <div className="stack">{stack}</div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>
      <section className="deskNotes">
        <motion.div className="learning" {...reveal}>
          <small>
            <FlaskConical /> Currently learning
          </small>
          <h2>
            NetSuite <em>&amp; AI.</em>
          </h2>
          <p>
            Can SuiteCloud Developer Assistant explain why a script failed? My
            next experiment uses a deliberate error and sample records to check
            its advice against the actual error log.
          </p>
          <Link className="read" to="/lab">
            Explore the lab <ArrowRight />
          </Link>
        </motion.div>
        <div>
          <small>
            <BookOpen /> Latest journal entries
          </small>
          {(data.Journal.slice(2) as string[][])
            .map((entry, i) => ({ entry, i }))
            .reverse()
            .slice(0, 3)
            .map(({ entry, i }) => (
              <Link className="note" key={i} to={"/journal/" + i}>
                <span>
                  {entry[0]}
                  <strong>{entry[1]}</strong>
                </span>
                <ArrowUpRight />
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
