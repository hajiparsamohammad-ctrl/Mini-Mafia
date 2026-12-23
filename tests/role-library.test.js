const test = require("node:test");
const assert = require("node:assert/strict");

const values = new Map();
global.localStorage = {
  getItem(key) { return values.has(key) ? values.get(key) : null; },
  setItem(key, value) { values.set(key, String(value)); },
  removeItem(key) { values.delete(key); }
};
const library = require("../role-library.js");

function makeRole(overrides = {}) {
  return {
    id: library.createId(),
    name: "نگهبان شب",
    englishName: "Night Guard",
    team: "town",
    shortDescription: "از یک بازیکن محافظت می‌کند.",
    description: "این شخصیت طبق تصمیم گرداننده از یک بازیکن در مرحلهٔ مشخص محافظت می‌کند.",
    winCondition: "شرط پیروزی تیم شهروندان برقرار شود.",
    activationCondition: "در مرحلهٔ شب و پس از فراخوان گرداننده.",
    targetRule: "یک بازیکن زنده، مطابق قوانین سناریو.",
    limitations: "در هر دور فقط یک بار.",
    effectDuration: "تا پایان مرحلهٔ جاری",
    nightOrder: 20,
    abilities: [{ id: "protect", uses: 1, execution: "manual" }],
    active: true,
    ...overrides
  };
}

test("role schema accepts a complete custom role", () => {
  assert.deepEqual(library.validate(makeRole()), { ok: true });
});

test("role validation rejects missing win condition, invalid team, and unknown ability", () => {
  assert.equal(library.validate(makeRole({ winCondition: "" })).ok, false);
  assert.equal(library.validate(makeRole({ team: "unknown" })).ok, false);
  assert.equal(library.validate(makeRole({ abilities: [{ id: "run-code", uses: 1, execution: "manual" }] })).ok, false);
});

test("custom abilities cannot claim automatic execution", () => {
  const role = makeRole({ abilities: [{ id: "protect", uses: 1, execution: "automatic" }] });
  const result = library.validate(role);
  assert.equal(result.ok, false);
  assert.match(result.error, /مدیریت دستی/);
});

test("create, update, activate and deactivate a role in persistent metadata", async () => {
  const role = makeRole();
  const created = await library.save(role);
  assert.equal(created.ok, true);
  assert.equal(library.get(role.id).name, "نگهبان شب");

  const updated = await library.save({ ...created.role, name: "نگهبان سپیده", active: false });
  assert.equal(updated.ok, true);
  assert.equal(library.get(role.id).name, "نگهبان سپیده");
  assert.equal(library.get(role.id).active, false);
  assert.equal(library.list().filter(item => item.id === role.id).length, 1);
});

test("role images are stored separately and can be retrieved and removed", async () => {
  const role = makeRole();
  const blob = new Blob(["image-data"], { type: "image/png" });
  assert.equal((await library.save(role, blob)).ok, true);
  assert.equal(library.get(role.id).hasImage, true);
  const loaded = await library.getImage(role.id);
  assert.equal(loaded.type, "image/png");
  assert.equal(await loaded.text(), "image-data");

  const removed = await library.save({ ...library.get(role.id), name: "نگهبان تازه" }, null, { removeImage: true });
  assert.equal(removed.ok, true);
  assert.equal(library.get(role.id).hasImage, false);
  assert.equal(await library.getImage(role.id), null);
});

test("invalid image format and oversized image are rejected", () => {
  assert.equal(library.validateImage(new Blob(["x"], { type: "image/gif" })).ok, false);
  const large = { size: library.MAX_IMAGE_BYTES + 1, type: "image/png" };
  assert.equal(library.validateImage(large).ok, false);
});

test("deleting a role removes its metadata and image", async () => {
  const role = makeRole();
  await library.save(role, new Blob(["avatar"], { type: "image/webp" }));
  const result = await library.remove(role.id);
  assert.equal(result.ok, true);
  assert.equal(library.get(role.id), null);
  assert.equal(await library.getImage(role.id), null);
  assert.equal((await library.remove(role.id)).ok, false);
});
