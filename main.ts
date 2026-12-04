import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry — I refactored the deadline into a variable, then my context window overflowed and politely forgot the value.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
