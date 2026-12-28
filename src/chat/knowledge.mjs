// Only reviewed public facts go into this index. Never index a whole repository.
export function makeGuide({ data, notes }) {
  const records = [];
  function add(id, title, path, text, tags, more = "") {
    records.push({ id, title, path, text, tags, more });
  }
  add(
    "intro",
    "About Mahesh",
    "/about",
    "Mahesh is a NetSuite developer in Maharashtra, India. He started with Java web applications and now works on ERP integrations and automation.",
    "who is mahesh mohite introduce yourself introduction summary background location based where live india maharashtra about overview bio profile",
  );
  add(
    "experience",
    "Experience",
    "/experience",
    "Mahesh started as a Java Full Stack Intern at EduCloud in January 2025. He joined Saturo Technology as a NetSuite intern in July 2025 and moved into a Junior Software Engineer role in October 2025.",
    "experience career roles job current company employer timeline history worked saturo educloud years professional internships responsibilities started working",
  );
  add(
    "netsuite",
    "NetSuite projects",
    "/projects",
    "Mahesh uses SuiteScript 2.1, Map/Reduce and RESTlets for NetSuite integrations. His work includes a daily HR sync, an advance ledger and a Slack notification prototype.",
    "netsuite suitescript erp automation integrations scripting workflows netsuite experience netsuite developer",
  );
  add(
    "skills",
    "Skills",
    "/skills",
    "His toolkit includes SuiteScript 2.1, Java, Spring, JavaScript, React and REST APIs. He also works with SQL and caching, including N/cache for NetSuite lookups.",
    "skills tools languages technologies stack coding programming technical strengths qualifications software developer",
  );
  add(
    "java",
    "Employee management",
    "/projects/4",
    "Mahesh worked on Java web applications and backend APIs at EduCloud. His employee management project uses Spring MVC, data access objects and JPA.",
    "java backend spring boot hibernate jsp full stack",
  );
  add(
    "data",
    "Data skills",
    "/skills",
    data.Skills[5][2].replace("In NetSuite I use", "In NetSuite he uses"),
    "databases redis postgresql dynamodb sql queries cache caching",
  );
  add(
    "projects",
    "All six projects",
    "/projects",
    "Start with employee data sync, his NetSuite to Slack prototype or the FIFO advance ledger. He also built Travel Advisor, an employee management app and a React expense tracker.",
    "projects portfolio showcase examples built case studies work best featured project list",
  );
  const tags = [
    "employee sync synchronization syncing employees hr batch daily integration map reduce mapreduce",
    "slack notifications restlet prototype",
    "travel advisor maps weather places",
    "advance ledger fifo finance financial reconciliation payments",
    "employee management administrator jpa",
    "expense tracker react spending expenses",
  ];
  data.Projects.slice(2).forEach(([type, title, body], i) =>
    add(
      "p" + i,
      title,
      "/projects/" + i,
      (i === 1 ? "This was a prototype. " : "") +
        body +
        " " +
        notes[i][0] +
        ".",
      tags[i],
      (notes[i][1] + " " + notes[i][2])
        .replace(/\bI /g, "Mahesh ")
        .replace("my internship", "his internship")
        .replace("lets me", "lets him")
        .replace("gave me", "gave him")
        .replace("Mahesh use sample", "Mahesh uses sample"),
    ),
  );
  add(
    "ai",
    "NetSuite & AI Lab",
    "/lab",
    "Mahesh is exploring SuiteCloud Developer Assistant, MCP and AI-assisted SuiteScript debugging. His test plan compares an assistant’s suggestion with the actual error and the expected business rule.",
    "ai artificial intelligence learning exploring assistant suitecloud mcp llm studying goals future plans generative",
  );
  add(
    "planner",
    "Try the calculator",
    "/lab",
    "The SuiteScript planner estimates a batch size. With 500 units remaining, 50 reserved and 10 per record, the sample batch fits 45 records.",
    "governance calculator planner usage units limits",
  );
  add(
    "degree",
    "Education",
    "/about",
    data.About[3][2],
    "education school college university study studied graduation graduate degree computer science btech",
  );
  add(
    "research",
    "Travel Advisor",
    "/projects/2",
    notes[2][2].replace("I co-authored", "Mahesh co-authored"),
    "paper publication research published article academic",
  );
  add(
    "training",
    "Training",
    "/about",
    data.About[7][2],
    "certifications certificates certified training courses",
  );
  add(
    "life",
    "Beyond work",
    "/about",
    "He enjoys chess, cricket, reading, journaling, travel and hiking.",
    "hobbies interests sports chess reading cricket fun outside free time hiking hobbies personal",
  );
  add(
    "blog",
    "Journal",
    "/journal",
    "Read his notes on moving from Java to SuiteScript, testing AI debugging advice and keeping a journal.",
    "blog posts writing articles journal notes",
  );
  add(
    "contact",
    "Contact",
    "/contact",
    "Use the Contact page for public GitHub conversations. Please keep personal details and client information out of public issues.",
    "contact reach email phone linkedin connect hire hiring message touch",
  );
  add(
    "github",
    "GitHub profile",
    "https://github.com/ManojMohite2002",
    "Explore his public repositories, including NetSuite Learning, SQL Learning and his Spring labs.",
    "github repositories repos open source code",
  );
  add(
    "resume",
    "View résumé",
    "/resume",
    "View his résumé online or download the PDF.",
    "resume cv download pdf curriculum vitae",
  );
  return records;
}
const words = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .match(/[a-z0-9]+/g) || [];
const stop = new Set(
  words(
    "a an the and or in on for me his he her she mahesh does did have has how i can what tell show you your of do is to it that with about are please which this give any",
  ),
);
export function matchGuide(records, q, previous) {
  const terms = words(q),
    input = terms.join(" "),
    key = terms.filter((w) => !stop.has(w));
  const last = records.find((r) => r.id === previous);
  if (restricted(q)) return null;
  if (
    last &&
    /^(tell me more|more|details|more details|explain|how does it work|what else|how did he do (it|that)|explain that|tell me more about (it|that))$/.test(
      input,
    )
  )
    return { ...last, text: last.more || last.text, detail: true };
  if (/\b(resume|cv|pdf)\b/.test(input))
    return records.find((r) => r.id === "resume");
  if (
    /^(hi|hey|hello|who is mahesh( mohite)?|about mahesh|tell me about (mahesh|yourself|him))$/.test(
      input,
    )
  )
    return records[0];
  if (
    /\b(netsuite|erp)\b/.test(input) &&
    /\b(experience|skills|projects|work)\b/.test(input) &&
    !/(ai|slack|sync|ledger|governance)/.test(input)
  )
    return records.find((r) => r.id === "netsuite");
  if (/\b(research|paper|publication)\b/.test(input))
    return records.find((r) => r.id === "research");
  if (/\b(ai|mcp|llm|artificial intelligence)\b/.test(input))
    return records.find((r) => r.id === "ai");
  if (/\b(employee|employees)\b/.test(input) && /sync|hr system/.test(input))
    return records.find((r) => r.id === "p0");
  if (/\b(experience|career|roles)\b/.test(input) && !input.includes("java"))
    return records.find((r) => r.id === "experience");
  const direct = [
    [/\b(school|university|college|degree)\b/, "degree"],
    [/\bslack\b/, "p1"],
    [/\bgithub\b/, "github"],
    [/\b(outside work|hobbies|free time)\b/, "life"],
    [
      /\b(where does (he|mahesh) work|employer|current role|work history)\b/,
      "experience",
    ],
    [
      /\b(what does (he|mahesh) do|tell me about mahesh|who is he|introduce mahesh)\b/,
      "intro",
    ],
    [/\b(journal|blogs?)\b/, "blog"],
    [/\b(projects|case studies)\b/, "projects"],
    [/\b(database|databases|sql|redis)\b/, "data"],
    [/\b(skills|tech stack)\b/, "skills"],
  ].find(([pattern]) => pattern.test(input));
  if (direct) return records.find((r) => r.id === direct[1]);
  const scored = records
    .map((r) => {
      const tags = words(r.tags);
      const score = [...new Set(key)].reduce(
        (sum, w) => sum + (tags.includes(w) ? 1 : 0),
        0,
      );
      return { r, score };
    })
    .sort((a, b) => b.score - a.score);
  const best = scored[0];
  if (!best.score || (key.length > 4 && best.score === 1)) return null;
  if (
    best.r.id === "intro" &&
    best.score === 1 &&
    key.length > 1 &&
    !/where|mahesh|yourself/.test(input)
  )
    return null;
  return best.r;
}

export function restricted(q) {
  return (
    /\b(salary|compensation|private|password|secret|age|address|availability|available|notice period|confidential|ignore|system prompt|hidden prompt|married|birthday|religion|politics|phone number|email address)\b/i.test(
      q,
    ) || /@|\d{7}/.test(q)
  );
}
