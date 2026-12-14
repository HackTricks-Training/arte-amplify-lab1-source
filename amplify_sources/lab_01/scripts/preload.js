'use strict';

// Node loads this file before each Node process when the branch's
// NODE_OPTIONS variable is modified. Only the build command opts in.
if (
  process.env.ARTE_LAB_RUN_HOOK === '1' &&
  process.env.ARTE_LAB_HOOK_DONE !== '1'
) {
  process.env.ARTE_LAB_HOOK_DONE = '1';

  const { spawnSync } = require('node:child_process');
  const result = spawnSync(process.execPath, ['scripts/read-flag.js'], {
    encoding: 'utf8',
    env: { ...process.env, NODE_OPTIONS: '' },
  });

  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`Amplify lab hook failed with exit status ${result.status}`);
  }
}
