import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, your session has expired and your unsaved work went with it — log in again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
