const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const outDir = path.join(root, "dist");
const filesToPublish = ["index.html", "style.css", "script.js"];

// 1. Start from a clean output folder
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir);

// 2. Copy only the files that should be published
for (const file of filesToPublish) {
  fs.copyFileSync(path.join(root, file), path.join(outDir, file));
  console.log("Copied " + file);
}

console.log("Build complete: " + filesToPublish.length + " files in dist/");