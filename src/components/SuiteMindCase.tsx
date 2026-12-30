import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import "./suite.css";

const app = "https://manojmohite2002.github.io/suitemind-ai/";
const views = [
  ["Learning", "learn", "Follow a 35-lesson path, bookmark a tricky topic and check your understanding at the end of each track."],
  ["Playground", "playground", "Start with a SuiteScript template, check the syntax and ask for help debugging. The editor never executes code against a NetSuite account."],
  ["Chat", "", "Ask a NetSuite question in English, Hindi or Marathi. Check the answer against the linked documentation before using it."],
];

export default function SuiteMindCase({back}:{back:string}) {
  const [index, select] = useState(0);
  const [label, route, description] = views[index];
  return (
    <section className="works suiteCase">
      <Link to={back}><ArrowLeft size={16}/> All projects</Link>
      <h1>SuiteMind <em>AI.</em></h1>
      <p>I built SuiteMind to close the gap between reading NetSuite documentation and writing my first working script for a new use case.</p>
      <div className="suiteLinks">
        <a href={app}>Try SuiteMind <ArrowUpRight size={16}/></a>
        <a href="https://github.com/ManojMohite2002/suitemind-ai">View source <ArrowUpRight size={16}/></a>
      </div>
      <div className="workFilters" role="group" aria-label="Explore SuiteMind">
        {views.map(([title],i)=><button key={title} aria-pressed={i===index} onClick={()=>select(i)}>{title}</button>)}
      </div>
      <figure>
        <img src={"suite-"+label+".webp"} alt={"SuiteMind "+label+" screen"}/>
        <figcaption aria-live="polite">{description} <a href={app+(route?"#/"+route:"")}>Open {label} ↗</a></figcaption>
      </figure>
      <div className="suiteDetails">
        <article><small>01 / Architecture</small><h2>From question to answer</h2>
          <p>The React app runs on GitHub Pages. A Cloudflare Worker connects the model to lesson notes and Oracle references, keeping provider credentials off the device.</p></article>
        <article><small>02 / Privacy</small><h2>Learning across devices</h2>
          <p>Progress starts in the browser. For optional backups, the browser encrypts selected chats and progress before storing them in a Durable Object. The trade-off is that a lost sign-in key cannot be recovered.</p></article>
        <article><small>03 / Evaluation</small><h2>Testing beyond familiar questions</h2>
          <p>On my original 50-question review, fully correct answers improved from 18 to 37. On a fresh set of 50, 36 passed, six were partial and eight failed. I still verify generated scripts in a sandbox before using them.</p></article>
      </div>
    </section>
  );
}
