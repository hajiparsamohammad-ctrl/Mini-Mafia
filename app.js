const $=id=>document.getElementById(id);
const fa={
 subtitle:"پنل گرداننده بازی",offline:"آفلاین",hero:"میز بازی، <em>تحت کنترل تو.</em>",intro:"یک گرداننده دقیق برای اجرای منظم بازی مافیا؛ از چیدمان تا رأی نهایی.",maxPlayers:"حداکثر بازیکن",scenarios:"سناریوی پایه",step1:"مرحله ۱",setupTitle:"ساخت میز بازی",scenarioGuide:"راهنمای سناریو و نقش‌ها",scenario:"سناریو",count:"تعداد بازیکنان",teamCount:"تعداد اعضای تیم مخفی",assignment:"روش توزیع نقش",nightModeLabel:"روش گرداندن شب",nightModeAuto:"خودکار هدایت‌شده",nightModeSemi:"نیمه‌خودکار با تأیید نهایی",nightModeManual:"دستی",voiceSpeedLabel:"سرعت گفتار",voiceVolumeLabel:"بلندی صدا",voicePause:"مکث",voiceResume:"ادامه صدا",random:"تصادفی",manual:"دستی",players:"بازیکنان و ترتیب صندلی",rosterHint:"نام‌ها را وارد کن؛ با دکمه‌های کنار هر نفر ترتیب را تغییر بده.",reset:"بازنشانی نام‌ها",start:"ساخت بازی و توزیع نقش‌ها ←",privacy:"اطلاعات بازی فقط روی همین دستگاه ذخیره می‌شود. نقش هر بازیکن به‌صورت خصوصی نمایش داده می‌شود.",liveGame:"بازی در حال اجرا",undo:"بازگشت ↶",exit:"پایان بازی",alive:"زنده",out:"خارج‌شده",round:"دور",privateReveal:"نمایش خصوصی نقش",passPhone:"دستگاه را فقط به این بازیکن بده.",showRole:"نمایش نقش من",hideNext:"پنهان‌کردن و نفر بعد",moderatorPanel:"پنل گرداننده",speak:"خواندن اعلان",voiceLabel:"صدای گوینده",voiceMale:"گویندهٔ مردانه (آزمایشی)",voiceParisa:"پریسا",voiceMana:"مانا",voicePrepare:"آماده‌سازی صدای آفلاین · ۴۶ مگابایت",voiceStop:"توقف صدا",voiceInitial:"گویندهٔ خودکار مرورگر فعال است؛ برای صدای فارسی آفلاین، مدل را به‌صورت اختیاری آماده کن.",toDay:"پایان شب و شروع روز",nightOutcome:"نتیجهٔ ثبت‌شدهٔ شب (اختیاری)",confirmOutcome:"ثبت نتیجهٔ شب",voteTitle:"ثبت رأی بازیکنان",voteHint:"برای هر بازیکن، گزینهٔ موردنظر را انتخاب کن؛ رأی‌ها قابل بازبینی‌اند.",countVotes:"محاسبه نتیجه رأی",rosterStatus:"وضعیت بازیکنان",eventLog:"گزارش رویدادها",gameEnded:"بازی به پایان رسید.",newGame:"بازی جدید",night:"شب",day:"روز",discussion:"گفت‌وگو",nomination:"نامزدگیری",defense:"دفاعیه",voting:"رأی‌گیری",noElimination:"بدون حذف",citizen:"شهروندان",secretTeam:"تیم مخفی",draw:"نتیجه مساوی است؛ رأی‌گیری مجدد یا تصمیم گرداننده لازم است.",noVotes:"رأی معتبری ثبت نشده است.",winner:"برنده",timerDone:"زمان به پایان رسید.",player:"بازیکن",role:"نقش",seat:"صندلی",aliveStatus:"زنده",deadStatus:"خارج‌شده",none:"بدون رأی",voteFor:"رأی به",started:"بازی آغاز شد.",roleAssigned:"توزیع نقش‌ها کامل شد.",invalid:"اطلاعات بازیکنان یا تعداد نقش‌ها معتبر نیست.",confirmExit:"بازی فعلی پایان یابد؟",nightStart:"شب فرا رسیده است. گرداننده اقدامات نقش‌ها را طبق سناریو اجرا کند.",dayStart:"روز شده است. گفت‌وگو را آغاز کنید.",voteStart:"زمان رأی‌گیری آغاز شد.",voteWinner:"بیشترین رأی برای",eliminated:"از بازی خارج شد.",noWinner:"هنوز برنده‌ای مشخص نشده است."
};
const en={
 subtitle:"Game master control panel",offline:"Offline",hero:'The table is <em>under your control.</em>',intro:"A focused moderator for a smooth Mafia game, from seating to the final vote.",maxPlayers:"MAX PLAYERS",scenarios:"BASE SCENARIOS",step1:"STEP 1",setupTitle:"Create game table",scenarioGuide:"Scenario & role guide",scenario:"Scenario",count:"Number of players",teamCount:"Hidden-team members",assignment:"Role assignment",nightModeLabel:"Night control mode",nightModeAuto:"Guided automatic",nightModeSemi:"Semi-automatic · moderator confirmation",nightModeManual:"Manual",voiceSpeedLabel:"Speech speed",voiceVolumeLabel:"Volume",voicePause:"Pause",voiceResume:"Resume audio",random:"Random",manual:"Manual",players:"Players & seating order",rosterHint:"Enter names and use the arrows to change seat order.",reset:"Reset names",start:"Create game & assign roles →",privacy:"Game data stays on this device. Each player's role is revealed privately.",liveGame:"LIVE GAME",undo:"Undo ↶",exit:"End game",alive:"Alive",out:"Out",round:"Round",privateReveal:"PRIVATE ROLE REVEAL",passPhone:"Pass the device to this player only.",showRole:"Reveal my role",hideNext:"Hide & next player",moderatorPanel:"MODERATOR PANEL",speak:"Read announcement",voiceLabel:"Narrator voice",voiceMale:"Male voice (experimental)",voiceParisa:"Parisa",voiceMana:"Mana",voicePrepare:"Prepare voice · 46 MB",voiceStop:"Stop voice",voiceInitial:"Download the voice model once to enable Persian narration.",toDay:"End night & start day",nightOutcome:"Recorded night outcome (optional)",confirmOutcome:"Record night outcome",voteTitle:"Record player votes",voteHint:"Choose a vote for each player. Votes can be reviewed.",countVotes:"Count votes",rosterStatus:"Player status",eventLog:"Event log",gameEnded:"The game has ended.",newGame:"New game",night:"Night",day:"Day",discussion:"Discussion",nomination:"Nomination",defense:"Defense",voting:"Voting",noElimination:"No elimination",citizen:"Town",secretTeam:"Hidden team",draw:"Tie. Revote or moderator decision required.",noVotes:"No valid votes were recorded.",winner:"Winner",timerDone:"Time is up.",player:"Player",role:"Role",seat:"Seat",aliveStatus:"Alive",deadStatus:"Out",none:"No vote",voteFor:"Vote for",started:"Game started.",roleAssigned:"Roles assigned.",invalid:"Player or role counts are invalid.",confirmExit:"End the current game?",nightStart:"Night has fallen. The moderator should resolve role actions using the selected scenario.",dayStart:"Day has begun. Start the discussion.",voteStart:"Voting has started.",voteWinner:"Most votes for",eliminated:"was eliminated.",noWinner:"No winner has been determined yet."
};
let lang="fa",names=Array.from({length:11},(_,i)=>"بازیکن "+(i+1)),game=null,undoStack=[],timer=null,seconds=300,manualRoles=[],timerDeadline=0,timerRunning=false,restoreTimerSnapshot=null,savedGameCandidate=null;
const dict=()=>lang==="fa"?fa:en;
function tr(key){return dict()[key]||key}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200)}
function applyLanguage(){document.documentElement.lang=lang;document.documentElement.dir=lang==="fa"?"rtl":"ltr";document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;el.innerHTML=tr(key)});$("langBtn").textContent=lang==="fa"?"EN":"فا";$("scenario").options[0].text="پدرخوانده";$("scenario").options[1].text="زودیاک";$("scenario").options[2].text=lang==="fa"?"کلاسیک":"Classic";$("assignment").options[0].text=tr("random");$("assignment").options[1].text=tr("manual");$("nightMode").options[0].text=tr("nightModeAuto");$("nightMode").options[1].text=tr("nightModeSemi");$("nightMode").options[2].text=tr("nightModeManual");renderScenarioOptions();renderRoster()}
function rolePool(scenario,n,teamCount){
 if(scenario.startsWith("custom:"))return window.MiniMafiaScenarioLibrary?.buildDeck(scenario.slice(7),n)||[];
 if(scenario==="classic"&&window.MiniMafiaEngine)return window.MiniMafiaEngine.buildClassicDeck(n,teamCount)||[];
 if((scenario==="godfather"||scenario==="zodiac")&&window.MiniMafiaEngine)return window.MiniMafiaEngine.buildDeck(scenario,n)||[];
 const secret=scenario==="zodiac"?["زودیاک","پدرخوانده","جادوگر","عضو تیم مخفی"]:["مافیای ارشد","عضو مافیا"];
 const town=scenario==="zodiac"?["پزشک","کارآگاه","محافظ","شهروند"]:["پزشک","کارآگاه","شهروند"];
 const roles=[];for(let i=0;i<teamCount;i++)roles.push({name:secret[i%secret.length],team:"secret",desc:"عضو تیم مخفی؛ توانایی‌ها را فقط در چارچوب قواعد همین سناریو اجرا کنید."});
 for(let i=teamCount;i<n;i++)roles.push({name:town[(i-teamCount)%town.length],team:"town",desc:"عضو تیم شهروندان؛ با گفت‌وگو و رأی‌گیری به کشف تیم مخفی کمک کن."});
 return roles;
}
function renderScenarioGuide(){
 const panel=$("scenarioGuide");if(!panel)return;
 const selectedScenario=$("scenario").value;
 if(selectedScenario.startsWith("custom:")){
  const custom=window.MiniMafiaScenarioLibrary?.get(selectedScenario.slice(7));
  if(!custom){panel.innerHTML='<p class="fineprint">این سناریو پیدا نشد.</p>';return}
  const roleCards=custom.roleSlots.map(slot=>'<article class="guide-role"><div class="guide-role-head"><strong>'+esc(slot.role.name)+' × '+slot.count+'</strong><span class="guide-team '+esc(slot.role.team)+'">'+esc(roleTeamLabel(slot.role.team))+'</span></div><p>'+esc(slot.role.description||"")+'</p></article>').join("");
  const order=(custom.nightOrder||[]).map(step=>'<li>'+esc(step.label)+' · '+(lang==="fa"?"مدیریت دستی":"Manual")+'</li>').join("");
  panel.innerHTML='<div class="guide-head"><div><p class="eyebrow">CUSTOM SCENARIO</p><h3>'+esc(custom.name)+'</h3><p class="muted">'+esc(custom.description)+'</p></div><span class="guide-range">'+custom.minPlayers+'–'+custom.maxPlayers+' '+(lang==="fa"?"بازیکن":"players")+'</span></div><div class="guide-grid"><section><h4>ترکیب نقش‌ها</h4><div class="guide-roles">'+roleCards+'</div></section><section><h4>ترتیب شب پیشنهادی</h4><ol class="guide-order">'+order+'</ol><p class="fineprint">توانایی‌های سفارشی در این نسخه به‌صورت دستی مدیریت می‌شوند.</p><p class="fineprint">قانون پیروزی: '+(custom.winnerRule==="mafia_parity"?"برابری مافیا و شهروندان":"تصمیم گرداننده")+'</p></section></div><p class="fineprint">تعداد پیشنهادی: '+custom.recommendedPlayers+'</p>';
  return;
 }
 const scenario=window.MiniMafiaEngine?.getScenario(selectedScenario);
 if(!scenario){panel.innerHTML='<p class="fineprint">'+(lang==="fa"?"راهنمای این سناریو هنوز آماده نیست.":"A guide for this scenario is not available yet.")+'</p>';return}
 const fa=lang==="fa";
 const teamLabel=team=>({town:fa?"شهروندان":"Town",mafia:fa?"مافیا":"Mafia",secret:fa?"تیم مخفی":"Secret team",independent:fa?"مستقل":"Independent"}[team]||team);
 const teamClass=team=>["town","mafia","secret","independent"].includes(team)?team:"other";
 const roleCards=(scenario.roles||[]).map(role=>
  '<article class="guide-role"><div class="guide-role-head"><strong>'+esc(role.name)+'</strong><span class="guide-team '+teamClass(role.team)+'">'+esc(teamLabel(role.team))+'</span></div><p>'+esc(role.description||"")+'</p></article>'
 ).join("");
 const order=(window.MiniMafiaEngine.getNightOrder(scenario.id,1)||[]).map(step=>
  '<li><span>'+esc(step.label)+'</span></li>'
 ).join("");
 const notes=(scenario.notes||[]).map(note=>'<li>'+esc(note)+'</li>').join("");
 const max=scenario.maxPlayers||59;
 panel.innerHTML=
  '<div class="guide-head"><div><p class="eyebrow">'+(fa?"راهنمای سناریو":"SCENARIO GUIDE")+'</p><h3>'+esc(scenario.name)+'</h3></div><span class="guide-range">'+(fa?"حداقل ":"Min ")+scenario.minPlayers+' · '+(fa?"پیشنهادی ":"Recommended ")+(scenario.recommendedPlayers||"—")+'</span></div>'+
  '<div class="guide-grid"><section><h4>'+(fa?"نقش‌ها و تیم‌ها":"Roles and teams")+'</h4><div class="guide-roles">'+roleCards+'</div></section>'+
  '<section><h4>'+(fa?"ترتیب شب اول":"Night order")+'</h4><ol class="guide-order">'+order+'</ol>'+
  (notes?'<h4 class="guide-notes-title">'+(fa?"یادداشت‌ها":"Notes")+'</h4><ul class="guide-notes">'+notes+'</ul>':"")+'</section></div>'+
  '<p class="fineprint">'+(fa?"ظرفیت این سناریو: ":"Player range: ")+scenario.minPlayers+"–"+max+'</p>';
}
function renderRoster(){
 const scenarioId=$("scenario").value;
 const customScenario=scenarioId.startsWith("custom:")?window.MiniMafiaScenarioLibrary?.get(scenarioId.slice(7)):null;
 const baseScenario=customScenario||window.MiniMafiaEngine?.getScenario(scenarioId);
 const minPlayers=customScenario?.minPlayers??baseScenario?.minPlayers??(scenarioId==="godfather"?11:scenarioId==="zodiac"?10:5);
 const maxPlayers=customScenario?.maxPlayers??baseScenario?.maxPlayers??59;
 $("playerCount").min=minPlayers;$("playerCount").max=maxPlayers;
 const count=Math.max(minPlayers,Math.min(maxPlayers,Number($("playerCount").value)||minPlayers));
 $("playerCount").value=count;
 while(names.length<count)names.push((lang==="fa"?"بازیکن ":"Player ")+(names.length+1));
 names=names.slice(0,count);
 const teamField=$("teamCount").closest("label");
 if(teamField)teamField.classList.toggle("hidden",scenarioId!=="classic");
 $("playerCounter").textContent=names.length+" / ۵۹";
 const root=$("roster");root.innerHTML="";
 const pool=rolePool($("scenario").value,count,Number($("teamCount").value)||Math.max(1,Math.floor(count/4)));
 names.forEach((name,i)=>{
  const row=document.createElement("div");row.className="player-row";
  const roleSelect=$("assignment").value==="manual"?
   '<select class="manual-role" data-role="'+i+'">'+pool.map((r,j)=>'<option value="'+j+'" '+((manualRoles[i]??i)===j?'selected':'')+'>'+esc(r.name)+'</option>').join("")+'</select>':"";
  row.innerHTML='<input class="player-input" maxlength="24" data-name="'+i+'" placeholder="'+esc(tr("player")+" "+(i+1))+'" value="'+esc(name)+'">'+roleSelect+'<div class="seat-controls"><button type="button" data-up="'+i+'" aria-label="up">↑</button><button type="button" data-down="'+i+'" aria-label="down">↓</button></div>';
  root.append(row);
 });
 const maxTeam=scenarioId==="classic"?Math.max(1,Math.floor((count-1)/2)):Math.max(1,count-1);
 $("teamCount").max=maxTeam;
 if(Number($("teamCount").value)>maxTeam)$("teamCount").value=maxTeam;
}
function shuffle(a){const x=a.slice();for(let i=x.length-1;i>0;i--){const j=secureRandomIndex(i+1);[x[i],x[j]]=[x[j],x[i]]}return x}
function snapshot(){if(game)undoStack.push(JSON.stringify(game));if(undoStack.length>40)undoStack.shift()}
function log(message){game.log.unshift({round:game.round,phase:game.phase,message});game.log=game.log.slice(0,80)}
function save(){
 if(!game)return {ok:false,error:"No active game."};
 const timerSnapshot={remainingMs:timerRunning?Math.max(0,timerDeadline-Date.now()):Math.max(0,seconds*1000),running:timerRunning,deadlineAt:timerRunning?timerDeadline:null};
 const result=window.MiniMafiaPersistence.save({game,undoStack:undoStack.slice(-40),timer:timerSnapshot});
 if(!result.ok){console.error("Mini Mafia save failed:",result.error);return result}
 try{localStorage.setItem("mini_mafia_game_v2",JSON.stringify(game));localStorage.setItem("mini_mafia_names",JSON.stringify(names))}catch(error){console.warn("Legacy save mirror failed:",error)}
 return result;
}
function clearSavedGame(){window.MiniMafiaPersistence.clear();try{localStorage.removeItem("mini_mafia_game_v2")}catch{}savedGameCandidate=null;restoreTimerSnapshot=null;undoStack=[];}
function secureRandomIndex(max){
 if(!Number.isInteger(max)||max<=0)return -1;
 if(window.crypto&&typeof window.crypto.getRandomValues==="function"){
  const limit=Math.floor(0x100000000/max)*max,data=new Uint32Array(1);let value;
  do{window.crypto.getRandomValues(data);value=data[0]}while(value>=limit);
  return value%max;
 }
 return Math.floor(Math.random()*max);
}
function unlockNarratorAudio(){try{if("speechSynthesis"in window)speechSynthesis.getVoices();if(!narratorAudioContext)narratorAudioContext=new (window.AudioContext||window.webkitAudioContext)();if(narratorAudioContext.state==="suspended")narratorAudioContext.resume().catch(()=>{})}catch{}}
function startGame(){
 unlockNarratorAudio();
 const n=names.length,team=Number($("teamCount").value),selectedScenario=$("scenario").value;
 const custom=selectedScenario.startsWith("custom:"),customConfig=custom?window.MiniMafiaScenarioLibrary?.get(selectedScenario.slice(7)):null;
 const scenario=custom?"custom":selectedScenario;
 const minPlayers=custom?(customConfig?.minPlayers??60):(scenario==="godfather"?11:scenario==="zodiac"?10:5);
 const maxPlayers=custom?(customConfig?.maxPlayers??0):59;
 if((custom&&!customConfig)||n<minPlayers||n>maxPlayers||names.some(x=>!x.trim())||(!custom&&scenario==="classic"&&(team<1||team*2>=n))){
  toast(lang==="fa"?"تعداد بازیکنان یا تنظیمات سناریو معتبر نیست.":"Player count or scenario settings are invalid.");return;
 }
 const deck=rolePool(selectedScenario,n,team);
 if(!deck||deck.length!==n){toast(lang==="fa"?"ترکیب نقش‌ها با تعداد بازیکنان هماهنگ نیست؛ نقش تکمیل‌کننده و تعداد نقش‌ها را بررسی کن.":"Role composition does not match the player count; check the role slots and filler role.");return}
 let assigned;
 if($("assignment").value==="random")assigned=shuffle(deck);
 else{const picks=names.map((_,i)=>manualRoles[i]??i);if(new Set(picks).size!==n||picks.some(x=>x<0||x>=n)){toast(lang==="fa"?"در حالت دستی هر جایگاه نقش را دقیقاً یک‌بار انتخاب کن.":"In manual mode, assign each role slot exactly once.");return}assigned=picks.map(i=>deck[i])}
 clearSavedGame();
 game={scenario,nightMode:$("nightMode").value||"automatic",scenarioSnapshot:custom?customConfig:null,players:names.map((name,i)=>({id:"p"+(i+1),name:name.trim(),seat:i+1,role:assigned[i],alive:true,vote:null,abilityUses:{}})),phase:"reveal",revealIndex:0,round:1,log:[],winner:null,nostradamusAlignment:null,zodiacChaosChoice:null,previousMatadorTargetId:null,mafiaPreviouslyEliminated:false,nightResolved:false,dayCandidates:[],defenseIndex:0,revoteCandidates:null,voteRecords:{},voteRound:"initial",dayResultResolved:false,lastMoveDeckRemaining:scenario==="godfather"?window.MiniMafiaEngine.LAST_MOVE_CARDS.map(card=>card.id):[],pendingLastMovePlayerId:null,lastMoveCardId:null,lastMoveResolved:false,lastMoveHistory:[],speakerDurationSeconds:60};
 undoStack=[];log(tr("started"));log(tr("roleAssigned"));save();$("setupView").classList.add("hidden");$("gameView").classList.remove("hidden");$("gameTitle").textContent=$("scenario").selectedOptions[0].text;showReveal();renderGame();
}
function showReveal(){$("revealPanel").classList.remove("hidden");$("boardPanel").classList.add("hidden");$("resultPanel").classList.add("hidden");const p=game.players[game.revealIndex];$("revealPlayer").textContent=p.name+" · "+tr("seat")+" "+p.seat;$("roleInfo").classList.add("hidden");$("revealBtn").classList.remove("hidden");$("nextRevealBtn").classList.add("hidden")}
function revealRole(){unlockNarratorAudio();const p=game.players[game.revealIndex];$("roleName").textContent=p.role.name;$("roleTeam").textContent=(p.role.team==="secret"||p.role.team==="mafia")?tr("secretTeam"):p.role.team==="independent"?(lang==="fa"?"مستقل":"Independent"):tr("citizen");$("roleDesc").textContent=p.role.desc||p.role.description||"";$("roleInfo").classList.remove("hidden");$("revealBtn").classList.add("hidden");$("nextRevealBtn").classList.remove("hidden")}
function nextReveal(){
 unlockNarratorAudio();snapshot();game.revealIndex++;
 if(game.revealIndex<game.players.length){save();showReveal();return}
 const transition=window.MiniMafiaEngine.transitionPhase(game,"night");
 if(!transition.ok){undoStack.pop();game.revealIndex=Math.max(0,game.players.length-1);toast(transition.error);return}
 game=transition.state;log(tr("nightStart"));save();showBoard();renderGame();
}
function showBoard(){$("revealPanel").classList.add("hidden");$("boardPanel").classList.remove("hidden");$("resultPanel").classList.add("hidden");renderBoard()}
let narratorWorker=null,narratorReady=false,narratorLoading=false,narratorPendingText="",narratorCurrentText="",narratorActiveId=0,narratorAudioContext=null,narratorGainNode=null,narratorSources=[],narratorNextPlayAt=0,narratorGenerating=false,narratorFallbackSpeaking=false,narratorFallbackStarted=false,narratorCacheChecked=false,narratorLoadRequested=false;
let nightFlowBusy=false,customNightVoiceBusy=false,nightRoleTimerInterval=null;
function setNarration(text){$("narration").textContent=text}
function narratorStatus(text,progress=null){
 const status=$("voiceStatus");if(status)status.textContent=text;
 const bar=$("voiceProgress");if(bar){bar.hidden=progress===null;bar.value=progress===null?0:progress}
}
function stopNarratorAudio(){
 narratorActiveId++;narratorGenerating=false;narratorFallbackSpeaking=false;narratorFallbackStarted=false;narratorPendingText="";
 if(narratorWorker)narratorWorker.postMessage({type:"cancel",id:narratorActiveId-1});
 narratorSources.forEach(source=>{try{source.stop()}catch{}});
 if("speechSynthesis"in window)speechSynthesis.cancel();
 narratorSources=[];narratorNextPlayAt=0;
}
function queueNarratorChunk(samples,sampleRate){
 if(!narratorAudioContext)narratorAudioContext=new (window.AudioContext||window.webkitAudioContext)({sampleRate});
 if(!narratorGainNode){narratorGainNode=narratorAudioContext.createGain();narratorGainNode.connect(narratorAudioContext.destination)}
 narratorGainNode.gain.value=Number($("narratorVolume")?.value??.9);
 if(narratorAudioContext.state==="suspended")narratorAudioContext.resume().catch(()=>{});
 const buffer=narratorAudioContext.createBuffer(1,samples.length,sampleRate);
 buffer.getChannelData(0).set(samples);
 const source=narratorAudioContext.createBufferSource();source.buffer=buffer;source.connect(narratorGainNode);
 const startAt=Math.max(narratorAudioContext.currentTime+.015,narratorNextPlayAt);
 source.start(startAt);narratorNextPlayAt=startAt+buffer.duration+.10;narratorSources.push(source);
 source.onended=()=>{narratorSources=narratorSources.filter(item=>item!==source)};
}
function preferredSystemVoice(language){
 if(!("speechSynthesis"in window))return null;
 const voices=speechSynthesis.getVoices()||[],pattern=language==="fa"?/^fa([_-]|$)/i:/^en([_-]|$)/i;
 return voices.find(voice=>pattern.test(voice.lang))||null;
}
function fallbackNarration(text,force=false){
 if(!text||!("speechSynthesis"in window)||!("SpeechSynthesisUtterance"in window))return false;
 const isFa=/[\\u0600-\\u06FF]/.test(text),voice=preferredSystemVoice(isFa?"fa":"en");
 if(isFa&&!voice&&!force)return false;
 const utterance=new SpeechSynthesisUtterance(text);
 utterance.lang=voice?.lang||(isFa?"fa-IR":"en-US");
 utterance.rate=Number($("narratorSpeed")?.value||.94);
 utterance.volume=Number($("narratorVolume")?.value??.9);
 if(voice)utterance.voice=voice;
 utterance.onstart=()=>{narratorFallbackStarted=true;narratorFallbackSpeaking=true};
 utterance.onend=()=>{narratorFallbackStarted=false;narratorFallbackSpeaking=false};
 utterance.onerror=()=>{narratorFallbackStarted=false;narratorFallbackSpeaking=false;narratorStatus(lang==="fa"?"صدای مرورگر در دسترس نیست؛ متن اعلان نمایش داده می‌شود.":"Browser speech is unavailable; narration text remains visible.")};
 speechSynthesis.cancel();narratorFallbackStarted=false;narratorFallbackSpeaking=true;
 try{speechSynthesis.speak(utterance);return true}catch(error){narratorFallbackStarted=false;narratorFallbackSpeaking=false;return false}
}
function requestNeuralNarration(text){
 narratorCurrentText=text;narratorPendingText=text;narratorLoadRequested=true;ensureNarrator();
 if(narratorWorker&&narratorCacheChecked&&!narratorReady&&!narratorLoading)prepareNarrator();
 narratorStatus(lang==="fa"?"موتور گفتار فارسی در حال آماده‌سازی است؛ دریافت نخستین مدل حدود ۴۶ مگابایت است.":"Preparing the neural narrator; the first model download is about 46 MB.");
}

