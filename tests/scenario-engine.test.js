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
  assert.equal(engine.buildDeck("godfather", 59).length, 59);
  assert.equal(engine.buildDeck("godfather", 60), null);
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

test("Nostradamus counts as Town for parity even before alignment is selected", () => {
  const players = [
    { alive: true, role: { team: "town" } },
    { alive: true, role: { team: "town" } },
    { alive: true, role: { team: "mafia" } },
    { alive: true, role: { team: "mafia" } },
    { alive: true, role: { team: "independent" } }
  ];
  assert.equal(engine.evaluateGodfatherWinner(players, null), null);
  assert.equal(engine.evaluateGodfatherWinner(players, "mafia"), null);
  assert.equal(engine.evaluateGodfatherWinner(players, "town"), null);
});

test("Mafia wins only when its count reaches Town plus living Nostradamus", () => {
  const belowParity = [
    { alive: true, role: { team: "town" } },
    { alive: true, role: { team: "town" } },
    { alive: true, role: { team: "mafia" } },
    { alive: true, role: { team: "mafia" } },
    { alive: true, role: { team: "independent" } }
  ];
  const atParity = [
    { alive: true, role: { team: "town" } },
    { alive: true, role: { team: "town" } },
    { alive: true, role: { team: "mafia" } },
    { alive: true, role: { team: "mafia" } },
    { alive: true, role: { team: "mafia" } },
    { alive: true, role: { team: "independent" } }
  ];
  assert.equal(engine.evaluateGodfatherWinner(belowParity, "town"), null);
  assert.equal(engine.evaluateGodfatherWinner(atParity, "mafia"), "mafia");
});


test("night resolution applies protection before a standard team elimination", () => {
  const players = [
    { id: "g", alive: true, role: { id: "godfather", team: "mafia" }, abilityUses: {} },
    { id: "d", alive: true, role: { id: "doctor_watson", team: "town" }, abilityUses: {} },
    { id: "c", alive: true, role: { id: "citizen", team: "town" }, abilityUses: {} }
  ];
  const result = engine.resolveGodfatherNight(players, {
    doctorTargetId: "c",
    mafiaChoice: { mode: "eliminate", targetId: "c" }
  });
  assert.equal(result.players.find(p => p.id === "c").alive, true);
  assert.ok(result.events.some(e => e.type === "saved" && e.targetId === "c"));
});

test("Matador cannot repeat the previous target", () => {
  const players = [
    { id: "m", alive: true, role: { id: "matador", team: "mafia" } },
    { id: "d", alive: true, role: { id: "doctor_watson", team: "town" } }
  ];
  const result = engine.resolveGodfatherNight(players, { matadorTargetId: "d" }, { previousMatadorTargetId: "d" });
  assert.deepEqual(result.blockedIds, []);
  assert.ok(result.events.some(e => e.type === "invalid"));
});

test("Nostradamus intro report counts the selected mafia roles", () => {
  const players = [
    { id: "n", alive: true, role: { id: "nostradamus", team: "independent", uses: { intro_scan: 1 } }, abilityUses: {} },
    { id: "g", alive: true, role: { id: "godfather", team: "mafia" } },
    { id: "s", alive: true, role: { id: "saul", team: "mafia" } },
    { id: "c", alive: true, role: { id: "citizen", team: "town" } }
  ];
  const result = engine.resolveGodfatherNight(players, { nostradamusScanIds: ["g", "s", "c"] }, { round: 1 });
  assert.equal(result.reports.nostradamus.mafiaCount, 1);
});

test("Saul recruitment is limited to a simple citizen after a mafia exit", () => {
  const players = [
    { id: "s", alive: true, role: { id: "saul", team: "mafia" }, abilityUses: {} },
    { id: "c", alive: true, role: { id: "citizen", team: "town" } }
  ];
  const denied = engine.resolveGodfatherNight(players, { mafiaChoice: { mode: "recruit", targetId: "c" } }, { mafiaPreviouslyEliminated: false });
  assert.equal(denied.players.find(p => p.id === "c").role.team, "town");
  const accepted = engine.resolveGodfatherNight(players, { mafiaChoice: { mode: "recruit", targetId: "c" } }, { mafiaPreviouslyEliminated: true });
  assert.equal(accepted.players.find(p => p.id === "c").role.team, "mafia");
});


test("Nostradamus counts as Town for parity regardless of the chosen side", () => {
  const players = [
    { alive: true, role: { id: "citizen", team: "town" } },
    { alive: true, role: { id: "godfather", team: "mafia" } },
    { alive: true, role: { id: "nostradamus", team: "independent" } }
  ];
  assert.equal(engine.evaluateGodfatherWinner(players, "mafia"), null);
  assert.equal(engine.evaluateGodfatherWinner(players, "town"), null);
});

test("Nostradamus is counted as town in intro information", () => {
  const players = [
    { id: "n", alive: true, role: { id: "nostradamus", team: "independent", uses: { intro_scan: 1 } }, abilityUses: {} },
    { id: "g", alive: true, role: { id: "godfather", team: "mafia" } },
    { id: "s", alive: true, role: { id: "saul", team: "mafia" } },
    { id: "c", alive: true, role: { id: "citizen", team: "town" } }
  ];
  const result = engine.resolveGodfatherNight(players, { nostradamusScanIds: ["g", "s", "c"] }, { round: 1 });
  assert.equal(result.reports.nostradamus.mafiaCount, 1);
});

test("Sixth Sense slaying cannot be undone by Constantine", () => {
  const players = [
    { id: "g", alive: true, role: { id: "godfather", team: "mafia", uses: { sixth_sense: 1 } }, abilityUses: {} },
    { id: "c", alive: true, role: { id: "constantine", team: "town", uses: { revive: 1 } }, abilityUses: {} },
    { id: "t", alive: true, role: { id: "citizen", team: "town" } }
  ];
  const slain = engine.resolveGodfatherNight(players, { mafiaChoice: { mode: "sixth_sense", targetId: "t", guessedRoleId: "citizen" } });
  assert.equal(slain.players.find(p => p.id === "t").slashed, true);
  const revived = engine.resolveGodfatherNight(slain.players, { constantineTargetId: "t" }, { round: 2 });
  assert.equal(revived.players.find(p => p.id === "t").alive, false);
});


