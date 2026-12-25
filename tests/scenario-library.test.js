const test = require("node:test");
const assert = require("node:assert/strict");

const values = new Map();
global.localStorage = {
  getItem(key) { return values.has(key) ? values.get(key) : null; },
  setItem(key, value) { values.set(key, String(value)); },
  removeItem(key) { values.delete(key); }
};
const roles = require("../role-library.js");
const scenarios = require("../scenario-library.js");
require("../scenario-engine.js");
require("../persistence.js");

async function createRole(name, team) {
  const role = {
    id: roles.createId(), name, englishName: "", team,
    shortDescription: name + " role",
    description: name + " description for a custom scenario.",
    winCondition: "The scenario winner condition is satisfied.",
    activationCondition: "", targetRule: "", limitations: "",
    effectDuration: "", nightOrder: 20,
    abilities: [{ id: "protect", uses: 1, execution: "manual" }],
    active: true
  };
  const result = await roles.save(role);
  assert.equal(result.ok, true);
  return result.role;
}
function makeState(scenarioSnapshot, playerRoles) {
  return {
    scenario: "custom",
    scenarioSnapshot,
    players: playerRoles.map((role, index) => ({
      id: "p" + (index + 1), name: "Player " + (index + 1), seat: index + 1,
      role: { ...role }, alive: true, vote: null, abilityUses: {}
    })),
    phase: "reveal", revealIndex: 0, round: 1, log: [], winner: null
  };
}

test("custom scenario validates a fixed five-player composition and builds exact deck", async () => {
  const town = await createRole("شهروند روشن", "town");
  const mafia = await createRole("عضو سایه", "mafia");
  const saved = scenarios.save({
    name: "آزمایشی ثابت", description: "یک سناریوی سفارشی برای پنج بازیکن.",
    minPlayers: 5, maxPlayers: 5, recommendedPlayers: 5,
    winnerRule: "mafia_parity",
    roleSlots: [{ roleId: town.id, count: 3 }, { roleId: mafia.id, count: 2 }],
    fillerRoleId: ""
  });
  assert.equal(saved.ok, true);
  const deck = scenarios.buildDeck(saved.scenario.id, 5);
  assert.equal(deck.length, 5);
  assert.equal(deck.filter(role => role.team === "town").length, 3);
  assert.equal(deck.filter(role => role.team === "mafia").length, 2);
});

test("filler role supports player-count scaling without changing fixed role slots", async () => {
  const town = await createRole("شهروند پایه", "town");
  const mafia = await createRole("مافیای پایه", "mafia");
  const saved = scenarios.save({
    name: "سناریوی مقیاس‌پذیر", description: "برای تعدادهای مختلف بازیکن تنظیم شده است.",
    minPlayers: 5, maxPlayers: 20, recommendedPlayers: 10,
    winnerRule: "mafia_parity",
    roleSlots: [{ roleId: mafia.id, count: 2 }, { roleId: town.id, count: 2 }],
    fillerRoleId: town.id
  });
  assert.equal(saved.ok, true);
  assert.equal(scenarios.buildDeck(saved.scenario.id, 5).length, 5);
  assert.equal(scenarios.buildDeck(saved.scenario.id, 20).length, 20);
  assert.equal(scenarios.buildDeck(saved.scenario.id, 4), null);
  assert.equal(scenarios.buildDeck(saved.scenario.id, 21), null);
});

test("scenario role definitions are snapshots and do not mutate after role edits", async () => {
  const town = await createRole("شهروند پیشین", "town");
  const mafia = await createRole("مافیای پیشین", "mafia");
  const saved = scenarios.save({
    name: "سناریوی ثابت‌شده", description: "تعریف نقش‌ها در زمان ساخت ذخیره می‌شود.",
    minPlayers: 5, maxPlayers: 5, recommendedPlayers: 5,
    winnerRule: "mafia_parity",
    roleSlots: [{ roleId: town.id, count: 3 }, { roleId: mafia.id, count: 2 }],
    fillerRoleId: ""
  });
  const edited = await roles.save({ ...town, name: "شهروند جدید" });
  assert.equal(edited.ok, true);
  const deck = scenarios.buildDeck(saved.scenario.id, 5);
  assert.equal(deck.find(role => role.id === town.id).name, "شهروند پیشین");
});

test("scenario validation rejects variable size without a filler role", async () => {
  const town = await createRole("شهروند تک", "town");
  const mafia = await createRole("مافیای تک", "mafia");
  const result = scenarios.save({
    name: "ترکیب ناقص", description: "قصد دارد بیش از ظرفیت نقش ثابت داشته باشد.",
    minPlayers: 5, maxPlayers: 12, recommendedPlayers: 8,
    winnerRule: "mafia_parity",
    roleSlots: [{ roleId: town.id, count: 3 }, { roleId: mafia.id, count: 2 }],
    fillerRoleId: ""
  });
  assert.equal(result.ok, false);
  assert.match(result.error, /نقش تکمیل‌کننده/);
});