function ensureNarrator(){
 if(narratorWorker)return;
 if(!("Worker"in window)){narratorStatus(lang==="fa"?"مرورگر از موتور گوینده پشتیبانی نمی‌کند.":"This browser does not support the narrator worker.");return}
 narratorLoading=false;narratorCacheChecked=false;
 narratorWorker=new Worker("./voice-worker.js");
 narratorWorker.onmessage=event=>{
  const message=event.data;
  if(message.type==="cache_status"){
   narratorCacheChecked=true;
   if(narratorLoadRequested){
    narratorLoading=true;narratorStatus(message.cached?(lang==="fa"?"مدل ذخیره‌شده در حال بارگذاری است…":"Loading the cached voice model…"):(lang==="fa"?"دریافت اولیهٔ مدل گفتار آغاز شد؛ حدود ۴۶ مگابایت.":"Downloading the voice model for the first time; about 46 MB."),0);
    narratorWorker.postMessage({type:"load"});
   }else{
    narratorLoading=false;
    narratorStatus(message.cached?(lang==="fa"?"مدل گفتار فارسی ذخیره شده است.":"The Persian voice model is cached."):(lang==="fa"?"گویندهٔ سیستم فعال است؛ در نبود صدای فارسی، مدل گفتار خودکار آماده می‌شود.":"System speech is available; the neural voice will load automatically if no Persian voice exists."));
   }
  }else if(message.type==="status"){
   narratorLoading=true;
   const percent=message.progress==null?null:Math.round(message.progress*100);
   narratorStatus(message.text.includes("cached")?(lang==="fa"?"در حال بارگذاری مدل ذخیره‌شده…":"Loading cached voice model…"):(lang==="fa"?"در حال دریافت و آماده‌سازی صدای فارسی…":"Downloading and preparing Persian speech…"),message.progress);
   if(percent!==null)$("voiceStatus").dataset.progress=String(percent);
  }else if(message.type==="ready"){
   narratorReady=true;narratorLoading=false;narratorStatus(lang==="fa"?"گویندهٔ فارسی آماده است.":"Narrator is ready.",1);
   if(narratorPendingText){const text=narratorPendingText;narratorPendingText="";speakNarration(text)}
  }else if(message.type==="chunk"&&message.id===narratorActiveId){
   try{queueNarratorChunk(message.audio,message.sampleRate)}catch(error){narratorGenerating=false;narratorReady=false;narratorStatus(lang==="fa"?"پخش صدای آفلاین ناموفق بود؛ صدای سیستم جایگزین می‌شود.":"Offline audio playback failed; switching to system speech.");fallbackNarration(narratorCurrentText,true)}
  }else if(message.type==="done"&&message.id===narratorActiveId){
   narratorLoading=false;narratorGenerating=false;narratorStatus(lang==="fa"?"خواندن اعلان تمام شد.":"Narration finished.",1);
  }else if(message.type==="error"){
   const fallbackText=narratorPendingText||(narratorGenerating?narratorCurrentText:"");
   narratorLoading=false;narratorGenerating=false;narratorStatus((lang==="fa"?"خطای گوینده: ":"Narrator error: ")+message.message);
   narratorPendingText="";narratorReady=false;if(fallbackText)fallbackNarration(fallbackText,true);
  }
 };
 narratorWorker.onerror=()=>{const fallbackText=narratorPendingText||(narratorGenerating?narratorCurrentText:"");narratorReady=false;narratorLoading=false;narratorGenerating=false;narratorWorker=null;narratorStatus(lang==="fa"?"موتور گفتار بارگذاری نشد؛ از صدای سیستم استفاده می‌شود.":"Voice engine failed; using system speech.");if(fallbackText)fallbackNarration(fallbackText,true);narratorPendingText=""};
 narratorWorker.postMessage({type:"check_cache"});
}
function prepareNarrator(){
 narratorLoadRequested=true;ensureNarrator();
 if(!narratorWorker||narratorReady||narratorLoading||!narratorCacheChecked)return;
 narratorLoading=true;narratorStatus(lang==="fa"?"دریافت اولیهٔ مدل گفتار آغاز شد؛ حدود ۴۶ مگابایت.":"Downloading the voice model for the first time; about 46 MB.",0);
 narratorWorker.postMessage({type:"load"});
}
function speakNarration(text=$("narration").textContent){
 const clean=String(text||"").trim();if(!clean)return;
 stopNarratorAudio();narratorCurrentText=clean;narratorPendingText="";
 const isFa=/[\\u0600-\\u06FF]/.test(clean);
 if(narratorReady){
  try{if(!narratorAudioContext)narratorAudioContext=new (window.AudioContext||window.webkitAudioContext)({sampleRate:24000});if(narratorAudioContext.state==="suspended")narratorAudioContext.resume().catch(()=>{})}
  catch(error){narratorStatus(lang==="fa"?"خروجی صوتی این دستگاه در دسترس نیست.":"Audio output is unavailable.");fallbackNarration(clean,true);return}
  narratorActiveId++;narratorStatus(lang==="fa"?"در حال تولید گفتار فارسی…":"Generating narration…");narratorGenerating=true;
  narratorWorker.postMessage({type:"speak",id:narratorActiveId,text:clean,voice:$("narratorVoice")?.value||"voa_man",speed:Number($("narratorSpeed")?.value||.94),pitchShift:0,pitchRange:1.05});return;
 }
 if(fallbackNarration(clean)){narratorStatus(lang==="fa"?"گویندهٔ سیستم در حال خواندن اعلان است.":"System narrator is speaking.");return}
 if(isFa&&"Worker"in window){requestNeuralNarration(clean);return}
 narratorStatus(lang==="fa"?"صدای مناسب در دسترس نیست؛ متن اعلان نمایش داده می‌شود.":"No suitable voice is available; narration text is displayed.");
 fallbackNarration(clean,true);
}

function pauseNarratorAudio(){
 if(narratorAudioContext&&narratorAudioContext.state==="running")narratorAudioContext.suspend().catch(()=>{});
 if("speechSynthesis"in window&&speechSynthesis.speaking)speechSynthesis.pause();
 narratorStatus(lang==="fa"?"پخش صدا مکث شده است.":"Narration paused.");
}
function resumeNarratorAudio(){
 if(narratorAudioContext&&narratorAudioContext.state==="suspended")narratorAudioContext.resume().catch(()=>{});
 if("speechSynthesis"in window&&speechSynthesis.paused)speechSynthesis.resume();
 narratorStatus(lang==="fa"?"ادامهٔ پخش صدا.":"Narration resumed.");
}
function announce(text){setNarration(text);speakNarration(text)}
async function announceAndWait(text){
 const clean=String(text||"").trim();if(!clean)return;setNarration(clean);speakNarration(clean);
 const started=Date.now(),maxWait=narratorPendingText===clean?75000:Math.min(75000,Math.max(12000,clean.length*260));let quietSince=0;
 await new Promise(resolve=>{const poll=()=>{
  const audioBusy=narratorSources.length>0||(narratorAudioContext&&narratorAudioContext.currentTime+0.03<narratorNextPlayAt);
  const busy=narratorPendingText===clean||narratorGenerating||narratorFallbackSpeaking||audioBusy;
  if(narratorFallbackSpeaking&&!narratorFallbackStarted&&Date.now()-started>5000){if("speechSynthesis"in window)speechSynthesis.cancel();narratorFallbackSpeaking=false}
  if(!busy&&Date.now()-started>250){if(!quietSince)quietSince=Date.now();if(Date.now()-quietSince>350)return resolve()}else quietSince=0;
  if(Date.now()-started>maxWait){stopNarratorAudio();narratorStatus(lang==="fa"?"پخش اعلان بیش از حد طول کشید؛ جریان بازی ادامه می‌یابد.":"Narration timed out; game flow will continue.");return resolve()}
  setTimeout(poll,100)};poll()});
}
function renderBoard(){
 const isNight=game.phase==="night",isDiscussion=game.phase==="discussion",isDayFlow=["nomination","defense"].includes(game.phase),isLastMove=game.phase==="last_move";
 const phaseName=game.phase==="night"?"night":game.phase==="discussion"?"discussion":game.phase==="nomination"?"nomination":game.phase==="defense"?"defense":isLastMove?(lang==="fa"?"کارت حرکت آخر":"Last move"):"voting";
 $("phaseLabel").textContent=tr(game.phase==="night"?"night":game.phase==="discussion"?"discussion":game.phase==="nomination"?"nomination":game.phase==="defense"?"defense":game.phase==="voting"?"voting":"day");
 if(isLastMove)$("phaseLabel").textContent=phaseName;
 $("roundLabel").textContent=(isNight?tr("night"):tr("day"))+" "+game.round;
 $("roundCount").textContent=game.round;
 $("boardTitle").textContent=isLastMove?(lang==="fa"?"کارت حرکت آخر":"Last move"):((isNight?tr("night"):tr("day"))+" "+game.round);
 const hasAutomatedNight=game.scenario==="godfather"||game.scenario==="classic"||game.scenario==="zodiac";
 if(isNight&&hasAutomatedNight&&(game.scenario==="zodiac"||game.nightMode!=="manual")&&!game.nightResolved)ensureNightFlow();
 const isCustomNight=game.scenario==="custom";
 let customScheduleChanged=false;
 if(isNight&&isCustomNight&&(game.customNightRound!==game.round||!Array.isArray(game.customNightActions))){
  game.customNightActions=window.MiniMafiaEngine.buildCustomNightSchedule(game.players,game.scenarioSnapshot,game.round);
  game.customNightRound=game.round;
  customScheduleChanged=true;
 }
 const customNightComplete=isCustomNight&&Array.isArray(game.customNightActions)&&game.customNightActions.every(step=>step.status!=="pending");
 $("nightResult").classList.toggle("hidden",!isNight||(hasAutomatedNight&&game.scenario!=="zodiac")||(isCustomNight&&(!customNightComplete||game.nightResolved))||(game.scenario==="zodiac"&&game.nightResolved));
 $("nightActionsPanel").classList.toggle("hidden",!isNight||(!hasAutomatedNight&&!isCustomNight)||((game.scenario==="godfather"||game.scenario==="zodiac")&&game.nightResolved)||(isCustomNight&&game.nightResolved));
 $("votingPanel").classList.toggle("hidden",game.phase!=="voting");
 $("dayActionsPanel").classList.toggle("hidden",!isDayFlow);
 $("speakerPanel").classList.toggle("hidden",!isDiscussion);
 $("lastMovePanel").classList.toggle("hidden",!isLastMove);
 $("nextPhaseBtn").classList.toggle("hidden",isDayFlow||isLastMove);
 const nostradamusPanel=$("nostradamusPanel");
 if(nostradamusPanel)nostradamusPanel.classList.toggle("hidden",!(isNight&&game.nightResolved&&game.scenario==="godfather"&&game.round===1&&game.nostradamusAlignment===null&&game.players.some(p=>p.alive&&p.role.id==="nostradamus")));
 const chaosPanel=$("zodiacChaosPanel");
 if(chaosPanel)chaosPanel.classList.toggle("hidden",!(game.scenario==="zodiac"&&game.players.filter(p=>p.alive).length===3&&game.players.some(p=>p.alive&&p.role.team==="independent")&&game.zodiacChaosChoice===null));
 const godfatherHandshakePanel=$("godfatherHandshakePanel");
 if(godfatherHandshakePanel){
  const endgame=game.scenario==="godfather"?window.MiniMafiaEngine.evaluateGodfatherEndgame(game.players,game.nostradamusAlignment,game.godfatherHandshakePair):{status:"continue"};
  const waiting=endgame.status==="awaiting_handshake"||endgame.status==="awaiting_alignment";
  godfatherHandshakePanel.classList.toggle("hidden",!waiting||game.phase==="finished"||isLastMove);
  if(waiting){
   const select=$("godfatherHandshakePair"),button=$("resolveGodfatherHandshake"),hint=$("godfatherHandshakeHint");
   if(select)select.value=game.godfatherHandshakePair||"";
   const alignmentMissing=endgame.status==="awaiting_alignment";
   if(select)select.disabled=alignmentMissing;
   if(button)button.disabled=alignmentMissing;
   if(hint)hint.textContent=alignmentMissing
    ?(lang==="fa"?"هم‌پیمانی نوستراداموس در وضعیت ذخیره‌شده ثبت نشده است؛ نتیجه را بدون این اطلاعات نمی‌توان تعیین کرد.":"Nostradamus alignment is missing from the saved game; the finale cannot be resolved safely.")
    :(lang==="fa"?"اگر شهروند و نوستراداموس دست بدهند، شهروند برنده است. اگر مافیا با هرکدام از آن دو دست بدهد، مافیا برنده می‌شود؛ نوستراداموس فقط در حالت هم‌پیمانی با مافیا و دست دادن با مافیا نیز برنده است.":"Town wins if Town and Nostradamus shake hands. Mafia wins if Mafia shakes hands with either player; Nostradamus co-wins only when aligned with Mafia and shaking hands with Mafia.");
  }
 }
 const customWinnerPanel=$("customWinnerPanel");
 if(customWinnerPanel){
  const manualCustom=game.scenario==="custom"&&game.scenarioSnapshot?.winnerRule==="manual";
  customWinnerPanel.classList.toggle("hidden",!manualCustom);
  if(manualCustom){
   const select=$("customWinnerChoice"),previous=select.value;
   const labels={town:lang==="fa"?"شهروندان":"Town",mafia:lang==="fa"?"مافیا":"Mafia",independent:lang==="fa"?"مستقل":"Independent"};
   select.innerHTML='<option value="">'+(lang==="fa"?"انتخاب تیم":"Select team")+'</option>'+game.scenarioSnapshot.factions.map(team=>'<option value="'+esc(team)+'">'+esc(labels[team]||team)+'</option>').join("");
   if(game.scenarioSnapshot.factions.includes(previous))select.value=previous;
  }
 }
 $("nextPhaseBtn").textContent=isNight?tr("toDay"):game.phase==="discussion"?(lang==="fa"?"شروع نامزدگیری":"Start nominations"):(lang==="fa"?"شروع شب بعد":"Start next night");
 if(isNight)setNarration("شب فرا رسیده است. همهٔ بازیکنان چشم‌های خود را ببندند.");
 else if(game.phase==="discussion")setNarration(tr("dayStart"));
 else if(game.phase==="nomination")setNarration(lang==="fa"?"نامزدهای خروج روز را مشخص کنید.":"Select the players nominated for elimination.");
 else if(game.phase==="defense")setNarration(lang==="fa"?"بازیکن نامزدشده فرصت دفاع دارد.":"The nominated player has a defense turn.");
 else if(isLastMove)setNarration(lang==="fa"?"بازیکن خارج‌شده کارت حرکت آخر را انتخاب می‌کند.":"The eliminated player selects a last-move card.");
 else setNarration(tr("voteStart"));
 const target=$("nightTarget");
 target.innerHTML='<option value="">'+tr("noElimination")+'</option>'+game.players.filter(p=>p.alive).map(p=>'<option value="'+game.players.indexOf(p)+'">'+esc(p.name)+'</option>').join("");
 if(isNight&&(hasAutomatedNight||isCustomNight))renderNightActions();
 else if(!isNight)$("nightActionsPanel").innerHTML="";
 if(isNight&&hasAutomatedNight&&(game.scenario==="zodiac"||game.nightMode!=="manual")&&!game.nightResolved){restoreNightFlowInputs();renderNightFlowUI();maybeStartNightNarration()}
 if(isNight&&isCustomNight&&game.nightMode!=="manual"&&!game.nightResolved)maybeStartCustomNightNarration();

 renderSpeakerPanel();renderDayActions();renderLastMove();renderStatus();renderLog();renderNightReport();
 if(game.phase==="voting")renderVotes();
 if(customScheduleChanged)save();
 renderGame();
}

