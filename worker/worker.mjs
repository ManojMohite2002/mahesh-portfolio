import notes from "./notes.json";
import site from "../src/data/site.json";
import { makeGuide } from "../src/chat/knowledge.mjs";
import { handler } from "./cloud.mjs";
export default handler(makeGuide(site), notes);