test("Saul consumes the one-time recruitment attempt on an incorrect citizen-role guess", () => {
  const players = [
    { id: "s", alive: true, role: { id: "saul", team: "mafia", uses: { recruit_simple_town: 1 } }, abilityUses: {} },
    { id: "k", alive: true, role: { id: "citizen_kane", team: "town" } }
  ];
  const result = engine.resolveGodfatherNight(players, { mafiaChoice: { mode: "recruit", targetId: "k" } }, { mafiaPreviouslyEliminated: true });
  assert.equal(result.players.find(p => p.id === "k").role.team, "town");
  assert.equal(result.players.find(p => p.id === "s").abilityUses.recruit_simple_town, 1);
});


test("Nostradamus is forced to Mafia alignment when two selected players are Mafia", () => {
  const players = [
    { id: "n", alive: true, role: { id: "nostradamus", team: "independent", uses: { intro_scan: 1 } }, abilityUses: {} },
    { id: "g", alive: true, role: { id: "godfather", team: "mafia" } },
    { id: "s", alive: true, role: { id: "saul", team: "mafia" } },
    { id: "m", alive: true, role: { id: "matador", team: "mafia" } },
    { id: "c", alive: true, role: { id: "citizen", team: "town" } }
  ];
  const result = engine.resolveGodfatherNight(players, { nostradamusScanIds: ["g", "s", "m"] }, { round: 1 });
  assert.equal(result.reports.nostradamus.forcedAlignment, "mafia");
});

test("Citizen Kane positive report is public and schedules Kane's exit for the next day", () => {
  const players = [
    { id: "k", alive: true, role: { id: "citizen_kane", team: "town", uses: { investigate_mafia: 1 } }, abilityUses: {} },
    { id: "g", alive: true, role: { id: "godfather", team: "mafia" } }
  ];
  const result = engine.resolveGodfatherNight(players, { kaneTargetId: "g" }, { round: 3 });
  assert.equal(result.reports.kane.result, true);
  assert.equal(result.reports.kane.publicReveal, true);
  assert.deepEqual(result.kanePendingElimination, { playerId: "k", targetId: "g", afterRound: 3 });
});

test("Citizen Kane's report is not announced if he is eliminated that night", () => {
  const players = [
    { id: "k", alive: true, role: { id: "citizen_kane", team: "town", uses: { investigate_mafia: 1 } }, abilityUses: {} },
    { id: "g", alive: true, role: { id: "godfather", team: "mafia" } },
    { id: "c", alive: true, role: { id: "citizen", team: "town" } }
  ];
  const result = engine.resolveGodfatherNight(players, {
    kaneTargetId: "g",
    mafiaChoice: { mode: "eliminate", targetId: "k" }
  }, { round: 1 });
  assert.equal(result.players.find(player => player.id === "k").alive, false);
  assert.equal(result.reports.kane, undefined);
  assert.equal(result.kanePendingElimination, null);
});

test("Constantine may revive a previous day elimination but not a revealed or slashed player", () => {
  const players = [
    { id: "c", alive: true, role: { id: "constantine", team: "town", uses: { revive: 1 } }, abilityUses: {} },
    { id: "d", alive: false, role: { id: "citizen", team: "town" }, eliminationPhase: "day", eliminatedRound: 1 },
    { id: "r", alive: false, role: { id: "citizen_kane", team: "town" }, roleRevealed: true },
    { id: "s", alive: false, role: { id: "citizen", team: "town" }, slashed: true }
  ];
  const revived = engine.resolveGodfatherNight(players, { constantineTargetId: "d" }, { round: 2 });
  assert.equal(revived.players.find(p => p.id === "d").alive, true);
  const denied = engine.resolveGodfatherNight(players, { constantineTargetId: "r" }, { round: 2 });
  assert.equal(denied.players.find(p => p.id === "r").alive, false);
});


test("Zodiac deck supports 10-to-59 players", () => {
  const deck = engine.buildDeck("zodiac", 10);
  assert.equal(deck.length, 10);
  assert.equal(deck.filter(role => role.team === "mafia").length, 3);
  assert.equal(deck.filter(role => role.team === "independent").length, 1);
  assert.equal(engine.buildDeck("zodiac", 9), null);
  assert.equal(engine.buildDeck("zodiac", 16).length, 16);
  assert.equal(engine.buildDeck("zodiac", 59).length, 59);
  assert.equal(engine.buildDeck("zodiac", 60), null);
});

test("Zodiac wins when both other factions are eliminated", () => {
  const players = [
    { alive: true, role: { team: "independent" } },
    { alive: false, role: { team: "town" } },
    { alive: false, role: { team: "mafia" } }
  ];
  assert.equal(engine.evaluateZodiacWinner(players), "zodiac");
});

test("Town wins only after both Mafia and Zodiac are out", () => {
  const players = [
    { alive: true, role: { team: "town" } },
    { alive: true, role: { team: "town" } },
    { alive: false, role: { team: "mafia" } },
    { alive: false, role: { team: "independent" } }
  ];
  assert.equal(engine.evaluateZodiacWinner(players), "town");
});

test("Mafia parity does not win while Zodiac remains", () => {
  const players = [
    { alive: true, role: { team: "mafia" } },
    { alive: true, role: { team: "town" } },
    { alive: true, role: { team: "independent" } }
  ];
  assert.equal(engine.evaluateZodiacWinner(players), null);
});

test("Zodiac chaos outcomes use the explicit final choice", () => {
  const twoTown = [
    { alive: true, role: { team: "town" } },
    { alive: true, role: { team: "town" } },
    { alive: true, role: { team: "independent" } }
  ];
  assert.equal(engine.evaluateZodiacWinner(twoTown), null);
  assert.equal(engine.evaluateZodiacWinner(twoTown, "town"), "town");
  assert.equal(engine.evaluateZodiacWinner(twoTown, "zodiac"), "zodiac");
  const mixed = [
    { alive: true, role: { team: "town" } },
    { alive: true, role: { team: "mafia" } },
    { alive: true, role: { team: "independent" } }
  ];
  assert.equal(engine.evaluateZodiacWinner(mixed, "mafia"), "mafia");
  assert.equal(engine.evaluateZodiacWinner(mixed, "zodiac"), "zodiac");
});

