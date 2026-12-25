const test = require("node:test");
const assert = require("node:assert/strict");
const scheduler = require("../night-scheduler.js");

function player(id, roleId, team, extra = {}) {
  return { id, name: id, alive: true, role: { id: roleId, name: roleId, team, uses: {} }, abilityUses: {}, ...extra };
}
function game(scenario, players, round = 1) {
  return { scenario, players, round, phase: "night" };
}

test("Classic plan includes only living and unblocked night roles", () => {
  const state = game("classic", [
    player("m1", "mafia", "secret"),
    player("m2", "mafia", "secret", { handcuffedUntilRound: 1 }),
    player("d", "doctor", "town"),
    player("x", "detective", "town", { alive: false }),
    player("c", "citizen", "town")
  ]);
  const plan = scheduler.buildNightPlan(state);
  assert.equal(plan.automated, true);
  assert.deepEqual(plan.steps.map(step => step.id), ["classic_mafia", "classic_doctor"]);
  assert.deepEqual(plan.steps[0].roleIds, ["m1"]);
});

test("Classic plan skips night actions for a fully blocked Mafia team", () => {
  const state = game("classic", [
    player("m1", "mafia", "secret", { handcuffedUntilRound: 1 }),
    player("d", "doctor", "town"),
    player("x", "detective", "town")
  ]);
  assert.deepEqual(scheduler.buildNightPlan(state).steps.map(step => step.id), ["classic_doctor", "classic_detective"]);
});

test("Godfather first-night schedule starts with Nostradamus", () => {
  const state = game("godfather", [
    player("n", "nostradamus", "independent", { role: { id: "nostradamus", name: "نوستراداموس", team: "independent", uses: { intro_scan: 1 } } }),
    player("g", "godfather", "mafia", { role: { id: "godfather", name: "پدرخوانده", team: "mafia", uses: { sixth_sense: 1 } } }),
    player("m", "matador", "mafia"),
    player("d", "doctor_watson", "town"),
    player("c", "citizen_kane", "town", { role: { id: "citizen_kane", name: "همشهری کین", team: "town", uses: { investigate_mafia: 1 } } }),
    player("k", "constantine", "town", { role: { id: "constantine", name: "کنستانتین", team: "town", uses: { revive: 1 } } })
  ], 1);
  const plan = scheduler.buildNightPlan(state);
  assert.deepEqual(plan.steps.map(step => step.id), [
    "nostradamus_intro", "mafia_team", "doctor_watson", "citizen_kane"
  ]);
  assert.deepEqual(plan.steps[1].cardIds, ["matador", "mafia_team"]);
  assert.equal(plan.steps[0].wakeFa.includes("سه بازیکن"), true);
});

test("Godfather schedule omits Nostradamus after the introduction night", () => {
  const state = game("godfather", [
    player("n", "nostradamus", "independent"),
    player("g", "godfather", "mafia"),
    player("d", "doctor_watson", "town")
  ], 2);
  assert.deepEqual(scheduler.buildNightPlan(state).steps.map(step => step.id), ["mafia_team", "doctor_watson"]);
});

test("Godfather skips one-use abilities already consumed", () => {
  const state = game("godfather", [
    player("g", "godfather", "mafia"),
    player("k", "citizen_kane", "town", {
      role: { id: "citizen_kane", name: "همشهری کین", team: "town", uses: { investigate_mafia: 1 } },
      abilityUses: { investigate_mafia: 1 }
    })
  ], 2);
  assert.deepEqual(scheduler.buildNightPlan(state).steps.map(step => step.id), ["mafia_team"]);
});

test("Constantine wakes only when a valid dead target exists", () => {
  const role = { id: "constantine", name: "کنستانتین", team: "town", uses: { revive: 1 } };
  const noDead = game("godfather", [player("g", "godfather", "mafia"), player("k", "constantine", "town", { role })], 2);
  assert.equal(scheduler.buildNightPlan(noDead).steps.some(step => step.id === "constantine"), false);
  const withDead = game("godfather", [
    player("g", "godfather", "mafia"),
    player("k", "constantine", "town", { role }),
    player("dead", "citizen", "town", { alive: false })
  ], 2);
  assert.equal(scheduler.buildNightPlan(withDead).steps.some(step => step.id === "constantine"), true);
});

test("Custom scenarios remain moderator-managed rather than engine-resolved", () => {
  const plan = scheduler.buildNightPlan(game("custom", [player("p", "citizen", "town")]));
  assert.equal(plan.ok, true);
  assert.equal(plan.automated, false);
  assert.equal(plan.steps.length, 0);
  assert.match(plan.reason, /دستی|خودکار/);
});

test("A session persists its ordered steps and begins at the first one", () => {
  const state = game("classic", [player("m", "mafia", "secret"), player("d", "doctor", "town")]);
  const session = scheduler.createSession(state);
  assert.equal(session.status, "running");
  assert.equal(scheduler.getActiveStep(session).id, "classic_mafia");
  assert.deepEqual(scheduler.validateSession(session, state), { ok: true });
});

