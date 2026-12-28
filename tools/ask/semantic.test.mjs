import { test } from "node:test";
import assert from "node:assert/strict";
import { retrieve } from "./local.mjs";
test("Semantic search identifies related questions and rejects unrelated ones", async () => {
  for (const [q, id] of Object.entries({
    "How do staff details stay up to date?": "p0",
    "Who employs him?": "experience",
    "How does he spend weekends?": "life",
    "Which application helps tourists discover places nearby?": "p2",
  }))
    assert.deepEqual(await retrieve(q), [id]);
  for (const q of ["Who won the world cup?", "Does he know Python?"])
    assert.deepEqual(await retrieve(q), []);
});

import { excerpt } from "./local.mjs";
import { groundedSentence } from "../../src/chat/agent.mjs";
test("Local language model highlights a grounded location", async () => {
  const source =
    "Mahesh is a NetSuite developer in Maharashtra, India. He started with Java web applications and now works on ERP integrations and automation.";
  const selected = await excerpt("Where is Mahesh based?", source);
  assert.equal(groundedSentence(source, selected), source.split(". ")[0] + ".");
});
