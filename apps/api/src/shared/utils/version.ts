import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

let _version: string | null = null;

export async function getPackageVersion(): Promise<string> {
  if (_version) return _version;

  const rootDir = resolve(fileURLToPath(import.meta.url), "..", "..", "..");

  const candidates = [
    resolve(process.cwd(), "package.json"),
    resolve(rootDir, "package.json"),
  ];

  for (const pkgPath of candidates) {
    try {
      const raw = await readFile(pkgPath, "utf-8");
      const pkg = JSON.parse(raw) as { version: string };
      _version = pkg.version;
      return _version;
    } catch {
      // try next candidate
    }
  }

  return "0.0.0";
}