function renderLastMove(){
 const panel=$("lastMovePanel");if(!panel||game.phase!=="last_move")return;
 const player=game.players.find(p=>p.id===game.pendingLastMovePlayerId);
 if(!player){panel.innerHTML='<p class="muted">'+(lang==="fa"?"بازیکن در انتظار کارت پیدا نشد.":"Pending player not found.")+'</p>';return}
 if(!game.lastMoveCardId){
  const remaining=game.lastMoveDeckRemaining||[];
  panel.innerHTML='<p class="eyebrow">'+(lang==="fa"?"آخرین حرکت":"LAST MOVE")+'</p><h3>'+esc(player.name)+'</h3><p class="muted">'+(lang==="fa"?"یک کارت پشت‌ورو انتخاب کن؛ کارت به‌صورت تصادفی از بستهٔ باقی‌مانده آشکار می‌شود.":"Pick a face-down card; one remaining card will be revealed at random.")+'</p><div class="last-move-deck">'+Array.from({length:remaining.length},(_,i)=>'<button type="button" class="last-move-back" data-draw-lastmove="1" aria-label="'+(lang==="fa"?"انتخاب کارت ":"Choose card ")+(i+1)+'"><span>✦</span><small>'+String(i+1).padStart(2,"0")+'</small></button>').join("")+'</div>';
  if(!remaining.length)panel.innerHTML+='<p class="muted">'+(lang==="fa"?"کارتی باقی نمانده است.":"No cards remain.")+'</p><button class="btn primary" data-finish-lastmove="1">'+(lang==="fa"?"ادامه بازی":"Continue")+'</button>';
  return;
 }
 const card=window.MiniMafiaEngine.LAST_MOVE_CARDS.find(item=>item.id===game.lastMoveCardId);
 if(!card){panel.innerHTML='<p>Unknown card</p>';return}
 const fa=lang==="fa",title=fa?card.fa:card.en,description=fa?card.faDescription:card.enDescription;
 const targets=game.players.filter(p=>p.alive&&p.id!==player.id);
 const options=targets.map(p=>'<option value="'+esc(p.id)+'">'+p.seat+". "+esc(p.name)+'</option>').join("");
 let action="";
 if(card.id==="silence_sheep"){
  action='<label class="field"><span>'+(fa?"بازیکن اول":"First player")+'</span><select id="lastMoveTarget1"><option value="">'+(fa?"انتخاب":"Select")+'</option>'+options+'</select></label><label class="field"><span>'+(fa?"بازیکن دوم":"Second player")+'</span><select id="lastMoveTarget2"><option value="">'+(fa?"انتخاب":"Select")+'</option>'+options+'</select></label>';
 }else if(card.id==="handcuff"||card.id==="face_change"){
  action='<label class="field"><span>'+(fa?"بازیکن هدف":"Target player")+'</span><select id="lastMoveTarget"><option value="">'+(fa?"انتخاب":"Select")+'</option>'+options+'</select></label>';
 }else if(card.id==="beautiful_mind"){
  const roles=[...new Map(game.players.filter(p=>p.role&&p.role.id).map(p=>[p.role.id,p.role])).values()];
  action='<label class="field"><span>'+(fa?"بازیکن هدف":"Target player")+'</span><select id="lastMoveTarget"><option value="">'+(fa?"انتخاب":"Select")+'</option>'+options+'</select></label><label class="field"><span>'+(fa?"حدس نقش":"Role guess")+'</span><select id="lastMoveRole"><option value="">'+(fa?"انتخاب نقش":"Select role")+'</option>'+roles.map(role=>'<option value="'+esc(role.id)+'">'+esc(role.name||role.id)+'</option>').join("")+'</select></label>';
 }
 panel.innerHTML='<p class="eyebrow">'+(fa?"کارت آشکارشده":"REVEALED CARD")+'</p><div class="last-move-card"><span class="card-symbol">✦</span><h3>'+esc(title)+'</h3><p>'+esc(description)+'</p></div>'+action+'<button type="button" class="btn primary" data-apply-lastmove="1">'+(fa?"اجرای کارت و ادامه بازی ←":"Apply card and continue →")+'</button>';
}
function applyLastMove(action){
 const playerId=game.pendingLastMovePlayerId,cardId=game.lastMoveCardId;
 const result=window.MiniMafiaEngine.resolveLastMove(game.players,{playerId,cardId,...action},{nextRound:game.round+1});
 if(!result.ok){toast(result.error);return}
 snapshot();game.players=result.players;game.lastMoveResolved=true;
 game.lastMoveHistory=Array.isArray(game.lastMoveHistory)?game.lastMoveHistory:[];
 const targetIds=action.targetIds||[action.targetId].filter(Boolean);
 game.lastMoveHistory.push({round:game.round,playerId,cardId,targetIds,guessedRoleId:action.guessedRoleId||null,success:result.success});
 const names=id=>game.players.find(p=>p.id===id)?.name||id;
 result.events.forEach(event=>{
  if(event.type==="identity_revealed"){
   const exited=game.players.find(p=>p.id===event.playerId);
   log(lang==="fa"?"نقش "+names(event.playerId)+" آشکار شد: "+(exited?.role?.name||"—"):"Identity revealed for "+names(event.playerId)+": "+(exited?.role?.name||"—"));
  }else if(event.type==="silenced")log(lang==="fa"?"وضعیت سکوت روز بعد برای "+event.targetIds.map(names).join(" و ")+" ثبت شد.":"Next-day silence marked for "+event.targetIds.map(names).join(" and "));
  else if(event.type==="handcuffed")log(lang==="fa"?"توانایی شب بعد "+names(event.targetId)+" مسدود شد.":"Next-night ability blocked for "+names(event.targetId));
  else if(event.type==="face_changed")log(lang==="fa"?"نقش "+names(event.playerId)+" و "+names(event.targetId)+" جابه‌جا شد.":"Roles swapped between "+names(event.playerId)+" and "+names(event.targetId));
  else if(event.type==="returned")log(lang==="fa"?"حدس درست بود؛ "+names(event.playerId)+" به بازی بازگشت.":"Correct guess: "+names(event.playerId)+" returned to the game.");
  else if(event.type==="guess_missed")log(lang==="fa"?"حدس ذهن زیبا درست نبود؛ بازیکن خارج‌شده باقی ماند.":"Beautiful Mind guess was incorrect; the player remains eliminated.");
 });
 const transition=window.MiniMafiaEngine.transitionPhase(game,"night");
 if(!transition.ok){toast(transition.error);return}
 game=transition.state;
 const winner=checkWinner();
 if(winner){game.winner=winner;showWinner();return}
 log(lang==="fa"?"شب بعد آغاز شد.":"The next night begins.");
 save();renderBoard();
}
function renderSpeakerPanel(){
 const panel=$("speakerPanel");if(!panel)return;
 if(game.phase!=="discussion"){panel.classList.add("hidden");return}
 if(!Array.isArray(game.speakerOrder)||game.speakerOrderRound!==game.round){
  game.speakerOrder=game.players.filter(p=>p.alive).sort((a,b)=>a.seat-b.seat).map(p=>p.id);
  game.speakerOrderRound=game.round;game.speakerIndex=-1;game.speakerSkippedIds=[];
 }
 if(![30,45,60,90,120].includes(game.speakerDurationSeconds))game.speakerDurationSeconds=60;
 const order=game.speakerOrder,index=Number.isInteger(game.speakerIndex)?game.speakerIndex:-1;
 const currentId=index>=0&&index<order.length?order[index]:null;
 const current=game.players.find(p=>p.id===currentId);
 const done=index>=order.length;
 const durationOptions=[30,45,60,90,120].map(value=>'<option value="'+value+'" '+(game.speakerDurationSeconds===value?"selected":"")+'>'+value+' '+(lang==="fa"?"ثانیه":"sec")+'</option>').join("");
 const chips=order.map((id,i)=>{
  const p=game.players.find(x=>x.id===id);if(!p)return "";
  const skipped=(game.speakerSkippedIds||[]).includes(id);
  const silenced=p.alive&&Number.isInteger(p.silencedUntilRound)&&p.silencedUntilRound>=game.round;
  const state=i===index?"current":i<index?(skipped?"silenced":"completed"):(silenced?"silenced":"waiting");
  const label=state==="current"?(lang==="fa"?"در حال صحبت":"Speaking"):state==="completed"?(lang==="fa"?"انجام شد":"Done"):state==="silenced"?(lang==="fa"?"سکوت":"Silenced"):(lang==="fa"?"در صف":"Queued");
  return '<span class="speaker-chip '+state+'"><b>'+p.seat+'</b><span>'+esc(p.name)+'</span><small>'+label+'</small></span>';
 }).join("");
 panel.classList.remove("hidden");
 panel.innerHTML='<h3>'+(lang==="fa"?"ترتیب صحبت روز":"Day speaking order")+'</h3>'+
  '<p class="speaker-current">'+(current?(lang==="fa"?"نوبت صحبت: ":"Current speaker: ")+esc(current.name):done?(lang==="fa"?"همهٔ نوبت‌های مجاز تمام شده‌اند.":"All eligible speaking turns are complete."):(lang==="fa"?"برای آغاز، نوبت بعدی را بزن.":"Press next to begin the speaking order."))+'</p>'+
  '<div class="speaker-queue">'+chips+'</div>'+
  '<div class="speaker-actions"><label class="speaker-duration"><span>'+(lang==="fa"?"زمان هر نوبت":"Time per turn")+'</span><select id="speakerDuration">'+durationOptions+'</select></label>'+
  '<span class="fineprint">'+(lang==="fa"?"بازیکنان ساکت‌شده خودکار از صف عبور داده می‌شوند.":"Silenced players are automatically skipped.")+'</span>'+
  '<button id="nextSpeakerBtn" class="btn primary" '+(done?"disabled":"")+'>'+(done?(lang==="fa"?"گفت‌وگو تکمیل شد":"Discussion complete"):index<0?(lang==="fa"?"شروع نوبت صحبت":"Start speaking"): (lang==="fa"?"نفر بعدی":"Next speaker"))+'</button></div>';
}
function advanceDiscussionSpeaker(){
 if(game.phase!=="discussion")return;
 const result=window.MiniMafiaEngine.advanceSpeaker(game);
 if(!result.ok){toast(result.error);return}
 if(result.done&&result.state.speakerIndex===game.speakerIndex){toast(lang==="fa"?"نوبت‌های صحبت قبلاً تمام شده‌اند.":"Speaking turns are already complete.");return}
 snapshot();game=result.state;
 stopTimer();
 if(result.currentSpeakerId){seconds=game.speakerDurationSeconds;updateTimer();startTimer()}
 else{seconds=0;updateTimer()}
 result.skippedIds.forEach(id=>{
  const p=game.players.find(x=>x.id===id);
  if(p)log(lang==="fa"?p.name+" به‌دلیل سکوت از نوبت صحبت عبور داده شد.":p.name+" was skipped because of silence.");
 });
 if(result.currentSpeakerId){
  const p=game.players.find(x=>x.id===result.currentSpeakerId);
  log(lang==="fa"?"نوبت صحبت "+p.name+" آغاز شد.":p.name+" begins speaking.");
 }else log(lang==="fa"?"تمام نوبت‌های مجاز صحبت انجام شد.":"All eligible speaking turns are complete.");
 save();renderBoard();
}
function renderDayActions(){
 const panel=$("dayActionsPanel");if(!panel)return;
 if(game.phase==="nomination"){
  const candidates=new Set(game.dayCandidates||[]),available=game.players.filter(p=>p.alive&&!candidates.has(p.id));
  panel.innerHTML='<h3>'+(lang==="fa"?"نامزدهای خروج":"Nominations")+'</h3><div class="day-flow-row"><select id="nominationSelect"><option value="">'+(lang==="fa"?"انتخاب بازیکن":"Select player")+'</option>'+available.map(p=>'<option value="'+esc(p.id)+'">'+p.seat+'. '+esc(p.name)+'</option>').join("")+'</select><button id="addNomination" class="btn quiet">'+(lang==="fa"?"افزودن نامزد":"Add candidate")+'</button></div><div class="candidate-list">'+(game.dayCandidates||[]).map(id=>{const p=game.players.find(x=>x.id===id);return p?'<div class="candidate-chip"><span>'+p.seat+'. '+esc(p.name)+'</span><button data-remove-candidate="'+esc(id)+'" class="tiny">×</button></div>':""}).join("")+'</div><button id="finishNomination" class="btn primary">'+(lang==="fa"?"پایان نامزدگیری و شروع دفاعیه ←":"Finish nominations and start defenses →")+'</button>';
 }else if(game.phase==="defense"){
  const list=game.dayCandidates||[],index=game.defenseIndex||0,p=game.players.find(x=>x.id===list[index]);
  panel.innerHTML='<p class="eyebrow">'+(lang==="fa"?"دفاعیه":"DEFENSE")+' · '+Math.min(index+1,list.length)+' / '+list.length+'</p><h3>'+(p?esc(p.name):"—")+'</h3><p class="muted">'+(lang==="fa"?"زمان دفاع این نامزد را با زمان‌سنج بالای میز مدیریت کن.":"Use the table timer above for this candidate's defense.")+'</p><button id="nextDefense" class="btn primary">'+(index+1>=list.length?(lang==="fa"?"پایان دفاعیه و شروع رأی‌گیری ←":"Finish defenses and start voting →"):(lang==="fa"?"پایان دفاع این بازیکن و نفر بعد":"Next defense"))+'</button>';
 }else panel.innerHTML="";
}
function renderStatus(){
 const alive=game.players.filter(p=>p.alive).length;
 $("aliveCount").textContent=alive;$("outCount").textContent=game.players.length-alive;
 $("statusList").innerHTML=game.players.map(p=>{
  const note=p.alive&&p.silencedUntilRound>=game.round&&["discussion","nomination","defense"].includes(game.phase)
   ?(lang==="fa"?" · سکوت":" · SILENCED")
   :p.alive&&p.handcuffedUntilRound>=game.round&&game.phase==="night"
    ?(lang==="fa"?" · دستبند شب":" · BLOCKED"):"";
  return '<div class="status-item '+(p.alive?"":"dead")+'"><span>'+p.seat+". "+esc(p.name)+'</span><span>'+(p.alive?tr("aliveStatus"):tr("deadStatus"))+esc(note)+'</span></div>';
 }).join("");
}

function renderLog(){$("eventLog").innerHTML=game.log.map(x=>"<li>"+esc(x.message)+" <small>("+esc(x.phase)+" "+x.round+")</small></li>").join("")}
function renderVotes(){
 const rows=$("voteRows"),countButton=$("countVotes"),finished=game.dayResultResolved===true;
 if(finished){
  rows.innerHTML='<p class="muted">'+(lang==="fa"?"نتیجهٔ رأی‌گیری ثبت شده است. برای ادامه، شب بعد را از کنترل بالای میز آغاز کن.":"The vote result is confirmed. Start the next night from the table controls.")+'</p>';
  countButton.disabled=true;
 }else{
  countButton.disabled=false;
  const candidateIds=game.revoteCandidates?.length?game.revoteCandidates:(game.dayCandidates?.length?game.dayCandidates:game.players.filter(p=>p.alive).map(p=>p.id));
  $("voteTitle").textContent=(lang==="fa"?"رأی‌گیری ":"Voting ")+(game.voteRound==="revote"?(lang==="fa"?"مجدد":"· Revote"):"");
  rows.innerHTML=game.players.filter(p=>p.alive).map(p=>'<div class="vote-row"><span>'+esc(p.name)+'</span><select data-vote-voter="'+esc(p.id)+'"><option value="">'+tr("none")+'</option>'+candidateIds.map(id=>game.players.find(x=>x.id===id)).filter(x=>x&&x.alive&&x.id!==p.id).map(x=>'<option value="'+esc(x.id)+'" '+(game.voteRecords?.[p.id]===x.id?"selected":"")+'>'+x.seat+'. '+esc(x.name)+'</option>').join("")+'</select></div>').join("");
 }
 $("finishWithoutElimination").classList.toggle("hidden",finished);
}

function renderGame(){if(!game)return;renderStatus();renderLog();$("phaseLabel").textContent=game.phase==="last_move"?(lang==="fa"?"کارت حرکت آخر":"Last move"):tr(game.phase==="reveal"?"privateReveal":game.phase);$("roundLabel").textContent=(game.phase==="night"?tr("night"):tr("day"))+" "+game.round}
function eliminate(index,reason,skipSnapshot=false){
 if(index===null||index===undefined)return;
 const player=game.players[index];
 if(!player||!player.alive)return;
 if(!skipSnapshot)snapshot();
 if(reason==="vote"||reason==="revote-tie"){
  game.dayResultResolved=true;
  if(game.scenario==="godfather"&&Array.isArray(game.lastMoveDeckRemaining)&&game.lastMoveDeckRemaining.length){
   player.alive=false;player.eliminatedRound=game.round;player.eliminationPhase="day";player.eliminationSource=reason;player.vote=null;
   if(player.role.team==="mafia")game.mafiaPreviouslyEliminated=true;
   game.pendingLastMovePlayerId=player.id;game.lastMoveCardId=null;game.lastMoveResolved=false;
   const transition=window.MiniMafiaEngine.transitionPhase(game,"last_move");
   if(!transition.ok){
    player.alive=true;delete player.eliminatedRound;delete player.eliminationPhase;delete player.eliminationSource;
    game.pendingLastMovePlayerId=null;game.lastMoveResolved=false;toast(transition.error);return;
   }
   game=transition.state;
   game.players.forEach(p=>{if(p.vote===index)p.vote=null});
   log(player.name+(lang==="fa"?" با رأی خارج شد؛ کارت حرکت آخر در انتظار انتخاب است.":" was voted out; a last-move card is pending."));
   save();renderBoard();announce(lang==="fa"?player.name+" با رأی از بازی خارج شد و اکنون کارت حرکت آخر را انتخاب می‌کند.":player.name+" was voted out and will now choose a last-move card.");return;
  }
 }
 if(player.role.team==="mafia")game.mafiaPreviouslyEliminated=true;
 player.alive=false;player.eliminatedRound=game.round;player.eliminationPhase=reason==="night"?"night":"day";player.eliminationSource=reason;player.vote=null;
 game.players.forEach(p=>{if(p.vote===index)p.vote=null});
 log(player.name+" "+tr("eliminated")+" ("+reason+")");
 const winner=checkWinner();
 if(winner){game.winner=winner;showWinner()}else{save();renderBoard();if(reason!=="night")announce(lang==="fa"?player.name+" از بازی خارج شد.":player.name+" has been eliminated.")}
}

