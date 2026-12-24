// PostToolUse hook: after Claude writes or edits a file, run ESLint on that
// one file. Claude Code sends the tool call as JSON on stdin.
// Exit 2 = ESLint found errors: Claude Code shows the output to Claude,
// so it can fix them at once. Warnings and other files do not stop it.
import { spawnSync } from "node:child_process";
import path from "node:path";

let input = "";
for await (const chunk of process.stdin) input += chunk;

let file;
try {
  const data = JSON.parse(input);
  file = data.tool_input?.file_path ?? data.tool_response?.filePath;
} catch {
  process.exit(0); // not JSON: nothing to check
}
if (!file || !/\.(ts|tsx|js|jsx)$/.test(file) || file.includes("node_modules")) process.exit(0);

const root = path.resolve(import.meta.dirname, "..", "..");
const eslint = path.join(root, "node_modules", "eslint", "bin", "eslint.js");
const result = spawnSync(process.execPath, [eslint, "--quiet", file], { cwd: root, encoding: "utf8" });

if (result.status === 1) {
  process.stderr.write(`ESLint found errors in ${path.relative(root, file)}:\n${result.stdout}`);
  process.exit(2);
}
process.exit(0);
