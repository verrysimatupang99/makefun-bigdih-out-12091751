import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const absence = "I'm away until Monday helping Grandpa scan his 4,000 family slides";
const replyPromise = "I'll reply when we reach the present";
const line = `${absence}; ${replyPromise}.`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), line, "utf8");
