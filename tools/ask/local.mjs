import { pipeline } from "@huggingface/transformers";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { makeGuide } from "../../src/chat/knowledge.mjs";
const facts = makeGuide(
  JSON.parse(
    readFileSync(new URL("../../src/data/site.json", import.meta.url), "utf8"),
  ),
);
const examples = {
  intro: "Who is he and where is he from? Give a short introduction.",
  experience:
    "Who employs him? What positions has he held and when did he start?",
  skills: "What can he code with? What is his technical expertise?",
  degree: "Where did he go to school? Where did he earn his degree?",
  life: "What does he enjoy doing on weekends? How does he spend his spare time?",
  p0: "How are staff records kept up to date automatically?",
  p1: "How do updates reach a messaging channel?",
  p2: "Which app helps tourists find nearby attractions?",
  p3: "How does he settle outstanding advance payments?",
  p5: "Which app helps track my spending?",
  ai: "How is he experimenting with language models?",
  research: "Has he coauthored an academic publication?",
  contact: "How do I get in touch with him?",
  resume: "Can I see his CV?",
};
const rows = facts.flatMap((f) =>
  [f.title + ". " + f.text, examples[f.id]]
    .filter(Boolean)
    .map((text) => ({ id: f.id, text })),
);
const encode = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", {
  dtype: "q8",
  cache_dir: fileURLToPath(new URL("./models/", import.meta.url)),
});
const options = { pooling: "mean", normalize: true };
const vectors = (
  await encode(
    rows.map((row) => row.text),
    options,
  )
).tolist();
export async function retrieve(question) {
  const [vector] = (await encode(question, options)).tolist();
  const ranked = vectors
    .map((v, i) => ({
      id: rows[i].id,
      score: v.reduce((s, x, k) => s + x * vector[k], 0),
    }))
    .sort((a, b) => b.score - a.score);
  const best = ranked[0],
    next = ranked.find((x) => x.id !== best.id);
  return best.score >= 0.47 && best.score - next.score >= 0.035
    ? [best.id]
    : [];
}

let generator;
// Only an exact span from a public fact can be displayed as a model answer.
export async function excerpt(question, source) {
  generator ??= pipeline("text2text-generation", "Xenova/flan-t5-small", {
    dtype: "q8",
    cache_dir: fileURLToPath(new URL("./models/", import.meta.url)),
    session_options: { intraOpNumThreads: 2 },
  });
  const generate = await generator;
  const [reply] = await generate(
    "Read the passage and answer with a short phrase from it. Passage: " +
      source +
      " Question: " +
      question,
    { max_new_tokens: 32 },
  );
  const text = reply.generated_text.trim().replace(/\.$/, "");
  return text.length >= 4 &&
    text.length < source.length * 0.85 &&
    source.includes(text)
    ? text
    : "";
}
