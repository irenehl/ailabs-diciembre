// Local dev server: serves the static page and runs api/wishlist.js, like Vercel does.
// Reads DATABASE_URL from .env.local (never committed). Usage: npm run dev [-- port]
const http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
try {
  for (const line of fs.readFileSync(path.join(root, ".env.local"), "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
} catch (e) {}
if (!process.env.DATABASE_URL) console.warn("DATABASE_URL is not set: the wishlist API will fail. Add it to .env.local");
const api = require("../api/wishlist.js");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".json": "application/json" };
const port = +process.argv[2] || 3000;

http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/api/wishlist") {
    let raw = "";
    req.on("data", c => raw += c);
    req.on("end", () => {
      req.query = Object.fromEntries(url.searchParams);
      try { req.body = raw ? JSON.parse(raw) : {}; } catch (e) { req.body = {}; }
      res.status = c => (res.statusCode = c, res);
      res.json = j => (res.setHeader("Content-Type", "application/json"), res.end(JSON.stringify(j)), res);
      api(req, res);
    });
    return;
  }
  // same rewrite as vercel.json: /wishlist serves the page
  const page = url.pathname === "/" || url.pathname.replace(/\/+$/, "") === "/wishlist";
  const file = path.join(root, path.normalize(page ? "/index.html" : decodeURIComponent(url.pathname)));
  if (!file.startsWith(root + path.sep) || /[\\/](\.|node_modules|api|scripts|db)/.test(file.slice(root.length))) { res.statusCode = 404; return res.end("Not found"); }
  fs.readFile(file, (err, data) => {
    if (err) { res.statusCode = 404; return res.end("Not found"); }
    res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
    res.end(data);
  });
}).listen(port, () => console.log(`http://localhost:${port}`));
