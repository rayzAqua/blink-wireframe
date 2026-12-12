import { existsSync, readdirSync } from 'node:fs';
import { CATALOG } from '../src/content/index.ts';
import { ROLES } from '../src/content/roles.ts';
import { validateCatalog, validateNavigationCoverage } from '../src/domain/validate.ts';
import type { ContentError } from '../src/domain/validate.ts';

const errors: ContentError[] = [...validateCatalog(CATALOG, ROLES), ...validateNavigationCoverage(CATALOG)];

for (const flow of CATALOG) {
  for (const screen of flow.screens) {
    if (!screen.layout?.length) {
      errors.push({ flowId: flow.id, screenId: screen.id, message: 'screen has no wireframe layout' });
    }
  }
  if (flow.source.trim() !== '' && !existsSync(flow.source)) {
    errors.push({ flowId: flow.id, message: `source file not found: ${flow.source}` });
  }
}

const docRoot = 'docs/wireframes';
const flowSources = new Set(CATALOG.map(flow => flow.source));
// Most README files are indexes. C1's README contains its screen specification.
const screenReadmes = new Set(['admin/c1-feature-switch/README.md']);
for (const path of readdirSync(docRoot, { recursive: true })) {
  if (!path.endsWith('.md') || (path.endsWith('README.md') && !screenReadmes.has(path))) continue;
  if (!flowSources.has(`${docRoot}/${path}`)) {
    errors.push({ flowId: 'documentation', message: `screen specification has no flow: ${path}` });
  }
}

if (errors.length > 0) {
  for (const e of errors) {
    console.error(`${e.flowId}${e.screenId ? ` [${e.screenId}]` : ''}: ${e.message}`);
  }
  process.exit(1);
}

const screenCount = CATALOG.reduce((sum, flow) => sum + flow.screens.length, 0);
console.log(`content ok: ${CATALOG.length} flows, ${screenCount} screens`);
