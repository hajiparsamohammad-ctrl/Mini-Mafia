const test = require("node:test");
const assert = require("node:assert/strict");

const store = new Map();
global.localStorage = {
  getItem(key) { return store.has(key) ? store.get(key) : null; },
  setItem(key, value) { store.set(key, String(value)); },
  removeItem(key) { store.delete(key); }
};
require("../persistence.js");
const persistence = global.MiniMafiaPersistence;

function sampleGame(round = 1) {
  return {
    scenario: "classic", phase: "discussion", round, revealIndex: 0,
    winner: null, log: [{ round, phase: "discussion", message: "Day started" }],
    players: Array.from({ length: 5 }, (_, i) => ({
      id: "p" + (i + 1), name: "Player " + (i + 1), seat: i + 1,
      role: { name: i < 2 ? "Mafia" : "Citizen", team: i < 2 ? "secret" : "town" },
      alive: true, vote: null, abilityUses: {}
    }))
  };
}

test("atomic save round-trips the game, undo history, and timer", () => {
  const payload = {
    game: sampleGame(),
    undoStack: [JSON.stringify(sampleGame())],
    timer: { remainingMs: 125000, running: false, deadlineAt: null }
  };
  assert.equal(persistence.save(payload).ok, true);
  const loaded = persistence.load();
  assert.equal(loaded.payload.game.players.length, 5);
  assert.equal(loaded.payload.undoStack.length, 1);
  assert.equal(loaded.payload.timer.remainingMs, 125000);
});

test("a newer corrupt slot falls back to the last valid slot", () => {
  const first = persistence.save({ game: sampleGame(1), undoStack: [], timer: { remainingMs: 300000, running: false, deadlineAt: null } });
  assert.equal(first.ok, true);
  const second = persistence.save({ game: sampleGame(2), undoStack: [], timer: { remainingMs: 240000, running: false, deadlineAt: null } });
  assert.equal(second.ok, true);
  store.set(second.slot, "{broken");
  assert.equal(persistence.load().payload.game.round, 1);
});

test("invalid player and timer data are rejected", () => {
  const badGame = sampleGame();
  badGame.players[1].seat = badGame.players[0].seat;
  assert.equal(persistence.validateGame(badGame).ok, false);
  assert.equal(persistence.save({
    game: sampleGame(), undoStack: [],
    timer: { remainingMs: -1, running: false, deadlineAt: null }
  }).ok, false);
});

test("Godfather handshake outcome is validated and survives an atomic save/restore", () => {
  const game = sampleGame();
  game.scenario = "godfather";
  game.phase = "finished";
  game.winner = "Mafia";
  game.players = Array.from({ length: 11 }, (_, i) => ({
    id: "p" + (i + 1), name: "Player " + (i + 1), seat: i + 1,
    role: {
      id: i === 0 ? "citizen" : i === 1 ? "godfather" : i === 2 ? "nostradamus" : "citizen",
      name: "Role " + (i + 1),
      team: i === 0 ? "town" : i === 1 ? "mafia" : i === 2 ? "independent" : "town"
    },
    alive: i < 3, vote: null, abilityUses: {}
  }));
  game.godfatherHandshakePair = "mafia_nostradamus";
  game.godfatherEndgameOutcome = {
    winner: "mafia", nostradamusWins: true, handshakePair: "mafia_nostradamus"
  };
  assert.equal(persistence.validateGame(game).ok, true);
  assert.equal(persistence.save({
    game, undoStack: [], timer: { remainingMs: 0, running: false, deadlineAt: null }
  }).ok, true);
  const loaded = persistence.load();
  assert.equal(loaded.payload.game.godfatherHandshakePair, "mafia_nostradamus");
  assert.deepEqual(loaded.payload.game.godfatherEndgameOutcome, game.godfatherEndgameOutcome);
  const invalid = { ...game, godfatherHandshakePair: "unknown" };
  assert.equal(persistence.validateGame(invalid).ok, false);
});

