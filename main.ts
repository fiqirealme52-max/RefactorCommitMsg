// Writes a one-line funny commit message to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "refactor: renamed every variable to what it actually does, deleted the 400-line function nobody dared touch — tests green (I didn't run them), you're welcome!";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY);
