const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");
const ts = require("typescript");

// Pure synthetic anti-spam checks. No site, database or Ads request is made.
const file = path.resolve(__dirname, "..", "lib", "lead-guard.ts");
const source = ts.transpileModule(fs.readFileSync(file, "utf8"), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
}).outputText;
const moduleRef = { exports: {} };
vm.runInNewContext(source, { module: moduleRef, exports: moduleRef.exports });
const { isAutomatedLead, MIN_LEAD_FORM_FILL_MS } = moduleRef.exports;

test("lead guard allows normal and legacy form submissions", () => {
  const now = 10_000;
  assert.equal(isAutomatedLead({}, now), false);
  assert.equal(
    isAutomatedLead({ website: "", formStartedAt: now - MIN_LEAD_FORM_FILL_MS }, now),
    false
  );
});

test("lead guard ignores filled honeypots and implausibly fast submissions", () => {
  const now = 10_000;
  assert.equal(isAutomatedLead({ website: "bot.example", formStartedAt: 0 }, now), true);
  assert.equal(isAutomatedLead({ formStartedAt: now - 1 }, now), true);
  assert.equal(isAutomatedLead({ formStartedAt: now + 1 }, now), true);
});