function phaseGame(phase, revealIndex = 5, scenario = "classic") {
  return {
    scenario, phase, revealIndex, round: 1, nightResolved: false, log: [],
    players: Array.from({ length: 5 }, (_, i) => ({
      id: "p" + (i + 1), name: "Player " + (i + 1), seat: i + 1,
      role: { name: "Citizen", team: "town" }, alive: true, vote: i === 0 ? 2 : null
    }))
  };
}

test("state machine requires all private reveals before night", () => {
  const incomplete = phaseGame("reveal", 4);
  const blocked = engine.transitionPhase(incomplete, "night");
  assert.equal(blocked.ok, false);
  assert.equal(incomplete.phase, "reveal");
  const ready = phaseGame("reveal", 5);
  const moved = engine.transitionPhase(ready, "night");
  assert.equal(moved.ok, true);
  assert.equal(moved.state.phase, "night");
  assert.equal(ready.phase, "reveal");
});

test("Godfather night cannot advance before actions are resolved", () => {
  const state = phaseGame("night", 5, "godfather");
  assert.equal(engine.transitionPhase(state, "discussion").ok, false);
  state.nightResolved = true;
  const moved = engine.transitionPhase(state, "discussion");
  assert.equal(moved.ok, true);
  assert.equal(moved.state.phase, "discussion");
});

test("phase graph rejects skipped stages", () => {
  const state = phaseGame("discussion");
  assert.equal(engine.transitionPhase(state, "night").ok, false);
  assert.equal(engine.transitionPhase(state, "voting").ok, false);
  assert.equal(engine.transitionPhase(state, "nomination").ok, true);
});

test("voting to the next night increments round and clears votes", () => {
  const state = phaseGame("voting");
  state.dayResultResolved = true;
  const moved = engine.transitionPhase(state, "night");
  assert.equal(moved.ok, true);
  assert.equal(moved.state.round, 2);
  assert.ok(moved.state.players.every(player => player.vote === null));
  assert.equal(state.round, 1);
  assert.equal(state.players[0].vote, 2);
});

test("game-over is terminal", () => {
  const state = phaseGame("finished");
  assert.equal(engine.transitionPhase(state, "night").ok, false);
});

test("day vote tally accepts only living voters and nominated living targets", () => {
  const players = [
    { id: "a", alive: true, role: { team: "town" } },
    { id: "b", alive: true, role: { team: "mafia" } },
    { id: "c", alive: true, role: { team: "town" } },
    { id: "d", alive: false, role: { team: "town" } }
  ];
  const result = engine.tallyVotes(players, ["b", "c"], [
    { voterId: "a", targetId: "b" }, { voterId: "b", targetId: "c" }, { voterId: "c", targetId: "b" }
  ]);
  assert.equal(result.ok, true);
  assert.deepEqual(result.leaders, ["b"]);
  assert.equal(result.maxVotes, 2);
  assert.equal(result.totalValidVotes, 3);
});

test("day vote tally detects ties without choosing an elimination", () => {
  const players = ["a","b","c","d"].map((id,i)=>({id,alive:true,role:{team:i===1?"mafia":"town"}}));
  const result = engine.tallyVotes(players, ["b", "c"], [
    { voterId: "a", targetId: "b" }, { voterId: "b", targetId: "c" },
    { voterId: "c", targetId: "b" }, { voterId: "d", targetId: "c" }
  ]);
  assert.equal(result.ok, true);
  assert.deepEqual(result.leaders, ["b", "c"]);
  assert.equal(result.maxVotes, 2);
});

test("day vote tally rejects self-votes, inactive voters, and non-candidates", () => {
  const players = [
    { id: "a", alive: true, role: { team: "town" } },
    { id: "b", alive: true, role: { team: "mafia" } },
    { id: "c", alive: false, role: { team: "town" } }
  ];
  assert.equal(engine.tallyVotes(players, ["a", "b"], [{ voterId: "a", targetId: "a" }]).ok, false);
  assert.equal(engine.tallyVotes(players, ["a", "b"], [{ voterId: "c", targetId: "a" }]).ok, false);
  assert.equal(engine.tallyVotes(players, ["b"], [{ voterId: "a", targetId: "c" }]).ok, false);
});

test("day phase machine requires nomination, defense, and a resolved vote", () => {
  const state = {
    scenario: "classic", phase: "discussion", round: 1, log: [],
    dayCandidates: [], defenseIndex: 0, dayResultResolved: false,
    players: ["a","b","c","d","e"].map((id,i)=>({id,name:id,seat:i+1,alive:true,role:{team:"town"}}))
  };
  assert.equal(engine.transitionPhase(state, "voting").ok, false);
  const nomination = engine.transitionPhase(state, "nomination");
  assert.equal(nomination.ok, true);
  nomination.state.dayCandidates = ["a","b"];
  const defense = engine.transitionPhase(nomination.state, "defense");
  assert.equal(defense.ok, true);
  assert.equal(engine.transitionPhase(defense.state, "voting").ok, false);
  defense.state.defenseIndex = 2;
  const voting = engine.transitionPhase(defense.state, "voting");
  assert.equal(voting.ok, true);
  assert.equal(engine.transitionPhase(voting.state, "night").ok, false);
  voting.state.dayResultResolved = true;
  assert.equal(engine.transitionPhase(voting.state, "night").ok, true);
});