function checkWinner(){
 if(game.scenario==="custom"){
  if(game.scenarioSnapshot?.winnerRule!=="mafia_parity")return null;
  const alive=game.players.filter(p=>p.alive),mafia=alive.filter(p=>p.role.team==="mafia").length,town=alive.filter(p=>p.role.team==="town").length;
  if(mafia===0)return tr("citizen");if(mafia>=town)return tr("secretTeam");return null;
 }
 if(game.scenario==="zodiac"&&window.MiniMafiaEngine){
  const winner=window.MiniMafiaEngine.evaluateZodiacWinner(game.players,game.zodiacChaosChoice);
  return winner==="town"?tr("citizen"):winner==="mafia"?tr("secretTeam"):winner==="zodiac"?(lang==="fa"?"زودیاک":"Zodiac"):null;
 }
 if(game.scenario==="godfather"&&window.MiniMafiaEngine){
  const outcome=window.MiniMafiaEngine.evaluateGodfatherEndgame(game.players,game.nostradamusAlignment,game.godfatherHandshakePair);
  if(outcome.status!=="finished")return null;
  if(outcome.handshakePair){
   game.godfatherEndgameOutcome={winner:outcome.winner,nostradamusWins:outcome.nostradamusWins,handshakePair:outcome.handshakePair};
  }
  return outcome.winner==="town"?tr("citizen"):outcome.winner==="mafia"?tr("secretTeam"):null;
 }
 const alive=game.players.filter(p=>p.alive),secret=alive.filter(p=>p.role.team==="secret").length,town=alive.length-secret;
 if(secret===0)return tr("citizen");if(secret>=town)return tr("secretTeam");return null
}
function showWinner(){
 stopTimer();game.phase="finished";$("boardPanel").classList.add("hidden");$("revealPanel").classList.add("hidden");$("resultPanel").classList.remove("hidden");
 $("winnerText").textContent=tr("winner")+": "+game.winner;
 if(!game.log.some(x=>x.message===tr("gameEnded")))log(tr("gameEnded"));
 const isTown=game.winner===tr("citizen")||game.winner==="Town"||game.winner==="town";
 const isMafia=game.winner===tr("secretTeam")||game.winner==="Mafia"||game.winner==="mafia";
 const isZodiac=game.winner==="Zodiac"||game.winner==="zodiac"||game.winner==="زودیاک";
 const faction=isTown?"town":isMafia?"mafia":isZodiac?"zodiac":"independent";
 const announcement=window.MiniMafiaAnnouncer?window.MiniMafiaAnnouncer.formatWinner(faction,lang,{nostradamusWins:!!game.godfatherEndgameOutcome?.nostradamusWins}):(lang==="fa"?"بازی به پایان رسید. برنده: "+game.winner:"Game over. Winner: "+game.winner);
 if(!game.winnerAnnounced){game.winnerAnnounced=true;save();announce(announcement)}else save();
}
function resolveZodiacChaos(){
 if(game.scenario!=="zodiac")return;
 const choice=$("zodiacChaosChoice").value;
 const counts=window.MiniMafiaEngine.countFactions(game.players);
 const allowed=counts.town===2&&counts.mafia===0?["town","zodiac"]:counts.town===1&&counts.mafia===1?["mafia","zodiac"]:[];
 if(!allowed.includes(choice)){toast(lang==="fa"?"انتخاب مرحله پایانی معتبر نیست.":"Invalid final choice.");return}
 snapshot();game.zodiacChaosChoice=choice;log(lang==="fa"?"انتخاب مرحله پایانی ثبت شد.":"Final-stage choice recorded.");
 const winner=checkWinner();if(winner){game.winner=winner;save();showWinner()}else{save();renderBoard()}
}
function resolveGodfatherHandshake(){
 if(game?.scenario!=="godfather"||game.phase==="finished")return;
 const pair=$("godfatherHandshakePair")?.value||"";
 const outcome=window.MiniMafiaEngine.evaluateGodfatherEndgame(game.players,game.nostradamusAlignment,pair);
 if(outcome.status!=="finished"){toast(lang==="fa"?"زوج دست‌دهنده یا هم‌پیمانی نوستراداموس معتبر نیست.":"The handshake pair or Nostradamus alignment is invalid.");return}
 snapshot();
 game.godfatherHandshakePair=pair;
 game.godfatherEndgameOutcome={winner:outcome.winner,nostradamusWins:outcome.nostradamusWins,handshakePair:pair};
 log(lang==="fa"?"دست دادن پایانی ثبت شد؛ برنده: "+(outcome.winner==="town"?"شهروندان":"مافیا")+".":"Final handshake recorded; winner: "+outcome.winner+".");
 if(outcome.nostradamusWins)log(lang==="fa"?"نوستراداموس نیز به‌عنوان هم‌پیمان مافیا برنده شد.":"Nostradamus also wins as Mafia's ally.");
 const winner=checkWinner();
 if(!winner){toast(lang==="fa"?"نتیجهٔ پایان سه‌نفره تعیین نشد.":"The final-three outcome could not be resolved.");save();renderBoard();return}
 game.winner=winner;save();showWinner();
}
function roleAlive(id){return game.players.some(p=>p.alive&&p.role.id===id)}
function selectOptions(players,includeDead=false,excludeId=null){return players.filter(p=>(includeDead||p.alive)&&p.id!==excludeId).map(p=>'<option value="'+esc(p.id)+'">'+p.seat+'. '+esc(p.name)+(p.alive?'':' · '+(lang==='fa'?'خارج‌شده':'Out'))+'</option>').join('')}
function nightSelect(id,label,players,includeDead=false,excludeId=null){return '<label class="field"><span>'+label+'</span><select id="'+id+'"><option value="">'+(lang==='fa'?'بدون انتخاب':'No selection')+'</option>'+selectOptions(players,includeDead,excludeId)+'</select></label>'}

function resolveCustomNightAction(status){
 const result=window.MiniMafiaEngine.advanceCustomNightAction(game,status);
 if(!result.ok){toast(result.error);return}
 snapshot();
 game=result.state;
 const step=result.step;
 const label=status==="confirmed"?"اجرای دستی ثبت شد":"مرحله بدون اقدام رد شد";
 log(lang==="fa"?(step.roleName+" — "+label+"."):(step.roleName+" — "+(status==="confirmed"?"Manual execution confirmed.":"Step skipped.")));
 save();renderBoard();
 toast(lang==="fa"?(status==="confirmed"?"اجرای دستی این نقش ثبت شد.":"این مرحله رد شد."):(status==="confirmed"?"Manual role action recorded.":"Role step skipped."));
}
function renderCustomNightActions(){
 const panel=$("nightActionsPanel"),steps=game.customNightActions||[];
 const pending=steps.find(step=>step.status==="pending");
 const total=steps.length,done=steps.filter(step=>step.status!=="pending").length;
 const statusLabel=status=>status==="confirmed"?(lang==="fa"?"انجام‌شده":"Confirmed"):status==="skipped"?(lang==="fa"?"ردشده":"Skipped"):(lang==="fa"?"در انتظار":"Pending");
 const timeline=steps.map((step,index)=>{
  const actors=step.playerIds.map(id=>game.players.find(player=>player.id===id)).filter(Boolean).map(player=>player.name).join("، ");
  const abilities=step.abilityIds.map(roleAbilityLabel).join("، ");
  return '<li class="custom-night-step '+esc(step.status)+'"><span class="custom-night-step-index">'+(index+1)+'</span><div class="custom-night-step-copy"><b>'+esc(step.roleName)+'</b><small>'+esc(actors)+'</small><small>'+esc(abilities)+'</small></div><span class="custom-night-step-status">'+statusLabel(step.status)+'</span></li>';
 }).join("");
 const current=pending?'<article class="custom-night-current"><p class="eyebrow">'+(lang==="fa"?"نوبت فعلی":"CURRENT ROLE")+'</p><h3>'+esc(pending.roleName)+'</h3><p>'+(lang==="fa"?"بازیکنان دارای این نقش: ":"Players with this role: ")+esc(pending.playerIds.map(id=>game.players.find(player=>player.id===id)?.name||"").filter(Boolean).join("، "))+'</p><p class="custom-night-abilities">'+esc(pending.abilityIds.map(roleAbilityLabel).join("، "))+'</p><p class="fineprint">'+(lang==="fa"?"این توانایی‌ها توسط موتور اجرا نمی‌شوند؛ گرداننده عملیات را طبق قوانین سناریو انجام می‌دهد و سپس نتیجه را ثبت می‌کند.":"These abilities are not executed by the engine. The moderator performs them under the scenario rules, then records the step.")+'</p><div class="custom-night-actions"><button type="button" class="btn primary" data-custom-night-action="confirmed">'+(lang==="fa"?"ثبت انجام عملیات":"Confirm manual action")+'</button><button type="button" class="btn quiet" data-custom-night-action="skipped">'+(lang==="fa"?"رد این مرحله":"Skip this step")+'</button></div></article>':
 '<div class="custom-night-complete"><strong>'+(lang==="fa"?"ترتیب فراخوانی نقش‌ها کامل شد.":"All role calls are complete.")+'</strong><p>'+(lang==="fa"?"اکنون نتیجهٔ شب را در بخش زیر ثبت کن.":"Record the night outcome below.")+'</p></div>';
 panel.innerHTML='<div class="custom-night-scheduler"><div class="custom-night-head"><div><p class="eyebrow">CUSTOM NIGHT SCHEDULER</p><h3>'+(lang==="fa"?"ترتیب عملیات شب":"Night action order")+'</h3></div><span class="custom-night-progress">'+done+'/'+total+'</span></div><ol class="custom-night-timeline">'+(timeline||'<li class="custom-night-empty">'+(lang==="fa"?"هیچ نقش زنده‌ای عملیات شبانهٔ فعال ندارد.":"No living role has an active night action.")+'</li>')+'</ol>'+current+'</div>';
}

function ensureNightFlow(){
 if(!game||game.phase!=="night"||game.nightMode==="manual"||!window.MiniMafiaNightScheduler)return null;
 const result=window.MiniMafiaNightScheduler.ensureSession(game);
 if(!result.ok){toast(result.error);return null}
 if(result.created){game.nightFlow=result.session;save()}
 return game.nightFlow;
}
function activeNightFlowStep(){return game?.nightFlow?window.MiniMafiaNightScheduler?.getActiveStep(game.nightFlow)||null:null}
function nightStepFieldIds(id){
 return ({
  classic_mafia:["classicMafiaTarget"],classic_doctor:["classicDoctorTarget"],classic_detective:["classicDetectiveTarget"],
  nostradamus_intro:["nostradamusScan1","nostradamusScan2","nostradamusScan3"],
  mafia_team:["matadorTargetId","mafiaMode","mafiaTargetId","guessedRoleId"],
  doctor_watson:["doctorTargetId"],leon:["leonTargetId"],citizen_kane:["kaneTargetId"],constantine:["constantineTargetId"],
  zodiac_mafia_team:["zodiacMafiaTargetId","magicianTargetId"],zodiac_independent:["zodiacTargetId"],
  zodiac_doctor:["zodiacDoctorTargetId"],zodiac_detective:["zodiacDetectiveTargetId"],zodiac_ocean:["zodiacOceanTargetId"]
 })[id]||[];
}
function captureNightStepInputs(step){
 const data={};nightStepFieldIds(step.id).forEach(id=>{const el=$(id);if(el)data[id]=el.value||""});return data;
}
function restoreNightFlowInputs(){
 const flow=game?.nightFlow;if(!flow)return;
 Object.values(flow.actions||{}).forEach(data=>{if(data&&typeof data==="object")Object.entries(data).forEach(([id,value])=>{const el=$(id);if(el)el.value=value??""})});
 if(flow.draft&&flow.draft.stepId===activeNightFlowStep()?.id&&flow.draft.data)Object.entries(flow.draft.data).forEach(([id,value])=>{const el=$(id);if(el)el.value=value??""});
 const mode=$("mafiaMode");if(mode&&$("guessRoleField"))$("guessRoleField").classList.toggle("hidden",mode.value!=="sixth_sense");
}
function persistNightFlowDraft(){
 const step=activeNightFlowStep();if(!step||!game.nightFlow||game.nightFlow.status!=="running")return;
 game.nightFlow.draft={stepId:step.id,data:captureNightStepInputs(step)};save();
}
function nightRoleSymbol(step){
 const symbols={classic_mafia:"♠",mafia_team:"♛",nostradamus_intro:"☼",doctor_watson:"✚",classic_doctor:"✚",classic_detective:"⌕",citizen_kane:"◈",constantine:"✧",zodiac_mafia_team:"♛",zodiac_independent:"☼",zodiac_doctor:"✚",zodiac_detective:"⌕",zodiac_ocean:"◇"};
 return symbols[step?.id]||"✦";
}
function renderNightFlowUI(){
 const panel=$("nightActionsPanel");if(!panel||!game?.nightFlow)return;
 let nav=$("nightFlowNav");if(!nav){nav=document.createElement("section");nav.id="nightFlowNav";nav.className="night-flow-nav";nav.setAttribute("aria-live","polite");panel.append(nav)}
 const flow=game.nightFlow,step=activeNightFlowStep(),total=flow.steps.length,done=flow.currentIndex;
 panel.querySelectorAll("[data-night-step]").forEach(card=>{card.hidden=!step||!step.cardIds.includes(card.dataset.nightStep)});
 const resolveButton=$("resolveNightBtn");if(resolveButton){resolveButton.classList.toggle("hidden",!!step||flow.status==="paused");resolveButton.disabled=nightFlowBusy;}
 if(step){
  setNarration(lang==="fa"?step.wakeFa:step.wakeEn);
  const title=lang==="fa"?step.labelFa:step.labelEn,note=lang==="fa"?step.noteFa:step.noteEn,paused=flow.status==="paused";
  const revealed=flow.maskState==="revealed"&&!paused,symbol=nightRoleSymbol(step);
  nav.innerHTML='<div class="night-flow-progress"><div><span>'+(lang==="fa"?"مراسم شب":"NIGHT SEQUENCE")+'</span><b>'+done+'/'+total+'</b></div><progress max="'+Math.max(1,total)+'" value="'+done+'"></progress></div>'+
   '<div class="night-mask-stage '+(revealed?"is-revealed":"is-covered")+'" aria-live="polite"><div class="night-mask-art"><div class="night-mask-halo"></div><div class="night-mask-portrait"><span class="night-role-glyph">'+symbol+'</span><span class="night-mask-eyes">◉　◉</span></div><div class="night-mask-cover"><span>✦</span><small>'+(lang==="fa"?"نقش محرمانه":"SECRET ROLE")+'</small></div></div><div class="night-mask-copy"><p class="eyebrow">'+(lang==="fa"?"فراخوان نقش":"ROLE CALL")+'</p><h3>'+esc(title)+'</h3><p>'+esc(lang==="fa"?step.wakeFa:step.wakeEn)+'</p>'+(note?'<small>'+esc(note)+'</small>':"")+'<strong class="night-mask-state">'+(paused?(lang==="fa"?"جریان متوقف است":"FLOW PAUSED"):revealed?(lang==="fa"?"نقش بیدار است":"ROLE AWAKE"):(lang==="fa"?"در انتظار بیداری":"AWAITING WAKE-UP"))+'</strong></div></div>'+
   (paused?'<p class="night-flow-paused">'+(lang==="fa"?"جریان شب متوقف شده است.":"Night flow is paused.")+'</p>':"")+
    '<div class="night-role-timer"><div class="night-role-timer-readout"><span>'+(lang==="fa"?"زمان این نقش":"ROLE TIMER")+'</span><strong id="nightRoleTimerValue">--:--</strong></div><div class="night-role-timer-controls"><select id="nightRoleTimerDuration" aria-label="'+(lang==="fa"?"مدت تایمر نقش":"Role timer duration")+'"><option value="30">۳۰ ثانیه</option><option value="45">۴۵ ثانیه</option><option value="60" selected>۶۰ ثانیه</option><option value="90">۹۰ ثانیه</option><option value="120">۱۲۰ ثانیه</option></select><button type="button" class="btn quiet" data-role-timer-start="1">'+(lang==="fa"?"شروع تایمر":"Start timer")+'</button><button type="button" class="btn quiet" data-role-timer-pause="1">'+(lang==="fa"?"توقف تایمر":"Pause timer")+'</button><button type="button" class="btn quiet" data-role-timer-resume="1">'+(lang==="fa"?"ادامه تایمر":"Resume timer")+'</button></div></div>'+
   '<div class="night-flow-actions">'+(paused?'<button type="button" class="btn primary" data-night-resume="1">'+(lang==="fa"?"ادامه جریان شب":"Resume night flow")+'</button>':
    '<button type="button" class="btn quiet" data-night-pause="1">'+(lang==="fa"?"توقف جریان شب":"Pause night flow")+'</button><button type="button" class="btn quiet" data-night-skip="1" '+(nightFlowBusy?"disabled":"")+'>'+(lang==="fa"?"بدون اقدام / رد نقش":"Skip role")+'</button><button type="button" class="btn primary" data-night-next="1" '+(nightFlowBusy?"disabled":"")+'>'+(lang==="fa"?"ثبت و نقش بعدی ←":"Confirm & next →")+'</button>')+'</div>';
  if(nightFlowBusy&&!paused)nav.querySelectorAll('button:not([data-night-pause])').forEach(button=>button.disabled=true);
 }else if(flow.status==="ready_to_resolve"){
  nav.innerHTML='<div class="night-flow-complete"><strong>'+(lang==="fa"?"همهٔ نقش‌ها فراخوانی شدند.":"All scheduled roles have been called.")+'</strong><p>'+(lang==="fa"?"نتیجهٔ شب در حال جمع‌بندی است.":"Night results are ready to be resolved.")+'</p></div>';
  if(resolveButton){resolveButton.classList.remove("hidden");resolveButton.disabled=nightFlowBusy;}
 }else if(flow.status==="resolved"){
  nav.innerHTML='<div class="night-flow-complete"><strong>'+(lang==="fa"?"عملیات شب تکمیل شد.":"Night actions completed.")+'</strong></div>';
 }else nav.innerHTML='<p class="fineprint">'+(lang==="fa"?"وضعیت جریان شب در دسترس نیست.":"Night flow state is unavailable.")+'</p>';
 renderNightRoleTimer();
 if(flow.timer?.status==="running"&&!nightRoleTimerInterval)startNightRoleTimerTicker();
 if(!flow.timer)stopNightRoleTimerTicker();
 const np=$("nostradamusPanel");if(np)np.classList.toggle("hidden",!(game.nightResolved&&game.scenario==="godfather"&&game.round===1&&game.nostradamusAlignment===null&&game.players.some(p=>p.alive&&p.role.id==="nostradamus")));
}
function renderNightRoleTimer(){
 const value=$("nightRoleTimerValue"),start=document.querySelector("[data-role-timer-start]"),pause=document.querySelector("[data-role-timer-pause]"),resume=document.querySelector("[data-role-timer-resume]");
 if(!value||!game?.nightFlow||!window.MiniMafiaNightScheduler)return;
 const timer=window.MiniMafiaNightScheduler.getTimerState(game.nightFlow);
 const seconds=Math.ceil(timer.remainingMs/1000);
 value.textContent=timer.active||timer.expired?String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0"):"--:--";
 value.classList.toggle("expired",timer.expired);
 if(start)start.disabled=timer.status==="running"||timer.status==="paused";
 if(pause)pause.disabled=timer.status!=="running";
 if(resume)resume.disabled=timer.status!=="paused";
}
function stopNightRoleTimerTicker(){
 if(nightRoleTimerInterval){clearInterval(nightRoleTimerInterval);nightRoleTimerInterval=null}
}
function startNightRoleTimerTicker(){
 stopNightRoleTimerTicker();
 nightRoleTimerInterval=setInterval(()=>{
  if(!game?.nightFlow||game.phase!=="night"){stopNightRoleTimerTicker();return}
  const state=window.MiniMafiaNightScheduler.getTimerState(game.nightFlow);
  if(state.expired&&game.nightFlow.timer?.status==="running"){
   const paused=window.MiniMafiaNightScheduler.pauseTimer(game.nightFlow);
   if(paused.ok){game.nightFlow=paused.session;game.nightFlow.timerExpiredAnnounced=true;save();announceAndWait(lang==="fa"?"زمان این نقش به پایان رسید. گرداننده می‌تواند عملیات را ثبت کند.":"This role's time has ended. The moderator can now confirm the action.");}
  }
  renderNightRoleTimer();
 },250);
}
function handleNightRoleTimer(action){
 if(!game?.nightFlow||!window.MiniMafiaNightScheduler)return;
 let result;
 if(action==="start")result=window.MiniMafiaNightScheduler.startTimer(game.nightFlow,Number($("nightRoleTimerDuration")?.value||60));
 else if(action==="pause")result=window.MiniMafiaNightScheduler.pauseTimer(game.nightFlow);
 else if(action==="resume")result=window.MiniMafiaNightScheduler.resumeTimer(game.nightFlow);
 if(!result?.ok){if(result?.error)toast(result.error);return}
 snapshot();game.nightFlow=result.session;save();renderNightRoleTimer();startNightRoleTimerTicker();
}
function stopNightFlowIfPaused(){
 if(!nightFlowIsPaused())return false;
 nightFlowBusy=false;renderNightFlowUI();return true;
}
function validateNightStepInput(step,data){
 const value=id=>data[id]||null;
 if(step.id==="nostradamus_intro"){
  const ids=["nostradamusScan1","nostradamusScan2","nostradamusScan3"].map(value).filter(Boolean);
  if(ids.length!==3||new Set(ids).size!==3)return lang==="fa"?"برای نوستراداموس باید دقیقاً سه بازیکن متفاوت انتخاب کنی.":"Nostradamus requires three distinct players.";
  const actor=game.players.find(p=>p.alive&&p.role.id==="nostradamus");
  if(ids.some(id=>{const p=game.players.find(x=>x.id===id);return !p||!p.alive||p.id===actor?.id}))return lang==="fa"?"هدف‌های نوستراداموس باید سه بازیکن زنده و متفاوت از خودش باشند.":"Nostradamus targets must be three living players other than itself.";
 }
 if(step.id==="mafia_team"){
  const mode=value("mafiaMode"),target=value("mafiaTargetId"),matadorTarget=value("matadorTargetId");
  if(mode&&!target)return lang==="fa"?"برای اقدام تیم مافیا هدف را انتخاب کن یا حالت بدون اقدام را انتخاب کن.":"Select a Mafia target or choose no team action.";
  if(mode==="sixth_sense"&&!value("guessedRoleId"))return lang==="fa"?"برای حس ششم نقش موردنظر را مشخص کن.":"Choose a role guess for Sixth Sense.";
  if(mode&&target){
   const targetPlayer=game.players.find(p=>p.id===target&&p.alive);
   if(!targetPlayer||targetPlayer.role.team==="mafia")return lang==="fa"?"هدف اقدام تیم مافیا باید بازیکن زنده‌ای خارج از تیم مافیا باشد.":"Mafia action target must be a living non-Mafia player.";
   if(mode==="recruit"&&targetPlayer.role.id!=="citizen")return lang==="fa"?"ساول فقط می‌تواند شهروند ساده را جذب کند.":"Saul can only recruit a simple Citizen.";
  }
  if(matadorTarget&&matadorTarget===game.previousMatadorTargetId)return lang==="fa"?"ماتادور نمی‌تواند هدف شب قبل را دوباره انتخاب کند.":"Matador cannot repeat the previous target.";
 }
 return "";
}
function clearNightStepInputs(step){
 nightStepFieldIds(step.id).forEach(id=>{const el=$(id);if(el)el.value=""});
 if(step.id==="mafia_team"&&$("guessRoleField"))$("guessRoleField").classList.add("hidden");
}
async function maybeStartNightNarration(){
 if(nightFlowBusy||!game||game.phase!=="night"||game.nightResolved||!game.nightFlow||game.nightFlow.status==="paused")return;
 const flow=game.nightFlow,step=activeNightFlowStep();
 if(flow.pendingSleepText){
  nightFlowBusy=true;await announceAndWait(flow.pendingSleepText);
  if(stopNightFlowIfPaused())return;
  game.nightFlow.pendingSleepText=null;save();
 }
 if(!flow.openingAnnounced){
  flow.openingAnnounced=true;flow.announcedStepId=null;flow.maskState="covered";save();nightFlowBusy=true;renderNightFlowUI();
  await announceAndWait(lang==="fa"?"شب فرا رسیده است. همهٔ بازیکنان چشم‌های خود را ببندند و سکوت را رعایت کنند.":"Night has begun. All players, close your eyes and remain silent.");
  if(stopNightFlowIfPaused())return;
  if(step){
   await announceAndWait(lang==="fa"?step.wakeFa:step.wakeEn);if(stopNightFlowIfPaused())return;
   game.nightFlow.announcedStepId=step.id;save();
  }else{await announceAndWait(lang==="fa"?"هیچ نقش فعالی برای اقدام شبانه وجود ندارد. نتیجهٔ شب در حال پردازش است.":"No active role has a night action. The night result is being processed.");if(stopNightFlowIfPaused())return}
  nightFlowBusy=false;renderNightFlowUI();
  if(!step&&game?.phase==="night"&&!game.nightResolved){
   game.nightFlow.finalSleepAnnounced=true;save();
   if(game.scenario!=="zodiac"&&game.nightMode!=="semi")resolveNightActions();
  }
  return;
 }
 if(step&&flow.announcedStepId!==step.id){
  nightFlowBusy=true;renderNightFlowUI();
  await announceAndWait(lang==="fa"?step.wakeFa:step.wakeEn);
  if(stopNightFlowIfPaused())return;
  game.nightFlow.announcedStepId=step.id;save();
  nightFlowBusy=false;renderNightFlowUI();
 }
 if(flow.status==="ready_to_resolve"&&!game.nightResolved){
  nightFlowBusy=true;
  if(!flow.finalSleepAnnounced){flow.finalSleepAnnounced=true;save();await announceAndWait(lang==="fa"?"تمام نقش‌ها خوابیدند.":"All roles may go to sleep.");if(stopNightFlowIfPaused())return}
  nightFlowBusy=false;
  if(game.nightMode!=="semi")resolveNightActions();else renderNightFlowUI();
 }
}
async function advanceNightFlow(skip){
 if(nightFlowBusy||!game?.nightFlow)return;
 const step=activeNightFlowStep();if(!step)return;
 const data=skip?null:captureNightStepInputs(step);
 if(!skip){const error=validateNightStepInput(step,data);if(error){toast(error);return}}
 nightFlowBusy=true;renderNightFlowUI();
 snapshot();
 const result=window.MiniMafiaNightScheduler.completeStep(game.nightFlow,step.id,data,skip?"skipped":"confirmed");
 if(!result.ok){undoStack.pop();nightFlowBusy=false;renderNightFlowUI();toast(result.error);return}
 game.nightFlow=result.session;game.nightFlow.draft=null;
 game.nightFlow.pendingSleepText=lang==="fa"?step.sleepFa:step.sleepEn;
 if(skip)clearNightStepInputs(step);
 log(lang==="fa"?step.labelFa+(skip?" بدون اقدام رد شد.":" عملیات ثبت شد."):(step.labelEn+(skip?" was skipped.":" action recorded.")));
 save();renderNightFlowUI();
 await announceAndWait(lang==="fa"?step.sleepFa:step.sleepEn);
 if(stopNightFlowIfPaused())return;
 game.nightFlow.pendingSleepText=null;save();
 const next=activeNightFlowStep();
 if(next){
  game.nightFlow.announcedStepId=null;save();renderNightFlowUI();
  await announceAndWait(lang==="fa"?next.wakeFa:next.wakeEn);
  if(stopNightFlowIfPaused())return;
  game.nightFlow.announcedStepId=next.id;save();
  nightFlowBusy=false;renderNightFlowUI();
 }else{
  game.nightFlow.finalSleepAnnounced=true;save();
  await announceAndWait(lang==="fa"?"تمام نقش‌ها خوابیدند.":"All roles may go to sleep.");
  if(stopNightFlowIfPaused())return;
  nightFlowBusy=false;if(game?.phase==="night"&&!game.nightResolved&&game.nightMode!=="semi")resolveNightActions();else renderNightFlowUI();
 }
}
async function maybeStartCustomNightNarration(){
 if(customNightVoiceBusy||!game||game.phase!=="night"||game.scenario!=="custom"||game.nightResolved)return;
 const steps=game.customNightActions||[],pending=steps.find(step=>step.status==="pending"),fa=lang==="fa";
 const sleep=fa?"بخوابد.":"may go to sleep.",wake=fa?"بیدار شود. عملیات این نقش را طبق قوانین سناریو انجام دهید.":"wakes. Perform this role's action according to the scenario rules.";
 if(!game.customNightFlow)game.customNightFlow={round:game.round,openingAnnounced:false,announcedActionId:null};
 if(game.customNightFlow.round!==game.round)game.customNightFlow={round:game.round,openingAnnounced:false,announcedActionId:null};
 if(!game.customNightFlow.openingAnnounced){
  game.customNightFlow.openingAnnounced=true;game.customNightFlow.announcedActionId=null;save();customNightVoiceBusy=true;
  await announceAndWait(fa?"شب فرا رسیده است. همهٔ بازیکنان چشم‌های خود را ببندند.":"Night has begun. All players, close your eyes.");
  if(pending)await announceAndWait(pending.roleName+" "+wake);
  game.customNightFlow.announcedActionId=pending?.id||null;save();customNightVoiceBusy=false;return;
 }
 if(pending&&game.customNightFlow.announcedActionId!==pending.id){
  const previous=steps.slice().reverse().find(step=>step.status!=="pending");customNightVoiceBusy=true;
  if(previous)await announceAndWait(previous.roleName+" "+sleep);
  await announceAndWait(pending.roleName+" "+wake);
  game.customNightFlow.announcedActionId=pending.id;save();customNightVoiceBusy=false;return;
 }
 if(!pending&&!game.customNightFlow.completedAnnounced){
  const last=steps.slice().reverse().find(step=>step.status!=="pending");customNightVoiceBusy=true;
  if(last)await announceAndWait(last.roleName+" "+sleep);
  await announceAndWait(steps.length?(fa?"تمام نقش‌های شب فراخوانی شدند. گرداننده نتیجهٔ شب را ثبت کند.":"All night roles have been called. The moderator should record the night result."):(fa?"در این سناریو نقش فعالی برای عملیات شبانه تعریف نشده است. گرداننده نتیجهٔ شب را ثبت کند.":"No active night roles are configured. The moderator should record the night result."));
  game.customNightFlow.completedAnnounced=true;save();customNightVoiceBusy=false;
 }
}

