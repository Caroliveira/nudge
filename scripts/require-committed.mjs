// Production is always a saved version: `npm run deploy` stops when the folder has changes not in a commit.
import { execSync } from 'node:child_process';

const changes = execSync('git status --porcelain', { encoding: 'utf8' }).trimEnd();
if (changes) {
  console.error(
    `deploy: commit these changes first, so production is a version kept in git:\n${changes}`,
  );
  process.exit(1);
}
