import { createServer } from "vite";
process.env.ASK_LOCAL = "1";
process.env.ASK_ORIGIN = "http://127.0.0.1:4191";
process.env.VITE_ASK_LOCAL = "true";
process.env.VITE_ASK_URL = "/api/ask";
const server = await createServer({
  server: { host: "127.0.0.1", port: 4191, strictPort: true },
});
await server.listen();
server.printUrls();
