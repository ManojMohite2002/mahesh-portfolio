import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Clock3,
  Feather,
  Search,
  Terminal,
  CodeXml,
  NotebookPen,
} from "lucide-react";
import Markdown from "react-markdown";
import { motion, useScroll } from "motion/react";
import { data } from "../data/site.json";

const posts = import.meta.glob("../content/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const entries = (data.Journal.slice(2) as string[][])
  .map(([tag, title, summary], id) => {
    const body = posts["../content/" + id + ".md"];
    return {
      id,
      title,
      summary,
      topic: tag.split(" · ")[0],
      body,
      minutes: Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 200)),
    };
  })
  .reverse();
const topics = ["All", ...new Set(entries.map((e) => e.topic)), "Saved"];
const related = [
  ["Employee data sync", "/projects/0"],
  ["NetSuite & AI Lab", "/lab"],
  ["Beyond the desk", "/about"],
];
const key = "mahesh.journal.saved";
function readSaved(): number[] {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(saved) ? saved.filter(Number.isInteger) : [];
  } catch {
    return [];
  }
}
type Note = (typeof entries)[number];
function Meta({ note }: { note: Note }) {
  return (
    <div className="entryMeta">
      <small>{note.topic}</small>
      <Clock3 size={14} />
      {note.minutes} min read
    </div>
  );
}
function Reader({ note, back }: { note: Note; back: string }) {
  const { scrollYProgress } = useScroll();
  const more = entries.filter((e) => e.id !== note.id);
  useEffect(() => {
    document.title = note.title + " · Mahesh Mohite";
  }, [note]);
  return (
    <>
      <motion.div
        className="readingMeter"
        style={{ scaleX: scrollYProgress }}
      />
      <Link className="journalBack" to={back}>
        <ArrowLeft size={17} /> All entries
      </Link>
      <article className="proseNote">
        <Meta note={note} />
        <h1>{note.title}</h1>
        <div className="byline">
          <span>MM</span>Mahesh Mohite
        </div>
        {note.id === 2 && (
          <img
            src="notebook-1200.webp"
            srcSet="notebook-640.webp 640w, notebook-1200.webp 1200w"
            sizes="(max-width: 700px) 94vw, 700px"
            decoding="async"
            alt="An open sketchbook, coffee and a chess knight by a mountain window"
          />
        )}
        <Markdown>{note.body}</Markdown>
        {related[note.id] && (
          <Link className="read" to={related[note.id][1]}>
            {related[note.id][0]} <ArrowUpRight size={17} />
          </Link>
        )}
      </article>
      <div className="alsoRead">
        <small>Keep reading</small>
        {more.slice(0, 2).map((e) => (
          <Link key={e.id} to={"/journal/" + e.id}>
            {e.title}
            <ArrowRight size={18} />
          </Link>
        ))}
      </div>
    </>
  );
}
export default function Journal({ id }: { id?: string }) {
  const [params, setParams] = useSearchParams();
  const selected = params.get("topic") || "All";
  const topic = topics.includes(selected) ? selected : "All";
  const [query, search] = useState("");
  const [saved, setSaved] = useState(readSaved);
  const [temporary, warn] = useState(false);
  function save(i: number) {
    const next = saved.includes(i)
      ? saved.filter((x) => x !== i)
      : [...saved, i];
    setSaved(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      warn(true);
    }
  }
  function bookmark(note: Note) {
    const on = saved.includes(note.id);
    return (
      <button
        className="saveNote"
        aria-label={"Bookmark " + note.title}
        title={on ? "Remove bookmark" : "Save on this device"}
        aria-pressed={on}
        onClick={() => save(note.id)}
      >
        <Bookmark size={19} fill={on ? "currentColor" : "none"} />
      </button>
    );
  }
  const note = entries.find((e) => String(e.id) === id);
  const suffix = topic === "All" ? "" : "?topic=" + encodeURIComponent(topic);
  if (id !== undefined)
    return (
      <section className="journalPage reading">
        {note ? (
          <>
            <div className="readerTools">{bookmark(note)}</div>
            {temporary && <p>Bookmarks are temporary in this browser.</p>}
            <Reader note={note} back={"/journal" + suffix} />
          </>
        ) : (
          <>
            <h1>Entry not found</h1>
            <Link to="/journal">Return to journal</Link>
          </>
        )}
      </section>
    );
  const visible = entries.filter(
    (e) =>
      (topic === "All" ||
        (topic === "Saved" ? saved.includes(e.id) : topic === e.topic)) &&
      [e.title, e.topic, e.summary, e.body]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const feature = visible.find((e) => e.id === 2);
  return (
    <section className="journalPage">
      <div className="journalTitle">
        <div>
          <small>
            <Feather size={16} /> Mahesh’s journal
          </small>
          <h1>
            Field <em>notes.</em>
          </h1>
        </div>
        <label>
          <Search size={18} />
          <input
            type="search"
            aria-label="Search journal"
            placeholder="Search all entries"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <div className="journalFilters" role="group" aria-label="Journal topics">
        {topics.map((t) => (
          <button
            key={t}
            aria-pressed={topic === t}
            onClick={() =>
              setParams(t === "All" ? {} : { topic: t }, { replace: true })
            }
          >
            {t === "Saved" && <Bookmark size={15} />}
            {t}
            {t === "Saved" && " (" + saved.length + ")"}
          </button>
        ))}
      </div>
      {temporary && <p>Bookmarks are temporary in this browser.</p>}
      <span className="sr-only" role="status">
        {visible.length} results
      </span>
      {feature && (
        <div className="coverEntry">
          {bookmark(feature)}
          <Link to={"/journal/2" + suffix}>
            <img
              src="notebook-1200.webp"
              srcSet="notebook-640.webp 640w, notebook-1200.webp 1200w"
              sizes="(max-width: 700px) 94vw, 700px"
              decoding="async"
              alt=""
            />
            <div>
              <Meta note={feature} />
              <h2>{feature.title}</h2>
              <p>{feature.summary}</p>
              <span>
                Read entry <ArrowRight size={18} />
              </span>
            </div>
          </Link>
        </div>
      )}
      {visible
        .filter((e) => e !== feature)
        .map((e) => {
          const Icon =
            e.topic === "AI"
              ? Terminal
              : e.topic === "Engineering"
                ? CodeXml
                : NotebookPen;
          return (
            <div className="entryRow" key={e.id}>
              <Link to={"/journal/" + e.id + suffix}>
                <div className="noteGlyph">
                  <Icon size={30} strokeWidth={1.5} />
                </div>
                <div>
                  <Meta note={e} />
                  <h3>{e.title}</h3>
                  <p>{e.summary}</p>
                </div>
                <ArrowUpRight />
              </Link>
              {bookmark(e)}
            </div>
          );
        })}
      {!visible.length && (
        <div className="journalEmpty">
          <h3>
            {topic === "Saved" && !saved.length
              ? "No bookmarks yet"
              : "No matching entries"}
          </h3>
          <p>
            {topic === "Saved" && !saved.length
              ? "Use the bookmark icon to save an entry on this device."
              : "Try a different search or clear the topic filter."}
          </p>
          <button
            className="pill solid"
            onClick={() => {
              search("");
              setParams({}, { replace: true });
            }}
          >
            Show all entries
          </button>
        </div>
      )}
      <div className="careerEnd">
        <Link to="/lab">← NetSuite &amp; AI</Link>
        <Link className="pill solid" to="/resume">
          Résumé →
        </Link>
      </div>
    </section>
  );
}
