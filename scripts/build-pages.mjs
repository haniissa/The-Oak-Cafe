import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const apiDir = path.join(rootDir, 'app', 'api');
const tempApiDir = path.join(rootDir, '.tmp-pages-api-backup');
const pagesDistDir = path.join(rootDir, '.next-pages');
const outDir = path.join(rootDir, 'out');

let movedApi = false;

try {
  if (fs.existsSync(apiDir)) {
    fs.rmSync(tempApiDir, { recursive: true, force: true });
    fs.renameSync(apiDir, tempApiDir);
    movedApi = true;
  }

  fs.rmSync(pagesDistDir, { recursive: true, force: true });
  fs.rmSync(outDir, { recursive: true, force: true });

  execSync('npx next build', {
    cwd: rootDir,
    stdio: 'inherit',
    env: {
      ...process.env,
      NODE_ENV: 'production',
      GITHUB_PAGES: 'true',
      NEXT_PUBLIC_STATIC_DEMO: 'true',
    },
  });

  if (!fs.existsSync(path.join(outDir, 'index.html')) && fs.existsSync(path.join(pagesDistDir, 'index.html'))) {
    fs.renameSync(pagesDistDir, outDir);
  }

  if (fs.existsSync(outDir)) {
    fs.writeFileSync(path.join(outDir, '.nojekyll'), '');
  }
} finally {
  if (movedApi && fs.existsSync(tempApiDir)) {
    fs.renameSync(tempApiDir, apiDir);
  }
  fs.rmSync(pagesDistDir, { recursive: true, force: true });
}
