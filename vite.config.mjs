import { statSync } from "node:fs";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import ask from "./api/ask.mjs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
async function attach(server) {
  const modelPath = resolve("tools/ask/local.mjs");
  const retrieve =
    process.env.ASK_LOCAL === "1"
      ? await import(
          pathToFileURL(modelPath).href +
            "?mtime=" +
            statSync(modelPath).mtimeMs
        )
      : undefined;
  server.middlewares.use("/api/ask", (req, res) => ask(req, res, retrieve));
}
const api = {
  name: "portfolio-api",
  configureServer: attach,
  configurePreviewServer: attach,
};
export default {
  base: "./",
  plugins: [react(), tailwind(), api],
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
};