async function maybeAnnounceZodiacManualNight(){
 if(!game||game.phase!=="night"||game.scenario!=="zodiac"||game.nightMode==="manual"||game.zodiacNightNoticeRound===game.round)return;
 game.zodiacNightNoticeRound=game.round;save();
 await announceAndWait(lang==="fa"?"شب فرا رسیده است. همهٔ بازیکنان چشم‌های خود را ببندند.":"Night has begun. All players, close your eyes.");
}
function renderNightActions(){
 const alive=game.players.filter(p=>p.alive), dead=game.players.filter(p=>!p.alive);
 if(game.scenario==="custom"){renderCustomNightActions();return}
 if(game.scenario==="classic"){
  const fa=lang==="fa";
  if(game.nightResolved){
   const report=game.classicDetectiveReport;
   const target=report?game.players.find(p=>p.id===report.targetId):null;
   $("nightActionsPanel").innerHTML='<h3>'+(fa?"اقدامات شب ثبت شد":"Night actions resolved")+'</h3>'+
    '<p class="fineprint">'+(fa?"شب پردازش شده است؛ نتیجهٔ حذف در وضعیت بازیکنان ثبت شده.":"Night processing is complete; eliminations are reflected in player status.")+'</p>'+
    (report?'<button type="button" id="viewDetectiveReport" class="btn quiet">'+(fa?"نمایش گزارش محرمانهٔ کارآگاه":"View detective report")+'</button><div id="detectiveReportResult" class="private-investigation-result hidden">'+
      (fa?"نتیجهٔ بررسی ":"Investigation of ")+esc(target?.name||"—")+(fa?": "+(report.isMafia?"عضو مافیاست.":"عضو مافیا نیست."):(report.isMafia?": Mafia.":": Not Mafia."))+
      '<p class="fineprint">'+(fa?"این گزارش فقط برای اطلاع‌رسانی گرداننده به کارآگاه است.":"Moderator: relay this result privately to the Detective.")+'</p></div>':"");
   return;
  }
  const mafiaAvailable=game.players.some(p=>p.alive&&p.role.id==="mafia"&&p.handcuffedUntilRound!==game.round);
  const doctor=game.players.find(p=>p.alive&&p.role.id==="doctor");
  const detective=game.players.find(p=>p.alive&&p.role.id==="detective");
  let html='<div class="night-action-grid">';
  if(mafiaAvailable)html+='<div class="action-card" data-night-step="classic_mafia"><h4>'+(fa?"تیم مافیا":"Mafia team")+'</h4>'+nightSelect("classicMafiaTarget",fa?"هدف شب":"Night target",alive.filter(p=>p.role.team!=="secret"))+'<p class="fineprint">'+(fa?"یک هدف زنده از بیرون تیم مافیا انتخاب کن.":"Choose one living non-mafia target.")+'</p></div>';
  if(doctor)html+='<div class="action-card" data-night-step="classic_doctor"><h4>'+(fa?"دکتر":"Doctor")+'</h4>'+nightSelect("classicDoctorTarget",fa?"بازیکن تحت حفاظت":"Protect player",alive)+'<p class="fineprint">'+(fa?"حفاظت، حذف شبانهٔ همان بازیکن را خنثی می‌کند.":"Protection cancels the Mafia night elimination against that player.")+'</p></div>';
  if(detective)html+='<div class="action-card" data-night-step="classic_detective"><h4>'+(fa?"کارآگاه":"Detective")+'</h4>'+nightSelect("classicDetectiveTarget",fa?"بازیکن مورد بررسی":"Investigate player",alive,false,detective.id)+'<p class="fineprint">'+(fa?"نتیجه فقط در گزارش گرداننده نمایش داده می‌شود.":"The result is shown in the moderator report.")+'</p></div>';
  html+='</div><div class="action-footer"><p class="fineprint">'+(fa?"برای نداشتن حذف شبانه، هدف مافیا را خالی بگذار.":"Leave the Mafia target blank for no night elimination.")+'</p><button id="resolveNightBtn" class="btn primary">'+(fa?"پردازش شب":"Resolve night")+'</button></div>';
  $("nightActionsPanel").innerHTML=html;
  restoreNightFlowInputs();renderNightFlowUI();
  return;
 }
 if(game.scenario==="zodiac"){
  const fa=lang==="fa",has=id=>game.nightFlow?.steps.some(step=>step.id===id);
  const uses=(p,key)=>Number(p?.abilityUses?.[key]||0);
  let cards="";
  if(has("zodiac_mafia_team")){
   const leader=game.players.find(p=>p.alive&&p.role.id==="al_capone");
   const magician=game.players.find(p=>p.alive&&p.role.id==="magician");
   cards+='<article class="action-card" data-night-step="zodiac_mafia_team"><h4>تیم مافیا</h4>'+
    (leader?nightSelect("zodiacMafiaTargetId",fa?"هدف اقدام مافیا":"Mafia target",alive.filter(p=>p.role.team!=="mafia"),true):"")+
    (magician?nightSelect("magicianTargetId",fa?"هدف شعبده‌باز":"Magician target",alive.filter(p=>p.id!==magician.id),true):"")+
    '<p class="fineprint">'+(fa?"هدف شعبده‌باز نباید با هدف شب قبل یکسان باشد.":"Magician cannot repeat the previous night's target.")+'</p></article>';
  }
  if(has("zodiac_independent")){
   const odd=game.round%2!==0;
   cards+='<article class="action-card" data-night-step="zodiac_independent"><h4>زودیاک</h4>'+
    (odd?'<p class="fineprint">'+(fa?"این شب نوبت اقدام زودیاک نیست.":"Zodiac has no action this night.")+'</p>':nightSelect("zodiacTargetId",fa?"هدف زودیاک":"Zodiac target",alive.filter(p=>p.role.id!=="zodiac"),true))+
    '</article>';
  }
  if(has("zodiac_doctor")){
   const doctor=game.players.find(p=>p.alive&&p.role.id==="doctor");
   cards+='<article class="action-card" data-night-step="zodiac_doctor"><h4>پزشک</h4>'+nightSelect("zodiacDoctorTargetId",fa?"هدف حفاظت":"Protect target",alive,true,doctor&&uses(doctor,"self_protect")>0?doctor.id:null)+'</article>';
  }
  if(has("zodiac_detective")){
   const detective=game.players.find(p=>p.alive&&p.role.id==="detective");
   cards+='<article class="action-card" data-night-step="zodiac_detective"><h4>کارآگاه</h4>'+nightSelect("zodiacDetectiveTargetId",fa?"هدف استعلام":"Investigation target",alive,true,detective?.id)+'</article>';
  }
  if(has("zodiac_ocean")){
   const ocean=game.players.find(p=>p.alive&&p.role.id==="ocean");
   cards+='<article class="action-card" data-night-step="zodiac_ocean"><h4>اوشن</h4>'+nightSelect("zodiacOceanTargetId",fa?"هدف آشنایی":"Introduction target",alive,true,ocean?.id)+
    '<p class="fineprint">'+(fa?"اوشن حداکثر دو بار می‌تواند با شهروندان آشنا شود.":"Ocean can introduce up to two Town players.")+'</p></article>';
  }
  $("nightActionsPanel").innerHTML='<div class="night-action-grid">'+(cards||'<p class="fineprint">امشب نقش زنده‌ای با اقدام شبانه در برنامه نیست.</p>')+'</div><div class="action-footer"><p class="fineprint">'+(fa?"پس از پایان فراخوانی‌ها، اقدامات توسط موتور سناریو پردازش می‌شوند.":"Actions are resolved by the scenario engine after all role calls.")+'</p><button id="resolveNightBtn" class="btn primary">پردازش اقدامات شب</button></div>';
  restoreNightFlowInputs();renderNightFlowUI();return;
 }

 const godfather=game.players.find(p=>p.alive&&p.role.id==='godfather');
 const saul=game.players.find(p=>p.alive&&p.role.id==='saul');
 const matador=game.players.find(p=>p.alive&&p.role.id==='matador');
 const doctor=game.players.find(p=>p.alive&&p.role.id==='doctor_watson');
 const leon=game.players.find(p=>p.alive&&p.role.id==='leon');
 const kane=game.players.find(p=>p.alive&&p.role.id==='citizen_kane');
 const constantine=game.players.find(p=>p.alive&&p.role.id==='constantine');
 const nostradamus=game.players.find(p=>p.alive&&p.role.id==='nostradamus');
 const used=(p,key)=>p&&((p.abilityUses||{})[key]||0)>=(p.role.uses?.[key]||0);
 let html='<div class="night-action-grid">';
 if(nostradamus&&game.round===1)html+='<div class="action-card" data-night-step="nostradamus_intro"><h4>نوستراداموس · شب معارفه</h4><p>سه بازیکن را برای بررسی انتخاب کن.</p>'+[1,2,3].map(i=>nightSelect('nostradamusScan'+i,'انتخاب '+i,alive,false,nostradamus.id)).join('')+'</div>';
 if(matador)html+='<div class="action-card" data-night-step="matador"><h4>ماتادور</h4>'+nightSelect('matadorTargetId','هدف مسدودسازی',alive,false,matador.id)+'<p class="fineprint">هدف شب قبل: '+(game.previousMatadorTargetId?(game.players.find(p=>p.id===game.previousMatadorTargetId)?.name||'—'):'—')+'</p></div>';
 if(godfather||saul) {
  const modes=['<option value="">بدون اقدام تیمی</option>','<option value="eliminate">شات عادی</option>'];
  if(godfather&&!used(godfather,'sixth_sense'))modes.push('<option value="sixth_sense">حس ششم پدرخوانده</option>');
  if(saul&&!used(saul,'recruit_simple_town')&&game.mafiaPreviouslyEliminated)modes.push('<option value="recruit">خرید شهروند ساده توسط ساول</option>');
  html+='<div class="action-card" data-night-step="mafia_team"><h4>اقدام تیم مافیا</h4><label class="field"><span>نوع اقدام تیمی</span><select id="mafiaMode">'+modes.join('')+'</select></label>'+nightSelect('mafiaTargetId','هدف اقدام',alive.filter(p=>p.role.team!=="mafia"),false)+'<label id="guessRoleField" class="field hidden"><span>نقش حدس‌زده‌شده</span><select id="guessedRoleId"><option value="">انتخاب نقش</option>'+game.players.filter(p=>p.role.team!=="mafia").map(p=>'<option value="'+esc(p.role.id)+'">'+esc(p.role.name)+'</option>').filter((v,i,arr)=>arr.indexOf(v)===i).join('')+'</select></label></div>';
 }
 if(doctor)html+='<div class="action-card" data-night-step="doctor_watson"><h4>دکتر واتسون</h4>'+nightSelect('doctorTargetId','بازیکن تحت حفاظت',alive,false,used(doctor,'self_protect')?doctor.id:null)+'</div>';
 if(leon&&!used(leon,'leon_shot'))html+='<div class="action-card" data-night-step="leon"><h4>لئون حرفه‌ای</h4>'+nightSelect('leonTargetId','هدف اقدام لئون (اختیاری)',alive,false,leon.id)+'<p class="fineprint">دو استفاده در کل بازی؛ انتخاب هدف غیرمافیا پیامد درون‌بازی دارد. مسدودسازی ماتادور، استفاده را مصرف نمی‌کند.</p></div>';
 if(kane&&!used(kane,'investigate_mafia'))html+='<div class="action-card" data-night-step="citizen_kane"><h4>همشهری کین</h4>'+nightSelect('kaneTargetId','بازیکن مورد بررسی',alive,false,kane.id)+'</div>';
 if(constantine&&!used(constantine,'revive'))html+='<div class="action-card" data-night-step="constantine"><h4>کنستانتین</h4>'+nightSelect('constantineTargetId','بازیکن قابل بازگردانی',dead,true)+'</div>';
 html+='</div><div class="action-footer"><p class="fineprint">اقدامات ثبت‌شده پس از تأیید پردازش می‌شوند؛ نتیجه و گزارش‌ها در گزارش رویدادها ذخیره می‌شوند.</p><button id="resolveNightBtn" class="btn primary">'+(lang==='fa'?'پردازش اقدامات شب':'Resolve night actions')+'</button></div>';
 $('nightActionsPanel').innerHTML=html;
 restoreNightFlowInputs();renderNightFlowUI();
 const mode=$('mafiaMode');
 if(mode){
  const refreshMafiaTargets=()=>{
   const select=$("mafiaTargetId");if(!select)return;
   const previous=select.value,eligible=alive.filter(p=>p.role.team!=="mafia"&&(mode.value!=="recruit"||p.role.id==="citizen"));
   select.innerHTML='<option value="">انتخاب هدف</option>'+eligible.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>').join("");
   if(eligible.some(p=>p.id===previous))select.value=previous;
  };
  mode.addEventListener('change',()=>{$('guessRoleField').classList.toggle('hidden',mode.value!=='sixth_sense');refreshMafiaTargets()});
  refreshMafiaTargets();
 }
}
function buildPublicNightReport(events,players,round){
 if(window.MiniMafiaAnnouncer)return window.MiniMafiaAnnouncer.buildNightReport(events,players,round);
 const name=id=>players.find(player=>player.id===id)?.name||id;
 return {round,deaths:events.filter(event=>event.type==="eliminated").map(event=>name(event.targetId)),savedCount:events.filter(event=>event.type==="saved").length,revived:events.filter(event=>event.type==="revived").map(event=>name(event.targetId)),silenced:players.filter(player=>player.alive&&Number.isInteger(player.silencedUntilRound)&&player.silencedUntilRound>=round).map(player=>player.name),bombs:[],blockedCount:0};
}
function renderNightReport(){
 let panel=$("nightReportPanel");
 if(!panel){const anchor=$("nightActionsPanel");if(!anchor?.parentNode)return;panel=document.createElement("section");panel.id="nightReportPanel";panel.className="night-report-panel hidden";anchor.insertAdjacentElement("afterend",panel);}
 const report=game?.lastNightReport;
 if(!report||!["discussion","nomination","defense","voting"].includes(game.phase)||report.round!==game.round){panel.classList.add("hidden");return;}
 panel.classList.remove("hidden");
 const lines=[];
 if(report.deaths.length)lines.push('<li class="report-death"><b>☠</b><span>'+(lang==="fa"?"خارج‌شده از بازی: ":"Eliminated: ")+report.deaths.map(esc).join("، ")+'</span></li>');
 else lines.push('<li><b>✧</b><span>'+(lang==="fa"?"امشب کسی از بازی خارج نشد.":"No player was eliminated tonight.")+'</span></li>');
 if(report.savedCount>0&&!report.deaths.length)lines.push('<li><b>✚</b><span>'+(lang==="fa"?"یک حملهٔ شبانه خنثی شد؛ بازیکنی از بازی خارج نشد.":"A night attack was prevented; no player was eliminated.")+'</span></li>');
 if(report.revived.length)lines.push('<li><b>↗</b><span>'+(lang==="fa"?"بازگشته به بازی: ":"Returned: ")+report.revived.map(esc).join("، ")+'</span></li>');
 if(report.silenced?.length)lines.push('<li><b>◌</b><span>'+(lang==="fa"?"افراد ساکت امروز: ":"Silenced today: ")+report.silenced.map(esc).join("، ")+'</span></li>');
 if(report.bombs?.length)report.bombs.forEach(event=>lines.push('<li><b>✹</b><span>'+esc(event.message||(event.type==="bomb_defused"||event.type==="bomb_disarmed"?(lang==="fa"?"بمب خنثی شد.":"A bomb was defused."):(lang==="fa"?"انفجار بمب ثبت شد.":"A bomb explosion was recorded."))+(event.target?(lang==="fa"?" هدف: ":" Target: ")+event.target:""))+'</span></li>'));
 if(report.blockedCount>0)lines.push('<li><b>⛓</b><span>'+(lang==="fa"?"برخی توانایی‌های شبانه مسدود شدند.":"Some night abilities were blocked.")+'</span></li>');
 panel.innerHTML='<div class="night-report-head"><div><p class="eyebrow">'+(lang==="fa"?"گزارش صبحگاهی":"DAYBREAK REPORT")+'</p><h3>'+(lang==="fa"?"اتفاقات شب "+report.round:"Night "+report.round+" results")+'</h3></div><span>☀</span></div><ul>'+lines.join("")+'</ul><p class="night-report-foot">'+(lang==="fa"?"این گزارش فقط رویدادهای عمومی را نمایش می‌دهد؛ استعلام‌های محرمانه برای گرداننده محفوظ می‌مانند.":"This report shows public events only; private investigations remain hidden from players.")+'</p>';
}
function resolveManualNightOutcome(scenario){
 if(!game||game.phase!=="night"||game.nightResolved)return;
 if(scenario==="custom"&&(game.customNightActions||[]).some(step=>step.status==="pending")){
  toast(lang==="fa"?"ابتدا فراخوانی همهٔ نقش‌های شب را کامل کن.":"Complete every scheduled role call first.");return;
 }
 if(scenario==="zodiac"&&game.nightFlow&&game.nightFlow.status!=="ready_to_resolve"){
  toast(lang==="fa"?"ابتدا فراخوانی نقش‌های شب را کامل کن.":"Complete the guided night role calls first.");return;
 }
 const value=$("nightTarget")?.value||"",events=[];
 snapshot();
 if(value!==""){
  const index=Number(value),target=game.players[index];
  if(!Number.isInteger(index)||!target||!target.alive){undoStack.pop();toast(lang==="fa"?"بازیکن هدف معتبر نیست.":"Invalid night target.");return}
  target.alive=false;target.eliminatedRound=game.round;target.eliminationPhase="night";
  target.eliminationSource=scenario==="zodiac"?"zodiac_moderator":"custom_moderator";target.vote=null;
  events.push({type:"eliminated",targetId:target.id});
  log(lang==="fa"?target.name+" در شب از بازی خارج شد.":target.name+" was eliminated at night.");
 }else{
  log(lang==="fa"?"شب بدون حذف پایان یافت.":"Night ended without an elimination.");
 }
 game.nightResolved=true;
 game.lastNightReport=buildPublicNightReport(events,game.players,game.round);
 if(game.nightFlow&&game.nightFlow.status==="ready_to_resolve"){
  const resolved=window.MiniMafiaNightScheduler.markResolved(game.nightFlow);
  if(resolved.ok)game.nightFlow=resolved.session;
 }
 const winner=checkWinner();
 if(winner){game.winner=winner;save();showWinner();return}
 save();renderBoard();toast(lang==="fa"?"نتیجهٔ شب ثبت شد؛ با شروع روز گزارش اعلام می‌شود.":"Night result recorded; it will be announced at daybreak.");
}
async function announceDaybreakReport(){
 const report=game?.lastNightReport;if(!report)return;
 const text=window.MiniMafiaAnnouncer?window.MiniMafiaAnnouncer.formatDaybreak(report,lang):(lang==="fa"?"صبح شده است. همهٔ بازیکنان چشم‌های خود را باز کنند.":"Day has begun. Everyone may open their eyes.");
 await announceAndWait(text);
}
async function resolveNightActions(){
 if(game.nightResolved)return;
 const value=id=>$(id)?.value||null;
 if(game.scenario==="classic"){
  const actions={
   mafiaTargetId:value("classicMafiaTarget"),
   doctorTargetId:value("classicDoctorTarget"),
   detectiveTargetId:value("classicDetectiveTarget")
  };
  snapshot();
  const result=window.MiniMafiaEngine.resolveClassicNight(game.players,actions,{round:game.round});
  if(!result.ok){undoStack.pop();toast(result.error);return}
  game.players=result.players;
  game.classicDetectiveReport=result.reports.detective||null;
  game.lastNightReport=buildPublicNightReport(result.events,game.players,game.round);
  result.events.forEach(ev=>{
   const player=game.players.find(p=>p.id===ev.targetId);
   const name=player?.name||ev.targetId||"";
   if(ev.type==="eliminated")log(name+(lang==="fa"?" در شب حذف شد.":" was eliminated at night."));
   else if(ev.type==="saved")log(name+(lang==="fa"?" به‌دلیل حفاظت دکتر نجات یافت.":" was saved by the Doctor."));
   else if(ev.type==="protected")log(name+(lang==="fa"?" تحت حفاظت دکتر قرار گرفت.":" was protected by the Doctor."));
   else if(ev.type==="blocked")log(name+(lang==="fa"?" به‌دلیل دستبند مسدود بود.":" was blocked by Handcuff."));
   else if(ev.type==="team_blocked")log(lang==="fa"?"اقدام شبانهٔ مافیا به‌دلیل مسدودبودن همهٔ اعضای زنده انجام نشد.":"Mafia action was blocked because all living members were handcuffed.");
   else if(ev.type==="invalid")log((lang==="fa"?"اقدام نامعتبر: ":"Invalid action: ")+ev.message);
  });
  if(result.reports.detective)log(lang==="fa"?"گزارش محرمانهٔ کارآگاه آماده شد.":"A private Detective report is ready.");
  const resolvedFlow=window.MiniMafiaNightScheduler.markResolved(game.nightFlow);
  if(resolvedFlow.ok)game.nightFlow=resolvedFlow.session;
  game.nightResolved=true;
  const winner=checkWinner();
  if(winner){game.winner=winner;save();showWinner();return}
  save();renderBoard();toast(lang==="fa"?"گزارش صبحگاهی آماده شد.":"Daybreak report is ready.");return;
 }
 if(game.scenario==="zodiac"){
  const stored=game.nightFlow?.actions||{},read=(step,id)=>stored[step]?.[id]||null;
  const actions={
   mafiaTargetId:read("zodiac_mafia_team","zodiacMafiaTargetId"),
   magicianTargetId:read("zodiac_mafia_team","magicianTargetId"),
   zodiacTargetId:read("zodiac_independent","zodiacTargetId"),
   doctorTargetId:read("zodiac_doctor","zodiacDoctorTargetId"),
   detectiveTargetId:read("zodiac_detective","zodiacDetectiveTargetId"),
   oceanTargetId:read("zodiac_ocean","zodiacOceanTargetId")
  };
  snapshot();
  const result=window.MiniMafiaEngine.resolveZodiacNight(game.players,actions,{round:game.round,previousMagicianTargetId:game.previousMagicianTargetId});
  if(!result.ok){undoStack.pop();toast(result.error);return}
  game.players=result.players;game.previousMagicianTargetId=result.previousMagicianTargetId;
  game.zodiacDetectiveReport=result.reports.detective||null;
  game.lastNightReport=buildPublicNightReport(result.events,game.players,game.round);
  const name=id=>game.players.find(p=>p.id===id)?.name||id;
  result.events.forEach(ev=>{
   if(ev.type==="eliminated")log(name(ev.targetId)+" "+(lang==="fa"?"در شب از بازی خارج شد.":"was eliminated at night."));
   else if(ev.type==="saved")log(name(ev.targetId)+" "+(lang==="fa"?"نجات یافت.":"was saved."));
   else if(ev.type==="blocked")log(name(ev.targetId)+" "+(lang==="fa"?"مسدود شد.":"was blocked."));
   else if(ev.type==="immune")log(name(ev.targetId)+" "+(lang==="fa"?"از اثر این اقدام مصون ماند.":"was immune to this action."));
   else if(ev.type==="allied")log(name(ev.playerId)+" و "+name(ev.targetId)+" با هم آشنا شدند.");
   else if(ev.type==="ocean_mistake")log(name(ev.playerId)+" به‌دلیل انتخاب بازیکن خارج از شهر از بازی خارج شد.");
   else if(ev.type==="protector_reversal")log("اثر محافظ فعال شد؛ زودیاک از بازی خارج شد.");
   else if(ev.type==="invalid")log((lang==="fa"?"اقدام نامعتبر: ":"Invalid action: ")+ev.message);
  });
  if(result.reports.detective)log(lang==="fa"?"گزارش محرمانهٔ کارآگاه آماده شد.":"A private Detective report is ready.");
  const resolved=window.MiniMafiaNightScheduler.markResolved(game.nightFlow);
  if(resolved.ok)game.nightFlow=resolved.session;
  game.nightResolved=true;
  const winner=checkWinner();if(winner){game.winner=winner;save();showWinner();return}
  save();renderBoard();toast(lang==="fa"?"گزارش صبحگاهی آماده شد.":"Daybreak report is ready.");return;
 }
 if(game.scenario!=="godfather")return;
 const scan=[value('nostradamusScan1'),value('nostradamusScan2'),value('nostradamusScan3')].filter(Boolean);
 const mode=value('mafiaMode');
 const actions={
  matadorTargetId:value('matadorTargetId'),
  doctorTargetId:value('doctorTargetId'),
  leonTargetId:value('leonTargetId'),
  kaneTargetId:value('kaneTargetId'),
  constantineTargetId:value('constantineTargetId'),
  nostradamusScanIds:scan.length?scan:null,
  mafiaChoice:mode?{mode,targetId:value('mafiaTargetId'),guessedRoleId:value('guessedRoleId')}:null
 };
 if(actions.mafiaChoice&&!actions.mafiaChoice.targetId){toast(lang==='fa'?'برای اقدام تیم مافیا هدف را انتخاب کن.':'Select a target for the mafia action.');return}
 if(game.round===1&&roleAlive('nostradamus')&&scan.length!==3){toast(lang==='fa'?'برای نوستراداموس باید دقیقاً سه انتخاب ثبت شود.':'Select exactly three players for Nostradamus.');return}
 if(scan.length!==new Set(scan).size){toast(lang==='fa'?'انتخاب‌های نوستراداموس باید متفاوت باشند.':'Nostradamus selections must be different.');return}
 if(mode==='sixth_sense'&&!value('guessedRoleId')){toast(lang==='fa'?'نقش موردنظر برای حس ششم را انتخاب کن.':'Choose the role for Sixth Sense.');return}
 snapshot();
 const result=window.MiniMafiaEngine.resolveGodfatherNight(game.players,actions,{round:game.round,previousMatadorTargetId:game.previousMatadorTargetId,mafiaPreviouslyEliminated:game.mafiaPreviouslyEliminated});
 const before=game.players;
 game.players=result.players;
 game.kanePendingElimination=result.kanePendingElimination;
 game.lastNightReport=buildPublicNightReport(result.events,game.players,game.round);
 game.previousMatadorTargetId=result.previousMatadorTargetId;
 if(before.some((p,i)=>p.alive&&p.role.team==='mafia'&&!game.players[i].alive))game.mafiaPreviouslyEliminated=true;
 if(result.reports.kane?.publicReveal){const target=game.players.find(p=>p.id===result.reports.kane.targetId);if(target)target.roleRevealed=true;}
 const namesById=id=>game.players.find(p=>p.id===id)?.name||id;
 result.events.forEach(ev=>{
  if(ev.type==='eliminated')log(namesById(ev.targetId)+' '+(lang==='fa'?'در شب حذف شد':'was eliminated at night'));
  else if(ev.type==='saved')log(namesById(ev.targetId)+' '+(lang==='fa'?'از حذف نجات یافت':'was saved'));
  else if(ev.type==='blocked')log(namesById(ev.targetId)+' '+(lang==='fa'?'مسدود شد':'was blocked'));
  else if(ev.type==='leon_hit')log(namesById(ev.targetId)+' '+(lang==='fa'?'با اقدام لئون از بازی خارج شد':'was eliminated by Leon'));
  else if(ev.type==='leon_misfire')log(namesById(ev.playerId)+' '+(lang==='fa'?'به‌دلیل انتخاب هدف غیرمافیا از بازی خارج شد':'was eliminated after selecting a non-Mafia target'));
  else if(ev.type==='armor_saved')log(namesById(ev.targetId)+' '+(lang==='fa'?'با محافظت ویژه از حذف نجات یافت':'was saved by a role vest'));
  else if(ev.type==='recruited')log(namesById(ev.targetId)+' '+(lang==='fa'?'به مافیا پیوست':'joined the Mafia'));
  else if(ev.type==='revived')log(namesById(ev.targetId)+' '+(lang==='fa'?'به بازی بازگشت':'returned to the game'));
  else if(ev.type==='special_guess_missed')log(lang==='fa'?'حدس حس ششم درست نبود.':'Sixth Sense guess was incorrect.');
  else if(ev.type==='invalid')log((lang==='fa'?'اقدام نامعتبر: ':'Invalid action: ')+ev.message);
 });
 if(result.reports.nostradamus){log(lang==='fa'?'گزارش نوستراداموس: از سه انتخاب، '+result.reports.nostradamus.mafiaCount+' نفر عضو مافیا بودند.':'Nostradamus report: '+result.reports.nostradamus.mafiaCount+' of the three selected players were Mafia.');if(result.reports.nostradamus.forcedAlignment)game.nostradamusAlignment=result.reports.nostradamus.forcedAlignment;}
 if(result.reports.kane)log(lang==='fa'?'گزارش همشهری کین: '+namesById(result.reports.kane.targetId)+' '+(result.reports.kane.result?'عضو مافیاست و صبح افشا می‌شود.':'عضو مافیا نیست.'):'Citizen Kane report: '+namesById(result.reports.kane.targetId)+(result.reports.kane.result?' is Mafia and will be revealed.':' is not Mafia.'));
 const resolvedFlow=window.MiniMafiaNightScheduler.markResolved(game.nightFlow);
 if(resolvedFlow.ok)game.nightFlow=resolvedFlow.session;
 game.nightResolved=true;
 const winner=checkWinner();if(winner){game.winner=winner;save();showWinner();return}
 save();renderBoard();
 toast(lang==='fa'?'گزارش صبحگاهی آماده شد.':'Daybreak report is ready.');
}
function changePhase(){
 const current=game.phase;
 if(current==="discussion"&&Array.isArray(game.speakerOrder)&&game.speakerOrderRound===game.round&&game.speakerIndex<game.speakerOrder.length){
  toast(lang==="fa"?"ابتدا نوبت صحبت همهٔ بازیکنان مجاز را کامل کن.":"Complete all eligible speaking turns first.");return;
 }
 if(current==="night"&&(game.scenario==="godfather"||game.scenario==="classic"||game.scenario==="zodiac")&&!game.nightResolved){toast(lang==="fa"?"ابتدا اقدامات شب را پردازش کن.":"Resolve night actions first.");return}
 if(current==="night"&&game.scenario==="custom"&&!game.nightResolved){toast(lang==="fa"?"ابتدا نتیجهٔ دستی شب را ثبت کن.":"Record the manual night result first.");return}
 if(current==="night"&&game.scenario==="godfather"&&game.round===1&&game.players.some(p=>p.alive&&p.role.id==="nostradamus")&&game.nostradamusAlignment===null){
  const alignment=$("nostradamusAlignment")?.value||"";
  if(!["town","mafia"].includes(alignment)){toast(lang==="fa"?"ابتدا انتخاب هم‌پیمانی نوستراداموس را ثبت کن.":"Record Nostradamus's alignment first.");return}
  snapshot();game.nostradamusAlignment=alignment;log(lang==="fa"?"هم‌پیمانی نوستراداموس ثبت شد.":"Nostradamus alignment recorded.");
 }else{
  if(current==="voting"){const win=checkWinner();if(win){game.winner=win;showWinner();return}}
  snapshot();
 }
 if(current==="discussion"){stopTimer();seconds=0;updateTimer()}
 const target=current==="night"?"discussion":current==="discussion"?"nomination":"night";
 const transition=window.MiniMafiaEngine.transitionPhase(game,target);
 if(!transition.ok){undoStack.pop();toast(transition.error);return}
 game=transition.state;
 if(target==="discussion")log(tr("dayStart"));
 else if(target==="nomination")log(lang==="fa"?"نامزدگیری آغاز شد.":"Nominations started.");
 else log(tr("nightStart"));
 if(target==="discussion"&&game.scenario==="godfather"&&game.kanePendingElimination){
  const pending=game.kanePendingElimination;
  const kaneExit=window.MiniMafiaEngine.resolvePendingKaneExit(game.players,pending,game.round);
  if(kaneExit.ok&&kaneExit.exitedPlayerId){
   game.kanePendingElimination=null;
   game.players=kaneExit.players;
   const kane=game.players.find(p=>p.id===kaneExit.exitedPlayerId);
   log(lang==="fa"?(kane.name+" در آغاز روز به‌دلیل استعلام مثبت همشهری کین از بازی خارج شد."):
    (kane.name+" was removed at daybreak after Citizen Kane's positive report."));
   const winner=checkWinner();
   if(winner){game.winner=winner;save();showWinner();return}
  }else if(kaneExit.ok&&pending.afterRound<=game.round){
   game.kanePendingElimination=null;
  }
 }
 save();renderBoard();
 if(target==="discussion"&&game.lastNightReport?.round===game.round)announceDaybreakReport().then(()=>announce(lang==="fa"?"گفت‌وگوی روز آغاز شود. بازیکنان به ترتیب صحبت کنند.":"Day discussion begins. Players may speak in turn."));
 else if(target==="discussion")announce(lang==="fa"?"گفت‌وگوی روز آغاز شود. بازیکنان به ترتیب صحبت کنند.":"Day discussion begins. Players may speak in turn.");
 else if(target==="nomination")announce(lang==="fa"?"مرحلهٔ نامزدگیری آغاز شد. گرداننده نامزدهای خروج را ثبت کند.":"The nomination phase has begun. The moderator should select candidates.");
}

