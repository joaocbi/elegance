const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT || 4173);
const ROOT_DIR = __dirname;

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
};

function resolveFilePath(requestPath) {
  const cleanPath = requestPath === "/" ? "/index.html" : requestPath;
  const normalizedPath = path.normalize(cleanPath).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(ROOT_DIR, normalizedPath);
  return filePath.startsWith(ROOT_DIR) ? filePath : path.join(ROOT_DIR, "index.html");
}

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const filePath = resolveFilePath(url.pathname);

  fs.readFile(filePath, (error, data) => {
    if (error) {
      console.log(`[recovered-site] Fallback for ${url.pathname}`);
      fs.readFile(path.join(ROOT_DIR, "index.html"), (indexError, indexData) => {
        if (indexError) {
          response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
          response.end("Unable to load recovered site.");
          return;
        }

        response.writeHead(200, { "Content-Type": MIME_TYPES[".html"] });
        response.end(indexData);
      });
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[extension] || "application/octet-stream";

    console.log(`[recovered-site] ${request.method} ${url.pathname} -> ${filePath}`);
    response.writeHead(200, { "Content-Type": contentType });
    response.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`[recovered-site] Running at http://localhost:${PORT}`);
});
