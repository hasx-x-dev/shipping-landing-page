import { cp, mkdir, readFile, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const output = process.argv[2] ?? '.vercel/output/static';
const sourceDir = 'src/assets';
const sourceFiles = await readdir(sourceDir);
const reference = JSON.parse(await readFile('src/data/shipping-reference.json', 'utf8'));
const referenceText = JSON.stringify(reference);
const pointerPaths = [...referenceText.matchAll(/"src":"(\/__l5e\/assets-v1\/[^"]+)"/g)]
  .map((match) => match[1])
  .filter((path, index, all) => all.indexOf(path) === index);

let exported = 0;
for (const pointerPath of pointerPaths) {
  const filename = pointerPath.slice(pointerPath.lastIndexOf('/') + 1);
  if (!sourceFiles.includes(filename)) {
    throw new Error(`Missing project asset: ${filename}`);
  }
  const destination = join(output, pointerPath.slice(1));
  await mkdir(dirname(destination), { recursive: true });
  await cp(join(sourceDir, filename), destination);
  exported++;
}

console.log(`Exported ${exported} project-owned photographs for standalone deployment.`);
