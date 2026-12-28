import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Boxes,
  Network,
  Workflow,
  Landmark,
  ChartColumn,
  FlaskConical,
  Search,
  BookOpen,
  Terminal,
  Database,
  CodeXml,
  Sparkles,
  Layers,
} from "lucide-react";
import lessons from "../data/lessons.json";

const repo = "https://github.com/ManojMohite2002/NetSuite-Learning";
const tracks = [
  ["ERP foundations", 1, Boxes],
  ["System architecture", 6, Network],
  ["Business processes", 12, Workflow],
  ["Finance & tax", 17, Landmark],
  ["Reporting & analytics", 26, ChartColumn],
  ["AI & automation", 29, Sparkles],
] as const;
const library = lessons.map((lesson) => ({
  ...lesson,
  track: tracks.filter(([, start]) => +lesson.week >= start).length - 1,
}));
const latest = library[library.length - 1];
const href = (path: string) => repo + "/blob/main/" + path;
const steps = [
  [
    "Reproduce",
    "I’ll use a synthetic employee record with no department and try to read its department name. I’ll save the error and the input that triggered it.",
  ],
  [
    "Ask",
    "I’ll give the assistant the small script and error message, then ask it to identify the failing line and explain which assumption broke.",
  ],
  [
    "Verify",
    "I’ll compare the answer with the error log and test the suggested change on two sample records, one with a department and one without.",
  ],
];
export default function Lab() {
  const [track, choose] = useState(latest.track),
    [search, type] = useState(""),
    [step, setStep] = useState(0);
  const query = search.toLowerCase().trim();
  const rows = library.filter((x) =>
    query
      ? ("week " + x.week + " " + x.title + " " + tracks[x.track][0])
          .toLowerCase()
          .includes(query)
      : x.track === track,
  );
  function select(i: number) {
    choose(i);
    type("");
  }
  return (
    <section className="labPage">
      <div className="labHero">
        <div>
          <small>
            <FlaskConical size={17} />
            Learning journal
          </small>
          <h1>
            NetSuite <em>&amp; AI.</em>
          </h1>
          <p>
            I’m following a transaction from its first record to the financial
            report, then exploring where AI can help me write and test the
            scripts in between.
          </p>
          <a className="pill solid" href="https://suitemind-ai.maheshmohite6520.workers.dev/" target="_blank" rel="noreferrer">Launch SuiteMind AI <ArrowUpRight size={16} /></a>
          <a className="read" href={repo} target="_blank" rel="noreferrer">
            View my notes on GitHub <ArrowUpRight size={17} />
          </a>
        </div>
        <a
          className="focusNote"
          href={href(latest.path)}
          target="_blank"
          rel="noreferrer"
        >
          <div className="orbit" aria-hidden="true">
            <i />
            <i />
            <Database />
            <CodeXml />
            <Layers />
            <Sparkles />
          </div>
          <small>Latest lesson · Week {latest.week}</small>
          <h2>{latest.title}</h2>
          <span>
            Read the lesson <ArrowUpRight size={16} />
          </span>
        </a>
      </div>
      <div className="labTitle">
        <div>
          <small>
            {library.length} lessons · {tracks.length} tracks
          </small>
          <h2>
            Learning <em>library.</em>
          </h2>
        </div>
        <label>
          <Search size={18} />
          <input
            type="search"
            placeholder="Search all lessons"
            aria-label="Search all lessons"
            value={search}
            onChange={(e) => type(e.target.value)}
          />
        </label>
      </div>
      <div className="shelves">
        <div className="tracks" role="group" aria-label="Learning tracks">
          {tracks.map(([title, , Icon], i) => (
            <button
              type="button"
              key={title}
              aria-pressed={!query && i === track}
              onClick={() => select(i)}
            >
              <Icon size={19} />
              {title}
              <span>{library.filter((x) => x.track === i).length}</span>
            </button>
          ))}
        </div>
        <div className="lessons">
          <div className="shelfHead">
            <strong aria-live="polite">
              {query
                ? rows.length +
                  " search result" +
                  (rows.length === 1 ? "" : "s")
                : tracks[track][0]}
            </strong>
            {query ? (
              <button onClick={() => type("")}>Clear search</button>
            ) : (
              <BookOpen size={20} />
            )}
          </div>
          {rows.map((x) => (
            <a
              key={x.week}
              href={href(x.path)}
              target="_blank"
              rel="noreferrer"
            >
              <small>Week {x.week}</small>
              <span>{x.title}</span>
              <ArrowUpRight size={17} />
            </a>
          ))}
          {!rows.length && <p>Try “SuiteScript”, “tax” or a week number.</p>}
        </div>
      </div>
      <div className="experiment">
        <div>
          <small>
            <Terminal size={19} />
            Planned experiment
          </small>
          <h2>Can AI explain a failed script?</h2>
          <p>
            I want to test whether SuiteCloud Developer Assistant can spot a
            missing value in a SuiteScript record. Here’s my test plan.
          </p>
          <Link className="read" to="/journal/1">
            Read my learning notes <ArrowRight size={17} />
          </Link>
        </div>
        <div className="protocol">
          <div role="group" aria-label="Experiment steps">
            {steps.map(([name], i) => (
              <button
                key={name}
                aria-pressed={step === i}
                onClick={() => setStep(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <p aria-live="polite">{steps[step][1]}</p>
        </div>
      </div>
      <UsagePlanner />
      <div className="applied">
        <small>Applied at work</small>
        <h2>
          NetSuite in <em>practice.</em>
        </h2>
        <div>
          {[
            ["Daily employee sync", "Map/Reduce · N/cache", 0],
            ["Slack prototype", "RESTlet · Slack API", 1],
            ["Advance ledger", "FIFO · SuiteScript", 3],
          ].map(([title, stack, id]) => (
            <Link key={id} to={"/projects/" + id}>
              <span>
                {title}
                <ArrowUpRight size={20} />
              </span>
              {stack}
            </Link>
          ))}
        </div>
      </div>
      <div className="careerEnd">
        <Link to="/projects">← Projects</Link>
        <Link to="/journal" className="pill solid">
          Journal →
        </Link>
      </div>
    </section>
  );
}

function UsagePlanner() {
  const [units, setUnits] = useState(500);
  const [cost, setCost] = useState(10);
  const [reserve, setReserve] = useState(50);
  const available = Math.max(0, units - reserve);
  const count = Math.floor(available / cost);
  const controls = [
    {
      label: "Remaining units",
      value: units,
      change: setUnits,
      min: 100,
      max: 1000,
      step: 50,
    },
    {
      label: "Units per record",
      value: cost,
      change: setCost,
      min: 1,
      max: 50,
      step: 1,
    },
    {
      label: "Safety reserve",
      value: reserve,
      change: setReserve,
      min: 0,
      max: 100,
      step: 5,
    },
  ];
  return (
    <section className="experiment planner" aria-labelledby="planner-title">
      <div>
        <small>SuiteScript · Interactive example</small>
        <h2 id="planner-title">
          How many records <em>fit?</em>
        </h2>
        <p>
          Plan a batch for an employee sync. Leave enough usage units to log the
          outcome or schedule the next run.
        </p>
        <p>
          These are sample costs. Measure your own script before choosing a
          batch size.
        </p>
        <output aria-live="polite">
          <strong>
            {count} {count === 1 ? "record" : "records"}
          </strong>
          {units} − {reserve} = {available} usable units. At {cost} per record,{" "}
          {units - count * cost} units remain after this batch.
        </output>
      </div>
      <div>
        {controls.map((c) => (
          <label key={c.label}>
            {c.label}
            <b>{c.value}</b>
            <input
              type="range"
              min={c.min}
              max={c.max}
              step={c.step}
              value={c.value}
              onChange={(e) => c.change(e.target.valueAsNumber)}
            />
          </label>
        ))}
        <button
          className="read"
          onClick={() => {
            setUnits(500);
            setCost(10);
            setReserve(50);
          }}
        >
          Reset example ↺
        </button>
      </div>
    </section>
  );
}
