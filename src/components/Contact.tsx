import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CodeXml,
  Copy,
  Globe2,
  MapPin,
  Mountain,
  Send,
} from "lucide-react";

const profile = "https://github.com/ManojMohite2002";
const topics = [
  {
    name: "NetSuite & AI",
    icon: BookOpen,
    repo: "NetSuite-Learning",
    label: "Ask about a lesson",
    hint: "Include the week or lesson title and the part you’d like to discuss.",
  },
  {
    name: "Portfolio feedback",
    icon: CodeXml,
    repo: "mahesh-portfolio",
    label: "Share website feedback",
    hint: "Mention the page, what you expected and what you saw. For a layout issue, include your browser and screen size.",
  },
];
function Postcard() {
  return (
    <figure className="postcard" aria-label="A postcard from Maharashtra">
      <div className="stampRow" aria-hidden="true">
        <div className="postmark">
          <Mountain size={25} strokeWidth={1.5} />
          <span>INDIA</span>
        </div>
        <svg viewBox="0 0 116 36" width="116" fill="none" stroke="currentColor">
          {[5, 13, 21, 29].map((y) => (
            <path key={y} d={"M0 " + y + "q14 -7 28 0t28 0t28 0t28 0"} />
          ))}
        </svg>
        <div className="stamp">
          <img
            src="trail-1024.webp"
            srcSet="trail-640.webp 640w, trail-1024.webp 1024w"
            sizes="(max-width: 700px) 94vw, 700px"
            decoding="async"
            alt=""
          />
          <b>MH · INDIA</b>
        </div>
      </div>
      <blockquote>Thanks for stopping by.</blockquote>
      <figcaption>Mahesh Mohite</figcaption>
      <div className="postalFoot">
        <MapPin size={15} /> Maharashtra, India <Send size={19} />
      </div>
    </figure>
  );
}
export default function Contact() {
  const [choice, choose] = useState(0);
  const [status, setStatus] = useState("");
  const topic = topics[choice];
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile);
      setStatus("Profile link copied.");
    } catch {
      setStatus("Copy this profile link manually.");
    }
  }
  return (
    <section className="contactPage">
      <div className="contactIntro">
        <div>
          <small>
            <MapPin size={15} /> Maharashtra, India
          </small>
          <h1>
            Let’s <em>connect.</em>
          </h1>
          <p>
            Working with SuiteScript, exploring NetSuite AI or building your own
            integration? I’d love to hear what you’re trying to solve.
          </p>
          <div className="contactActions">
            <a
              className="pill solid"
              href={profile}
              target="_blank"
              rel="noreferrer"
            >
              My GitHub profile <ArrowUpRight size={17} />
            </a>
            <button className="pill" onClick={copy}>
              {status.startsWith("Profile") ? (
                <Check size={16} />
              ) : (
                <Copy size={16} />
              )}
              Copy link
            </button>
          </div>
          <div role="status" className="copyStatus">
            {status}
          </div>
          {status.startsWith("Copy") && (
            <input
              readOnly
              aria-label="GitHub profile link"
              value={profile}
              onFocus={(e) => e.currentTarget.select()}
            />
          )}
        </div>
        <Postcard />
      </div>
      <div className="contactTopics">
        <div>
          <small>Public conversations</small>
          <h2>
            What’s on
            <br /> your <em>mind?</em>
          </h2>
          <p>
            <Globe2 size={17} />
            GitHub issues are public. Please leave out personal details, client
            data and credentials.
          </p>
        </div>
        <div className="topicPanel">
          <div role="group" aria-label="Choose a topic">
            {topics.map(({ name, icon: Icon }, i) => (
              <button
                key={name}
                aria-pressed={choice === i}
                onClick={() => choose(i)}
              >
                <Icon size={18} />
                {name}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <h3>{topic.label}</h3>
            <p>{topic.hint}</p>
            <a
              href={profile + "/" + topic.repo + "/issues/new"}
              target="_blank"
              rel="noreferrer"
            >
              Open GitHub issue form <ArrowUpRight size={18} />
            </a>
            <span>Review and submit on GitHub · Sign-in required</span>
          </div>
        </div>
      </div>
      <div className="careerEnd">
        <Link to="/resume">← Résumé</Link>
        <Link className="pill solid" to="/">
          Back home <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