function countVotes(){
 if(game.phase!=="voting"||game.dayResultResolved)return;
 const selects=[...document.querySelectorAll("[data-vote-voter]")];
 const voteRecords=selects.map(select=>({voterId:select.dataset.voteVoter,targetId:select.value||null}));
 const candidateIds=game.revoteCandidates?.length?game.revoteCandidates:(game.dayCandidates?.length?game.dayCandidates:game.players.filter(p=>p.alive).map(p=>p.id));
 const tally=window.MiniMafiaEngine.tallyVotes(game.players,candidateIds,voteRecords);
 const out=$("voteResult");
 if(!tally.ok){out.textContent=lang==="fa"?"یک یا چند رأی نامعتبر است؛ رأی‌ها را بررسی کن.":tally.error;return}
 snapshot();game.voteRecords=Object.fromEntries(voteRecords.filter(v=>v.targetId).map(v=>[v.voterId,v.targetId]));
 if(!tally.totalValidVotes){out.textContent=tr("noVotes");save();announce(lang==="fa"?"هیچ رأی معتبری ثبت نشد.":"No valid votes were recorded.");return}
 if(tally.leaders.length>1){
  if(game.voteRound!=="revote"){
   game.voteRound="revote";game.revoteCandidates=tally.leaders;game.voteRecords={};log(lang==="fa"?"تساوی در رأی‌گیری؛ رأی‌گیری مجدد میان نامزدهای مساوی.":"Vote tied; a revote will be held among the tied candidates.");
   save();renderBoard();announce(lang==="fa"?"نتیجهٔ رأی‌گیری مساوی است. رأی‌گیری مجدد میان نامزدهای مساوی آغاز می‌شود.":"The vote is tied. A revote among the tied candidates will begin.");toast(lang==="fa"?"رأی‌گیری مجدد فقط میان افراد مساوی انجام می‌شود.":"Revote only among tied candidates.");return;
  }
  const options=tally.leaders.map(id=>game.players.find(p=>p.id===id)).filter(Boolean);
  out.innerHTML='<p>'+tr("draw")+'</p><label class="field"><span>'+(lang==="fa"?"تصمیم گرداننده در تساوی دوم":"Moderator tie decision")+'</span><select id="tieDecision"><option value="">'+(lang==="fa"?"انتخاب نامزد خروج":"Select candidate to eliminate")+'</option>'+options.map(p=>'<option value="'+esc(p.id)+'">'+p.seat+'. '+esc(p.name)+'</option>').join("")+'</select></label><button id="resolveTie" class="btn quiet">'+(lang==="fa"?"ثبت تصمیم گرداننده":"Confirm moderator decision")+'</button>';
  announce(lang==="fa"?"رأی‌گیری دوباره هم مساوی شد. گرداننده باید نتیجه را تعیین کند.":"The revote is also tied. The moderator must decide the outcome.");
  $("resolveTie").addEventListener("click",()=>{const id=$("tieDecision").value,index=game.players.findIndex(p=>p.id===id);if(index<0){toast(lang==="fa"?"ابتدا نامزد را انتخاب کن.":"Select a candidate first.");return}eliminate(index,"revote-tie")});
  save();return;
 }
 const targetId=tally.leaders[0],target=game.players.find(p=>p.id===targetId);
 if(!target){out.textContent=tr("noVotes");return}
 out.innerHTML=esc(tr("voteWinner")+" "+target.name+" ("+tally.maxVotes+") ")+'<button id="executeVote" class="btn quiet">'+(lang==="fa"?"ثبت خروج":"Confirm elimination")+'</button>';
 announce(lang==="fa"?"بیشترین رأی برای "+target.name+" ثبت شد. گرداننده نتیجه را تأیید کند.":"The most votes went to "+target.name+". The moderator should confirm the result.");
 $("executeVote").addEventListener("click",()=>{const index=game.players.findIndex(p=>p.id===targetId);eliminate(index,game.voteRound==="revote"?"revote-tie":"vote")});
 save();
}
function finishWithoutElimination(){
 if(game.phase!=="voting"||game.dayResultResolved)return;
 snapshot();game.dayResultResolved=true;game.voteRecords={};log(lang==="fa"?"گرداننده روز را بدون حذف پایان داد.":"Moderator ended the day without an elimination.");save();renderBoard();announce(lang==="fa"?"روز بدون حذف پایان یافت.":"The day ended without an elimination.");
}
function startTimer(){
 if(timer||seconds<=0)return;
 timerRunning=true;timerDeadline=Date.now()+seconds*1000;save();
 timer=setInterval(()=>{
  seconds=Math.max(0,Math.ceil((timerDeadline-Date.now())/1000));updateTimer();
  if(seconds===0){stopTimer();save();announce(lang==="fa"?"زمان به پایان رسید.":"Time is up.");}
 },250);
}
function stopTimer(){
 if(timer){clearInterval(timer);timer=null}
 if(timerRunning)seconds=Math.max(0,Math.ceil((timerDeadline-Date.now())/1000));
 timerRunning=false;timerDeadline=0;
}
function updateTimer(){$("timerDisplay").textContent=String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0")}
function resetGame(){if(!confirm(tr("confirmExit")))return;stopTimer();game=null;clearSavedGame();$("gameView").classList.add("hidden");$("setupView").classList.remove("hidden");$("resumeCard").classList.add("hidden");}
$("langBtn").addEventListener("click",()=>{
 lang=lang==="fa"?"en":"fa";applyLanguage();
 if(game)renderBoard();
 else if(!$("scenarioGuide").classList.contains("hidden"))renderScenarioGuide();
});
$("playerCount").addEventListener("change",()=>{const scenario=$("scenario").value,min=scenario==="godfather"?11:scenario==="zodiac"?10:5;const n=Math.max(min,Math.min(59,Number($("playerCount").value)||min));$("playerCount").value=n;while(names.length<n)names.push((lang==="fa"?"بازیکن ":"Player ")+(names.length+1));names=names.slice(0,n);renderRoster()});
$("roster").addEventListener("input",e=>{if(e.target.dataset.name!==undefined){names[Number(e.target.dataset.name)]=e.target.value;try{localStorage.setItem("mini_mafia_names",JSON.stringify(names))}catch{}}});
$("roster").addEventListener("change",e=>{if(e.target.dataset.role!==undefined)manualRoles[Number(e.target.dataset.role)]=Number(e.target.value)});
["assignment","scenario","teamCount"].forEach(id=>$(id).addEventListener("change",()=>{manualRoles=[];renderRoster();if(id==="scenario"&&!$("scenarioGuide").classList.contains("hidden"))renderScenarioGuide()}));
$("scenarioGuideToggle").addEventListener("click",()=>{
 const panel=$("scenarioGuide"),open=panel.classList.contains("hidden");
 panel.classList.toggle("hidden",!open);
 $("scenarioGuideToggle").setAttribute("aria-expanded",String(open));
 if(open)renderScenarioGuide();
});
$("roster").addEventListener("click",e=>{const up=e.target.dataset.up,down=e.target.dataset.down;if(up!==undefined&&Number(up)>0){const i=Number(up);[names[i-1],names[i]]=[names[i],names[i-1]];renderRoster()}if(down!==undefined&&Number(down)<names.length-1){const i=Number(down);[names[i+1],names[i]]=[names[i],names[i+1]];renderRoster()}});
$("resetNames").addEventListener("click",()=>{names=names.map((_,i)=>(lang==="fa"?"بازیکن ":"Player ")+(i+1));try{localStorage.setItem("mini_mafia_names",JSON.stringify(names))}catch{}renderRoster()});
$("startGame").addEventListener("click",startGame);$("revealBtn").addEventListener("click",revealRole);$("nextRevealBtn").addEventListener("click",nextReveal);
$("nextPhaseBtn").addEventListener("click",changePhase);$("confirmNight").addEventListener("click",()=>{
 if(game.scenario==="custom"||game.scenario==="zodiac"){resolveManualNightOutcome(game.scenario);return}
 const value=$("nightTarget").value;
 if(value!=="")eliminate(Number(value),"night");else toast(tr("noElimination"));
 });$("nightActionsPanel").addEventListener("click",e=>{
 const action=e.target.closest("[data-custom-night-action]");
 if(action){resolveCustomNightAction(action.dataset.customNightAction);return}
 const roleTimer=e.target.closest("[data-role-timer-start],[data-role-timer-pause],[data-role-timer-resume]");
 if(roleTimer){
  if(roleTimer.dataset.roleTimerStart!==undefined)handleNightRoleTimer("start");
  else if(roleTimer.dataset.roleTimerPause!==undefined)handleNightRoleTimer("pause");
  else if(roleTimer.dataset.roleTimerResume!==undefined)handleNightRoleTimer("resume");
  return;
 }
 const flowControl=e.target.closest("[data-night-next],[data-night-skip],[data-night-pause],[data-night-resume]");
 if(flowControl){
  if(flowControl.dataset.nightNext!==undefined){advanceNightFlow(false);return}
  if(flowControl.dataset.nightSkip!==undefined){advanceNightFlow(true);return}
  if(flowControl.dataset.nightPause!==undefined){
   let paused=window.MiniMafiaNightScheduler.pauseSession(game.nightFlow);
   if(paused.ok&&paused.session.timer?.status==="running"){const timerPause=window.MiniMafiaNightScheduler.pauseTimer(paused.session);if(timerPause.ok)paused=timerPause}
   if(paused.ok){
    snapshot();
    if(nightFlowBusy){
     paused.session.announcedStepId=null;
     if(paused.session.status==="ready_to_resolve")paused.session.finalSleepAnnounced=false;
    }
    game.nightFlow=paused.session;save();stopNarratorAudio();renderNightFlowUI();
   }
   return;
  }
  if(flowControl.dataset.nightResume!==undefined){
   let resumed=window.MiniMafiaNightScheduler.resumeSession(game.nightFlow);
   if(resumed.ok&&resumed.session.timer?.status==="paused"){const timerResume=window.MiniMafiaNightScheduler.resumeTimer(resumed.session);if(timerResume.ok)resumed=timerResume}
   if(resumed.ok){
    snapshot();game.nightFlow=resumed.session;save();renderNightFlowUI();
    setTimeout(()=>{if(game?.phase==="night")maybeStartNightNarration()},550);
   }
   return;
  }
 }
 if(e.target.id==="resolveNightBtn")resolveNightActions();
 if(e.target.id==="viewDetectiveReport")$("detectiveReportResult")?.classList.toggle("hidden");
});
$("nightActionsPanel").addEventListener("change",persistNightFlowDraft);
$("resolveZodiacChaos").addEventListener("click",resolveZodiacChaos);
$("resolveGodfatherHandshake")?.addEventListener("click",resolveGodfatherHandshake);
$("resolveCustomWinner")?.addEventListener("click",()=>{
 if(game?.scenario!=="custom"||game.scenarioSnapshot?.winnerRule!=="manual")return;
 const team=$("customWinnerChoice").value;
 if(!team||!game.scenarioSnapshot.factions.includes(team)){toast("تیم برنده را انتخاب کن.");return}
 const labels={town:lang==="fa"?"شهروندان":"Town",mafia:lang==="fa"?"مافیا":"Mafia",independent:lang==="fa"?"مستقل":"Independent"};
 snapshot();game.winner=labels[team]||team;log(lang==="fa"?"برندهٔ سناریوی سفارشی توسط گرداننده تعیین شد: "+game.winner:"Custom scenario winner selected by moderator: "+game.winner);save();showWinner();
});
$("lastMovePanel").addEventListener("click",e=>{
 const button=e.target.closest("[data-draw-lastmove],[data-apply-lastmove],[data-finish-lastmove]");
 if(!button)return;
 if(button.dataset.drawLastmove!==undefined){
  if(game.lastMoveCardId)return;
  const draw=window.MiniMafiaEngine.drawLastMoveCard(game.lastMoveDeckRemaining,secureRandomIndex(game.lastMoveDeckRemaining.length));
  if(!draw.ok){toast(draw.error);return}
  snapshot();game.lastMoveCardId=draw.cardId;game.lastMoveDeckRemaining=draw.remaining;
  log(lang==="fa"?"یک کارت حرکت آخر آشکار شد.":"A last-move card was revealed.");save();renderBoard();return;
 }
 if(button.dataset.applyLastmove!==undefined){
  const cardId=game.lastMoveCardId;let action={};
  if(cardId==="silence_sheep"){
   action.targetIds=[$("lastMoveTarget1").value,$("lastMoveTarget2").value].filter(Boolean);
   if(action.targetIds.length!==2||new Set(action.targetIds).size!==2){toast(lang==="fa"?"دو بازیکن متفاوت انتخاب کن.":"Choose two different players.");return}
  }else if(["handcuff","face_change","beautiful_mind"].includes(cardId)){
   action.targetId=$("lastMoveTarget").value;
   if(!action.targetId){toast(lang==="fa"?"بازیکن هدف را انتخاب کن.":"Choose a target player.");return}
   if(cardId==="beautiful_mind"){
    action.guessedRoleId=$("lastMoveRole").value;
    if(!action.guessedRoleId){toast(lang==="fa"?"نقش موردنظر را حدس بزن.":"Choose a role guess.");return}
   }
  }
  applyLastMove(action);return;
 }
 if(button.dataset.finishLastmove!==undefined){
  const player=game.players.find(p=>p.id===game.pendingLastMovePlayerId);
  if(!player||player.alive){toast(lang==="fa"?"وضعیت بازیکن برای ادامه معتبر نیست.":"Pending player state is invalid.");return}
  snapshot();game.lastMoveResolved=true;
  game.lastMoveHistory.push({round:game.round,playerId:player.id,cardId:null,targetIds:[],success:false});
  const transition=window.MiniMafiaEngine.transitionPhase(game,"night");
  if(!transition.ok){toast(transition.error);return}
  game=transition.state;const winner=checkWinner();
  if(winner){game.winner=winner;showWinner();return}
  save();renderBoard();
 }
});
$("dayActionsPanel").addEventListener("click",e=>{
 if(e.target.id==="addNomination"){
  const id=$("nominationSelect").value,player=game.players.find(p=>p.id===id&&p.alive);
  if(!player){toast(lang==="fa"?"یک بازیکن زنده انتخاب کن.":"Select a living player.");return}
  if((game.dayCandidates||[]).includes(id)){toast(lang==="fa"?"این بازیکن قبلاً نامزد شده است.":"Player already nominated.");return}
  snapshot();game.dayCandidates.push(id);log(player.name+(lang==="fa"?" نامزد خروج شد.":" was nominated."));save();renderBoard();announce(lang==="fa"?player.name+" برای خروج نامزد شد.":player.name+" has been nominated for elimination.");
 }
 if(e.target.dataset.removeCandidate){
  const removed=game.players.find(p=>p.id===e.target.dataset.removeCandidate);
  snapshot();game.dayCandidates=game.dayCandidates.filter(id=>id!==e.target.dataset.removeCandidate);save();renderBoard();
  if(removed)announce(lang==="fa"?"نامزدی "+removed.name+" لغو شد.":removed.name+" is no longer nominated.");
 }
 if(e.target.id==="finishNomination"){
  snapshot();const transition=window.MiniMafiaEngine.transitionPhase(game,"defense");
  if(!transition.ok){undoStack.pop();toast(transition.error);return}
  game=transition.state;game.defenseIndex=0;save();renderBoard();announce(lang==="fa"?"مرحلهٔ دفاع آغاز شد. بازیکنان نامزدشده به‌ترتیب دفاع کنند.":"The defense phase has begun. Nominated players may defend themselves in turn.");
 }
 if(e.target.id==="nextDefense"){
  snapshot();game.defenseIndex=(game.defenseIndex||0)+1;
  if(game.defenseIndex>=game.dayCandidates.length){
   const transition=window.MiniMafiaEngine.transitionPhase(game,"voting");
   if(!transition.ok){undoStack.pop();game.defenseIndex=Math.max(0,game.dayCandidates.length-1);toast(transition.error);return}
   game=transition.state;game.voteRound="initial";game.voteRecords={};log(lang==="fa"?"رأی‌گیری نهایی آغاز شد.":"Final voting started.");
  }
  save();renderBoard();
  if(game.phase==="voting")announce(lang==="fa"?"مرحلهٔ رأی‌گیری آغاز شد. بازیکنان رأی خود را ثبت کنند.":"The voting phase has begun. Players should cast their votes.");
 }
});
$("speakerPanel").addEventListener("click",e=>{if(e.target.closest("#nextSpeakerBtn"))advanceDiscussionSpeaker()});
$("speakerPanel").addEventListener("change",e=>{
 if(e.target.id!=="speakerDuration")return;
 const value=Number(e.target.value);
 if(![30,45,60,90,120].includes(value)){toast(lang==="fa"?"زمان انتخاب‌شده معتبر نیست.":"Invalid speaker duration.");return}
 snapshot();game.speakerDurationSeconds=value;save();
});
$("finishWithoutElimination").addEventListener("click",finishWithoutElimination);
$("countVotes").addEventListener("click",countVotes);$("speakBtn").addEventListener("click",()=>speakNarration());$("voicePrepareBtn").addEventListener("click",prepareNarrator);$("voicePauseBtn").addEventListener("click",pauseNarratorAudio);$("voiceResumeBtn").addEventListener("click",resumeNarratorAudio);$("voiceStopBtn").addEventListener("click",stopNarratorAudio);$("narratorVolume").addEventListener("input",()=>{if(narratorGainNode)narratorGainNode.gain.value=Number($("narratorVolume").value)});$("narratorVoice").addEventListener("change",()=>{const labels={voa_man:"صدای مردانه",parisa:"پریسا",mana:"مانا"};narratorStatus("صدای انتخاب‌شده: "+(labels[$("narratorVoice").value]||$("narratorVoice").value))});
$("timerStart").addEventListener("click",startTimer);$("timerReset").addEventListener("click",()=>{stopTimer();seconds=300;save();updateTimer()});
$("undoBtn").addEventListener("click",()=>{if(!undoStack.length){toast(lang==="fa"?"مرحله‌ای برای بازگشت وجود ندارد.":"Nothing to undo.");return}game=JSON.parse(undoStack.pop());save();if(game.phase==="finished")showWinner();else if(game.phase==="reveal")showReveal();else showBoard();renderGame()});
$("exitBtn").addEventListener("click",resetGame);$("newGame").addEventListener("click",()=>{game=null;stopTimer();clearSavedGame();$("resultPanel").classList.add("hidden");$("gameView").classList.add("hidden");$("setupView").classList.remove("hidden");$("resumeCard").classList.add("hidden")});
$("resumeSavedGame").addEventListener("click",()=>{
 unlockNarratorAudio();if(!savedGameCandidate)return;
 game=savedGameCandidate;undoStack=restoredUndoStack.slice(-40);
 if(restoreTimerSnapshot){
  seconds=restoreTimerSnapshot.running&&Number.isFinite(restoreTimerSnapshot.deadlineAt)
   ?Math.max(0,Math.ceil((restoreTimerSnapshot.deadlineAt-Date.now())/1000))
   :Math.max(0,Math.ceil(restoreTimerSnapshot.remainingMs/1000));
 }else seconds=300;
 updateTimer();$("resumeCard").classList.add("hidden");$("setupView").classList.add("hidden");$("gameView").classList.remove("hidden");
 game.nightMode=game.nightMode||"automatic";
 $("nightMode").value=game.nightMode;
 $("gameTitle").textContent=game.scenario==="custom"?(game.scenarioSnapshot?.name||"سناریوی اختصاصی"):game.scenario==="godfather"?"پدرخوانده":game.scenario==="zodiac"?"زودیاک":"کلاسیک";
 if(game.winner||game.phase==="finished")showWinner();else if(game.phase==="reveal")showReveal();else showBoard();renderGame();
 if(restoreTimerSnapshot?.running&&seconds>0)startTimer();
});
$("discardSavedGame").addEventListener("click",()=>{clearSavedGame();$("resumeCard").classList.add("hidden");toast("بازی ذخیره‌شده پاک شد؛ می‌توانی بازی تازه بسازی.");});
let restoredUndoStack=[];
try{const saved=JSON.parse(localStorage.getItem("mini_mafia_names")||"null");if(Array.isArray(saved)&&saved.length>=5&&saved.length<=59)names=saved}catch{}
try{
 const restored=window.MiniMafiaPersistence.load();
 let savedGame=restored?.payload?.game||null;
 if(restored&&savedGame){
  restoredUndoStack=Array.isArray(restored.payload.undoStack)?restored.payload.undoStack:[];
  restoreTimerSnapshot=restored.payload.timer||null;
 }else savedGame=JSON.parse(localStorage.getItem("mini_mafia_game_v2")||"null");
 if(savedGame&&window.MiniMafiaPersistence.validateGame(savedGame).ok&&["reveal","night","discussion","nomination","defense","voting","last_move","finished"].includes(savedGame.phase)){
  if(savedGame.phase==="voting"&&!Array.isArray(savedGame.dayCandidates)){savedGame.dayCandidates=savedGame.players.filter(p=>p.alive).map(p=>p.id);savedGame.voteRecords={};savedGame.voteRound="initial";savedGame.dayResultResolved=false}
  if(!Array.isArray(savedGame.dayCandidates))savedGame.dayCandidates=[];
  if(!savedGame.voteRecords)savedGame.voteRecords={};
  savedGameCandidate=savedGame;
  $("resumeSummary").textContent=(savedGame.scenario==="custom"?(savedGame.scenarioSnapshot?.name||"سناریوی اختصاصی"):savedGame.scenario==="godfather"?"پدرخوانده":savedGame.scenario==="zodiac"?"زودیاک":"کلاسیک")+" · "+savedGame.players.length+" بازیکن · "+(savedGame.phase==="reveal"?"توزیع نقش":savedGame.phase==="night"?"شب "+savedGame.round:savedGame.phase==="discussion"?"گفت‌وگوی روز":savedGame.phase==="nomination"?"نامزدگیری":savedGame.phase==="defense"?"دفاعیه":savedGame.phase==="last_move"?"کارت حرکت آخر":"رأی‌گیری");
  $("resumeCard").classList.remove("hidden");
 }
}catch(error){console.warn("Saved game recovery failed validation:",error)}
$("playerCount").value=names.length;applyLanguage();renderRoster();updateTimer();
window.addEventListener("pagehide",()=>{if(game)save()});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&game)save()});
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));


