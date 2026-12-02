// Local preview of the site: serves this folder the way GitHub Pages does (index.html for a
// folder, 404.html for a missing page). No dependencies. Usage: node preview-server.mjs
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";

const root = process.cwd();
const port = Number(process.env.PORT || 4321);

const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".ttf": "font/ttf",
  ".woff2": "font/woff2",
};

// Folders that are never published content: do not serve them, as GitHub Pages never sees them.
const hidden = /^\.(git|claude|agents|taste-skill)(\/|$)/;

async function resolveFile(url) {
  const pathname = decodeURIComponent(new URL(url, "http://localhost").pathname).replace(/^\/+/, "");
  if (hidden.test(pathname)) return null;
  let file = normalize(join(root, pathname));
  if (file !== root && !file.startsWith(root + sep)) return null;
  try {
    if ((await stat(file)).isDirectory()) file = join(file, "index.html");
  } catch {
    return null;
  }
  return file;
}

createServer(async (request, response) => {
  const send = (status, type, body) => {
    response.writeHead(status, { "content-type": type, "cache-control": "no-store" });
    response.end(body);
  };
  try {
    const file = await resolveFile(request.url || "/");
    if (!file) throw new Error("not found");
    send(200, types[extname(file).toLowerCase()] || "application/octet-stream", await readFile(file));
  } catch {
    try {
      send(404, "text/html; charset=utf-8", await readFile(join(root, "404.html")));
    } catch {
      send(404, "text/plain; charset=utf-8", "Not found");
    }
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`ProvenXP website preview: http://localhost:${port}/`);
});
