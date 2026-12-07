import assert from 'node:assert/strict';
import { test } from 'node:test';
import { run, sample } from './tool.mjs';

test('handles representative input and rejects invalid input', () => {
  assert.deepEqual(JSON.parse(run(sample.input)).findings.map((item) => item.code), ['open-checkbox','duplicate-heading']);
  assert.deepEqual(JSON.parse(run('~~~md\n# A\n- [ ] hidden\n~~~\n')).findings, []);
});
