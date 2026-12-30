import SuiteMindCase from "./SuiteMindCase";
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  RefreshCw,
  MapPin,
  Users,
  Database,
  CloudSun,
  Hash,
  BookOpen,
  ChartPie,
  Receipt,
  UserRound,
  ShieldCheck,
} from "lucide-react";
import { data, notes } from "../data/site.json";


const catalog = [
  {
    type: "Enterprise",
    tech: ["SuiteScript 2.1", "Map/Reduce", "REST API"],
    question:
      "How can NetSuite stay current with HR records without repeating the same lookups for every employee?",
    steps: [
      "Start the sync once a day to pick up active employee records.",
      "Request the current employee data from the HR system.",
      "Group the work into batches and reuse cached lookup results.",
      "Apply the updates to the corresponding NetSuite employee records.",
    ],
    takeaway: "Platform limits",
  },
  {
    type: "Enterprise",
    tech: ["RESTlet", "Slack API", "SuiteScript"],
    question:
      "Could a team see a NetSuite change in Slack without opening the record?",
    steps: [
      "A change to a NetSuite record provides the event for the demonstration.",
      "The integration uses a RESTlet to handle the event and prepare a notification.",
      "The Slack API delivers the message to a channel for the team.",
    ],
    takeaway: "Prototype scope",
  },
  {
    type: "Academic",
    tech: ["React", "Places API", "Weather API"],
    question:
      "How can someone compare nearby places and the local forecast without switching between apps?",
    steps: [
      "The location and visible map area define the search.",
      "The app requests places for the area and fetches the local weather.",
      "A list shows nearby results alongside their positions on the map.",
    ],
    takeaway: "Publication",
  },
  {
    type: "Enterprise",
    tech: ["SuiteScript", "FIFO", "NetSuite"],
    question:
      "When an employee has several outstanding advances, which one should a settlement clear first?",
    steps: [
      "Start with the earliest advance that still has an outstanding balance.",
      "Apply as much of the settlement as the balance allows. Carry any excess to the next advance.",
      "Record the allocation so the remaining amount can be traced back to each advance.",
    ],
    takeaway: "Worked example",
  },
  {
    type: "Personal",
    tech: ["Java", "Spring MVC", "JPA"],
    question:
      "How can the application keep database operations out of web request handlers?",
    steps: [
      "A controller handles the incoming web request.",
      "Separate classes handle data access for employees and administrators.",
      "JPA maps the Java objects to stored records.",
    ],
    takeaway: "What I learned",
  },
  {
    type: "Personal",
    tech: ["React", "JavaScript", "State"],
    question:
      "How can a new expense appear in the list as soon as someone submits the form?",
    steps: [
      "The form collects the fields for one expense.",
      "A callback passes the expense to the parent component, which updates its state.",
      "React renders the updated list from that state.",
    ],
    takeaway: "Scope",
  },
].map((item, i) => {
  const [label, title, summary] = data.Projects[i + 2] as string[];
  return {
    ...item,
    i,
    label,
    title,
    summary,
    flow: notes[i][0].split(" → "),
    implementation: notes[i][1],
    result: notes[i][2],
  };
});
const categories = ["All", "Enterprise", "Academic", "Personal"];

function Illustration({ id }: { id: number }) {
  return (
    <div className={"workArt workArt" + id} aria-hidden="true">
      {id === 0 ? (
        <div className="pairDemo">
          <div>
            <Users />
            HR
          </div>
          <RefreshCw />
          <div>
            <Database />
            NetSuite
          </div>
        </div>
      ) : id === 1 ? (
        <div className="paperDemo">
          <strong>
            <Hash />
            team-updates
          </strong>
          <div>
            <Check /> Record updated
          </div>
          <span>NetSuite • Just now</span>
        </div>
      ) : id === 2 ? (
        <>
          <svg
            className="atlas"
            viewBox="0 0 400 200"
            preserveAspectRatio="xMidYMid slice"
          >
            <path fill="#a1b895" d="M0 0H400V130Q320 60 230 100T0 94Z" />
            <path fill="#74957e" d="M0 0H240Q185 83 0 90Z" />
            <path
              stroke="#92bec0"
              strokeWidth="30"
              fill="none"
              d="M-10 150 Q120 64 213 133T430 88"
            />
            <path
              stroke="#fff6d8"
              strokeWidth="8"
              fill="none"
              d="M0 40L110 116 310 34 410 64M130 210L180 0M210 200L355 0"
            />
            <path
              stroke="#93401d"
              strokeWidth="4"
              strokeDasharray="5 5"
              fill="none"
              d="M72 200Q115 88 204 106T335 0"
            />
          </svg>
          <MapPin className="pin" />
          <CloudSun className="sun" />
        </>
      ) : id === 3 ? (
        <div className="paperDemo">
          <strong>
            <BookOpen />
            Advance ledger
          </strong>
          <div>
            Settled <b>₹500</b>
          </div>
          <div>
            Remaining <b>₹200</b>
          </div>
        </div>
      ) : id === 4 ? (
        <div className="pairDemo">
          <div>
            <UserRound />
            Employee
          </div>
          <div>
            <ShieldCheck />
            Admin
          </div>
        </div>
      ) : (
        <div className="paperDemo">
          <strong>
            <ChartPie />
            Expenses
          </strong>
          <div>
            <Receipt />
            New entry <Check />
          </div>
        </div>
      )}
    </div>
  );
}

