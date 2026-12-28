import { matchGuide, restricted } from "./knowledge.mjs";
export const modes = {
  Explore: [
    "What has Mahesh built?",
    "Show only NetSuite projects",
    "What is he learning about AI?",
    "Show GitHub repositories",
  ],
  Recruiter: [
    "Why hire Mahesh for NetSuite?",
    "Summarize his career",
    "What are his core skills?",
    "Download résumé",
  ],
  Developer: [
    "Explain the employee sync",
    "How does Slack work?",
    "Show GitHub repositories",
    "Explain the advance ledger",
  ],
  Learner: [
    "How does governance work?",
    "Where should I start with NetSuite?",
    "Explain the employee sync",
    "Show the AI lab",
  ],
};
export function action(q) {
  const s = q
    .toLowerCase()
    .trim()
    .replace(/^please +/, "")
    .replace(/[.!?]+$/, "");
  const theme = s.match(
    /^(?:(?:switch|change|set|turn on|use|enable)(?: the)?(?: theme)?(?: to)? )?(dark|light)(?: mode| theme)?$/,
  );
  if (theme) return { theme: theme[1] };
  const target = s.match(
    /^(?:open|go to|take me to|navigate to|show|show me|view) (?:his |the |mahesh.s )?(.+)$/,
  )?.[1];
  const routes = new Map(
    Object.entries({
      home: "/",
      about: "/about",
      experience: "/experience",
      skills: "/skills",
      projects: "/projects",
      "netsuite projects": "/projects?type=Enterprise",
      "only netsuite projects": "/projects?type=Enterprise",
      "ai lab": "/lab",
      "netsuite lab": "/lab",
      lab: "/lab",
      journal: "/journal",
      blog: "/journal",
      résumé: "/resume",
      resume: "/resume",
      contact: "/contact",
      "employee sync project": "/projects/0",
      "slack project": "/projects/1",
      "travel advisor": "/projects/2",
    }),
  );
  return target && routes.has(target) ? { path: routes.get(target) } : null;
}
export function plan(facts, q, mode, previous) {
  const by = (id) => facts.find((f) => f.id === id);
  const list = (...ids) =>
    ids
      .map(by)
      .filter(Boolean)
      .map((f) =>
        mode === "Developer" && f.more
          ? { ...f, text: f.more, detail: true }
          : f,
      );
  if (restricted(q)) return [];
  const s = q.toLowerCase();
  if (/where.*(based|from|located|live)/.test(s)) return list("intro");
  if (/(join|start).*saturo|start.*career/.test(s)) return list("experience");
  if (/why (hire|should.*hire)|good fit|suitable candidate/.test(s))
    return list("experience", "p0", "p3");
  if (/(github|repositories|repos\b)/.test(s)) return list("github");
  if (/start with netsuite|learn netsuite/.test(s))
    return list("planner", "ai");
  if (
    /what has mahesh built|what has he built|portfolio highlights|featured projects/.test(
      s,
    )
  )
    return list("p0", "p1", "p3");
  if (/governance/.test(s)) return list("planner");
  if (/\b(slack|restlet)\b/.test(s)) return list("p1");
  if (/\b(ledger|fifo)\b/.test(s)) return list("p3");
  if (/\b(sync|synchronization|map.?reduce)\b/.test(s)) return list("p0");
  if (
    /\b(what about|tell me about|show me) (the )?(second|third|first)( one| project)?[?!.]*$/.test(
      s,
    ) &&
    previous.length > 1
  )
    return list(
      previous[s.includes("second") ? 1 : s.includes("third") ? 2 : 0],
    );
  if (
    previous[0] &&
    /^(how (does|did) (it|that|he)|what (tools|technology|stack|was the challenge)|explain (it|that)|more details|tell me more)/.test(
      s,
    ) &&
    !/(ai|java|netsuite|slack|education|skills|project[s]?$)/.test(s)
  ) {
    const f = by(previous[0]);
    if (f?.more) return [{ ...f, text: f.more, detail: true }];
    if (f?.id === "experience" || f?.id === "netsuite") return list("p0", "p1");
    if (f?.id === "skills") return list("java", "data");
  }
  const hit = matchGuide(facts, q, previous[0]);
  if (!hit) return [];
  if (hit.id === "projects")
    return mode === "Developer" ? list("p0", "p4", "p5") : list("projects");
  if (hit.id === "netsuite" && mode === "Recruiter")
    return list("experience", "p0");
  if (hit.id === "netsuite" && mode === "Learner") return list("planner", "ai");
  if (mode === "Developer" && hit.more)
    return [{ ...hit, text: hit.more, detail: true }];
  return [hit];
}
export function groundedSentence(source, excerpt) {
  if (
    typeof excerpt !== "string" ||
    excerpt.length < 4 ||
    !source.includes(excerpt)
  )
    return "";
  const sentences = source.split(/(?<=[.!?])\s+(?=[A-Z])/);
  const matches = sentences.filter((s) => s.includes(excerpt));
  return matches.length === 1 &&
    matches[0].length >= 30 &&
    matches[0] !== source
    ? matches[0]
    : "";
}