test("mafia parity is not offered for three-faction scenarios", async () => {
  const town = await createRole("شهروند مستقل‌ساز", "town");
  const mafia = await createRole("مافیای مستقل‌ساز", "mafia");
  const independent = await createRole("مستقل مستقل‌ساز", "independent");
  const result = scenarios.save({
    name: "سه‌تیمی", description: "سناریویی با سه تیم مجزا.",
    minPlayers: 5, maxPlayers: 5, recommendedPlayers: 5,
    winnerRule: "mafia_parity",
    roleSlots: [{ roleId: town.id, count: 2 }, { roleId: mafia.id, count: 2 }, { roleId: independent.id, count: 1 }],
    fillerRoleId: ""
  });
  assert.equal(result.ok, false);
  assert.match(result.error, /دستی/);
});

test("manual winner rule supports an independent faction", async () => {
  const town = await createRole("شهروند سه‌تیمی", "town");
  const mafia = await createRole("مافیای سه‌تیمی", "mafia");
  const independent = await createRole("مستقل سه‌تیمی", "independent");
  const saved = scenarios.save({
    name: "سه‌تیمی دستی", description: "نتیجه بر اساس تصمیم گرداننده تعیین می‌شود.",
    minPlayers: 5, maxPlayers: 5, recommendedPlayers: 5,
    winnerRule: "manual",
    roleSlots: [{ roleId: town.id, count: 2 }, { roleId: mafia.id, count: 2 }, { roleId: independent.id, count: 1 }],
    fillerRoleId: ""
  });
  assert.equal(saved.ok, true);
  assert.deepEqual(saved.scenario.factions.slice().sort(), ["independent", "mafia", "town"]);
  assert.equal(scenarios.buildDeck(saved.scenario.id, 5).length, 5);
});

test("custom scenario snapshot is accepted by the game engine and persistence validator", async () => {
  const town = await createRole("شهروند Snapshot", "town");
  const mafia = await createRole("مافیای Snapshot", "mafia");
  const saved = scenarios.save({
    name: "Snapshot Test", description: "Check custom snapshot persistence and validation.",
    minPlayers: 5, maxPlayers: 5, recommendedPlayers: 5,
    winnerRule: "mafia_parity",
    roleSlots: [{ roleId: town.id, count: 3 }, { roleId: mafia.id, count: 2 }],
    fillerRoleId: ""
  });
  const deck = scenarios.buildDeck(saved.scenario.id, 5);
  const state = makeState(saved.scenario, deck);
  assert.deepEqual(global.MiniMafiaEngine.validateGameState(state), { ok: true });
  assert.deepEqual(global.MiniMafiaPersistence.validateGame(state), { ok: true });
});

test("custom scenario engine refuses roles outside the immutable scenario snapshot", async () => {
  const town = await createRole("شهروند مجاز", "town");
  const mafia = await createRole("مافیای مجاز", "mafia");
  const outsider = await createRole("شهروند خارج", "town");
  const saved = scenarios.save({
    name: "Role Guard", description: "Reject any role not declared by the scenario snapshot.",
    minPlayers: 5, maxPlayers: 5, recommendedPlayers: 5,
    winnerRule: "mafia_parity",
    roleSlots: [{ roleId: town.id, count: 3 }, { roleId: mafia.id, count: 2 }],
    fillerRoleId: ""
  });
  const state = makeState(saved.scenario, scenarios.buildDeck(saved.scenario.id, 5));
  state.players[0].role = { ...outsider };
  assert.equal(global.MiniMafiaEngine.validateGameState(state).ok, false);
  assert.equal(global.MiniMafiaPersistence.validateGame(state).ok, false);
});

test("custom night can advance only with an explicitly recorded manual result", async () => {
  const town = await createRole("شهروند شب", "town");
  const mafia = await createRole("مافیای شب", "mafia");
  const saved = scenarios.save({
    name: "Night Guard", description: "Night result must be explicitly recorded by moderator.",
    minPlayers: 5, maxPlayers: 5, recommendedPlayers: 5,
    winnerRule: "mafia_parity",
    roleSlots: [{ roleId: town.id, count: 3 }, { roleId: mafia.id, count: 2 }],
    fillerRoleId: ""
  });
  const state = makeState(saved.scenario, scenarios.buildDeck(saved.scenario.id, 5));
  state.phase = "night";
  state.nightResolved = false;
  const blocked = global.MiniMafiaEngine.transitionPhase(state, "discussion");
  assert.equal(blocked.ok, false);
  state.nightResolved = true;
  const accepted = global.MiniMafiaEngine.transitionPhase(state, "discussion");
  assert.equal(accepted.ok, true);
  assert.equal(accepted.state.phase, "discussion");
});