test("last-move deck draws one valid card and removes it from the remaining deck",()=>{
  const deck=engine.LAST_MOVE_CARDS.map(card=>card.id);
  const drawn=engine.drawLastMoveCard(deck,2);
  assert.equal(drawn.ok,true);
  assert.equal(drawn.cardId,deck[2]);
  assert.equal(drawn.remaining.length,deck.length-1);
  assert.equal(drawn.remaining.includes(drawn.cardId),false);
  assert.equal(engine.drawLastMoveCard([],0).ok,false);
});
function lastMovePlayers(){
 return [
  {id:"out",name:"Out",alive:false,role:{id:"citizen",name:"Citizen",team:"town"},abilityUses:{},eliminatedRound:1,eliminationPhase:"day"},
  {id:"a",name:"A",alive:true,role:{id:"doctor_watson",name:"Doctor",team:"town"},abilityUses:{}},
  {id:"b",name:"B",alive:true,role:{id:"godfather",name:"Godfather",team:"mafia"},abilityUses:{}},
  {id:"c",name:"C",alive:true,role:{id:"matador",name:"Matador",team:"mafia"},abilityUses:{}}
 ];
}
test("identity disclosure marks the eliminated player's role as revealed",()=>{
 const result=engine.resolveLastMove(lastMovePlayers(),{playerId:"out",cardId:"identity_disclosure"},{nextRound:2});
 assert.equal(result.ok,true);
 assert.equal(result.players.find(player=>player.id==="out").roleRevealed,true);
});
test("silence of the lambs marks exactly two living players for the next day",()=>{
 const result=engine.resolveLastMove(lastMovePlayers(),{playerId:"out",cardId:"silence_sheep",targetIds:["a","b"]},{nextRound:2});
 assert.equal(result.ok,true);
 assert.equal(result.players.find(player=>player.id==="a").silencedUntilRound,2);
 assert.equal(result.players.find(player=>player.id==="b").silencedUntilRound,2);
 assert.equal(engine.resolveLastMove(lastMovePlayers(),{playerId:"out",cardId:"silence_sheep",targetIds:["a","a"]},{nextRound:2}).ok,false);
});
test("handcuff blocks a target's night ability for the named round",()=>{
 const next=lastMovePlayers();
 const result=engine.resolveLastMove(next,{playerId:"out",cardId:"handcuff",targetId:"a"},{nextRound:2});
 assert.equal(result.ok,true);
 assert.equal(result.players.find(player=>player.id==="a").handcuffedUntilRound,2);
 const night=engine.resolveGodfatherNight([
  {id:"g",alive:true,role:{id:"godfather",team:"mafia"},abilityUses:{}},
  {id:"d",alive:true,role:{id:"doctor_watson",team:"town"},abilityUses:{},handcuffedUntilRound:2},
  {id:"x",alive:true,role:{id:"citizen",team:"town"},abilityUses:{}}
 ],{doctorTargetId:"x",mafiaChoice:{mode:"eliminate",targetId:"x"}},{round:2});
 assert.equal(night.players.find(player=>player.id==="x").alive,false);
 assert.equal(night.blockedIds.includes("d"),true);
});
test("face change swaps role and ability state while the target remains alive",()=>{
 const players=lastMovePlayers();
 players[0].role={id:"citizen",name:"Citizen",team:"town"};
 players[0].abilityUses={sample:1};
 const result=engine.resolveLastMove(players,{playerId:"out",cardId:"face_change",targetId:"b"},{nextRound:2});
 assert.equal(result.ok,true);
 assert.equal(result.players.find(player=>player.id==="b").role.id,"citizen");
 assert.deepEqual(result.players.find(player=>player.id==="b").abilityUses,{sample:1});
 assert.equal(result.players.find(player=>player.id==="out").alive,false);
});
test("beautiful mind returns a player only when the exact role guess is correct",()=>{
 const correct=engine.resolveLastMove(lastMovePlayers(),{playerId:"out",cardId:"beautiful_mind",targetId:"b",guessedRoleId:"godfather"},{nextRound:2});
 assert.equal(correct.ok,true);
 assert.equal(correct.rescued,true);
 assert.equal(correct.players.find(player=>player.id==="out").alive,true);
 const wrong=engine.resolveLastMove(lastMovePlayers(),{playerId:"out",cardId:"beautiful_mind",targetId:"b",guessedRoleId:"doctor_watson"},{nextRound:2});
 assert.equal(wrong.ok,true);
 assert.equal(wrong.rescued,false);
 assert.equal(wrong.players.find(player=>player.id==="out").alive,false);
});
test("last-move phase cannot end before resolution and increments the round once resolved",()=>{
 const state={
  scenario:"godfather",phase:"last_move",round:1,log:[],dayResultResolved:true,
  pendingLastMovePlayerId:"a",lastMoveCardId:"identity_disclosure",lastMoveDeckRemaining:["silence_sheep"],
  players:Array.from({length:11},(_,i)=>({id:String.fromCharCode(97+i),name:"P"+i,seat:i+1,alive:i!==0,role:{team:"town"}}))
 };
 assert.equal(engine.transitionPhase(state,"night").ok,false);
 const resolved=engine.transitionPhase({...state,lastMoveResolved:true},"night");
 assert.equal(resolved.ok,true,JSON.stringify(resolved));
 assert.equal(resolved.state.round,2);
 assert.equal(resolved.state.pendingLastMovePlayerId,null);
});

test("last-move state validation allows a successful Beautiful Mind rescue before transition", () => {
  const state = {
    scenario:"godfather",phase:"last_move",round:1,log:[],dayResultResolved:true,
    pendingLastMovePlayerId:"a",lastMoveDeckRemaining:["identity_disclosure"],
    lastMoveCardId:"beautiful_mind",lastMoveResolved:true,
    players:Array.from({length:11},(_,i)=>({id:String.fromCharCode(97+i),name:"P"+i,seat:i+1,alive:true,role:{team:"town"}}))
  };
  assert.deepEqual(engine.validateGameState(state),{ok:true});
  const next=engine.transitionPhase(state,"night");
  assert.equal(next.ok,true);
  assert.equal(next.state.players[0].alive,true);
  assert.equal(next.state.pendingLastMovePlayerId,null);
});


test("entering discussion creates a seat-ordered queue of living players", () => {
  const players = [
    {id:"p3",name:"P3",seat:3,alive:true,role:{team:"town"}},
    {id:"p1",name:"P1",seat:1,alive:true,role:{team:"town"}},
    {id:"p2",name:"P2",seat:2,alive:false,role:{team:"mafia"}},
    {id:"p4",name:"P4",seat:4,alive:false,role:{team:"town"}},
    {id:"p5",name:"P5",seat:5,alive:false,role:{team:"town"}}
  ];
  const result = engine.transitionPhase({
    scenario:"classic",phase:"night",round:2,nightResolved:true,log:[],players
  },"discussion");
  assert.equal(result.ok,true);
  assert.deepEqual(result.state.speakerOrder,["p1","p3"]);
  assert.equal(result.state.speakerOrderRound,2);
  assert.equal(result.state.speakerIndex,-1);
});

