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


test("daybreak formatter supports English and omits private events",()=>{
 const report=announcer.buildNightReport([
  {type:"eliminated",targetId:"p1"},
  {type:"bomb_defused",targetId:"p2",public:false},
  {type:"bomb_exploded",targetId:"p1",public:true}
 ],[{id:"p1",name:"Alex",alive:false},{id:"p2",name:"Riley",alive:true}],2);
 const text=announcer.formatDaybreak(report,"en");
 assert.match(text,/Day has begun/);
 assert.match(text,/Alex/);
 assert.match(text,/bomb/i);
 assert.doesNotMatch(text,/Riley/);
});

test("daybreak formatter remains valid for an empty report",()=>{
 const text=announcer.formatDaybreak({round:1,deaths:[],revived:[],silenced:[],bombs:[],savedCount:0,blockedCount:0},"en");
 assert.match(text,/No player was eliminated tonight/);
});
