const test = require("node:test");
const assert = require("node:assert/strict");
require("../scenario-engine.js");

const engine = globalThis.MiniMafiaEngine;

test("Godfather 11-player deck has the documented role composition", () => {
  const deck = engine.buildDeck("godfather", 11);
  assert.equal(deck.length, 11);
  assert.equal(deck.filter(role => role.team === "mafia").length, 3);
  assert.equal(deck.filter(role => role.team === "town").length, 7);
  assert.equal(deck.filter(role => role.team === "independent").length, 1);
  assert.deepEqual(deck.filter(role => role.team === "mafia").map(role => role.id).sort(), ["godfather", "matador", "saul"]);
});

test("Godfather deck scales by adding or removing only simple citizens", () => {
  assert.equal(engine.buildDeck("godfather", 11).length, 11);
  assert.equal(engine.buildDeck("godfather", 14).length, 14);
  assert.equal(engine.buildDeck("godfather", 10), null);
  assert.equal(engine.buildDeck("godfather", 36), null);
});

test("night order places Nostradamus only on the introduction night", () => {
  const firstNight = engine.getNightOrder("godfather", 1);
  const laterNight = engine.getNightOrder("godfather", 2);
  assert.equal(firstNight[0].id, "nostradamus_intro");
  assert.equal(laterNight.some(step => step.id === "nostradamus_intro"), false);
  assert.deepEqual(laterNight.map(step => step.id), ["mafia_team", "doctor_watson", "leon", "citizen_kane", "constantine"]);
});

test("faction counting distinguishes the independent role", () => {
  const players = [
    { alive: true, role: { team: "town" } },
    { alive: true, role: { team: "mafia" } },
    { alive: true, role: { team: "independent" } },
    { alive: false, role: { team: "mafia" } }
  ];
  assert.deepEqual(engine.countFactions(players), { town: 1, mafia: 1, independent: 1, alive: 3 });
});

test("winner evaluation waits for Nostradamus alignment", () => {
  const players = [
    { alive: true, role: { team: "town" } },
    { alive: true, role: { team: "town" } },
    { alive: true, role: { team: "mafia" } },
    { alive: true, role: { team: "independent" } }
  ];
  assert.equal(engine.evaluateGodfatherWinner(players, null), null);
  assert.equal(engine.evaluateGodfatherWinner(players, "mafia"), "mafia");
  assert.equal(engine.evaluateGodfatherWinner(players, "town"), null);
});

test("town-aligned Nostradamus counts with town for parity", () => {
  const players = [
    { alive: true, role: { team: "town" } },
    { alive: true, role: { team: "mafia" } },
    { alive: true, role: { team: "independent" } }
  ];
  assert.equal(engine.evaluateGodfatherWinner(players, "town"), null);
});