test("speaker advancement skips silenced and eliminated players without mutating the source state", () => {
  const state = {
    scenario:"classic",phase:"discussion",round:2,log:[],
    speakerOrder:["a","b","c"],speakerOrderRound:2,speakerIndex:-1,speakerSkippedIds:[],
    players:[
      {id:"a",name:"A",seat:1,alive:true,role:{team:"town"},silencedUntilRound:2},
      {id:"b",name:"B",seat:2,alive:true,role:{team:"town"}},
      {id:"c",name:"C",seat:3,alive:false,role:{team:"mafia"}},
      {id:"d",name:"D",seat:4,alive:false,role:{team:"town"}},
      {id:"e",name:"E",seat:5,alive:false,role:{team:"town"}}
    ]
  };
  const first = engine.advanceSpeaker(state);
  assert.equal(first.ok,true);
  assert.equal(first.currentSpeakerId,"b");
  assert.deepEqual(first.skippedIds,["a"]);
  assert.equal(state.speakerIndex,-1);
  const finished = engine.advanceSpeaker(first.state);
  assert.equal(finished.ok,true);
  assert.equal(finished.done,true);
  assert.equal(finished.currentSpeakerId,null);
});

test("discussion cannot advance to nominations until the speaker queue is complete", () => {
  const state = {
    scenario:"classic",phase:"discussion",round:1,log:[],
    speakerOrder:["a","b"],speakerOrderRound:1,speakerIndex:0,speakerSkippedIds:[],
    players:[
      {id:"a",name:"A",seat:1,alive:true,role:{team:"town"}},
      {id:"b",name:"B",seat:2,alive:true,role:{team:"town"}},
      {id:"c",name:"C",seat:3,alive:false,role:{team:"town"}},
      {id:"d",name:"D",seat:4,alive:false,role:{team:"town"}},
      {id:"e",name:"E",seat:5,alive:false,role:{team:"town"}}
    ]
  };
  assert.equal(engine.transitionPhase(state,"nomination").ok,false);
  const secondSpeaker = engine.advanceSpeaker(state);
  assert.equal(secondSpeaker.currentSpeakerId,"b");
  assert.equal(engine.transitionPhase(secondSpeaker.state,"nomination").ok,false);
  const done = engine.advanceSpeaker(secondSpeaker.state);
  assert.equal(done.done,true);
  assert.equal(engine.transitionPhase(done.state,"nomination").ok,true);
});


test("speaker duration is constrained to supported timer presets", () => {
  const state = {
    scenario:"classic",phase:"discussion",round:1,log:[],
    speakerOrder:["a","b"],speakerOrderRound:1,speakerIndex:-1,speakerSkippedIds:[],
    speakerDurationSeconds:75,
    players:[
      {id:"a",name:"A",seat:1,alive:true,role:{team:"town"}},
      {id:"b",name:"B",seat:2,alive:true,role:{team:"town"}},
      {id:"c",name:"C",seat:3,alive:false,role:{team:"town"}},
      {id:"d",name:"D",seat:4,alive:false,role:{team:"town"}},
      {id:"e",name:"E",seat:5,alive:false,role:{team:"town"}}
    ]
  };
  assert.equal(engine.validateGameState(state).ok,false);
  state.speakerDurationSeconds=90;
  assert.equal(engine.validateGameState(state).ok,true);
});


test("Classic deck assigns one Doctor and one Detective without repeating special town roles", () => {
  const deck=engine.buildClassicDeck(11,3);
  assert.equal(deck.length,11);
  assert.equal(deck.filter(role=>role.team==="secret").length,3);
  assert.equal(deck.filter(role=>role.id==="doctor").length,1);
  assert.equal(deck.filter(role=>role.id==="detective").length,1);
  assert.equal(deck.filter(role=>role.id==="citizen").length,6);
  assert.equal(engine.buildClassicDeck(11,0),null);
  assert.equal(engine.buildClassicDeck(5,2).filter(role=>role.id==="doctor").length,1);
  assert.equal(engine.buildClassicDeck(5,2).filter(role=>role.id==="detective").length,1);
  assert.equal(engine.buildClassicDeck(5,3),null);
});

test("Classic night applies Doctor protection before Mafia elimination and returns Detective intel", () => {
  const players=[
    {id:"m1",name:"M1",alive:true,role:{id:"mafia",team:"secret"},abilityUses:{}},
    {id:"m2",name:"M2",alive:true,role:{id:"mafia",team:"secret"},abilityUses:{}},
    {id:"d",name:"Doctor",alive:true,role:{id:"doctor",team:"town"},abilityUses:{}},
    {id:"i",name:"Detective",alive:true,role:{id:"detective",team:"town"},abilityUses:{}},
    {id:"c",name:"Citizen",alive:true,role:{id:"citizen",team:"town"},abilityUses:{}}
  ];
  const result=engine.resolveClassicNight(players,{mafiaTargetId:"c",doctorTargetId:"c",detectiveTargetId:"m2"},{round:1});
  assert.equal(result.ok,true);
  assert.equal(result.players.find(p=>p.id==="c").alive,true);
  assert.equal(result.events.some(event=>event.type==="saved"&&event.targetId==="c"),true);
  assert.deepEqual(result.reports.detective,{targetId:"m2",isMafia:true});
  assert.equal(players.find(p=>p.id==="c").alive,true);
});

test("Classic Handcuff disables a protected or investigative role for its marked night", () => {
  const players=[
    {id:"m",name:"M",alive:true,role:{id:"mafia",team:"secret"},abilityUses:{}},
    {id:"d",name:"D",alive:true,role:{id:"doctor",team:"town"},abilityUses:{},handcuffedUntilRound:2},
    {id:"i",name:"I",alive:true,role:{id:"detective",team:"town"},abilityUses:{}},
    {id:"c",name:"C",alive:true,role:{id:"citizen",team:"town"},abilityUses:{}},
    {id:"x",name:"X",alive:true,role:{id:"citizen",team:"town"},abilityUses:{}}
  ];
  const result=engine.resolveClassicNight(players,{mafiaTargetId:"c",doctorTargetId:"c",detectiveTargetId:"m"},{round:2});
  assert.equal(result.players.find(p=>p.id==="c").alive,false);
  assert.equal(result.reports.detective.isMafia,true);
  assert.equal(result.events.some(event=>event.type==="blocked"&&event.targetId==="d"),true);
  assert.equal(result.players.find(p=>p.id==="d").handcuffedUntilRound,undefined);
});

