import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { loadProgress, saveProgress } from "./azkar-progress.ts";

const KEY = "azkar-progress";
let store;
beforeEach(() => {
  store = {};
  globalThis.localStorage = {
    getItem: (key) => store[key] ?? null,
    setItem: (key, value) => (store[key] = value),
  };
});

test("each azkar set keeps its own progress", () => {
  saveProgress("after-fajr", { ...loadProgress("after-fajr"), counts: { istighfar: 3 }, seconds: 9 });
  saveProgress("after-dhuhr", { ...loadProgress("after-dhuhr"), counts: { istighfar: 1 } });
  assert.deepEqual(loadProgress("after-fajr").counts, { istighfar: 3 });
  assert.equal(loadProgress("after-fajr").seconds, 9);
  assert.deepEqual(loadProgress("after-dhuhr").counts, { istighfar: 1 });
  assert.deepEqual(loadProgress("morning").counts, {});
});

test("yesterday's or broken progress starts again from zero", () => {
  store[KEY] = JSON.stringify({ date: "2000-01-01", sets: { morning: { counts: { a: 1 }, seconds: 5 } } });
  assert.deepEqual(loadProgress("morning").counts, {});
  assert.equal(loadProgress("morning").seconds, 0);
  store[KEY] = "{broken";
  assert.deepEqual(loadProgress("morning").counts, {});
});
