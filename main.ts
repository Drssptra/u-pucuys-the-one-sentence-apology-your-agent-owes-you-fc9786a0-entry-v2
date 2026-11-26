// Entry point: build the apology, then write it out verbatim.
//
// All of the sentence logic lives in apology.ts; this file only does
// the I/O — make the output directory, write the file with no trailing
// newline, and echo the sentence to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { OUTPUT_PATH, buildApology } from "./apology.ts";

function main(): void {
  const apology = buildApology();
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, apology, "utf8");
  console.log(apology);
}

main();
