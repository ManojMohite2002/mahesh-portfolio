import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  X,
  Braces,
  Database,
  Workflow,
  Layers,
  Globe,
  ShieldCheck,
  Coffee,
  Atom,
  FlaskConical,
  MessageSquare,
  GitBranch,
  Terminal,
  Boxes,
  Network,
  type LucideIcon,
} from "lucide-react";
import "./skills.css";

const contexts = ["Professional", "Projects", "Learning", "Tools"] as const;
type Skill = {
  name: string;
  icon: LucideIcon;
  context: (typeof contexts)[number];
  tags: string[];
  example: string;
  path: string;
  link: string;
};
const skills: Skill[] = [
  {
    name: "SuiteScript 2.1",
    icon: Braces,
    context: "Professional",
    tags: ["JavaScript", "Map/Reduce", "N/cache"],
    example:
      "I split a daily employee sync into six libraries. Map/Reduce processes records in batches, and N/cache lets me reuse lookups within the sync.",
    path: "/projects/0",
    link: "Employee data sync",
  },
  {
    name: "NetSuite ERP",
    icon: Layers,
    context: "Professional",
    tags: ["SuiteFlow", "Saved searches", "Custom records", "Suitelets"],
    example:
      "I learned to configure workflows and custom records during my internship. In my current role, I work on financial processes including cost allocation and fixed asset corrections.",
    path: "/experience",
    link: "My work at Saturo",
  },
  {
    name: "REST APIs",
    icon: Network,
    context: "Professional",
    tags: ["RESTlet", "Slack API", "Postman"],
    example:
      "I built a proof of concept that sent NetSuite record updates to a Slack channel and demonstrated the flow to client stakeholders.",
    path: "/projects/1",
    link: "NetSuite to Slack",
  },
  {
    name: "Financial automation",
    icon: Workflow,
    context: "Professional",
    tags: ["FIFO", "Ledger", "Cost allocation"],
    example:
      "I built a ledger that applies a settlement to the oldest employee advance first, carrying any remaining amount to the next advance.",
    path: "/projects/3",
    link: "Advance ledger",
  },
  {
    name: "Java",
    icon: Coffee,
    context: "Professional",
    tags: ["Core Java", "OOP", "JSP", "Multithreading"],
    example:
      "I started with Java web development at EduCloud, where I contributed to library management features. That was my first experience connecting an application interface to server-side logic.",
    path: "/journal/0",
    link: "From Java to SuiteScript",
  },
  {
    name: "API authentication",
    icon: ShieldCheck,
    context: "Professional",
    tags: ["OAuth 2.0", "JWT"],
    example:
      "At EduCloud, I helped integrate OAuth 2.0 and JSON Web Tokens into the APIs behind the education platform.",
    path: "/experience",
    link: "My internship experience",
  },
  {
    name: "Spring MVC",
    icon: Boxes,
    context: "Projects",
    tags: ["Java", "JPA", "Spring Boot", "Hibernate"],
    example:
      "In my employee management project, I separated Spring MVC request handling from persistence. Employee and administrator records have their own data access classes.",
    path: "/projects/4",
    link: "Employee management",
  },
  {
    name: "React",
    icon: Atom,
    context: "Projects",
    tags: ["JavaScript", "Components", "State"],
    example:
      "In my expense tracker, the form passes each new expense to the parent component. The list reflects the updated state without a page reload.",
    path: "/projects/5",
    link: "Expense tracker",
  },
  {
    name: "Web development",
    icon: Globe,
    context: "Projects",
    tags: ["HTML", "CSS", "JavaScript", "React"],
    example:
      "I worked on a travel search interface that pairs an interactive map with nearby places and weather information. The project also led to a research paper.",
    path: "/projects/2",
    link: "Travel Advisor",
  },
  {
    name: "NetSuite AI",
    icon: FlaskConical,
    context: "Learning",
    tags: ["SuiteCloud Developer Assistant", "SuiteScript"],
    example:
      "I’m exploring how to check an AI assistant’s explanation of a failed script. My planned test uses a deliberate error and sample records so I can compare the answer with the actual log.",
    path: "/lab",
    link: "NetSuite & AI Lab",
  },
  {
    name: "Voice interfaces",
    icon: MessageSquare,
    context: "Projects",
    tags: ["Speech recognition", "Speech synthesis"],
    example:
      "Our academic travel prototype explored voice input and spoken responses. The browser matched phrases to predefined actions using JavaScript rules.",
    path: "/projects/2",
    link: "Travel Advisor",
  },
  {
    name: "Databases & caching",
    icon: Database,
    context: "Tools",
    tags: ["PostgreSQL", "Oracle", "DynamoDB", "Redis", "SQL", "N/cache"],
    example:
      "The data tool I use directly in my NetSuite sync is N/cache. Storing repeated lookup results saves the script from requesting the same information for each employee.",
    path: "/projects/0",
    link: "Caching in the employee sync",
  },
  {
    name: "Developer tools",
    icon: Terminal,
    context: "Tools",
    tags: ["VS Code", "IntelliJ IDEA", "Eclipse", "Postman"],
    example:
      "I use editors and IDEs for Java and JavaScript development, and Postman to inspect API requests and responses when working on integrations.",
    path: "/projects/1",
    link: "Slack integration",
  },
  {
    name: "Version control",
    icon: GitBranch,
    context: "Tools",
    tags: ["Git", "GitHub", "GitHub Actions"],
    example:
      "This portfolio uses Git for version history. GitHub Actions checks the content and builds the React application before a separate Pages deployment.",
    path: "/projects",
    link: "Explore my projects",
  },
];
export default function Skills() {
  const [scope, setScope] = useState("All"),
    [term, setTerm] = useState(""),
    [active, pick] = useState<Skill>(skills[0]);
  const modal = useRef<HTMLDialogElement>(null),
    reduce = useReducedMotion();
  const list = skills.filter(
    (s) =>
      (scope === "All" || scope === s.context) &&
      [s.name, ...s.tags]
        .join(" ")
        .toLowerCase()
        .includes(term.trim().toLowerCase()),
  );
  const ActiveIcon = active.icon;
  function reset() {
    setScope("All");
    setTerm("");
  }
  return (
    <section className="skillPage">
      <div className="skillIntro">
        <div>
          <small>Technical skills</small>
          <h1>
            Tools I <em>use.</em>
          </h1>
          <p>Choose a skill to see how I’ve used it or what I’m learning.</p>
        </div>
        <Link className="labBadge" to="/lab">
          <FlaskConical />
          <span>
            <small>Currently exploring</small>NetSuite &amp; AI
          </span>
          <ArrowUpRight size={20} />
        </Link>
      </div>
      <div className="skillBar">
        <div role="group" aria-label="Filter skills">
          {["All", ...contexts].map((x) => (
            <button
              key={x}
              aria-pressed={scope === x}
              onClick={() => setScope(x)}
            >
              {x}
            </button>
          ))}
        </div>
        <label>
          <Search size={18} />
          <input
            type="search"
            placeholder="Search skills"
            aria-label="Search skills"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
        </label>
      </div>
      <div className="sr-only" role="status">
        {list.length} matching skills
      </div>
      <div className="skillGrid">
        {list.map(({ icon: Icon, ...item }, i) => (
          <motion.button
            type="button"
            key={item.name}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, delay: Math.min(i, 5) * 0.035 }}
            className="skillTile"
            aria-haspopup="dialog"
            data-kind={item.context}
            onClick={() => {
              pick({ ...item, icon: Icon });
              modal.current?.showModal();
            }}
          >
            <span className="skillTop">
              <span className="skillIcon">
                <Icon size={27} strokeWidth={1.7} />
              </span>
              <small>{item.context}</small>
              <ArrowUpRight size={19} />
            </span>
            <strong>{item.name}</strong>
            <span className="skillTags">{item.tags.join(" · ")}</span>
          </motion.button>
        ))}
      </div>
      {!list.length && (
        <div className="noSkills">
          <h3>No matching skills</h3>
          <button className="pill solid" onClick={reset}>
            Clear search and filters
          </button>
        </div>
      )}
      <dialog
        ref={modal}
        aria-labelledby="skillName"
        data-kind={active.context}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
      >
        <div>
          <div className="skillTop">
            <span className="skillIcon">
              <ActiveIcon />
            </span>
            <small>{active.context}</small>
            <button
              aria-label="Close skill"
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
          </div>
          <h2 id="skillName">{active.name}</h2>
          <p>{active.example}</p>
          <div className="toolset">
            {active.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <Link className="read" to={active.path}>
            {active.link} <ArrowRight size={18} />
          </Link>
        </div>
      </dialog>
      <div className="careerEnd">
        <Link to="/experience">← Experience</Link>
        <Link className="pill solid" to="/projects">
          View projects <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