test("Classic night cannot transition to discussion until actions are confirmed", () => {
  const players=Array.from({length:5},(_,i)=>({
    id:"p"+i,name:"P"+i,seat:i+1,alive:true,role:{team:i===0?"secret":"town"}
  }));
  const state={scenario:"classic",phase:"night",round:1,log:[],players,nightResolved:false};
  assert.equal(engine.transitionPhase(state,"discussion").ok,false);
  assert.equal(engine.transitionPhase({...state,nightResolved:true},"discussion").ok,true);
});



test("Classic Detective can still receive the simultaneous investigation result if Mafia kills that target", () => {
  const players=[
    {id:"m",name:"M",alive:true,role:{id:"mafia",team:"secret"},abilityUses:{}},
    {id:"d",name:"D",alive:true,role:{id:"doctor",team:"town"},abilityUses:{}},
    {id:"i",name:"I",alive:true,role:{id:"detective",team:"town"},abilityUses:{}},
    {id:"c",name:"C",alive:true,role:{id:"citizen",team:"town"},abilityUses:{}},
    {id:"x",name:"X",alive:true,role:{id:"citizen",team:"town"},abilityUses:{}}
  ];
  const result=engine.resolveClassicNight(players,{mafiaTargetId:"c",detectiveTargetId:"c"},{round:1});
  assert.equal(result.players.find(p=>p.id==="c").alive,false);
  assert.deepEqual(result.reports.detective,{targetId:"c",isMafia:false});
});

test("Citizen Kane's scheduled exit runs at the beginning of the next day and only once", () => {
  const players=[
    {id:"k",name:"Kane",seat:1,alive:true,role:{id:"citizen_kane",team:"town"}},
    {id:"g",name:"Godfather",seat:2,alive:true,role:{id:"godfather",team:"mafia"}},
    {id:"t1",name:"T1",seat:3,alive:true,role:{id:"citizen",team:"town"}},
    {id:"t2",name:"T2",seat:4,alive:true,role:{id:"citizen",team:"town"}},
    {id:"t3",name:"T3",seat:5,alive:true,role:{id:"citizen",team:"town"}}
  ];
  const pending={playerId:"k",targetId:"g",afterRound:3};
  const early=engine.resolvePendingKaneExit(players,pending,2);
  assert.equal(early.exitedPlayerId,null);
  assert.equal(early.players.find(p=>p.id==="k").alive,true);
  const morning=engine.resolvePendingKaneExit(players,pending,3);
  assert.equal(morning.exitedPlayerId,"k");
  assert.equal(morning.players.find(p=>p.id==="k").alive,false);
  assert.equal(morning.players.find(p=>p.id==="k").eliminationSource,"citizen_kane");
  const repeated=engine.resolvePendingKaneExit(morning.players,pending,3);
  assert.equal(repeated.exitedPlayerId,null);
});

test("Classic scenario metadata exposes role definitions and night order", () => {
  const scenario=engine.getScenario("classic");
  assert.equal(scenario.id,"classic");
  assert.equal(scenario.minPlayers,5);
  assert.equal(scenario.maxPlayers,59);
  assert.deepEqual(scenario.roles.map(role=>role.id),["mafia","doctor","detective","citizen"]);
  assert.deepEqual(engine.getNightOrder("classic",1).map(step=>step.id),["mafia_team","doctor","detective"]);
  assert.equal(engine.getNightOrder("classic",2).length,3);
});

test("pending Citizen Kane exit requires valid living player references", () => {
  const players=[
    {id:"k",name:"Kane",seat:1,alive:true,role:{id:"citizen_kane",team:"town"}},
    {id:"g",name:"Godfather",seat:2,alive:true,role:{id:"godfather",team:"mafia"}},
    {id:"t1",name:"T1",seat:3,alive:true,role:{id:"citizen",team:"town"}},
    {id:"t2",name:"T2",seat:4,alive:true,role:{id:"citizen",team:"town"}},
    {id:"t3",name:"T3",seat:5,alive:true,role:{id:"citizen",team:"town"}}
  ];
  const state={scenario:"godfather",phase:"night",round:2,log:[],players,
    kanePendingElimination:{playerId:"k",targetId:"g",afterRound:2}};
  assert.equal(engine.validateGameState(state).ok,true);
  assert.equal(engine.validateGameState({...state,kanePendingElimination:{playerId:"k",targetId:"missing",afterRound:2}}).ok,false);
  assert.equal(engine.validateGameState({...state,kanePendingElimination:{playerId:"t1",targetId:"g",afterRound:2}}).ok,false);
});