test("custom game at its minimum player count remains valid when filler count is zero", async () => {
  const town = await createRole("شهروند حداقلی", "town");
  const extraTown = await createRole("شهروند تکمیل‌گر", "town");
  const mafia = await createRole("مافیای حداقلی", "mafia");
  const saved = scenarios.save({
    name: "Minimum with filler", description: "The optional filler role is not used at minimum size.",
    minPlayers: 5, maxPlayers: 12, recommendedPlayers: 5,
    winnerRule: "mafia_parity",
    roleSlots: [{ roleId: town.id, count: 3 }, { roleId: mafia.id, count: 2 }],
    fillerRoleId: extraTown.id
  });
  assert.equal(saved.ok, true);
  const state = makeState(saved.scenario, scenarios.buildDeck(saved.scenario.id, 5));
  assert.deepEqual(global.MiniMafiaEngine.validateGameState(state), { ok: true });
  assert.deepEqual(global.MiniMafiaPersistence.validateGame(state), { ok: true });
});

test("custom scenario validators reject incorrect role counts even when every role ID is allowed", async () => {
  const town = await createRole("شهروند تعداد", "town");
  const mafia = await createRole("مافیای تعداد", "mafia");
  const saved = scenarios.save({
    name: "Count guard", description: "The assigned deck must match the configured role counts.",
    minPlayers: 5, maxPlayers: 5, recommendedPlayers: 5,
    winnerRule: "mafia_parity",
    roleSlots: [{ roleId: town.id, count: 3 }, { roleId: mafia.id, count: 2 }],
    fillerRoleId: ""
  });
  const state = makeState(saved.scenario, scenarios.buildDeck(saved.scenario.id, 5));
  const mafiaRole = state.players.find(player => player.role.team === "mafia").role;
  state.players[0].role = { ...mafiaRole };
  assert.equal(global.MiniMafiaEngine.validateGameState(state).ok, false);
  assert.equal(global.MiniMafiaPersistence.validateGame(state).ok, false);
});


test("custom night scheduler follows role order, skips passive-only roles, and gates progression", async () => {
  let town = await createRole("شهروند منفعل", "town");
  let mafia = await createRole("مافیای شب", "mafia");
  const townSaved = await roles.save({
    ...town, nightOrder: 30,
    abilities: [{ id: "passive", uses: 0, execution: "manual" }]
  });
  const mafiaSaved = await roles.save({
    ...mafia, nightOrder: 10,
    abilities: [{ id: "investigate", uses: 1, execution: "manual" }]
  });
  town = townSaved.role;
  mafia = mafiaSaved.role;
  const saved = scenarios.save({
    name: "Night scheduler", description: "Test ordered moderator-managed role calls.",
    minPlayers: 5, maxPlayers: 5, recommendedPlayers: 5,
    winnerRule: "mafia_parity",
    roleSlots: [{ roleId: town.id, count: 3 }, { roleId: mafia.id, count: 2 }],
    fillerRoleId: ""
  });
  const deck = scenarios.buildDeck(saved.scenario.id, 5);
  const state = makeState(saved.scenario, deck);
  state.phase = "night";
  state.customNightRound = 1;
  state.customNightActions = global.MiniMafiaEngine.buildCustomNightSchedule(state.players, saved.scenario, 1);
  assert.equal(state.customNightActions.length, 1);
  assert.equal(state.customNightActions[0].roleId, mafia.id);
  assert.equal(state.customNightActions[0].status, "pending");
  assert.deepEqual(global.MiniMafiaEngine.validateGameState(state), { ok: true });
  assert.deepEqual(global.MiniMafiaPersistence.validateGame(state), { ok: true });

  const completed = global.MiniMafiaEngine.advanceCustomNightAction(state, "confirmed");
  assert.equal(completed.ok, true);
  assert.equal(completed.remaining, 0);
  assert.equal(completed.state.customNightActions[0].status, "confirmed");
  assert.equal(global.MiniMafiaEngine.advanceCustomNightAction(completed.state, "skipped").ok, false);
  assert.equal(global.MiniMafiaEngine.advanceCustomNightAction(state, "automatic").ok, false);
});

test("custom night scheduler creates a fresh ordered plan for living players on each round", async () => {
  const townBase = await createRole("شهروند نوبتی", "town");
  const mafiaBase = await createRole("مافیای نوبتی", "mafia");
  const town = (await roles.save({ ...townBase, nightOrder: 40 })).role;
  const mafia = (await roles.save({ ...mafiaBase, nightOrder: 10 })).role;
  const saved = scenarios.save({
    name: "Round scheduler", description: "Only living assigned role holders are called each round.",
    minPlayers: 5, maxPlayers: 5, recommendedPlayers: 5,
    winnerRule: "mafia_parity",
    roleSlots: [{ roleId: town.id, count: 3 }, { roleId: mafia.id, count: 2 }],
    fillerRoleId: ""
  });
  const deck = scenarios.buildDeck(saved.scenario.id, 5);
  const players = deck.map((role,index)=>({
    id:"q"+(index+1),name:"Seat "+(index+1),seat:index+1,role:{...role},alive:true
  }));
  const firstMafia = players.find(player=>player.role.id===mafia.id);
  firstMafia.alive = false;
  const schedule = global.MiniMafiaEngine.buildCustomNightSchedule(players,saved.scenario,4);
  assert.equal(schedule.length,2);
  assert.equal(schedule[0].id,mafia.id+":4");
  assert.equal(schedule[0].playerIds.length,1);
  assert.equal(schedule[1].id,town.id+":4");
});
