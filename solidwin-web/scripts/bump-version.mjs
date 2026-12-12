import fs from "node:fs";
import path from "node:path";

const versionPath = path.resolve(process.cwd(), "version.json");
const current = JSON.parse(fs.readFileSync(versionPath, "utf8"));
const next = {
  major: Number(current.major ?? 0),
  minor: Number(current.minor ?? 0),
  build: Number(current.build ?? 0) + 1,
};

fs.writeFileSync(versionPath, `${JSON.stringify(next, null, 2)}\n`, "utf8");
const formatted = `${next.major}.${next.minor}.${String(next.build).padStart(4, "0")}`;
console.log(`Bumped version to ${formatted}`);