test("Classic full round completes reveal, night, speaking, nomination, defense, voting, and next night", () => {
  const players=[
    {id:"p1",name:"Mafia",seat:1,alive:true,role:{id:"mafia",team:"secret",name:"Mafia"},abilityUses:{}},
    {id:"p2",name:"Doctor",seat:2,alive:true,role:{id:"doctor",team:"town",name:"Doctor"},abilityUses:{}},
    {id:"p3",name:"Detective",seat:3,alive:true,role:{id:"detective",team:"town",name:"Detective"},abilityUses:{}},
    {id:"p4",name:"Citizen A",seat:4,alive:true,role:{id:"citizen",team:"town",name:"Citizen"},abilityUses:{}},
    {id:"p5",name:"Citizen B",seat:5,alive:true,role:{id:"citizen",team:"town",name:"Citizen"},abilityUses:{}}
  ];
  const initial={scenario:"classic",phase:"reveal",round:1,revealIndex:5,log:[],players};
  const toNight=engine.transitionPhase(initial,"night");
  assert.equal(toNight.ok,true);
  const night=engine.resolveClassicNight(toNight.state.players,{
    mafiaTargetId:"p4",doctorTargetId:"p4",detectiveTargetId:"p1"
  },{round:1});
  assert.equal(night.ok,true);
  assert.equal(night.players.find(p=>p.id==="p4").alive,true);
  assert.equal(night.reports.detective.isMafia,true);
  const toDay=engine.transitionPhase({...toNight.state,players:night.players,nightResolved:true},"discussion");
  assert.equal(toDay.ok,true);
  let speaking=toDay.state,steps=0,result;
  do {
    result=engine.advanceSpeaker(speaking);
    assert.equal(result.ok,true);
    speaking=result.state;
    steps++;
  } while(!result.done&&steps<7);
  assert.equal(result.done,true);
  assert.equal(speaking.speakerIndex,speaking.speakerOrder.length);
  const nomination=engine.transitionPhase(speaking,"nomination");
  assert.equal(nomination.ok,true);
  const defense=engine.transitionPhase({...nomination.state,dayCandidates:["p1"]},"defense");
  assert.equal(defense.ok,true);
  const voting=engine.transitionPhase({...defense.state,defenseIndex:1},"voting");
  assert.equal(voting.ok,true);
  const tally=engine.tallyVotes(voting.state.players,["p1"],[
    {voterId:"p1",targetId:null},
    {voterId:"p2",targetId:"p1"},
    {voterId:"p3",targetId:"p1"},
    {voterId:"p4",targetId:"p1"},
    {voterId:"p5",targetId:"p1"}
  ]);
  assert.equal(tally.ok,true);
  assert.deepEqual(tally.leaders,["p1"]);
  const eliminated=voting.state.players.map(p=>p.id==="p1"?{...p,alive:false}:p);
  const nextNight=engine.transitionPhase({...voting.state,players:eliminated,dayResultResolved:true,nightFlow:{version:1,round:1,status:"resolved"}},"night");
  assert.equal(nextNight.ok,true);
  assert.equal(nextNight.state.round,2);
  assert.equal(nextNight.state.nightResolved,false);
  assert.equal(nextNight.state.speakerOrder,undefined);
  assert.equal(Object.hasOwn(nextNight.state,"nightFlow"),false,"a new round must not reuse the previous night's scheduler session");
});

test("Face Change transfers Godfather role armor state with the role", () => {
  const players=[
    {id:"out",name:"Out",seat:1,alive:false,role:{id:"citizen",team:"town"},abilityUses:{}},
    {id:"g",name:"Godfather",seat:2,alive:true,godfatherArmorUsed:true,role:{id:"godfather",team:"mafia"},abilityUses:{}},
    {id:"c",name:"Citizen",seat:3,alive:true,role:{id:"citizen",team:"town"},abilityUses:{}},
    {id:"d",name:"Doctor",seat:4,alive:true,role:{id:"doctor_watson",team:"town"},abilityUses:{}},
    {id:"m",name:"Matador",seat:5,alive:true,role:{id:"matador",team:"mafia"},abilityUses:{}}
  ];
  const result=engine.resolveLastMove(players,{playerId:"out",cardId:"face_change",targetId:"g"},{nextRound:2});
  assert.equal(result.ok,true);
  assert.equal(result.players.find(p=>p.id==="out").role.id,"godfather");
  assert.equal(result.players.find(p=>p.id==="out").godfatherArmorUsed,true);
  assert.equal(result.players.find(p=>p.id==="g").role.id,"citizen");
  assert.equal(result.players.find(p=>p.id==="g").godfatherArmorUsed,undefined);
});


test("Zodiac night cannot transition to day until the guided night result is recorded", () => {
  const state = {
    scenario: "zodiac", phase: "night", round: 1, nightResolved: false,
    players: [
      { id: "z", name: "Zodiac", alive: true, seat: 1, role: { id: "zodiac", team: "independent" } },
      { id: "m", name: "Mafia", alive: true, seat: 2, role: { id: "al_capone", team: "mafia" } },
      { id: "d", name: "Doctor", alive: true, seat: 3, role: { id: "doctor", team: "town" } },
      { id: "c1", name: "Citizen 1", alive: true, seat: 4, role: { id: "citizen", team: "town" } },
      { id: "c2", name: "Citizen 2", alive: true, seat: 5, role: { id: "citizen", team: "town" } }
    ],
    log: []
  };
  assert.equal(engine.transitionPhase(state, "discussion").ok, false);
  const resolved = engine.transitionPhase({ ...state, nightResolved: true }, "discussion");
  assert.equal(resolved.ok, true);
  assert.equal(resolved.state.phase, "discussion");
});


test("Godfather Leon uses two lifetime actions and is eliminated after selecting a non-Mafia player", () => {
  const players = [
    { id: "l", name: "Leon", seat: 1, alive: true, role: { id: "leon", team: "town", uses: { leon_shot: 2 } }, abilityUses: {} },
    { id: "m", name: "Mafia", seat: 2, alive: true, role: { id: "saul", team: "mafia" }, abilityUses: {} },
    { id: "t", name: "Town", seat: 3, alive: true, role: { id: "citizen", team: "town" }, abilityUses: {} },
    { id: "d", name: "Doctor", seat: 4, alive: true, role: { id: "doctor_watson", team: "town" }, abilityUses: {} },
    { id: "g", name: "Godfather", seat: 5, alive: true, role: { id: "godfather", team: "mafia" }, abilityUses: {} }
  ];
  const first = engine.resolveGodfatherNight(players, { leonTargetId: "m" }, { round: 1 });
  assert.equal(first.players.find(p => p.id === "m").alive, false);
  assert.equal(first.players.find(p => p.id === "l").abilityUses.leon_shot, 1);
  const second = engine.resolveGodfatherNight(first.players, { leonTargetId: "t" }, { round: 2 });
  assert.equal(second.players.find(p => p.id === "l").alive, false);
  assert.equal(second.players.find(p => p.id === "t").alive, true);
  assert.equal(second.players.find(p => p.id === "l").abilityUses.leon_shot, 2);
});

