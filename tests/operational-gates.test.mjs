import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function read(relativePath) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

test("product CI carries the required check without embedding engineering-brain", () => {
  const productCi = read(".github/workflows/ci.yml");

  assert.match(productCi, /npm run verify/);
  assert.match(productCi, /^\s*pull_request:\s*$/m);
  assert.match(productCi, /^  all-green:\s*$/m);
  assert.doesNotMatch(productCi, /engineering-brain|engineering_brain/i);
  assert.doesNotMatch(productCi, /auto-merge|visibility:\s*public/i);
});

test("canonical dependency pointers exist and forbid second OS/SSOT", () => {
  const deps = read("docs/DEPENDENCIES.md");
  assert.match(deps, /fractal-decision-ecosystem/);
  assert.match(deps, /engineering-brain/);
  assert.match(deps, /第二フレームワークを発明しない|第二SSOTをこの repo に作らない/);
  assert.equal(existsSync(path.join(root, "fde_workflow.yaml")), false);
  assert.equal(existsSync(path.join(root, "operating-card.md")), false);
});

test("required readiness documents exist without inventing PUBLIC_READY", () => {
  for (const file of ["README.md", "LICENSE", "SECURITY.md", "CONTRIBUTING.md", "PREFLIGHT.md"]) {
    assert.equal(existsSync(path.join(root, file)), true, `${file} must exist`);
  }
  assert.equal(existsSync(path.join(root, "PUBLIC_READY.md")), false);
});
