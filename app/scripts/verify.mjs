import { spawn } from "node:child_process";
import { platform } from "node:os";
import { dirname, isAbsolute, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const executableSuffix = platform() === "win32" ? ".cmd" : "";
const checks = [
  // TypeScript 7 checks types. The `typescript` package stays for ESLint.
  ["TypeScript", process.execPath, ["node_modules/typescript7/bin/tsc", "--noEmit"]],
  ["Vitest", "vitest", ["run"]],
  ["ESLint", "eslint", ["."]],
];

for (const [label, executable, args] of checks) {
  process.stdout.write(`\n[verify] ${label}\n`);
  const code = await runLocalBinary(executable, args);
  if (code !== 0) process.exit(code);
}

process.stdout.write("\n[verify] All checks passed.\n");

function runLocalBinary(executable, args) {
  const binary = isAbsolute(executable)
    ? executable
    : resolve(appRoot, "node_modules", ".bin", `${executable}${executableSuffix}`);
  return new Promise((resolveRun, reject) => {
    const child = spawn(binary, args, { cwd: appRoot, env: process.env, stdio: "inherit" });
    child.once("error", reject);
    child.once("exit", (code, signal) => {
      if (signal) {
        process.stderr.write(`[verify] ${executable} stopped by ${signal}.\n`);
        resolveRun(1);
        return;
      }
      resolveRun(code ?? 1);
    });
  });
}
