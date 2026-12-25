"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const announcer=require("../announcer-engine.js");
test("daybreak summary includes eliminations, silenced players, revivals and public bomb events",()=>{
 const players=[{id:"a",name:"آرمان",alive:false},{id:"b",name:"باران",alive:true,silencedUntilRound:3},{id:"c",name:"کامیار",alive:true}];
 const report=announcer.buildNightReport([{type:"eliminated",targetId:"a"},{type:"revived",targetId:"c"},{type:"bomb_exploded",targetId:"b"},{type:"bomb_defused",public:false,targetId:"c"}],players,3);
 assert.deepEqual(report.deaths,["آرمان"]);assert.deepEqual(report.silenced,["باران"]);assert.deepEqual(report.revived,["کامیار"]);assert.equal(report.bombs.length,1);assert.equal(report.bombs[0].target,"باران");
});
test("daybreak text announces a quiet night and silence status",()=>{
 const text=announcer.formatDaybreak({deaths:[],silenced:["ندا"],revived:[],bombs:[],savedCount:0,blockedCount:0},"fa");
 assert.match(text,/امشب کسی از بازی خارج نشد/);assert.match(text,/ندا/);
});
test("winner announcement names the winning faction and Nostradamus co-winner",()=>{
 assert.match(announcer.formatWinner("mafia","fa",{nostradamusWins:true}),/تیم مافیا برنده شد/);
 assert.match(announcer.formatWinner("mafia","fa",{nostradamusWins:true}),/نوستراداموس/);
 assert.match(announcer.formatWinner("town","en"),/Town team wins/);
});
