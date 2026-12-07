const fs = require("fs");
const src = fs.readFileSync("src/components/members/member-profile-client.tsx", "utf8");
const lines = src.split("\n");
let depth = 0, str = null, cmt = null;
let lineDepths = [];
for (let li = 0; li < lines.length; li++) {
  const line = lines[li];
  for (let i = 0; i < line.length; i++) {
    const c = line[i], n = line[i + 1];
    if (str) { if (c === "\\") { i++; continue; } if (c === str) str = null; continue; }
    if (cmt) { if (c === "\n") cmt = null; continue; }
    if (c === "/" && n === "/") { cmt = "//"; i++; continue; }
    if (c === "/" && n === "*") { cmt = "/*"; i++; continue; }
    if (c === '"' || c === "'" || c === "`") { str = c; continue; }
    if (c === "{") depth++;
    if (c === "}") depth--;
  }
  lineDepths.push(depth);
}
console.log("final depth:", depth);
lines.forEach((line, li) => {
  const mark = lineDepths[li] > 0 && (li === lines.length - 1 || lineDepths[li + 1] <= lineDepths[li]) ? "  <- open" : "";
  console.log((li + 1).toString().padStart(3), "depth=" + lineDepths[li].toString().padStart(2), mark, "|", line.trim().slice(0, 75));
});

