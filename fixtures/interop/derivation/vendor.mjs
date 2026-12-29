// Copies the import closure of the noble modules the verifier needs into ./vendor so a browser can
// load them as plain ES modules (no bundler, no import map). Bare specifiers are rewritten to
// relative paths; no other byte is changed. Run: node vendor.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pq = resolve(here, "../../../protocol/sdk/node_modules/@noble/post-quantum");
const roots = {
  "@noble/post-quantum": pq,
  "@noble/hashes": join(pq, "node_modules/@noble/hashes"),
  "@noble/curves": join(pq, "node_modules/@noble/curves"),
};
const outRoot = join(here, "vendor");
const outName = { "@noble/post-quantum": "noble-post-quantum", "@noble/hashes": "noble-hashes", "@noble/curves": "noble-curves" };
const entries = [
  ["@noble/post-quantum", "ml-kem.js"],
  ["@noble/hashes", "hmac.js"],
  ["@noble/hashes", "hkdf.js"],
  ["@noble/hashes", "sha2.js"],
  ["@noble/hashes", "sha3.js"],
  ["@noble/curves", "secp256k1.js"],
];

const seen = new Map(); // key "pkg/file" -> {pkg,file}
const queue = entries.map(([pkg, file]) => ({ pkg, file }));
const re = /(from\s*|import\s*\(\s*|import\s+)(["'])([^"']+)\2/g;
const target = (pkg, file) => join(outRoot, outName[pkg], file);

function resolveSpec(spec, from) {
  if (spec.startsWith(".")) return { pkg: from.pkg, file: join(dirname(from.file), spec) };
  for (const pkg of Object.keys(roots)) {
    if (spec.startsWith(pkg + "/")) return { pkg, file: spec.slice(pkg.length + 1) };
  }
  throw new Error(`unresolved specifier ${spec} in ${from.pkg}/${from.file}`);
}

rmSync(outRoot, { recursive: true, force: true });
while (queue.length) {
  const cur = queue.pop();
  const key = `${cur.pkg}/${cur.file}`;
  if (seen.has(key)) continue;
  seen.set(key, cur);
  const src = readFileSync(join(roots[cur.pkg], cur.file), "utf8");
  const out = src.replace(re, (m, pre, q, spec) => {
    const dep = resolveSpec(spec, cur);
    queue.push(dep);
    let rel = relative(dirname(target(cur.pkg, cur.file)), target(dep.pkg, dep.file));
    if (!rel.startsWith(".")) rel = "./" + rel;
    return `${pre}${q}${rel}${q}`;
  });
  mkdirSync(dirname(target(cur.pkg, cur.file)), { recursive: true });
  writeFileSync(target(cur.pkg, cur.file), out);
}
for (const pkg of Object.keys(roots)) {
  const lic = join(roots[pkg], "LICENSE");
  if (existsSync(lic)) writeFileSync(join(outRoot, outName[pkg], "LICENSE"), readFileSync(lic));
  const pj = JSON.parse(readFileSync(join(roots[pkg], "package.json"), "utf8"));
  writeFileSync(join(outRoot, outName[pkg], "VERSION"), `${pj.name}@${pj.version}\n`);
}
writeFileSync(join(outRoot, "package.json"), '{"type":"module","private":true}\n');
console.log(`vendored ${seen.size} files`);
