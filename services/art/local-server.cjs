const http = require("http");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".json": "application/json"
};

http.createServer((req, res) => {
  let pathname;

  try {
    pathname = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname
    );
  } catch {
    res.writeHead(400);
    return res.end("Bad Request");
  }

  // Open index.html when the root URL is requested
  if (pathname === "/") {
    pathname = "/index.html";
  }

  let file = path.resolve(root, "." + pathname);

  if (file !== root && !file.startsWith(root + path.sep)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.stat(file, (statErr, stats) => {
    if (statErr) {
      res.writeHead(404);
      return res.end("Not Found");
    }

    // Serve index.html for directory URLs
    if (stats.isDirectory()) {
      file = path.join(file, "index.html");
    }

    fs.readFile(file, (err, data) => {
      if (err) {
        res.writeHead(404);
        return res.end("Not Found");
      }

      res.writeHead(200, {
        "Content-Type":
          types[path.extname(file).toLowerCase()] ||
          "application/octet-stream"
      });

      res.end(data);
    });
  });
}).listen(8080, "127.0.0.1", () => {
  console.log("AroundByte Art Studio: http://127.0.0.1:8080");
});
