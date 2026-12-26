import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Download,
  Database,
  Users,
  Workflow,
  MessagesSquare,
  FileCheck,
  BookOpen,
  ShieldCheck,
  CodeXml,
  ChevronDown,
} from "lucide-react";
import { data } from "../data/site.json";
import "./career.css";

const roles = [
  {
    company: "Saturo Technology",
    role: "Junior Software Engineer",
    focus: "NetSuite development",
    summary:
      "I build integrations and financial workflows in NetSuite and help teams in India and the US resolve production issues.",
    steps: [
      [Users, "HR records"],
      [Workflow, "Daily sync"],
      [Database, "NetSuite"],
    ],
    highlights: [
      [
        "Employee data",
        "I built a daily employee sync with six SuiteScript libraries. I separated API calls, record updates and cached lookups, then used Map/Reduce to process records in batches.",
      ],
      [
        "Finance",
        "I built a ledger that applies settlements to the oldest employee advances first. I also added cost allocation rules for financial reporting.",
      ],
      [
        "Production support",
        "I corrected the valuation of a fixed asset so its depreciation and reported value reflected the right cost.",
      ],
    ],
    tools: ["SuiteScript 2.1", "Map/Reduce", "REST APIs", "N/cache"],
    links: [
      [0, "Employee sync"],
      [3, "Advance ledger"],
    ],
  },
  {
    company: "Saturo Technology",
    role: "NetSuite Techno-Functional Consultant Intern",
    focus: "Integration prototype",
    summary:
      "I worked with functional consultants to turn business requirements into NetSuite workflows. In October, I moved into a Junior Software Engineer role.",
    steps: [
      [FileCheck, "Record event"],
      [Workflow, "RESTlet"],
      [MessagesSquare, "Slack"],
    ],
    highlights: [
      [
        "Slack integration",
        "I built a proof of concept that sent NetSuite record updates to a Slack channel and demonstrated the notification flow to client stakeholders.",
      ],
      [
        "Platform training",
        "I learned how custom records, saved searches and SuiteFlow fit together and where a custom script could help.",
      ],
    ],
    tools: ["SuiteScript 2.1", "RESTlet", "Slack API", "SuiteFlow"],
    links: [[1, "Slack integration"]],
  },
  {
    company: "EduCloud",
    role: "Java Full Stack Intern",
    focus: "Education software",
    summary:
      "My first development role was on an education platform. I worked on library management features and the APIs behind the application.",
    steps: [
      [BookOpen, "Library"],
      [CodeXml, "Java API"],
      [ShieldCheck, "Access checks"],
    ],
    highlights: [
      [
        "Application features",
        "I contributed to library management and worked across the web interface and Java backend.",
      ],
      [
        "Authentication",
        "I helped integrate OAuth 2.0 and JWT into server-side APIs to control access to application data.",
      ],
    ],
    tools: ["Java", "REST APIs", "OAuth 2.0", "JWT"],
    links: [],
  },
] as const;

export default function Experience() {
  const [active, select] = useState(0);
  const reduce = useReducedMotion();
  const entry = roles[active];
  return (
    <section className="career">
      <div className="careerHead">
        <div>
          <small>
            <MapPin size={15} />
            Maharashtra, India
          </small>
          <h1>
            My career <em>so far.</em>
          </h1>
        </div>
        <a className="pill" download href="Mahesh-Mohite.pdf">
          <Download size={17} />
          Download résumé
        </a>
      </div>
      <div className="careerGrid">
        <div
          className="roleRail"
          role="group"
          aria-label="Choose an experience"
        >
          {roles.map(({ company, role }, i) => (
            <button
              type="button"
              key={role}
              aria-pressed={active === i}
              aria-controls="position"
              onClick={() => select(i)}
            >
              <span className="period">{data.Experience[i + 2][0]}</span>
              <strong>{company}</strong>
              <span>{i === 1 ? "NetSuite Intern" : role}</span>
              <ArrowRight size={18} />
            </button>
          ))}
        </div>
        <div id="position" aria-live="polite">
          <motion.div
            key={active}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
          >
            <small>
              {entry.company} · {entry.focus}
            </small>
            <h2>{entry.role}</h2>
            <p>{entry.summary}</p>
            <div className="careerFlow">
              {entry.steps.map(([Icon, label], i) => (
                <div key={label}>
                  {i > 0 && (
                    <ArrowRight className="connector" aria-hidden="true" />
                  )}
                  <Icon size={30} strokeWidth={1.55} />
                  {label}
                </div>
              ))}
            </div>
            <ul>
              {entry.highlights.map(([title, text], i) => (
                <li key={title}>
                  <details open={i === 0}>
                    <summary>
                      {title}
                      <ChevronDown size={18} />
                    </summary>
                    <p>{text}</p>
                  </details>
                </li>
              ))}
            </ul>
            <div className="toolset">
              {entry.tools.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="caseLinks">
              {entry.links.map(([i, label]) => (
                <Link key={i} to={"/projects/" + i}>
                  {label}
                  <ArrowUpRight size={17} />
                </Link>
              ))}
              {!entry.links.length && (
                <Link to="/journal/0">
                  From Java to SuiteScript <ArrowUpRight size={17} />
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      </div>
      <div className="careerEnd">
        <Link to="/about">← About me</Link>
        <Link className="pill solid" to="/skills">
          Explore skills <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
