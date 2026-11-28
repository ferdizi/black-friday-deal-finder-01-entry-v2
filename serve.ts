// serve.ts — tiny static server for local preview. Node 22 stdlib only.
// Usage: node serve.ts [port]  (default 4173, serves the app/ directory)

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const PORT = Number(process.argv[2] || 4173);
const ROOT = new URL("./app/", import.meta.url).pathname;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

const server = createServer(async (req, res) => {
  const path = normalize("/" + (req.url || "/").split("?")[0]);
  const file = join(ROOT, path === "/" ? "index.html" : path);
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end("forbidden"); return; }
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("not found");
  }
});

server.listen(PORT, () => console.log(`Deal Beacon v2 preview at http://localhost:${PORT}/`));
