import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

test("Bootstrap được cài và nhập qua stylesheet", () => {
  assert.ok(existsSync(new URL("../node_modules/bootstrap/dist/css/bootstrap.min.css", import.meta.url)));
  assert.match(readFileSync(new URL("../src/style.css", import.meta.url), "utf8"), /bootstrap\/dist\/css\/bootstrap\.min\.css/);
});
