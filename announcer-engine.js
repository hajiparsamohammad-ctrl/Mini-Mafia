/* Public, scenario-agnostic narration summaries for Mini Mafia. */
(function(root){
 "use strict";
 const unique=items=>[...new Set(items.filter(Boolean))];
 function buildNightReport(events,players,round){
  const list=Array.isArray(events)?events:[];
  const roster=Array.isArray(players)?players:[];
  const name=id=>roster.find(player=>player&&player.id===id)?.name||String(id||"");
  const deaths=unique(list.filter(event=>event.type==="eliminated").map(event=>name(event.targetId)));
  const revived=unique(list.filter(event=>event.type==="revived").map(event=>name(event.targetId)));
  const silencedIds=list.filter(event=>event.type==="silenced").flatMap(event=>Array.isArray(event.targetIds)?event.targetIds:[]);
  roster.filter(player=>player&&player.alive&&Number.isInteger(player.silencedUntilRound)&&player.silencedUntilRound>=round).forEach(player=>silencedIds.push(player.id));
  const silenced=unique(silencedIds.map(name));
  const bombEvents=list.filter(event=>/bomb|explosion/i.test(String(event.type||""))&&event.public!==false);
  const bombs=bombEvents.map(event=>({type:event.type,target:event.targetId?name(event.targetId):"",message:typeof event.publicMessage==="string"?event.publicMessage:""}));
  return {round,deaths,revived,silenced,bombs,savedCount:list.filter(event=>event.type==="saved").length,blockedCount:list.filter(event=>event.type==="blocked"||event.type==="team_blocked").length};
 }
 function formatDaybreak(report,language="fa"){
  if(!report)return "";
  const fa=language==="fa",parts=[];
  parts.push(fa?"صبح شده است. همهٔ بازیکنان چشم‌های خود را باز کنند.":"Day has begun. Everyone may open their eyes.");
  if(report.deaths?.length)parts.push((fa?"افراد خارج‌شده از بازی: ":"Players eliminated: ")+report.deaths.join(fa?"، ": ", "));
  else parts.push(fa?"امشب کسی از بازی خارج نشد.":"No player was eliminated tonight.");
  if(report.silenced?.length)parts.push((fa?"افراد ساکت در این روز: ":"Players silenced today: ")+report.silenced.join(fa?"، ": ", "));
  if(report.bombs?.length)report.bombs.forEach(event=>{
   const label=event.type==="bomb_defused"||event.type==="bomb_disarmed"?(fa?"بمب خنثی شد":"A bomb was defused"):(fa?"انفجار بمب ثبت شد":"A bomb explosion was recorded");
   parts.push(event.message||label+(event.target?(fa?"؛ هدف: ":"; target: ")+event.target:""));
  });
  if(report.revived?.length)parts.push((fa?"بازگشته به بازی: ":"Players returned: ")+report.revived.join(fa?"، ": ", "));
  if(report.savedCount>0&&!report.deaths?.length)parts.push(fa?"یک حمله در شب با موفقیت خنثی شد.":"A night attack was prevented.");
  if(report.blockedCount>0)parts.push(fa?"برخی توانایی‌های شبانه مسدود شدند.":"Some night abilities were blocked.");
  return parts.join(" ");
 }
 function formatWinner(winner,language="fa",options={}){
  const fa=language==="fa";
  const labels=fa?{town:"تیم شهروندان",mafia:"تیم مافیا",zodiac:"تیم زودیاک",independent:"تیم مستقل"}:{town:"the Town team",mafia:"the Mafia team",zodiac:"the Zodiac team",independent:"the Independent team"};
  let result=fa?"بازی به پایان رسید. "+(labels[winner]||String(winner||"تیم برنده"))+" برنده شد.":"The game is over. "+(labels[winner]||String(winner||"the winning team"))+" wins.";
  if(options.nostradamusWins)result+=fa?" نوستراداموس نیز به‌عنوان هم‌پیمان مافیا برنده شد.":" Nostradamus also wins as Mafia's ally.";
  return result;
 }
 const api=Object.freeze({buildNightReport,formatDaybreak,formatWinner});
 root.MiniMafiaAnnouncer=api;
 if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