// Custom character library. Role artwork is kept in IndexedDB, not localStorage.
let editingRoleId=null, roleEditorImageUrl=null;
const roleLibraryImageUrls=new Map();
function roleTeamLabel(team){return ({town:"شهروندان",mafia:"مافیا",independent:"مستقل"})[team]||"نامشخص"}
function roleAbilityLabel(id){return window.MiniMafiaRoleLibrary?.ABILITY_REGISTRY.find(x=>x.id===id)?.label||id}
function revokeRoleUrl(url){if(url&&URL.revokeObjectURL)URL.revokeObjectURL(url)}
function roleAbilityMarkup(role){
 if(!role.abilities?.length)return '<span class="role-ability-chip">بدون توانایی</span>';
 return role.abilities.map(a=>'<span class="role-ability-chip">'+esc(roleAbilityLabel(a.id))+'<small>مدیریت دستی · '+(a.uses?a.uses+" بار":"بدون محدودیت")+'</small></span>').join("");
}
async function renderRoleLibrary(){
 const grid=$("roleLibraryGrid"),lib=window.MiniMafiaRoleLibrary;if(!grid||!lib)return;
 const q=($("roleLibrarySearch")?.value||"").trim().toLocaleLowerCase(),filter=$("roleLibraryFilter")?.value||"all";
 const all=lib.list(),roles=all.filter(r=>{
  if(q&&![r.name,r.englishName,r.shortDescription,r.description].join(" ").toLocaleLowerCase().includes(q))return false;
  if(["town","mafia","independent"].includes(filter)&&r.team!==filter)return false;
  if(filter==="active"&&!r.active)return false;if(filter==="inactive"&&r.active)return false;
  if(filter==="manual"&&!r.abilities?.length)return false;return true;
 });
 roleLibraryImageUrls.forEach(revokeRoleUrl);roleLibraryImageUrls.clear();
 if(!roles.length){grid.innerHTML='<div class="role-library-empty"><span>✦</span><h3>'+(all.length?"شخصیتی با این فیلتر پیدا نشد.":"هنوز شخصیتی نساخته‌ای.")+'</h3><p>برای شروع، یک شخصیت تازه به کتابخانه اضافه کن.</p></div>';return}
 grid.innerHTML=roles.map(r=>'<article class="role-library-card '+(r.active?"":"is-inactive")+'"><div class="role-card-art" id="roleArt-'+esc(r.id)+'"><span>✦</span><small>'+esc(r.name.slice(0,1))+'</small></div><div class="role-card-content"><div class="role-card-title-row"><h3>'+esc(r.name)+'</h3><span class="role-team-tag '+esc(r.team)+'">'+roleTeamLabel(r.team)+'</span></div>'+(r.englishName?'<p class="role-card-english">'+esc(r.englishName)+'</p>':"")+'<p class="role-card-description">'+esc(r.shortDescription||r.description)+'</p><div class="role-card-abilities">'+roleAbilityMarkup(r)+'</div><div class="role-card-footer"><span class="role-active-label '+(r.active?"active":"inactive")+'">'+(r.active?"فعال":"غیرفعال")+'</span><span class="role-order-label">ترتیب شب: '+r.nightOrder+'</span></div><div class="role-card-actions"><button type="button" class="btn quiet" data-role-edit="'+esc(r.id)+'">ویرایش</button><button type="button" class="ghost" data-role-toggle="'+esc(r.id)+'">'+(r.active?"غیرفعال‌سازی":"فعال‌سازی")+'</button><button type="button" class="ghost danger-ghost" data-role-delete="'+esc(r.id)+'">حذف</button></div></div></article>').join("");
 await Promise.all(roles.filter(r=>r.hasImage).map(async r=>{try{const blob=await lib.getImage(r.id),art=$("roleArt-"+r.id);if(!blob||!art)return;const url=URL.createObjectURL(blob);roleLibraryImageUrls.set(r.id,url);art.innerHTML='<img src="'+url+'" alt="'+esc(r.name)+'" loading="lazy">'}catch(error){console.warn("Role artwork load failed",error)}}));
}
function renderRoleAbilityEditor(selected){
 const host=$("roleAbilityRegistry"),registry=window.MiniMafiaRoleLibrary?.ABILITY_REGISTRY||[],chosen=new Map((selected||[]).map(a=>[a.id,a]));
 host.innerHTML=registry.map(item=>{const a=chosen.get(item.id),checked=!!a;return '<div class="role-ability-option '+(checked?"selected":"")+'"><label class="role-ability-option-main"><input type="checkbox" data-role-ability="'+esc(item.id)+'" '+(checked?"checked":"")+'><span><b>'+esc(item.label)+'</b><small>'+esc(item.category)+" · "+esc(item.description)+'</small></span></label><div class="role-ability-option-meta"><em>مدیریت دستی</em><label>دفعات<input type="number" min="0" max="99" value="'+(a?a.uses:0)+'" data-role-ability-uses="'+esc(item.id)+'" '+(checked?"":"disabled")+'></label></div></div>'}).join("");
}
async function showRoleImage(blob){
 if(roleEditorImageUrl){revokeRoleUrl(roleEditorImageUrl);roleEditorImageUrl=null}
 const img=$("roleImagePreview"),placeholder=$("roleImagePlaceholder");
 if(!blob){img.removeAttribute("src");img.classList.add("hidden");placeholder.classList.remove("hidden");return}
 roleEditorImageUrl=URL.createObjectURL(blob);img.src=roleEditorImageUrl;img.classList.remove("hidden");placeholder.classList.add("hidden");
}
function closeRoleEditor(){
 $("roleEditorOverlay").classList.add("hidden");$("roleEditorOverlay").setAttribute("aria-hidden","true");$("roleEditorForm").reset();editingRoleId=null;
 if(roleEditorImageUrl){revokeRoleUrl(roleEditorImageUrl);roleEditorImageUrl=null}
 $("roleImagePreview").removeAttribute("src");$("roleImagePreview").classList.add("hidden");$("roleImagePlaceholder").classList.remove("hidden");
}
async function openRoleEditor(id){
 const lib=window.MiniMafiaRoleLibrary,role=id?lib.get(id):null;if(id&&!role){toast("این شخصیت دیگر در کتابخانه وجود ندارد.");return}
 editingRoleId=role?.id||null;$("roleEditorForm").reset();$("roleEditorTitle").textContent=role?"ویرایش شخصیت":"ساخت شخصیت جدید";
 $("roleId").value=role?.id||lib.createId();$("roleName").value=role?.name||"";$("roleEnglishName").value=role?.englishName||"";
 $("roleTeam").value=role?.team||"town";$("roleNightOrder").value=role?.nightOrder??50;$("roleShortDescription").value=role?.shortDescription||"";
 $("roleDescription").value=role?.description||"";$("roleWinCondition").value=role?.winCondition||"";$("roleActivationCondition").value=role?.activationCondition||"";
 $("roleTargetRule").value=role?.targetRule||"";$("roleLimitations").value=role?.limitations||"";$("roleEffectDuration").value=role?.effectDuration||"";
 $("roleActive").checked=role?role.active!==false:true;$("roleRemoveImage").checked=false;$("roleImage").value="";
 renderRoleAbilityEditor(role?.abilities||[]);await showRoleImage(role?.hasImage?await lib.getImage(role.id):null);
 $("roleEditorOverlay").classList.remove("hidden");$("roleEditorOverlay").setAttribute("aria-hidden","false");$("roleName").focus();
}
function collectRoleForm(){
 const abilities=[...document.querySelectorAll("[data-role-ability]:checked")].map(input=>{const id=input.dataset.roleAbility;return {id,uses:Number(document.querySelector('[data-role-ability-uses="'+id+'"]')?.value)||0,execution:"manual"}});
 return {id:$("roleId").value,name:$("roleName").value,englishName:$("roleEnglishName").value,team:$("roleTeam").value,shortDescription:$("roleShortDescription").value,description:$("roleDescription").value,winCondition:$("roleWinCondition").value,activationCondition:$("roleActivationCondition").value,targetRule:$("roleTargetRule").value,limitations:$("roleLimitations").value,effectDuration:$("roleEffectDuration").value,nightOrder:Number($("roleNightOrder").value),abilities,active:$("roleActive").checked};
}
$("roleLibraryAddBtn")?.addEventListener("click",()=>openRoleEditor());
$("roleLibrarySearch")?.addEventListener("input",renderRoleLibrary);$("roleLibraryFilter")?.addEventListener("change",renderRoleLibrary);
$("roleLibraryGrid")?.addEventListener("click",async event=>{
 const edit=event.target.closest("[data-role-edit]"),toggle=event.target.closest("[data-role-toggle]"),remove=event.target.closest("[data-role-delete]"),lib=window.MiniMafiaRoleLibrary;
 if(edit){openRoleEditor(edit.dataset.roleEdit);return}
 if(toggle){const role=lib.get(toggle.dataset.roleToggle);if(!role)return;const result=await lib.save({...role,active:!role.active});if(result.ok){toast(result.role.active?"شخصیت فعال شد.":"شخصیت غیرفعال شد.");renderRoleLibrary()}else toast(result.error);return}
 if(remove){const role=lib.get(remove.dataset.roleDelete);if(!role||!confirm("شخصیت «"+role.name+"» حذف شود؟"))return;const result=await lib.remove(role.id);if(result.ok){toast("شخصیت حذف شد.");renderRoleLibrary()}else toast(result.error)}
});
$("roleEditorForm")?.addEventListener("submit",async event=>{
 event.preventDefault();const wasEditing=!!editingRoleId,lib=window.MiniMafiaRoleLibrary,file=$("roleImage").files?.[0]||null;
 const result=await lib.save(collectRoleForm(),file,{removeImage:$("roleRemoveImage").checked});if(!result.ok){toast(result.error||"اطلاعات شخصیت معتبر نیست.");return}
 closeRoleEditor();await renderRoleLibrary();toast(wasEditing?"شخصیت به‌روزرسانی شد.":"شخصیت ذخیره شد.");
});
$("roleAbilityRegistry")?.addEventListener("change",event=>{
 const id=event.target.dataset.roleAbility;if(!id)return;const uses=document.querySelector('[data-role-ability-uses="'+id+'"]');if(uses)uses.disabled=!event.target.checked;event.target.closest(".role-ability-option")?.classList.toggle("selected",event.target.checked);
});
$("roleImage")?.addEventListener("change",async event=>{
 const file=event.target.files?.[0]||null;$("roleRemoveImage").checked=false;
 if(!file){const role=editingRoleId?window.MiniMafiaRoleLibrary.get(editingRoleId):null;await showRoleImage(role?.hasImage?await window.MiniMafiaRoleLibrary.getImage(editingRoleId):null);return}
 const valid=window.MiniMafiaRoleLibrary.validateImage(file);if(!valid.ok){event.target.value="";toast(valid.error);return}await showRoleImage(file);
});
$("roleRemoveImage")?.addEventListener("change",async event=>{
 if(event.target.checked){$("roleImage").value="";await showRoleImage(null)}else if(editingRoleId){const role=window.MiniMafiaRoleLibrary.get(editingRoleId);if(role?.hasImage)await showRoleImage(await window.MiniMafiaRoleLibrary.getImage(editingRoleId))}
});
document.querySelectorAll("[data-role-editor-close]").forEach(button=>button.addEventListener("click",closeRoleEditor));
$("roleEditorOverlay")?.addEventListener("click",event=>{if(event.target.id==="roleEditorOverlay")closeRoleEditor()});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&$("roleEditorOverlay")&&!$("roleEditorOverlay").classList.contains("hidden"))closeRoleEditor()});
renderRoleLibrary();


