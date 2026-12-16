const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
let failures = 0;

function check(description, passed) {
  if (passed) {
    console.log("PASS: " + description);
  } else {
    console.log("FAIL: " + description);
    failures++;
  }
}

function readFile(name) {
  const filePath = path.join(root, name);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

// 1. Required files exist
const requiredFiles = ["index.html", "style.css", "script.js"];
for (const file of requiredFiles) {
  check(file + " exists", fs.existsSync(path.join(root, file)));
}

// 2. Files are not empty
for (const file of requiredFiles) {
  check(file + " is not empty", readFile(file).trim().length > 0);
}

const html = readFile("index.html");
const js = readFile("script.js");

// 3. HTML links the CSS and JS files
check("index.html links style.css", html.includes('href="style.css"'));
check("index.html loads script.js", html.includes('src="script.js"'));

// 4. HTML has a title and the three sections
check("index.html has a <title>", /<title>[^<]+<\/title>/.test(html));
for (const id of ["intro", "projects", "skills"]) {
  check('index.html has a section with id="' + id + '"', html.includes('id="' + id + '"'));
}

// 5. The button the script looks for exists in the HTML
check('index.html has the id="theme-toggle" button', html.includes('id="theme-toggle"'));
check("script.js looks up theme-toggle", js.includes('"theme-toggle"'));

// Final result
console.log("");
if (failures > 0) {
  console.error(failures + " check(s) failed.");
  process.exit(1);
}
console.log("All checks passed.");