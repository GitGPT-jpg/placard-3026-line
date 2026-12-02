import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `This remote control, plastic, 2026, offered 42 buttons — only five ever pressed — letting one household member change the moving pictures on the wall screen without rising from the sofa, a privilege defended by hiding it down the side of the sofa.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
