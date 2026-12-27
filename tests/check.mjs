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

test("Responsive WebP files stay within the image budget", () => {
  for (const image of ["day", "night", "trail", "notebook"])
    for (const size of [640, image === "trail" ? 1024 : 1200]) {
      const file = fs.readFileSync("public/" + image + "-" + size + ".webp");
      assert.equal(file.toString("ascii", 8, 12), "WEBP");
      assert(
        file.length < (size === 640 ? 120000 : 200000),
        image + " " + size,
      );
    }
});
test("Public preview stays unindexed and has valid share metadata", () => {
  const html = fs.readFileSync("index.html", "utf8");
  assert.match(html, /noindex,nofollow/);
  assert.match(html, /property="og:image"/);
  const profile = JSON.parse(
    html.split('type="application/ld+json">')[1].split("</script>")[0],
  );
  assert.equal(profile.name, "Mahesh Mohite");
});