test("A completed step stores submitted action data and advances exactly once", () => {
  const state = game("classic", [player("m", "mafia", "secret"), player("d", "doctor", "town")]);
  let session = scheduler.createSession(state);
  const first = scheduler.completeStep(session, "classic_mafia", { targetId: "p2" }, "confirmed", 123);
  assert.equal(first.ok, true);
  assert.equal(first.session.steps[0].status, "confirmed");
  assert.deepEqual(first.session.actions.classic_mafia, { targetId: "p2" });
  assert.equal(first.session.currentIndex, 1);
  assert.equal(scheduler.getActiveStep(first.session).id, "classic_doctor");
});

test("A skipped action is recorded and cannot be completed twice", () => {
  const state = game("classic", [player("m", "mafia", "secret"), player("d", "doctor", "town")]);
  const session = scheduler.createSession(state);
  const skipped = scheduler.completeStep(session, "classic_mafia", null, "skipped", 321);
  assert.equal(skipped.ok, true);
  assert.equal(skipped.session.steps[0].status, "skipped");
  const duplicate = scheduler.completeStep(skipped.session, "classic_mafia", null);
  assert.equal(duplicate.ok, false);
});

test("A step other than the active one cannot be advanced", () => {
  const state = game("classic", [player("m", "mafia", "secret"), player("d", "doctor", "town")]);
  const session = scheduler.createSession(state);
  assert.equal(scheduler.completeStep(session, "classic_doctor", {}).ok, false);
});

test("The final completed step moves the session into ready-to-resolve", () => {
  const state = game("classic", [player("m", "mafia", "secret")]);
  let session = scheduler.createSession(state);
  const next = scheduler.completeStep(session, "classic_mafia", { targetId: null });
  assert.equal(next.session.status, "ready_to_resolve");
  assert.equal(scheduler.getActiveStep(next.session), null);
  const resolved = scheduler.markResolved(next.session, 456);
  assert.equal(resolved.ok, true);
  assert.equal(resolved.session.status, "resolved");
});

test("An outdated session is rejected after the round changes", () => {
  const state = game("classic", [player("m", "mafia", "secret")]);
  const session = scheduler.createSession(state);
  assert.equal(scheduler.validateSession(session, { ...state, round: 2 }).ok, false);
});

test("Night flow can pause and resume without losing the active role", () => {
  const state = game("classic", [player("m", "mafia", "secret"), player("d", "doctor", "town")]);
  const session = scheduler.createSession(state);
  const paused = scheduler.pauseSession(session);
  assert.equal(paused.ok, true);
  assert.equal(paused.session.status, "paused");
  assert.equal(scheduler.getActiveStep(paused.session).id, "classic_mafia");
  assert.equal(scheduler.completeStep(paused.session, "classic_mafia", {}).ok, false);
  const resumed = scheduler.resumeSession(paused.session);
  assert.equal(resumed.ok, true);
  assert.equal(resumed.session.status, "running");
  assert.equal(scheduler.getActiveStep(resumed.session).id, "classic_mafia");
});

test("Night flow cannot be paused twice or resumed while running", () => {
  const session = scheduler.createSession(game("classic", [player("m", "mafia", "secret")]));
  const paused = scheduler.pauseSession(session);
  assert.equal(paused.ok, true);
  assert.equal(scheduler.pauseSession(paused.session).ok, false);
  assert.equal(scheduler.resumeSession(session).ok, false);
});

const memoryStorage = new Map();
global.localStorage = {
  getItem(key) { return memoryStorage.has(key) ? memoryStorage.get(key) : null; },
  setItem(key, value) { memoryStorage.set(key, String(value)); },
  removeItem(key) { memoryStorage.delete(key); }
};
require("../persistence.js");
const persistence = global.MiniMafiaPersistence;

test("paused night flow survives validated atomic persistence", () => {
  const state = game("classic", [
    player("m", "mafia", "secret"),
    player("d", "doctor", "town"),
    player("x", "detective", "town"),
    player("c1", "citizen", "town"),
    player("c2", "citizen", "town")
  ]);
  state.log = [];
  state.players.forEach((item, index) => { item.seat = index + 1; });
  let session = scheduler.createSession(state);
  const completed = scheduler.completeStep(session, "classic_mafia", { classicMafiaTarget: "c1" });
  assert.equal(completed.ok, true);
  const paused = scheduler.pauseSession(completed.session);
  assert.equal(paused.ok, true);
  state.nightFlow = paused.session;
  assert.deepEqual(persistence.validateGame(state), { ok: true });
  const result = persistence.save({ game: state, undoStack: [] });
  assert.equal(result.ok, true);
  const loaded = persistence.load();
  assert.equal(loaded.payload.game.nightFlow.status, "paused");
  assert.equal(loaded.payload.game.nightFlow.currentIndex, 1);
  assert.deepEqual(loaded.payload.game.nightFlow.actions.classic_mafia, { classicMafiaTarget: "c1" });
});