function Allocation() {
  const [paid, set] = useState(700);
  return (
    <div className="allocation">
      <label htmlFor="amount">
        Try a settlement <b>₹{paid}</b>
      </label>
      <input
        id="amount"
        type="range"
        min={0}
        max={900}
        step={50}
        value={paid}
        onChange={(e) => set(Number(e.target.value))}
      />
      {[500, 400].map((v, i) => {
        const left = Math.min(v, Math.max(0, (i ? 900 : 500) - paid));
        return (
          <div key={v}>
            Advance {i + 1} · ₹{v}
            <b>₹{left} left</b>
            <progress
              value={v - left}
              max={v}
              aria-label={"Amount settled on advance " + (i + 1)}
            />
          </div>
        );
      })}
    </div>
  );
}
function Study({
  item,
  back,
}: {
  item: (typeof catalog)[number];
  back: string;
}) {
  const [step, set] = useState(0);
  const next = catalog[(item.i + 1) % catalog.length];
  return (
    <section className="works study">
      <Link className="workLink" to={back}>
        <ArrowLeft /> All projects
      </Link>
      <div className="studyTop">
        <div>
          <small>
            {item.label} · {item.type}
          </small>
          <h1>
            {item.title}
            <em>.</em>
          </h1>
          <p>{item.summary}</p>
          <div className="toolset">
            {item.tech.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
        <Illustration id={item.i} />
      </div>
      <div className="studyBody">
        <div>
          <small>Design question</small>
          <h2>{item.question}</h2>
        </div>
        <div>
          <h3>My approach</h3>
          <p>{item.implementation}</p>
          <h3>{item.takeaway}</h3>
          <p>{item.result}</p>
          {item.i === 3 && <Allocation />}
        </div>
      </div>
      <div className="walk">
        <small>How it works · Select a step</small>
        <div className="workSteps">
          {item.flow.map((name, i) => (
            <button key={name} aria-pressed={i === step} onClick={() => set(i)}>
              <span>0{i + 1}</span>
              {name}
            </button>
          ))}
        </div>
        <p aria-live="polite">{item.steps[step]}</p>
      </div>
      <div className="careerEnd">
        <Link to={back}>← Projects</Link>
        <Link className="workLink" to={"/projects/" + next.i}>
          Next · {next.title} <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
export default function Projects({ id }: { id?: string }) {
  const [params, set] = useSearchParams();
  const choice = params.get("type") || "All";
  const category = categories.includes(choice) ? choice : "All";
  const back = "/projects" + (category === "All" ? "" : "?type=" + category);
  if (id === "suitemind") return <SuiteMindCase back={back}/>;
  if (id !== undefined) {
    const item = catalog.find((x) => String(x.i) === id);
    return item ? (
      <Study key={id} item={item} back={back} />
    ) : (
      <section className="works">
        <h1>Project not found</h1>
        <Link to="/projects">All projects</Link>
      </section>
    );
  }
  const featured = category === "All" || category === "Personal";
  const visible = catalog.filter(
    (item) => category === "All" || item.type === category,
  );
  return (
    <section className="works">
      <small>Project portfolio</small>
      <h1>
        Selected <em>work.</em>
      </h1>
      <p>
        From daily NetSuite integrations to a travel planner built with React.
        Explore the decisions behind each project.
      </p>
      <div className="workFilters" role="group" aria-label="Project categories">
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={category === c}
            onClick={() =>
              set(c === "All" ? {} : { type: c }, { replace: true })
            }
          >
            {c}
          </button>
        ))}
        <span role="status">
          {visible.length + Number(featured)} {visible.length + Number(featured) === 1 ? "project" : "projects"}
        </span>
      </div>
      {featured && <Link className="suiteFeature" to={"/projects/suitemind"+(category==="Personal"?"?type=Personal":"")}>
        <div><small>Featured project · NetSuite + AI</small>
          <h2>SuiteMind AI</h2>
          <p>Learn NetSuite, ask technical questions and check SuiteScript in one workspace.</p>
          <strong>Read the case study <ArrowRight size={18}/></strong>
        </div>
        <img src="suite-Learning.webp" alt="SuiteMind learning dashboard"/>
      </Link>}
      <div className="workGrid">
        {visible.map((item) => (
          <Link
            key={item.i}
            className="workCard"
            to={
              "/projects/" +
              item.i +
              (category === "All" ? "" : "?type=" + category)
            }
          >
            <Illustration id={item.i} />
            <small>{item.label}</small>
            <h3>
              {item.title}
              <ArrowUpRight />
            </h3>
            <p>{item.summary}</p>
            <span className="workStack">{item.tech.join(" · ")}</span>
          </Link>
        ))}
      </div>
      <div className="careerEnd">
        <Link to="/skills">← Skills</Link>
        <Link className="workLink" to="/lab">
          NetSuite &amp; AI Lab <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
