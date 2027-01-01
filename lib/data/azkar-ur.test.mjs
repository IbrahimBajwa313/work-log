import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { test } from "node:test";

// Node does not know the "@/" alias from tsconfig.json.
registerHooks({
  resolve: (specifier, context, next) =>
    specifier.startsWith("@/")
      ? next(new URL(`../../${specifier.slice(2)}.ts`, import.meta.url).href, context)
      : next(specifier, context),
});
const { getAdhkarUrdu } = await import("./azkar-ur.ts");
const { EVENING_ADHKAR } = await import("./evening-azkar.ts");
const { MORNING_ADHKAR } = await import("./morning-azkar.ts");
const { getAfterNamazAdhkar, IN_NAMAZ_ADHKAR } = await import("./namaz-azkar.ts");

test("every dhikr has Urdu text with the same hadith numbers as the English", () => {
  const numbers = (text) => (text.match(/\d{2,}/g) ?? []).sort();
  const afterNamaz = ["fajr", "dhuhr", "asr", "maghrib", "isha", "witr"].flatMap(getAfterNamazAdhkar);
  for (const [collection, items] of [
    ["morning", MORNING_ADHKAR],
    ["evening", EVENING_ADHKAR],
    ["after-namaz", afterNamaz],
    ["in-namaz", IN_NAMAZ_ADHKAR],
  ]) {
    for (const item of items) {
      const urdu = getAdhkarUrdu(collection, item);
      assert.ok(urdu?.title && urdu.translation, `${collection} ${item.id}`);
      assert.equal(!urdu.virtue, !item.virtue, `${collection} ${item.id}`);
      assert.deepEqual(numbers(urdu.virtue), numbers(item.virtue), `${collection} ${item.id}`);
    }
  }
});
