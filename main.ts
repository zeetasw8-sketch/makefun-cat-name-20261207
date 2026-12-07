// Cat name entry, name plus the spill story.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = 'Miso—because he knocked the soup over, stared at the spill, and somehow made it look like my fault.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
