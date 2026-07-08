import { chmodSync } from "node:fs";
import { resolve } from "node:path";

if (process.platform !== "win32") {
  chmodSync(resolve("dist", "index.js"), 0o755);
}