// Custom scenario composer. Each saved scenario contains immutable role-definition snapshots.
let editingScenarioId=null;
function renderScenarioOptions(){
 const select=$("scenario"),selected=select.value,lib=window.MiniMafiaScenarioLibrary;if(!select||!lib)return;
 [...select.options].filter(option=>option.dataset.customScenario==="true").forEach(option=>option.remove());
 lib.list().forEach(scenario=>{const option=document.createElement("option");option.value="custom:"+scenario.id;option.textContent=scenario.name;option.dataset.customScenario="true";select.append(option)});
 select.value=[...select.options].some(option=>option.value===selected)?selected:"classic";
}
function renderScenarioLibrary(){
 const grid=$("scenarioLibraryGrid"),lib=window.MiniMafiaScenarioLibrary;if(!grid||!lib)return;
 const scenarios=lib.list();
 if(!scenarios.length){grid.innerHTML='<div class="role-library-empty"><span>◇</span><h3>هنوز سناریوی اختصاصی نساخته‌ای.</h3><p>ابتدا چند شخصیت بساز و بعد ترکیبشان را ذخیره کن.</p></div>';return}
 grid.innerHTML=scenarios.map(s=>'<article class="scenario-library-card"><div class="scenario-card-top"><div><p class="eyebrow">CUSTOM SCENARIO</p><h3>'+esc(s.name)+'</h3></div><span class="scenario-card-count">'+s.minPlayers+'–'+s.maxPlayers+' نفر</span></div><p>'+esc(s.description)+'</p><div class="scenario-card-meta"><span>'+s.roleSlots.length+' نوع نقش</span><span>'+s.factions.length+' تیم</span><span>'+(s.winnerRule==="manual"?"برنده با تصمیم گرداننده":"برابری دو تیم")+'</span></div><div class="scenario-card-actions"><button class="btn primary" type="button" data-scenario-play="'+esc(s.id)+'">انتخاب برای میز</button><button class="btn quiet" type="button" data-scenario-edit="'+esc(s.id)+'">ویرایش</button><button class="ghost danger-ghost" type="button" data-scenario-delete="'+esc(s.id)+'">حذف</button></div></article>').join("");
}
function renderScenarioRoleSlots(existing){
 const host=$("scenarioRoleSlots"),lib=window.MiniMafiaRoleLibrary,active=lib.list().filter(role=>role.active),saved=existing?.roleSlots||[],roles=active.slice(),selected=new Map(saved.map(slot=>[slot.roleId,slot.count]));
 saved.forEach(slot=>{if(!roles.some(role=>role.id===slot.roleId))roles.push({...slot.role,archivedSnapshot:true})});
 if(existing?.fillerRoleId&&existing.fillerRole&&!roles.some(role=>role.id===existing.fillerRoleId))roles.push({...existing.fillerRole,archivedSnapshot:true});
 if(!roles.length){host.innerHTML='<p class="fineprint">ابتدا در کتابخانه شخصیت بساز.</p>';return}
 host.innerHTML=roles.map(role=>{const checked=selected.has(role.id),count=selected.get(role.id)||1,labels={town:"شهروند",mafia:"مافیا",independent:"مستقل"};
  return '<div class="scenario-role-slot"><label><input type="checkbox" data-scenario-role="'+esc(role.id)+'" '+(checked?"checked":"")+'><span><b>'+esc(role.name)+'</b><small>'+esc(labels[role.team]||role.team)+(role.archivedSnapshot?" · نسخهٔ ذخیره‌شده":"")+'</small></span></label><input type="number" min="1" max="59" value="'+count+'" data-scenario-count="'+esc(role.id)+'" '+(checked?"":"disabled")+'></div>'
 }).join("");
 const filler=$("scenarioFillerRole"),previous=existing?.fillerRoleId||"";
 filler.innerHTML='<option value="">بدون نقش تکمیل‌کننده</option>'+roles.map(role=>'<option value="'+esc(role.id)+'">'+esc(role.name)+(role.archivedSnapshot?" · نسخهٔ ذخیره‌شده":"")+'</option>').join("");filler.value=previous;
}
function closeScenarioEditor(){$("scenarioEditorOverlay").classList.add("hidden");$("scenarioEditorOverlay").setAttribute("aria-hidden","true");$("scenarioEditorForm").reset();editingScenarioId=null}
function openScenarioEditor(id){
 const lib=window.MiniMafiaScenarioLibrary,scenario=id?lib.get(id):null;if(id&&!scenario){toast("سناریو پیدا نشد.");return}
 if(!window.MiniMafiaRoleLibrary.list().length){toast("ابتدا حداقل دو شخصیت از تیم‌های متفاوت بساز.");return}
 editingScenarioId=scenario?.id||null;$("scenarioEditorForm").reset();$("scenarioEditorTitle").textContent=scenario?"ویرایش سناریو":"ساخت سناریوی اختصاصی";
 $("scenarioId").value=scenario?.id||lib.createId();$("scenarioName").value=scenario?.name||"";$("scenarioDescription").value=scenario?.description||"";
 $("scenarioMinPlayers").value=scenario?.minPlayers??5;$("scenarioMaxPlayers").value=scenario?.maxPlayers??5;$("scenarioRecommendedPlayers").value=scenario?.recommendedPlayers??5;
 $("scenarioWinnerRule").value=scenario?.winnerRule||"manual";renderScenarioRoleSlots(scenario);
 $("scenarioEditorOverlay").classList.remove("hidden");$("scenarioEditorOverlay").setAttribute("aria-hidden","false");$("scenarioName").focus();
}
function collectScenarioForm(){
 const roleSlots=[...document.querySelectorAll("[data-scenario-role]:checked")].map(check=>({roleId:check.dataset.scenarioRole,count:Number(document.querySelector('[data-scenario-count="'+check.dataset.scenarioRole+'"]')?.value)}));
 return {id:$("scenarioId").value,name:$("scenarioName").value,description:$("scenarioDescription").value,minPlayers:Number($("scenarioMinPlayers").value),maxPlayers:Number($("scenarioMaxPlayers").value),recommendedPlayers:Number($("scenarioRecommendedPlayers").value),winnerRule:$("scenarioWinnerRule").value,roleSlots,fillerRoleId:$("scenarioFillerRole").value};
}
$("scenarioLibraryAddBtn")?.addEventListener("click",()=>openScenarioEditor());
$("scenarioLibraryGrid")?.addEventListener("click",event=>{
 const play=event.target.closest("[data-scenario-play]"),edit=event.target.closest("[data-scenario-edit]"),remove=event.target.closest("[data-scenario-delete]");
 if(play){$("scenario").value="custom:"+play.dataset.scenarioPlay;renderScenarioOptions();$("scenario").value="custom:"+play.dataset.scenarioPlay;manualRoles=[];renderRoster();if(!$("scenarioGuide").classList.contains("hidden"))renderScenarioGuide();$("scenario").scrollIntoView({behavior:"smooth",block:"center"});return}
 if(edit){openScenarioEditor(edit.dataset.scenarioEdit);return}
 if(remove){const scenario=window.MiniMafiaScenarioLibrary.get(remove.dataset.scenarioDelete);if(!scenario||!confirm("سناریوی «"+scenario.name+"» حذف شود؟"))return;const result=window.MiniMafiaScenarioLibrary.remove(scenario.id);if(result.ok){renderScenarioLibrary();renderScenarioOptions();toast("سناریو حذف شد.")}else toast(result.error)}
});
$("scenarioEditorForm")?.addEventListener("submit",event=>{
 event.preventDefault();const result=window.MiniMafiaScenarioLibrary.save(collectScenarioForm());
 if(!result.ok){toast(result.error||"تنظیمات سناریو معتبر نیست.");return}
 closeScenarioEditor();renderScenarioLibrary();renderScenarioOptions();toast("سناریو ذخیره شد.");
});
$("scenarioRoleSlots")?.addEventListener("change",event=>{
 const id=event.target.dataset.scenarioRole;if(!id)return;const count=document.querySelector('[data-scenario-count="'+id+'"]');if(count)count.disabled=!event.target.checked;
});
document.querySelectorAll("[data-scenario-editor-close]").forEach(button=>button.addEventListener("click",closeScenarioEditor));
$("scenarioEditorOverlay")?.addEventListener("click",event=>{if(event.target.id==="scenarioEditorOverlay")closeScenarioEditor()});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&$("scenarioEditorOverlay")&&!$("scenarioEditorOverlay").classList.contains("hidden"))closeScenarioEditor()});
renderScenarioOptions();renderScenarioLibrary();
