import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const rootDir = process.cwd();
const packageJsonPath = join(rootDir, "package.json");
const hooksDir = join(rootDir, ".githooks");
const releaseMarkerPath = join(hooksDir, "release-marker");

const packageJson = JSON.parse(readFileSync(packageJsonPath, "utf8"));
const [major, minor, patch] = packageJson.version.split(".").map(Number);
const nextVersion = [major, minor + 1, patch].join(".");

packageJson.version = nextVersion;
writeFileSync(packageJsonPath, `${JSON.stringify(packageJson, null, 2)}\n`);

mkdirSync(hooksDir, { recursive: true });

if (!existsSync(releaseMarkerPath)) {
  writeFileSync(
    releaseMarkerPath,
    "#!/bin/sh\nVERSION=$(node -p \"require('./package.json').version\")\necho \"Preparing release $VERSION\"\n",
  );
}

console.log(`Version updated to ${nextVersion}.`);
