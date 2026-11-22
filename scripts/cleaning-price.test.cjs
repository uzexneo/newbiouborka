const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");
const ts = require("typescript");

const file = path.resolve(__dirname, "..", "lib", "cleaning-price.ts");
const source = ts.transpileModule(fs.readFileSync(file, "utf8"), {
  compilerOptions: {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.CommonJS,
  },
}).outputText;
const moduleRef = { exports: {} };
vm.runInNewContext(source, { module: moduleRef, exports: moduleRef.exports });
const { parseCleaningAreaRate, parseCleaningArea, estimateCleaningPrice } =
  moduleRef.exports;

test("cleaning calculator accepts direct and starting prices per square metre", () => {
  const direct = parseCleaningAreaRate("25 000 сум/м²");
  assert.equal(direct?.amount, 25000);
  assert.equal(direct?.isStartingPrice, false);
  const starting = parseCleaningAreaRate("от 25 000 сум/м²");
  assert.equal(starting?.amount, 25000);
  assert.equal(starting?.isStartingPrice, true);
  assert.equal(parseCleaningAreaRate("700 000 сум"), null);
});

test("cleaning calculator has no hidden minimum order", () => {
  assert.equal(parseCleaningArea("10,5"), 10.5);
  assert.equal(estimateCleaningPrice(10, 25000), 250000);
  assert.equal(estimateCleaningPrice(60, 25000), 1500000);
  assert.equal(estimateCleaningPrice(0, 25000), null);
});
