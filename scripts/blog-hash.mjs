/**
 * Writes the current `sourceHash` of an English post into its German translation, after the
 * translation was updated. Usage: `pnpm blog:hash <name>` (file name without .mdx).
 * Prints the hash; exits with 1 if either file is missing.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { sourceHash, BLOG_DIR } from '../src/blogHash.mjs';

const name = process.argv[2];
const de = `${BLOG_DIR}/de/${name}.mdx`;
if (!name || !existsSync(`${BLOG_DIR}/en/${name}.mdx`) || !existsSync(de)) {
  console.error(`usage: pnpm blog:hash <name>  (needs ${BLOG_DIR}/en/<name>.mdx and de/<name>.mdx)`);
  process.exit(1);
}
const hash = sourceHash(name);
let text = readFileSync(de, 'utf8');
text = /^sourceHash:.*$/m.test(text)
  ? text.replace(/^sourceHash:.*$/m, `sourceHash: ${hash}`)
  : text.replace(/^---\n/, `---\nsourceHash: ${hash}\n`);
writeFileSync(de, text);
console.log(`${name}: sourceHash ${hash}`);