test("clear removes both generations of the save slots", () => {
  persistence.save({ game: sampleGame(), undoStack: [], timer: { remainingMs: 300000, running: false, deadlineAt: null } });
  assert.equal(persistence.clear(), true);
  assert.equal(persistence.load(), null);
});

test("last-move phase can be saved and restored without losing the pending player or deck", () => {
  const game = {
    scenario: "godfather", phase: "last_move", round: 2, revealIndex: 0,
    winner: null, pendingLastMovePlayerId: "p1", lastMoveCardId: null,
    lastMoveResolved: false, lastMoveDeckRemaining: ["handcuff", "face_change"],
    log: [{ round: 2, phase: "last_move", message: "Last move pending" }],
    players: Array.from({ length: 11 }, (_, i) => ({
      id: "p" + (i + 1), name: "Player " + (i + 1), seat: i + 1,
      role: { name: i === 0 ? "Citizen" : "Role " + i, team: i < 2 ? "mafia" : "town" },
      alive: i !== 0, vote: null, abilityUses: {}
    }))
  };
  const payload = {
    game, undoStack: [],
    timer: { remainingMs: 180000, running: false, deadlineAt: null }
  };
  assert.equal(persistence.validatePayload(payload).ok, true);
  assert.equal(persistence.save(payload).ok, true);
  const loaded = persistence.load();
  assert.equal(loaded.payload.game.phase, "last_move");
  assert.equal(loaded.payload.game.pendingLastMovePlayerId, "p1");
  assert.deepEqual(loaded.payload.game.lastMoveDeckRemaining, ["handcuff", "face_change"]);
});


test("speaking order and skipped-player state survive recovery validation", () => {
  const game = sampleGame(2);
  game.speakerOrder = ["p1","p2","p3","p4","p5"];
  game.speakerOrderRound = 2;
  game.speakerIndex = 2;
  game.speakerSkippedIds = ["p2"];
  const payload = {
    game, undoStack: [],
    timer: { remainingMs: 90000, running: false, deadlineAt: null }
  };
  assert.equal(persistence.validatePayload(payload).ok, true);
  assert.equal(persistence.save(payload).ok, true);
  assert.deepEqual(persistence.load().payload.game.speakerSkippedIds, ["p2"]);
  const invalid = sampleGame(2);
  invalid.speakerOrder = ["not-a-player"];
  invalid.speakerOrderRound = 2;
  invalid.speakerIndex = -1;
  assert.equal(persistence.validateGame(invalid).ok, false);
});


test("speaker timer duration is saved and only supported presets are accepted", () => {
  const game = sampleGame(2);
  game.speakerDurationSeconds = 90;
  const payload = {
    game, undoStack: [],
    timer: { remainingMs: 90000, running: false, deadlineAt: null }
  };
  assert.equal(persistence.save(payload).ok, true);
  assert.equal(persistence.load().payload.game.speakerDurationSeconds, 90);
  const invalid = sampleGame(2);
  invalid.speakerDurationSeconds = 75;
  assert.equal(persistence.validateGame(invalid).ok, false);
});

test("pending Citizen Kane exit is validated before a save can be recovered", () => {
  const makeGodfatherGame=()=>{
    const game=sampleGame(2);
    game.scenario="godfather";
    while(game.players.length<11){
      const i=game.players.length;
      game.players.push({
        id:"p"+(i+1),name:"Player "+(i+1),seat:i+1,
        role:{id:"citizen",name:"Citizen",team:"town"},
        alive:true,vote:null,abilityUses:{}
      });
    }
    game.players[0].role={id:"citizen_kane",name:"Citizen Kane",team:"town"};
    game.players[1].role={id:"godfather",name:"Godfather",team:"mafia"};
    return game;
  };
  const game=makeGodfatherGame();
  game.kanePendingElimination={playerId:"p1",targetId:"p2",afterRound:2};
  assert.equal(persistence.validateGame(game).ok,true);
  const invalid=makeGodfatherGame();
  invalid.kanePendingElimination={playerId:"p1",targetId:"missing",afterRound:2};
  assert.equal(persistence.validateGame(invalid).ok,false);
});
