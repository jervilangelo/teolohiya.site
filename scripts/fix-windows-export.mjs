import { readdir, rename, rmdir } from "node:fs/promises";
import { join } from "node:path";

// Next.js 16.5 writes RSC segment paths with Windows separators, while the
// browser requests a flat filename. Linux exports already have flat names.
async function flattenSegments(directory, output, prefix) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const source = join(directory, entry.name);
    const basename = prefix + "." + entry.name;
    if (entry.isDirectory()) {
      await flattenSegments(source, output, basename);
    } else {
      await rename(source, join(output, basename));
    }
  }
  await rmdir(directory);
}

async function visit(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "_next") continue;
    const path = join(directory, entry.name);
    if (entry.name.startsWith("__next.")) {
      await flattenSegments(path, directory, entry.name);
    } else {
      await visit(path);
    }
  }
}

if (process.platform === "win32") await visit("out");