test("Godfather vest absorbs the first Leon hit and Doctor protection cancels a hit", () => {
  const players = [
    { id: "l", name: "Leon", seat: 1, alive: true, role: { id: "leon", team: "town" }, abilityUses: {} },
    { id: "g", name: "Godfather", seat: 2, alive: true, role: { id: "godfather", team: "mafia" }, abilityUses: {} },
    { id: "m", name: "Mafia", seat: 3, alive: true, role: { id: "saul", team: "mafia" }, abilityUses: {} },
    { id: "d", name: "Doctor", seat: 4, alive: true, role: { id: "doctor_watson", team: "town" }, abilityUses: {} },
    { id: "t", name: "Town", seat: 5, alive: true, role: { id: "citizen", team: "town" }, abilityUses: {} }
  ];
  const first = engine.resolveGodfatherNight(players, { leonTargetId: "g" }, { round: 1 });
  assert.equal(first.players.find(p => p.id === "g").alive, true);
  assert.equal(first.players.find(p => p.id === "g").godfatherArmorUsed, true);
  const second = engine.resolveGodfatherNight(first.players, { leonTargetId: "g" }, { round: 2 });
  assert.equal(second.players.find(p => p.id === "g").alive, false);
  const protectedHit = engine.resolveGodfatherNight(players, { leonTargetId: "m", doctorTargetId: "m" }, { round: 1 });
  assert.equal(protectedHit.players.find(p => p.id === "m").alive, true);
  assert.equal(protectedHit.events.some(e => e.type === "saved" && e.targetId === "m"), true);
});

test("Matador blocking prevents Leon action without consuming a use", () => {
  const players = [
    { id: "l", name: "Leon", seat: 1, alive: true, role: { id: "leon", team: "town" }, abilityUses: {} },
    { id: "m", name: "Matador", seat: 2, alive: true, role: { id: "matador", team: "mafia" }, abilityUses: {} },
    { id: "t", name: "Town", seat: 3, alive: true, role: { id: "citizen", team: "town" }, abilityUses: {} },
    { id: "g", name: "Godfather", seat: 4, alive: true, role: { id: "godfather", team: "mafia" }, abilityUses: {} },
    { id: "d", name: "Doctor", seat: 5, alive: true, role: { id: "doctor_watson", team: "town" }, abilityUses: {} }
  ];
  const result = engine.resolveGodfatherNight(players, { matadorTargetId: "l", leonTargetId: "g" }, { round: 1 });
  assert.equal(result.players.find(p => p.id === "l").alive, true);
  assert.equal(result.players.find(p => p.id === "l").abilityUses.leon_shot || 0, 0);
  assert.equal(result.players.find(p => p.id === "g").alive, true);
});


test("Zodiac resolver blocks a role, protects a target and records private investigation", () => {
  const players = [
    {id:"ac",alive:true,role:{id:"al_capone",team:"mafia"},abilityUses:{}},
    {id:"mag",alive:true,role:{id:"magician",team:"mafia"},abilityUses:{}},
    {id:"z",alive:true,role:{id:"zodiac",team:"independent"},abilityUses:{}},
    {id:"doc",alive:true,role:{id:"doctor",team:"town",uses:{self_protect:1}},abilityUses:{}},
    {id:"det",alive:true,role:{id:"detective",team:"town",uses:{investigate:1}},abilityUses:{}},
    {id:"c",alive:true,role:{id:"citizen",team:"town"},abilityUses:{}}
  ];
  const result=engine.resolveZodiacNight(players,{
    mafiaTargetId:"c",magicianTargetId:"z",doctorTargetId:"c",detectiveTargetId:"ac"
  },{round:2});
  assert.equal(result.ok,true);
  assert.equal(result.players.find(p=>p.id==="c").alive,true);
  assert.ok(result.events.some(e=>e.type==="blocked"&&e.targetId==="doc"));
  assert.ok(result.events.some(e=>e.type==="saved"&&e.targetId==="c"));
  assert.equal(result.reports.detective.isMafia,false);
});

test("Zodiac is immune to Mafia night action and cannot act on odd rounds", () => {
  const players=[
    {id:"ac",alive:true,role:{id:"al_capone",team:"mafia"},abilityUses:{}},
    {id:"z",alive:true,role:{id:"zodiac",team:"independent"},abilityUses:{}},
    {id:"c",alive:true,role:{id:"citizen",team:"town"},abilityUses:{}}
  ];
  const result=engine.resolveZodiacNight(players,{mafiaTargetId:"z",zodiacTargetId:"c"},{round:1});
  assert.equal(result.players.find(p=>p.id==="z").alive,true);
  assert.equal(result.players.find(p=>p.id==="c").alive,true);
  assert.ok(result.events.some(e=>e.type==="immune"&&e.targetId==="z"));
  assert.ok(result.events.some(e=>e.type==="unavailable"&&e.playerId==="z"));
});

test("Zodiac targeting the passive Protector reverses the action", () => {
  const players=[
    {id:"z",alive:true,role:{id:"zodiac",team:"independent"},abilityUses:{}},
    {id:"p",alive:true,role:{id:"protector",team:"town"},abilityUses:{}}
  ];
  const result=engine.resolveZodiacNight(players,{zodiacTargetId:"p"},{round:2});
  assert.equal(result.players.find(p=>p.id==="z").alive,false);
  assert.equal(result.players.find(p=>p.id==="p").alive,true);
  assert.ok(result.events.some(e=>e.type==="protector_reversal"));
});

test("Ocean's two introductions accept Town only and a wrong faction ends Ocean's participation", () => {
  const players=[
    {id:"o",alive:true,role:{id:"ocean",team:"town",uses:{form_alliance:2}},abilityUses:{}},
    {id:"c",alive:true,role:{id:"citizen",team:"town"},abilityUses:{}},
    {id:"m",alive:true,role:{id:"al_capone",team:"mafia"},abilityUses:{}}
  ];
  const first=engine.resolveZodiacNight(players,{oceanTargetId:"c"},{round:1});
  assert.deepEqual(first.players.find(p=>p.id==="o").alliedPlayerIds,["c"]);
  const second=engine.resolveZodiacNight(first.players,{oceanTargetId:"m"},{round:2});
  assert.equal(second.players.find(p=>p.id==="o").alive,false);
  assert.ok(second.events.some(e=>e.type==="ocean_mistake"));
});
