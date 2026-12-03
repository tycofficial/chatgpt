import fs from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

export async function publicationTestParent() {
  const directory = path.resolve(process.env.GENERATED_PUBLICATION_TEST_TMPDIR ?? tmpdir());
  await fs.mkdir(directory, { recursive: true });
  // Windows can return a short alias for the temp folder and a long path from realpath().
  return fs.realpath(directory);
}
