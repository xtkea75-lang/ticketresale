const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

// Serve all static files (HTML, JS, CSS, images) from the repo root
app.use(express.static(ROOT, {
  extensions: ["html"],   // allows /login to resolve to /login.html
  index: "index.html",
}));

// Fallback: if a path doesn't match a file, try adding .html
app.get("*", (req, res) => {
  const cleanPath = req.path.replace(/^\/+/, "");
  const htmlPath = path.join(ROOT, cleanPath + ".html");

  if (cleanPath && fs.existsSync(htmlPath)) {
    return res.sendFile(htmlPath);
  }

  // Final fallback → index.html
  res.sendFile(path.join(ROOT, "index.html"));
});

// Bind to 0.0.0.0 so Railway's edge proxy can reach it
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Static server listening on 0.0.0.0:${PORT}`);
});