test("night flow persistence rejects a stale round snapshot", () => {
  const state = game("classic", [
    player("m", "mafia", "secret"),
    player("d", "doctor", "town"),
    player("x", "detective", "town"),
    player("c1", "citizen", "town"),
    player("c2", "citizen", "town")
  ]);
  state.log = [];
  state.players.forEach((item, index) => { item.seat = index + 1; });
  state.nightFlow = scheduler.createSession(state);
  const nextRound = { ...state, round: 2 };
  assert.equal(persistence.validateGame(nextRound).ok, false);
});


test("per-role timer starts, pauses, resumes and reports expiration deterministically", () => {
  const state = game("classic", [player("m", "mafia", "secret"), player("d", "doctor", "town")]);
  let session = scheduler.createSession(state);
  const started = scheduler.startTimer(session, 45, 1000);
  assert.equal(started.ok, true);
  session = started.session;
  assert.equal(scheduler.getTimerState(session, 11000).remainingMs, 35000);

  const paused = scheduler.pauseTimer(session, 11000);
  assert.equal(paused.ok, true);
  session = paused.session;
  assert.equal(session.timer.status, "paused");
  assert.equal(scheduler.getTimerState(session, 50000).remainingMs, 35000);

  const resumed = scheduler.resumeTimer(session, 50000);
  assert.equal(resumed.ok, true);
  session = resumed.session;
  assert.equal(scheduler.getTimerState(session, 85000).remainingMs, 0);
  assert.equal(scheduler.getTimerState(session, 85000).expired, true);
});

test("per-role timer is bound to the active role and clears when the role completes", () => {
  const state = game("classic", [player("m", "mafia", "secret"), player("d", "doctor", "town")]);
  let session = scheduler.createSession(state);
  const started = scheduler.startTimer(session, 30, 100);
  assert.equal(started.ok, true);
  const completed = scheduler.completeStep(started.session, "classic_mafia", { targetId: "p2" }, "confirmed", 500);
  assert.equal(completed.ok, true);
  assert.equal(completed.session.timer, null);
  assert.equal(scheduler.getActiveStep(completed.session).id, "classic_doctor");
  assert.equal(scheduler.startTimer(completed.session, 4, 500).ok, false);
});

test("per-role timer rejects invalid duration and cannot resume for another active role", () => {
  const state = game("classic", [player("m", "mafia", "secret"), player("d", "doctor", "town")]);
  let session = scheduler.createSession(state);
  assert.equal(scheduler.startTimer(session, 901, 0).ok, false);
  const started = scheduler.startTimer(session, 60, 0);
  const completed = scheduler.completeStep(started.session, "classic_mafia", {}, "confirmed", 1);
  assert.equal(completed.ok, true);
  assert.equal(scheduler.resumeTimer(completed.session, 2).ok, false);
});


test("Zodiac guided night plan calls living active roles in scenario order", () => {
  const state = game("zodiac", [
    player("mafia", "al_capone", "mafia"),
    player("z", "zodiac", "independent"),
    player("d", "doctor", "town"),
    player("det", "detective", "town", {
      role: { id: "detective", name: "detective", team: "town", uses: { investigate: 1 } },
      abilityUses: { investigate: 1 }
    }),
    player("o", "ocean", "town", {
      role: { id: "ocean", name: "ocean", team: "town", uses: { form_alliance: 2 } }
    }),
    player("dead", "doctor", "town", { alive: false }),
    player("blocked", "magician", "mafia", { handcuffedUntilRound: 1 })
  ]);
  const plan = scheduler.buildNightPlan(state);
  assert.equal(plan.ok, true);
  assert.equal(plan.automated, true);
  assert.deepEqual(plan.steps.map(step => step.id), [
    "zodiac_mafia_team", "zodiac_independent", "zodiac_doctor", "zodiac_ocean"
  ]);
  assert.deepEqual(plan.steps[0].roleIds, ["mafia"]);
});


test("Godfather night plan includes living Professional Leon after Doctor Watson", () => {
  const state = {
    scenario: "godfather", round: 2,
    players: [
      { id: "g", alive: true, role: { id: "godfather", uses: {} }, abilityUses: {} },
      { id: "d", alive: true, role: { id: "doctor_watson", uses: {} }, abilityUses: {} },
      { id: "l", alive: true, role: { id: "leon", uses: { leon_shot: 2 } }, abilityUses: {} },
      { id: "k", alive: true, role: { id: "citizen_kane", uses: {} }, abilityUses: {} }
    ]
  };
  const plan = scheduler.buildNightPlan(state);
  assert.equal(plan.ok, true);
  const ids = plan.steps.map(step => step.id);
  assert.ok(ids.indexOf("leon") > ids.indexOf("doctor_watson"));
  assert.ok(ids.indexOf("leon") < ids.indexOf("citizen_kane"));
  assert.deepEqual(plan.steps.find(step => step.id === "leon").roleIds, ["l"]);
});
