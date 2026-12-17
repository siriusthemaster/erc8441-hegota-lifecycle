const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { test } = require('node:test');

const parser = join(__dirname, '..', 'scripts', 'parse-spamoor.cjs');
const fixture = join(__dirname, '..', 'runs', '20261214T190033Z');
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

for (const index of [0, 1, 2]) {
  test('parse-spamoor reproduces the committed result for log ' + index, (t) => {
    const temp = mkdtempSync(join(tmpdir(), 'parse-spamoor-test-'));
    t.after(() => rmSync(temp, { recursive: true, force: true }));

    const expected = readJson(join(fixture, 'pq-' + index + '.json'));
    const log = join(fixture, 'spamoor-' + index + '.log');
    const publicKeyHashFile = join(temp, 'leanpk.json');
    const output = join(temp, 'parsed.json');

    // The parser only reads the public key hash from leanpk's output.
    writeFileSync(publicKeyHashFile, JSON.stringify({ keccakPk: expected.leanpk.keccakPk }));
    execFileSync(process.execPath, [parser, log, publicKeyHashFile, output], { timeout: 5000 });

    assert.deepStrictEqual(readJson(output), expected);
  });
}
