(function (root) {
  "use strict";
  const STORE_KEY = "mini_mafia_custom_scenarios_v1";
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function createId() { return "scenario_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8); }
  function readStore() {
    try {
      const raw=root.localStorage.getItem(STORE_KEY);
      if(!raw)return [];
      const value=JSON.parse(raw);
      return value&&value.schemaVersion===1&&Array.isArray(value.items)?value.items:[];
    } catch (_) { return []; }
  }
  function writeStore(items) { root.localStorage.setItem(STORE_KEY,JSON.stringify({schemaVersion:1,items})); }
  function roleSnapshot(role) {
    const abilityUses={};
    (role.abilities||[]).forEach(item=>{if(item&&item.id&&item.uses>0)abilityUses[item.id]=item.uses});
    return {
      id:role.id,name:role.name,englishName:role.englishName||"",team:role.team,
      desc:role.description,description:role.description,shortDescription:role.shortDescription||"",
      winCondition:role.winCondition||"",activationCondition:role.activationCondition||"",
      targetRule:role.targetRule||"",limitations:role.limitations||"",effectDuration:role.effectDuration||"",
      nightOrder:role.nightOrder,order:role.nightOrder,abilities:(role.abilities||[]).map(item=>typeof item==="string"?item:item.id),
      abilityLimits:abilityUses,uses:abilityUses,abilityExecution:"manual",hasImage:role.hasImage===true,active:true
    };
  }
  function validate(scenario) {
    if(!scenario||typeof scenario!=="object")return {ok:false,error:"اطلاعات سناریو معتبر نیست."};
    if(typeof scenario.id!=="string"||!/^scenario_[a-z0-9_-]{4,80}$/.test(scenario.id))return {ok:false,error:"شناسهٔ سناریو معتبر نیست."};
    if(typeof scenario.name!=="string"||scenario.name.trim().length<2||scenario.name.length>50)return {ok:false,error:"نام سناریو باید بین ۲ تا ۵۰ نویسه باشد."};
    if(typeof scenario.description!=="string"||scenario.description.trim().length<3||scenario.description.length>500)return {ok:false,error:"توضیحات سناریو باید بین ۳ تا ۵۰۰ نویسه باشد."};
    const min=scenario.minPlayers,max=scenario.maxPlayers,recommended=scenario.recommendedPlayers;
    if(!Number.isInteger(min)||!Number.isInteger(max)||min<5||max>59||min>max)return {ok:false,error:"محدودهٔ بازیکنان باید بین ۵ تا ۵۹ و حداقل کمتر از حداکثر باشد."};
    if(!Number.isInteger(recommended)||recommended<min||recommended>max)return {ok:false,error:"تعداد پیشنهادی باید در محدودهٔ سناریو باشد."};
    if(!["mafia_parity","manual"].includes(scenario.winnerRule))return {ok:false,error:"روش تعیین برنده معتبر نیست."};
    if(!Array.isArray(scenario.roleSlots)||!scenario.roleSlots.length||scenario.roleSlots.length>40)return {ok:false,error:"حداقل یک نقش باید به ترکیب سناریو اضافه شود."};
    const ids=new Set(),teams=new Set();let fixedTotal=0;
    for(const slot of scenario.roleSlots){
      if(!slot||typeof slot.roleId!=="string"||ids.has(slot.roleId)||!Number.isInteger(slot.count)||slot.count<1||slot.count>59||
         !slot.role||slot.role.id!==slot.roleId||!slot.role.name||!["town","mafia","independent"].includes(slot.role.team)){
        return {ok:false,error:"یکی از جایگاه‌های نقش معتبر نیست."};
      }
      ids.add(slot.roleId);fixedTotal+=slot.count;teams.add(slot.role.team);
    }
    if(teams.size<2)return {ok:false,error:"ترکیب باید دست‌کم دو تیم متفاوت داشته باشد."};
    if(fixedTotal>min)return {ok:false,error:"تعداد نقش‌های ثابت نباید از حداقل بازیکنان سناریو بیشتر باشد."};
    if(scenario.fillerRole){
      if(!scenario.fillerRoleId||scenario.fillerRole.id!==scenario.fillerRoleId||!teams.has(scenario.fillerRole.team))return {ok:false,error:"نقش تکمیل‌کننده با ترکیب سناریو هماهنگ نیست."};
    }else if(min!==fixedTotal||max!==fixedTotal)return {ok:false,error:"برای پشتیبانی از تعدادهای متغیر، نقش تکمیل‌کننده انتخاب کن."};
    if(scenario.fillerRole&&min===fixedTotal&&max===fixedTotal)return {ok:false,error:"نقش تکمیل‌کننده انتخاب شده اما تعداد بازیکنان ثابت است."};
    if(scenario.winnerRule==="mafia_parity"&&(teams.size!==2||!teams.has("town")||!teams.has("mafia")))return {ok:false,error:"قاعدهٔ برابری مافیا فقط برای سناریوی دو تیمی شهروند/مافیا قابل استفاده است؛ برای سایر ترکیب‌ها تعیین برنده را دستی انتخاب کن."};
    if(scenario.winnerRule==="mafia_parity"&&scenario.fillerRole&&!["town","mafia"].includes(scenario.fillerRole.team))return {ok:false,error:"نقش تکمیل‌کننده در قاعدهٔ برابری باید شهروند یا مافیا باشد."};
    return {ok:true};
  }
  function list(){return readStore().filter(item=>validate(item).ok).map(clone).sort((a,b)=>Number(b.updatedAt||0)-Number(a.updatedAt||0))}
  function get(id){const item=readStore().find(value=>value.id===id);return item&&validate(item).ok?clone(item):null}
  function save(input){
    const roleLibrary=root.MiniMafiaRoleLibrary;
    if(!roleLibrary)return {ok:false,error:"کتابخانهٔ شخصیت هنوز بارگذاری نشده است."};
    if(!input||typeof input!=="object"||!Array.isArray(input.roleSlots))return {ok:false,error:"اطلاعات سناریو یا فهرست نقش‌ها معتبر نیست."};
    const existing=input.id?get(input.id):null,roleSlots=[];
    for(const requested of input.roleSlots){
      if(!requested||typeof requested.roleId!=="string")return {ok:false,error:"یکی از جایگاه‌های نقش معتبر نیست."};
      const current=roleLibrary.get(requested.roleId);
      const old=existing?.roleSlots?.find(slot=>slot.roleId===requested.roleId);
      const snapshot=current&&current.active?roleSnapshot(current):old?.role?clone(old.role):null;
      if(!snapshot)return {ok:false,error:"یکی از شخصیت‌های انتخاب‌شده فعال نیست یا حذف شده است."};
      roleSlots.push({roleId:requested.roleId,count:Number(requested.count),role:snapshot});
    }
    const fillerId=input.fillerRoleId||"",currentFiller=fillerId?roleLibrary.get(fillerId):null;
    const oldFiller=existing?.fillerRoleId===fillerId?existing.fillerRole:null;
    const fillerSnapshot=fillerId?(currentFiller&&currentFiller.active?roleSnapshot(currentFiller):oldFiller?clone(oldFiller):null):null;
    if(fillerId&&!fillerSnapshot)return {ok:false,error:"شخصیت تکمیل‌کننده فعال نیست یا پیدا نشد."};
    const nightOrder=roleSlots.map(slot=>({roleId:slot.roleId,label:slot.role.name,order:slot.role.nightOrder,execution:"manual"}));
    if(fillerSnapshot&&!nightOrder.some(step=>step.roleId===fillerId))nightOrder.push({roleId:fillerId,label:fillerSnapshot.name,order:fillerSnapshot.nightOrder,execution:"manual"});
    nightOrder.sort((a,b)=>a.order-b.order);
    const item={
      schemaVersion:1,id:input.id||createId(),name:String(input.name||"").trim(),description:String(input.description||"").trim(),
      minPlayers:Number(input.minPlayers),maxPlayers:Number(input.maxPlayers),recommendedPlayers:Number(input.recommendedPlayers),
      winnerRule:input.winnerRule||"manual",roleSlots,fillerRoleId:fillerId||null,fillerRole:fillerSnapshot,
      factions:[...new Set(roleSlots.map(slot=>slot.role.team))],nightOrder,
      createdAt:existing?.createdAt||Date.now(),updatedAt:Date.now()
    };
    const validation=validate(item);if(!validation.ok)return validation;
    try{const items=readStore(),index=items.findIndex(value=>value.id===item.id);if(index>=0)items[index]=item;else items.push(item);writeStore(items);return {ok:true,scenario:clone(item)}}
    catch(error){return {ok:false,error:String(error&&error.message?error.message:error)}}
  }
  function buildDeck(id,playerCount,override){
    const scenario=override||get(id);
    if(!scenario||!validate(scenario).ok||!Number.isInteger(playerCount)||playerCount<scenario.minPlayers||playerCount>scenario.maxPlayers)return null;
    const deck=[];
    for(const slot of scenario.roleSlots)for(let i=0;i<slot.count;i++)deck.push(clone(slot.role));
    if(playerCount<deck.length)return null;
    if(playerCount>deck.length){if(!scenario.fillerRole)return null;while(deck.length<playerCount)deck.push(clone(scenario.fillerRole))}
    return deck.length===playerCount?deck:null;
  }
  function remove(id){
    const items=readStore(),next=items.filter(item=>item.id!==id);
    if(next.length===items.length)return {ok:false,error:"سناریو پیدا نشد."};
    try{writeStore(next);return {ok:true}}catch(error){return {ok:false,error:String(error&&error.message?error.message:error)}}
  }
  const api=Object.freeze({STORE_KEY,createId,validate,list,get,save,buildDeck,remove});
  root.MiniMafiaScenarioLibrary=api;
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
