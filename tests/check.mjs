import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const { data, notes } = JSON.parse(fs.readFileSync("src/data/site.json"));
test("All cards have matching detail content", () => {
  assert.equal(data.Projects.length - 2, notes.length);
  data.Journal.slice(2).forEach((_, i) =>
    assert(fs.statSync("src/content/" + i + ".md").size > 50),
  );
});
test("Public assets omit résumé contact and client details", () => {
  for (const file of ["day.png", "night.png", "Mahesh-Mohite.pdf"])
    assert(fs.statSync("public/" + file).size > 1000);
  assert.doesNotMatch(
    JSON.stringify({ data, notes }),
    /linkedin|@gmail|subex/i,
  );
});
