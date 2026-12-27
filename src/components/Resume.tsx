import { Link } from "react-router-dom";
import { useReducedMotion } from "motion/react";
import {
  Download,
  Printer,
  ArrowUpRight,
  ArrowRight,
  MapPin,
  FileText,
} from "lucide-react";
import "./resume.css";

const jobs = [
  {
    title: "Junior Software Engineer",
    company: "Saturo Technology",
    dates: "Oct 2025 – Present",
    details: [
      "Built a daily employee sync between an HR platform and NetSuite using six SuiteScript libraries. Map/Reduce batches the records and N/cache reuses lookup results.",
      "Developed a FIFO ledger that applies settlements to the oldest employee advances first. Added cost allocation rules for financial reporting.",
      "Corrected a fixed asset valuation to restore accurate depreciation. Support teams in India and the US with NetSuite configuration and production issues.",
    ],
  },
  {
    title: "NetSuite Techno-Functional Consultant Intern",
    company: "Saturo Technology",
    dates: "Jul – Oct 2025",
    details: [
      "Built and demonstrated a RESTlet prototype that sent NetSuite record updates to Slack. Worked with functional consultants to translate business requirements into workflows.",
    ],
  },
  {
    title: "Java Full Stack Intern",
    company: "EduCloud",
    dates: "Jan – Apr 2025",
    details: [
      "Contributed to library management features on an education platform and helped integrate OAuth 2.0 and JWT into Java web APIs.",
    ],
  },
];
const skills = [
  [
    "NetSuite",
    "SuiteScript 2.1, Map/Reduce, Suitelets, RESTlets, SuiteFlow, saved searches, custom records",
  ],
  [
    "Development",
    "JavaScript, Java, React, Spring Boot, Spring MVC, Hibernate, REST APIs",
  ],
  [
    "Data & tools",
    "PostgreSQL, Oracle, DynamoDB, Redis, Git, Postman, IntelliJ IDEA, VS Code",
  ],
];
const parts = ["Experience", "Technical skills", "Education", "Research"];
export default function Resume() {
  const reduce = useReducedMotion();
  const pdf = "Mahesh-Mohite.pdf";
  return (
    <section className="resumePage">
      <div className="cvTools">
        <div>
          <small>
            <FileText size={16} /> Professional profile
          </small>
          <h1>
            My <em>résumé.</em>
          </h1>
        </div>
        <div className="cvActions">
          <button className="pill" onClick={() => window.print()}>
            <Printer size={17} />
            Print
          </button>
          <a href={pdf} className="pill solid" download>
            <Download size={17} />
            Download PDF
          </a>
        </div>
      </div>
      <div className="cvGrid">
        <div className="cvMenu">
          <small>On this page</small>
          {parts.map((title, i) => (
            <button
              key={title}
              onClick={() => {
                const el = document.getElementById("part" + i);
                el?.focus({ preventScroll: true });
                el?.scrollIntoView({ behavior: reduce ? "instant" : "smooth" });
              }}
            >
              <span>0{i + 1}</span>
              {title}
            </button>
          ))}
          <a href={pdf} target="_blank" rel="noreferrer">
            Open PDF <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="cvPaper">
          <div className="cvIdentity">
            <div>
              <h2>Mahesh Mohite</h2>
              <strong>NetSuite Developer &amp; Software Engineer</strong>
            </div>
            <div className="cvLocation">
              <MapPin size={15} /> Maharashtra, India
            </div>
          </div>
          <p className="cvSummary">
            I build NetSuite integrations and automate financial workflows with
            SuiteScript and JavaScript. My background is in Java web
            development, and I’m exploring AI-assisted debugging for enterprise
            applications.
          </p>
          <h3 id="part0" tabIndex={-1}>
            Experience
          </h3>
          {jobs.map((job) => (
            <div className="cvRole" key={job.title}>
              <div>
                <h4>{job.title}</h4>
                <span>{job.dates}</span>
              </div>
              <strong>{job.company}</strong>
              <ul>
                {job.details.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
          <h3 id="part1" tabIndex={-1}>
            Technical skills
          </h3>
          <dl>
            {skills.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <h3 id="part2" tabIndex={-1}>
            Education &amp; certifications
          </h3>
          <div className="cvDegree">
            <h4>B.Tech in Computer Science</h4>
            <span>2020 – 2024</span>
          </div>
          <p>Dr. D. Y. Patil College of Engineering, Kolhapur · CGPA 8.24</p>
          <p>
            Java Full Stack Development (QSpiders) · Data Structures and OOP
            (APTTECH)
          </p>
          <h3 id="part3" tabIndex={-1}>
            Research
          </h3>
          <h4>Travel Advisor Using Web Technology</h4>
          <p>
            Co-author · The Indian Journal of Technical Education
            <br />
            Vol. 47, Special Issue 2 · January 2024 · pp. 315–320
          </p>
          <div className="cvRelated">
            <Link to="/projects/2">
              Explore Travel Advisor <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
      <div className="careerEnd">
        <Link to="/journal">← Journal</Link>
        <Link to="/contact" className="pill solid">
          Contact <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
