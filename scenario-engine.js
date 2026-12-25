/* Data-driven, fictional Mafia scenario definitions. No real-world action guidance. */
(function (root) {
  "use strict";

  const godfather = {
    id: "godfather",
    name: "پدرخوانده",
    ruleset: "godfather-11-nostradamus",
    minPlayers: 11,
    recommendedPlayers: 11,
    factions: ["town", "mafia", "independent"],
    roles: [
      { id: "godfather", name: "پدرخوانده", team: "mafia", abilities: ["team_choice", "night_armor", "sixth_sense"], uses: { sixth_sense: 1 }, order: 10, description: "رهبر مافیا؛ یک محافظت شبانه دارد و قابلیت ویژه‌اش جایگزین انتخاب عادی تیم در همان شب می‌شود." },
      { id: "saul", name: "ساول گودمن", team: "mafia", abilities: ["recruit_simple_town"], uses: { recruit_simple_town: 1 }, order: 10, description: "پس از خروج یکی از اعضای مافیا، یک‌بار می‌تواند شهروند ساده را به تیم مافیا ملحق کند؛ این انتخاب جایگزین اقدام تیمی همان شب است." },
      { id: "matador", name: "ماتادور", team: "mafia", abilities: ["block"], uses: {}, order: 10, description: "توانایی شبانهٔ یک بازیکن را برای همان شب مسدود می‌کند؛ هدف در دو شب متوالی تکرار نمی‌شود." },
      { id: "doctor_watson", name: "دکتر واتسون", team: "town", abilities: ["protect"], uses: { self_protect: 1 }, order: 20, description: "از یک بازیکن در برابر نتیجهٔ عادی شب محافظت می‌کند؛ نجات خودش محدود است." },
      { id: "leon", name: "لئون حرفه‌ای", team: "town", abilities: ["leon_shot", "leon_vest"], uses: { leon_shot: 2 }, order: 30, description: "توانایی شبانهٔ محدود با دو استفاده در کل بازی و یک محافظت غیرفعال." },
      { id: "citizen_kane", name: "همشهری کین", team: "town", abilities: ["investigate_mafia"], uses: { investigate_mafia: 1 }, order: 40, description: "یک‌بار می‌تواند وضعیت یک بازیکن را بررسی کند؛ نتیجه و پیامد افشا طبق قوانین سناریو ثبت می‌شود." },
      { id: "constantine", name: "کنستانتین", team: "town", abilities: ["revive"], uses: { revive: 1 }, order: 50, description: "در شرایط مجاز، یک بازیکن حذف‌شده را یک‌بار به بازی بازمی‌گرداند." },
      { id: "nostradamus", name: "نوستراداموس", team: "independent", abilities: ["intro_scan", "choose_alignment"], uses: { intro_scan: 1 }, order: 0, description: "در شب معارفه اطلاعات محدود دریافت می‌کند و سپس مسیر همراهی خود را انتخاب می‌کند؛ وضعیت مستقل/هم‌پیمان باید در موتور بازی جداگانه نگهداری شود." },
      { id: "citizen", name: "شهروند ساده", team: "town", abilities: [], uses: {}, order: 99, description: "توانایی شبانه ندارد." }
    ],
    nightOrder: [
      { order: 0, id: "nostradamus_intro", label: "نوستراداموس", firstNightOnly: true, roleIds: ["nostradamus"] },
      { order: 10, id: "mafia_team", label: "تیم مافیا", roleIds: ["godfather", "saul", "matador"], note: "انتخاب تیمیِ شات، حس ششم یا خرید ساول در هر شب فقط یکی است." },
      { order: 20, id: "doctor_watson", label: "دکتر واتسون", roleIds: ["doctor_watson"] },
      { order: 30, id: "leon", label: "لئون حرفه‌ای", roleIds: ["leon"] },
      { order: 40, id: "citizen_kane", label: "همشهری کین", roleIds: ["citizen_kane"] },
      { order: 50, id: "constantine", label: "کنستانتین", roleIds: ["constantine"] }
    ],
    notes: [
      "مبنای این دک، ترکیب ۱۱ نفرهٔ پدرخوانده با نوستراداموس است.",
      "در تعدادهای دیگر، نقش‌های شهروند ساده کم یا زیاد می‌شوند؛ نقش‌های ویژه به‌صورت خودکار حذف نمی‌شوند.",
      "نوستراداموس مستقل است و انتخاب هم‌پیمانی او باید در جریان شب معارفه ثبت شود.",
      "جزئیات بعضی تعاملات نقش‌ها در منابع عمومی نسخه‌های متفاوتی دارند؛ موارد مبهم باید به‌صورت تنظیم قابل انتخاب باقی بمانند."
    ]
  };


  const zodiac = {
    id: "zodiac",
    name: "زودیاک",
    ruleset: "zodiac-three-faction-draft",
    minPlayers: 10,
    maxPlayers: 59,
    recommendedPlayers: 12,
    factions: ["town", "mafia", "independent"],
    roles: [
      { id: "al_capone", name: "آل‌کاپن", team: "mafia", abilities: ["team_lead"], uses: {}, order: 10, description: "رهبر تیم مافیا." },
      { id: "magician", name: "شعبده‌باز", team: "mafia", abilities: ["block"], uses: {}, order: 10, description: "توانایی یک بازیکن را برای یک مرحله مسدود می‌کند." },
      { id: "mafia_member", name: "عضو مافیا", team: "mafia", abilities: [], uses: {}, order: 10, description: "عضو تیم مافیا." },
      { id: "doctor", name: "پزشک", team: "town", abilities: ["protect"], uses: { self_protect: 1 }, order: 30, description: "از یک بازیکن محافظت می‌کند؛ محافظت از خودش محدود است." },
      { id: "detective", name: "کارآگاه", team: "town", abilities: ["investigate"], uses: { investigate: 1 }, order: 40, description: "یک‌بار می‌تواند وضعیت گروهی یک بازیکن را بررسی کند." },
      { id: "protector", name: "محافظ", team: "town", abilities: ["passive_protect"], uses: {}, order: 20, description: "نقش پشتیبان شهروندان با اثر حفاظتی غیرفعال." },
      { id: "ocean", name: "اوشن", team: "town", abilities: ["form_alliance"], uses: { form_alliance: 2 }, order: 50, description: "در دو نوبت می‌تواند با یک بازیکن آشنا شود." },
      { id: "zodiac", name: "زودیاک", team: "independent", abilities: ["independent_win"], uses: {}, order: 20, description: "نقش مستقل با شرط پیروزی جداگانه و مرحله پایانی ویژه." },
      { id: "citizen", name: "شهروند ساده", team: "town", abilities: [], uses: {}, order: 99, description: "عضو عادی تیم شهروندان." }
    ],
    nightOrder: [
      { order: 10, id: "mafia_team", label: "تیم مافیا", roleIds: ["al_capone", "magician", "mafia_member"] },
      { order: 20, id: "zodiac", label: "زودیاک", roleIds: ["zodiac"] },
      { order: 30, id: "doctor", label: "پزشک", roleIds: ["doctor"] },
      { order: 40, id: "detective", label: "کارآگاه", roleIds: ["detective"] },
      { order: 50, id: "ocean", label: "اوشن", roleIds: ["ocean"] }
    ],
    notes: [
      "این دک یک چیدمان شروع قابل ویرایش برای ۱۰ تا ۱۵ نفر است.",
      "نقش‌های ویژه در این نسخه به‌صورت دستی توسط گرداننده مدیریت می‌شوند.",
      "شرایط برد سه گروه و انتخاب مرحله پایانی در موتور سناریو پیاده‌سازی شده است."
    ]
  };

  const classic = {
    id: "classic",
    name: "کلاسیک",
    ruleset: "classic-configurable-mafia-doctor-detective",
    minPlayers: 5,
    maxPlayers: 59,
    recommendedPlayers: 10,
    factions: ["town", "secret"],
    roles: [
      { id: "mafia", name: "مافیا", team: "secret", abilities: ["team_kill"], uses: {}, order: 10, description: "عضو تیم مافیا؛ در انتخاب گروهی هدف شب مشارکت می‌کند." },
      { id: "doctor", name: "دکتر", team: "town", abilities: ["protect"], uses: {}, order: 20, description: "هر شب می‌تواند از یک بازیکن زنده در برابر حذف شبانه محافظت کند." },
      { id: "detective", name: "کارآگاه", team: "town", abilities: ["investigate"], uses: {}, order: 30, description: "هر شب می‌تواند وضعیت مافیایی یک بازیکن زنده را بررسی کند؛ نتیجه فقط به گرداننده گزارش می‌شود." },
      { id: "citizen", name: "شهروند ساده", team: "town", abilities: [], uses: {}, order: 99, description: "توانایی شبانه ندارد و با گفت‌وگو و رأی‌گیری به شهر کمک می‌کند." }
    ],
    nightOrder: [
      { order: 10, id: "mafia_team", label: "تیم مافیا", roleIds: ["mafia"] },
      { order: 20, id: "doctor", label: "دکتر", roleIds: ["doctor"] },
      { order: 30, id: "detective", label: "کارآگاه", roleIds: ["detective"] }
    ],
    notes: [
      "این نسخه برای ۵ تا ۵۹ بازیکن طراحی شده است.",
      "تعداد اعضای مافیا توسط گرداننده تعیین می‌شود و نباید از تعداد شهروندان کمتر باشد.",
      "یک دکتر و در صورت وجود جایگاه کافی یک کارآگاه در دک قرار می‌گیرند؛ سایر نقش‌های شهروندی ساده هستند."
    ]
  };

  function getScenario(id) {
    if (id === "classic") return classic;
    if (id === "godfather") return godfather;
    if (id === "zodiac") return zodiac;
    return null;
  }

  function buildClassicDeck(playerCount, mafiaCount) {
    if (!Number.isInteger(playerCount) || playerCount < 5 || playerCount > 59 ||
        !Number.isInteger(mafiaCount) || mafiaCount < 1 || mafiaCount * 2 >= playerCount) return null;
    const deck = [];
    const role = id => classic.roles.find(item => item.id === id);
    const mafia = role("mafia"), doctor = role("doctor"), detective = role("detective"), citizen = role("citizen");
    for (let i=0;i<mafiaCount;i++) deck.push(mafia);
    const townCount=playerCount-mafiaCount;
    if (townCount>=1) deck.push(doctor);
    if (townCount>=2) deck.push(detective);
    while(deck.length<playerCount)deck.push(citizen);
    return deck.map(role=>({...role,abilities:[...role.abilities],uses:{...role.uses}}));
  }

  function buildDeck(id, playerCount) {
    const scenario = getScenario(id);
    if (!scenario || !Number.isInteger(playerCount) || playerCount < scenario.minPlayers || playerCount > (scenario.maxPlayers || 59)) return null;
    const fixed = scenario.roles.filter(role => role.id !== "citizen");
    if (playerCount < fixed.length) return null;
    const deck = fixed.concat(Array.from({ length: playerCount - fixed.length }, () => scenario.roles.find(role => role.id === "citizen")));
    return deck.map(role => ({ ...role, abilities: [...role.abilities], uses: { ...role.uses } }));
  }

  function getNightOrder(id, round) {
    const scenario = getScenario(id);
    if (!scenario) return [];
    return scenario.nightOrder
      .filter(step => !step.firstNightOnly || round === 1)
      .map(step => ({ ...step, roleIds: [...step.roleIds] }));
  }

  function countFactions(players) {
    const alive = players.filter(player => player.alive);
    return {
      town: alive.filter(player => player.role.team === "town").length,
      mafia: alive.filter(player => player.role.team === "mafia").length,
      independent: alive.filter(player => player.role.team === "independent").length,
      alive: alive.length
    };
  }

  function evaluateZodiacWinner(players, chaosChoice = null) {
    const counts = countFactions(players);
    const zodiacAlive = counts.independent > 0;
    if (!zodiacAlive) {
      if (counts.mafia === 0) return "town";
      if (counts.mafia >= counts.town) return "mafia";
      return null;
    }
    if (counts.town === 0 && counts.mafia === 0) return "zodiac";
    if (counts.alive === 3) {
      if (counts.mafia === 2 && counts.town === 0) return "zodiac";
      if (counts.town === 2 && counts.mafia === 0) {
        if (chaosChoice === "town") return "town";
        if (chaosChoice === "zodiac") return "zodiac";
      }
      if (counts.town === 1 && counts.mafia === 1) {
        if (chaosChoice === "mafia") return "mafia";
        if (chaosChoice === "zodiac") return "zodiac";
      }
    }
    return null;
  }

  function evaluateGodfatherWinner(players, nostradamusAlignment) {
    const counts = countFactions(players);
    // In this published ruleset, living Nostradamus counts as Town for parity
    // regardless of the side selected during the introduction night.
    const townForParity = counts.town + counts.independent;
    if (counts.mafia === 0) return "town";
    if (counts.mafia >= townForParity) return "mafia";
    return null;
  }


  function clonePlayers(players) {
    return players.map(player => ({
      ...player,
      role: { ...player.role, abilities: [...(player.role.abilities || [])], uses: { ...(player.role.uses || {}) } },
      abilityUses: { ...(player.abilityUses || {}) }
    }));
  }

  function findRole(players, roleId) {
    return players.find(player => player.alive && player.role.id === roleId) || null;
  }

  function consume(player, ability, limit) {
    const used = player.abilityUses[ability] || 0;
    if (used >= limit) return false;
    player.abilityUses[ability] = used + 1;
    return true;
  }

  function resolvePendingKaneExit(players, pending, currentRound) {
    if (!Array.isArray(players)) return { ok:false, error:"Invalid player list." };
    const next=clonePlayers(players);
    if (!pending || !Number.isInteger(currentRound) || !Number.isInteger(pending.afterRound) ||
        pending.afterRound>currentRound) return {ok:true,players:next,exitedPlayerId:null};
    const kane=next.find(player=>player.id===pending.playerId);
    if (!kane || !kane.alive) return {ok:true,players:next,exitedPlayerId:null};
    kane.alive=false;
    kane.eliminatedRound=currentRound;
    kane.eliminationPhase="day";
    kane.eliminationSource="citizen_kane";
    kane.vote=null;
    return {ok:true,players:next,exitedPlayerId:kane.id,targetId:pending.targetId};
  }

  function resolveClassicNight(players, actions = {}, options = {}) {
    if (!Array.isArray(players) || !actions || typeof actions !== "object") {
      return { ok:false, error:"Invalid Classic night input." };
    }
    const round=Number.isInteger(options.round)&&options.round>0?options.round:1;
    const next=clonePlayers(players),events=[],reports={};
    const aliveAtNightStart=new Set(next.filter(player=>player.alive).map(player=>player.id));
    const byId=id=>next.find(player=>player.id===id)||null;
    const mafias=next.filter(player=>player.alive&&player.role.id==="mafia");
    const doctor=findRole(next,"doctor");
    const detective=findRole(next,"detective");
    const blockedIds=new Set(next.filter(player=>player.alive&&player.handcuffedUntilRound===round).map(player=>player.id));
    const protectedIds=new Set();
    blockedIds.forEach(id=>events.push({type:"blocked",targetId:id,source:"last_move"}));
    next.forEach(player=>{
      if(Number.isInteger(player.handcuffedUntilRound)&&player.handcuffedUntilRound<=round)delete player.handcuffedUntilRound;
    });
    const eliminate=target=>{
      target.alive=false;target.eliminatedRound=round;target.eliminationPhase="night";target.eliminationSource="mafia";
      events.push({type:"eliminated",targetId:target.id,source:"mafia"});
    };
    if(doctor&&actions.doctorTargetId!=null&&!blockedIds.has(doctor.id)){
      const target=byId(actions.doctorTargetId);
      if(target&&target.alive){
        protectedIds.add(target.id);
        events.push({type:"protected",targetId:target.id});
      }else events.push({type:"invalid",message:"Doctor target must be alive."});
    }
    if(actions.mafiaTargetId!=null){
      const target=byId(actions.mafiaTargetId);
      const activeMafia=mafias.some(player=>!blockedIds.has(player.id));
      if(!activeMafia)events.push({type:"team_blocked"});
      else if(!target||!target.alive||target.role.team==="secret"){
        events.push({type:"invalid",message:"Mafia target must be a living non-mafia player."});
      }else if(protectedIds.has(target.id)){
        events.push({type:"saved",targetId:target.id});
      }else eliminate(target);
    }
    if(detective&&actions.detectiveTargetId!=null&&!blockedIds.has(detective.id)){
      const target=byId(actions.detectiveTargetId);
      if(target&&aliveAtNightStart.has(target.id)&&target.id!==detective.id){
        reports.detective={targetId:target.id,isMafia:target.role.team==="secret"};
      }else events.push({type:"invalid",message:"Detective target must be another living player."});
    }
    return {ok:true,players:next,events,reports,blockedIds:[...blockedIds],protectedIds:[...protectedIds]};
  }

  function resolveGodfatherNight(players, actions, options = {}) {
    const round = Number.isInteger(options.round) ? options.round : 1;
    const next = clonePlayers(players);
    const events = [];
    const reports = {};
    const byId = id => next.find(player => player.id === id) || null;
    const matador = findRole(next, "matador");
    const doctor = findRole(next, "doctor_watson");
    const leon = findRole(next, "leon");
    const kane = findRole(next, "citizen_kane");
    const constantine = findRole(next, "constantine");
    const godfatherPlayer = findRole(next, "godfather");
    const saul = findRole(next, "saul");
    const nostradamus = findRole(next, "nostradamus");
    const blockedIds = new Set(next.filter(player=>player.alive&&player.handcuffedUntilRound===round).map(player=>player.id));
    const protectedIds = new Set();
    blockedIds.forEach(id=>events.push({type:"blocked",targetId:id,source:"last_move"}));
    next.forEach(player=>{if(Number.isInteger(player.handcuffedUntilRound)&&player.handcuffedUntilRound<=round)delete player.handcuffedUntilRound;});
    let nextMatadorTargetId = options.previousMatadorTargetId ?? null;
    const eliminate = (target, source, slashed = false) => {
      target.alive = false;
      target.eliminatedRound = round;
      target.eliminationPhase = "night";
      target.eliminationSource = source;
      target.slashed = slashed;
      events.push({ type: "eliminated", targetId: target.id, source });
    };

    if (matador && !blockedIds.has(matador.id) && actions.matadorTargetId != null) {
      if (actions.matadorTargetId === options.previousMatadorTargetId) {
        events.push({ type: "invalid", message: "Matador cannot repeat the previous target." });
      } else {
        const target = byId(actions.matadorTargetId);
        if (target && target.alive && target.id !== matador.id) {
          blockedIds.add(target.id);
          nextMatadorTargetId = target.id;
          events.push({ type: "blocked", targetId: target.id });
        }
      }
    }

    if (doctor && actions.doctorTargetId != null && !blockedIds.has(doctor.id)) {
      const target = byId(actions.doctorTargetId);
      if (target && target.alive) {
        if (target.id === doctor.id && !consume(doctor, "self_protect", 1)) {
          events.push({ type: "invalid", message: "Doctor's self-protection has already been used." });
        } else {
          protectedIds.add(target.id);
          events.push({ type: "protected", targetId: target.id });
        }
      }
    }

    // Resolve Leon as a real engine action. A Matador block prevents spending a use.
    if (leon && actions.leonTargetId != null && !blockedIds.has(leon.id)) {
      const target = byId(actions.leonTargetId);
      if (!target || !target.alive || target.id === leon.id) {
        events.push({ type: "invalid", message: "Leon must select another living player." });
      } else if (consume(leon, "leon_shot", 2)) {
        if (target.role.team === "mafia") {
          if (protectedIds.has(target.id)) {
            events.push({ type: "saved", targetId: target.id, source: "doctor" });
          } else if (target.role.id === "godfather" && !target.godfatherArmorUsed) {
            target.godfatherArmorUsed = true;
            events.push({ type: "armor_saved", targetId: target.id, source: "godfather" });
          } else {
            eliminate(target, "leon");
            events.push({ type: "leon_hit", targetId: target.id });
          }
        } else {
          eliminate(leon, "leon_misfire");
          events.push({ type: "leon_misfire", targetId: target.id, playerId: leon.id });
        }
      } else {
        events.push({ type: "invalid", message: "Leon has no remaining uses." });
      }
    }

    const choice = actions.mafiaChoice || null;
    if (choice && choice.mode === "eliminate" && choice.targetId != null && (!godfatherPlayer || !blockedIds.has(godfatherPlayer.id))) {
      const target = byId(choice.targetId);
      if (target && target.alive && target.role.team !== "mafia") {
        if (protectedIds.has(target.id) || target.role.id === "nostradamus") {
          events.push({ type: "saved", targetId: target.id });
        } else if (target.role.id === "leon" && !target.leonVestUsed) {
          target.leonVestUsed = true;
          events.push({ type: "armor_saved", targetId: target.id, source: "leon" });
        } else {
          eliminate(target, "mafia");
        }
      }
    } else if (choice && choice.mode === "sixth_sense" && choice.targetId != null && godfatherPlayer && !blockedIds.has(godfatherPlayer.id)) {
      const target = byId(choice.targetId);
      if (target && target.alive && consume(godfatherPlayer, "sixth_sense", 1)) {
        if (target.role.id === choice.guessedRoleId) {
          eliminate(target, "sixth_sense", true);
        } else {
          events.push({ type: "special_guess_missed", targetId: target.id });
        }
      }
    } else if (choice && choice.mode === "recruit" && choice.targetId != null && saul && !blockedIds.has(saul.id)) {
      const target = byId(choice.targetId);
      if (options.mafiaPreviouslyEliminated === true && consume(saul, "recruit_simple_town", 1)) {
        if (target && target.alive && target.role.id === "citizen") {
          target.role = { ...target.role, id: "recruited_citizen", team: "mafia", name: "شهروند جذب‌شده" };
          events.push({ type: "recruited", targetId: target.id });
        } else {
          events.push({ type: "invalid", message: "Recruitment failed; the one-time attempt was consumed." });
        }
      } else {
        events.push({ type: "invalid", message: "Recruitment conditions were not met." });
      }
    }


    if (kane && kane.alive && actions.kaneTargetId != null && !blockedIds.has(kane.id)) {
      const target = byId(actions.kaneTargetId);
      if (target && target.alive && consume(kane, "investigate_mafia", 1)) {
        const isMafia = target.role.team === "mafia";
        reports.kane = { targetId: target.id, result: isMafia, publicReveal: isMafia };
      }
    }

    if (constantine && actions.constantineTargetId != null && !blockedIds.has(constantine.id)) {
      const target = byId(actions.constantineTargetId);
      if (target && !target.alive && !target.slashed && !target.roleRevealed && consume(constantine, "revive", 1)) {
        target.alive = true;
        delete target.eliminatedRound;
        delete target.eliminationPhase;
        delete target.eliminationSource;
        events.push({ type: "revived", targetId: target.id });
      } else if (target) {
        events.push({ type: "invalid", message: "The selected player is not eligible for revival." });
      }
    }

    if (round === 1 && actions.nostradamusScanIds) {
      const ids = [...new Set(actions.nostradamusScanIds)];
      if (nostradamus && !blockedIds.has(nostradamus.id) && ids.length === 3 && ids.every(id => {
        const target = byId(id);
        return target && target.alive && target.id !== nostradamus.id;
      }) && consume(nostradamus, "intro_scan", 1)) {
        reports.nostradamus = {
          selectedIds: ids,
          mafiaCount: ids.filter(id => byId(id).role.team === "mafia" && byId(id).role.id !== "godfather").length,
          forcedAlignment: ids.filter(id => byId(id).role.team === "mafia" && byId(id).role.id !== "godfather").length >= 2 ? "mafia" : null
        };
      }
    }

    const kanePendingElimination = reports.kane?.publicReveal && kane && kane.alive
      ? { playerId: kane.id, targetId: reports.kane.targetId, afterRound: round }
      : null;

    return {
      players: next,
      events,
      reports,
      kanePendingElimination,
      blockedIds: [...blockedIds],
      protectedIds: [...protectedIds],
      previousMatadorTargetId: nextMatadorTargetId
    };
  }




  function resolveZodiacNight(players, actions = {}, options = {}) {
    if (!Array.isArray(players) || !actions || typeof actions !== "object") {
      return { ok: false, error: "Invalid Zodiac night input." };
    }
    const round = Number.isInteger(options.round) && options.round > 0 ? options.round : 1;
    const next = clonePlayers(players), events = [], reports = {};
    const byId = id => next.find(player => player.id === id) || null;
    const role = id => findRole(next, id);
    const blockedIds = new Set(next.filter(player =>
      player.alive && Number.isInteger(player.handcuffedUntilRound) &&
      player.handcuffedUntilRound >= round
    ).map(player => player.id));
    const protectedIds = new Set();
    const eliminate = (target, source) => {
      target.alive = false;
      target.eliminatedRound = round;
      target.eliminationPhase = "night";
      target.eliminationSource = source;
      target.vote = null;
      events.push({ type: "eliminated", targetId: target.id, source });
    };
    next.forEach(player => {
      if (Number.isInteger(player.handcuffedUntilRound) && player.handcuffedUntilRound <= round) {
        delete player.handcuffedUntilRound;
      }
    });
    blockedIds.forEach(id => events.push({ type: "blocked", targetId: id, source: "last_move" }));

    const magician = role("magician");
    let previousMagicianTargetId = options.previousMagicianTargetId ?? null;
    if (magician && !blockedIds.has(magician.id) && actions.magicianTargetId != null) {
      const target = byId(actions.magicianTargetId);
      if (!target || !target.alive || target.id === magician.id ||
          actions.magicianTargetId === previousMagicianTargetId) {
        events.push({ type: "invalid", message: "Magician must select a different living player from the previous night." });
      } else {
        blockedIds.add(target.id);
        previousMagicianTargetId = target.id;
        events.push({ type: "blocked", targetId: target.id, source: "magician" });
      }
    }

    const doctor = role("doctor");
    if (doctor && !blockedIds.has(doctor.id) && actions.doctorTargetId != null) {
      const target = byId(actions.doctorTargetId);
      if (target && target.alive) {
        if (target.id === doctor.id && !consume(doctor, "self_protect", 1)) {
          events.push({ type: "invalid", message: "Doctor's self-protection has already been used." });
        } else {
          protectedIds.add(target.id);
          events.push({ type: "protected", targetId: target.id, source: "doctor" });
        }
      } else events.push({ type: "invalid", message: "Doctor target must be alive." });
    }

    const mafiaLeader = role("al_capone");
    if (mafiaLeader && mafiaLeader.alive && !blockedIds.has(mafiaLeader.id) && actions.mafiaTargetId != null) {
      const target = byId(actions.mafiaTargetId);
      if (!target || !target.alive || target.role.team === "mafia") {
        events.push({ type: "invalid", message: "Mafia target must be a living non-Mafia player." });
      } else if (target.role.id === "zodiac") {
        events.push({ type: "immune", targetId: target.id, source: "mafia" });
      } else if (protectedIds.has(target.id)) {
        events.push({ type: "saved", targetId: target.id, source: "doctor" });
      } else {
        eliminate(target, "mafia");
      }
    }

    const zodiac = role("zodiac");
    if (zodiac && zodiac.alive && !blockedIds.has(zodiac.id) && actions.zodiacTargetId != null) {
      if (round % 2 !== 0) {
        events.push({ type: "unavailable", playerId: zodiac.id, ability: "zodiac_attack" });
      } else {
        const target = byId(actions.zodiacTargetId);
        if (!target || !target.alive || target.id === zodiac.id) {
          events.push({ type: "invalid", message: "Zodiac must select another living player." });
        } else if (target.role.id === "protector") {
          eliminate(zodiac, "zodiac_protector_reversal");
          events.push({ type: "protector_reversal", targetId: target.id, playerId: zodiac.id });
        } else if (protectedIds.has(target.id)) {
          events.push({ type: "saved", targetId: target.id, source: "doctor" });
        } else {
          eliminate(target, "zodiac");
        }
      }
    }

    const detective = role("detective");
    if (detective && detective.alive && !blockedIds.has(detective.id) &&
        actions.detectiveTargetId != null) {
      const target = byId(actions.detectiveTargetId);
      if (!target || !target.alive || target.id === detective.id) {
        events.push({ type: "invalid", message: "Detective must select another living player." });
      } else if (!consume(detective, "investigate", 1)) {
        events.push({ type: "invalid", message: "Detective has no remaining investigation." });
      } else {
        reports.detective = {
          targetId: target.id,
          isMafia: target.role.team === "mafia" && target.role.id !== "al_capone"
        };
      }
    }

    const ocean = role("ocean");
    if (ocean && ocean.alive && !blockedIds.has(ocean.id) && actions.oceanTargetId != null) {
      const target = byId(actions.oceanTargetId);
      if (!target || !target.alive || target.id === ocean.id) {
        events.push({ type: "invalid", message: "Ocean must select another living player." });
      } else if (!consume(ocean, "form_alliance", 2)) {
        events.push({ type: "invalid", message: "Ocean has no remaining introductions." });
      } else if (target.role.team !== "town") {
        eliminate(ocean, "ocean_wrong_alignment");
        events.push({ type: "ocean_mistake", targetId: target.id, playerId: ocean.id });
      } else {
        ocean.alliedPlayerIds = Array.isArray(ocean.alliedPlayerIds) ? ocean.alliedPlayerIds : [];
        if (!ocean.alliedPlayerIds.includes(target.id)) ocean.alliedPlayerIds.push(target.id);
        events.push({ type: "allied", playerId: ocean.id, targetId: target.id });
      }
    }

    return {
      ok: true, players: next, events, reports,
      blockedIds: [...blockedIds], protectedIds: [...protectedIds],
      previousMagicianTargetId
    };
  }

  const LAST_MOVE_CARDS = Object.freeze([
    Object.freeze({ id:"identity_disclosure", fa:"افشای هویت", en:"Identity Reveal", faDescription:"نقش بازیکن خارج‌شده برای همه اعلام می‌شود.", enDescription:"Publicly reveal the eliminated player's role.", action:"none" }),
    Object.freeze({ id:"silence_sheep", fa:"سکوت بره‌ها", en:"Silence of the Lambs", faDescription:"دو بازیکن زنده برای روز بعد ساکت می‌شوند و سامانه آن‌ها را از صف نوبت صحبت عبور می‌دهد.", enDescription:"Two living players are silenced for the next day and are automatically skipped in the speaking queue.", action:"two_targets" }),
    Object.freeze({ id:"handcuff", fa:"دستبند", en:"Handcuff", faDescription:"توانایی شبانهٔ یک بازیکن برای شب بعد مسدود می‌شود.", enDescription:"Block one living player's night ability for the next night.", action:"one_target" }),
    Object.freeze({ id:"face_change", fa:"تغییر چهره", en:"Face Change", faDescription:"نقش و وضعیت توانایی‌های بازیکن خارج‌شده با یک بازیکن زنده جابه‌جا می‌شود.", enDescription:"Swap the eliminated player's role and ability state with one living player.", action:"one_target" }),
    Object.freeze({ id:"beautiful_mind", fa:"ذهن زیبا", en:"Beautiful Mind", faDescription:"نقش دقیق یک بازیکن زنده را حدس بزن؛ با حدس درست، بازیکن خارج‌شده بازمی‌گردد.", enDescription:"Guess a living player's exact role; a correct guess returns the eliminated player.", action:"guess_role" })
  ]);
  function drawLastMoveCard(deck,index) {
    if(!Array.isArray(deck)||!deck.length) return {ok:false,error:"No last-move cards remain."};
    if(!Number.isInteger(index)||index<0||index>=deck.length) return {ok:false,error:"Card index is invalid."};
    const cardId=deck[index];
    if(!LAST_MOVE_CARDS.some(card=>card.id===cardId)) return {ok:false,error:"Unknown last-move card."};
    return {ok:true,cardId,remaining:deck.filter((_,position)=>position!==index)};
  }
  function resolveLastMove(players,action,options={}) {
    if(!Array.isArray(players)||!action||typeof action!=="object") return {ok:false,error:"Invalid last-move action."};
    const next=clonePlayers(players);
    const exiter=next.find(player=>player.id===action.playerId);
    if(!exiter||exiter.alive) return {ok:false,error:"The selected player is not awaiting a last-move effect."};
    const card=LAST_MOVE_CARDS.find(item=>item.id===action.cardId);
    if(!card) return {ok:false,error:"Unknown last-move card."};
    const aliveTarget=id=>next.find(player=>player.id===id&&player.alive&&player.id!==exiter.id)||null;
    const nextRound=Number.isInteger(options.nextRound)?options.nextRound:1;
    const result={ok:true,players:next,cardId:card.id,success:true,rescued:false,events:[]};
    if(card.id==="identity_disclosure"){
      exiter.roleRevealed=true;
      result.events.push({type:"identity_revealed",playerId:exiter.id});
    }else if(card.id==="silence_sheep"){
      const ids=Array.isArray(action.targetIds)?[...new Set(action.targetIds)]:[];
      if(ids.length!==2||ids.some(id=>!aliveTarget(id))) return {ok:false,error:"Choose exactly two different living players."};
      ids.forEach(id=>{aliveTarget(id).silencedUntilRound=nextRound;});
      result.events.push({type:"silenced",targetIds:ids,untilRound:nextRound});
    }else if(card.id==="handcuff"){
      const target=aliveTarget(action.targetId);
      if(!target) return {ok:false,error:"Choose one living player."};
      target.handcuffedUntilRound=nextRound;
      result.events.push({type:"handcuffed",targetId:target.id,untilRound:nextRound});
    }else if(card.id==="face_change"){
      const target=aliveTarget(action.targetId);
      if(!target) return {ok:false,error:"Choose one living player."};
      const leavingRole={...exiter.role},targetRole={...target.role};
      const leavingUses={...(exiter.abilityUses||{})},targetUses={...(target.abilityUses||{})};
      exiter.role=targetRole;target.role=leavingRole;
      exiter.abilityUses=targetUses;target.abilityUses=leavingUses;
      const exiterArmorUsed=exiter.godfatherArmorUsed,targetArmorUsed=target.godfatherArmorUsed;
      if(targetArmorUsed===undefined)delete exiter.godfatherArmorUsed;else exiter.godfatherArmorUsed=targetArmorUsed;
      if(exiterArmorUsed===undefined)delete target.godfatherArmorUsed;else target.godfatherArmorUsed=exiterArmorUsed;
      target.roleRevealed=false;
      result.events.push({type:"face_changed",playerId:exiter.id,targetId:target.id});
    }else if(card.id==="beautiful_mind"){
      const target=aliveTarget(action.targetId);
      if(!target||typeof action.guessedRoleId!=="string"||!action.guessedRoleId) return {ok:false,error:"Choose a living player and a role guess."};
      result.success=target.role.id===action.guessedRoleId;
      if(result.success){
        exiter.alive=true;
        delete exiter.eliminatedRound;delete exiter.eliminationPhase;delete exiter.eliminationSource;delete exiter.slashed;
        exiter.roleRevealed=false;result.rescued=true;
        result.events.push({type:"returned",playerId:exiter.id,targetId:target.id});
      }else result.events.push({type:"guess_missed",playerId:exiter.id,targetId:target.id});
    }
    return result;
  }

  const PHASE_TRANSITIONS = Object.freeze({
    reveal: Object.freeze(["night"]),
    night: Object.freeze(["discussion"]),
    discussion: Object.freeze(["nomination"]),
    nomination: Object.freeze(["defense"]),
    defense: Object.freeze(["voting"]),
    voting: Object.freeze(["last_move", "night"]),
    last_move: Object.freeze(["night"]),
    setup: Object.freeze(["reveal"]),
    finished: Object.freeze([])
  });

  function validateGameState(state) {
    if (!state || typeof state !== "object" || Array.isArray(state)) return { ok: false, error: "Game state must be an object." };
    if (!Object.prototype.hasOwnProperty.call(PHASE_TRANSITIONS, state.phase)) return { ok: false, error: "Unknown game phase." };
    if (!["classic", "godfather", "zodiac", "custom"].includes(state.scenario)) return { ok: false, error: "Unknown scenario." };
    if (!Array.isArray(state.players) || state.players.length < 5 || state.players.length > 59) return { ok: false, error: "Player count must be between 5 and 59." };
    if (!Number.isInteger(state.round) || state.round < 1) return { ok: false, error: "Round must be a positive integer." };
    if (!Array.isArray(state.log)) return { ok: false, error: "Game log must be an array." };
    const ids = new Set();
    const seats = new Set();
    for (const player of state.players) {
      if (!player || typeof player.id !== "string" || !player.id || typeof player.name !== "string" ||
          !Number.isInteger(player.seat) || player.seat < 1 || player.seat > state.players.length ||
          typeof player.alive !== "boolean" || !player.role || typeof player.role !== "object" ||
          typeof player.role.team !== "string" || !player.role.team) {
        return { ok: false, error: "A player record is invalid." };
      }
      if (ids.has(player.id) || seats.has(player.seat)) return { ok: false, error: "Player IDs and seats must be unique." };
      ids.add(player.id);
      seats.add(player.seat);
    }
    if (state.scenario === "custom") {
      const snapshot = state.scenarioSnapshot;
      if (!snapshot || snapshot.schemaVersion !== 1 || typeof snapshot.id !== "string" ||
          !/^scenario_[a-z0-9_-]{4,80}$/.test(snapshot.id) || typeof snapshot.name !== "string" ||
          !Number.isInteger(snapshot.minPlayers) || !Number.isInteger(snapshot.maxPlayers) ||
          state.players.length < snapshot.minPlayers || state.players.length > snapshot.maxPlayers ||
          !Array.isArray(snapshot.roleSlots) || !snapshot.roleSlots.length ||
          !Array.isArray(snapshot.factions) || snapshot.factions.length < 2 ||
          !["manual", "mafia_parity"].includes(snapshot.winnerRule)) {
        return { ok: false, error: "Custom scenario snapshot is invalid." };
      }
      const slotIds = new Set();
      let fixedCount = 0;
      const expectedCounts = new Map();
      for (const slot of snapshot.roleSlots) {
        if (!slot || typeof slot.roleId !== "string" || slotIds.has(slot.roleId) ||
            !Number.isInteger(slot.count) || slot.count < 1 ||
            !slot.role || slot.role.id !== slot.roleId ||
            typeof slot.role.name !== "string" || !slot.role.name.trim() ||
            !["town", "mafia", "independent"].includes(slot.role.team)) {
          return { ok: false, error: "Custom scenario role slots are invalid." };
        }
        slotIds.add(slot.roleId);
        fixedCount += slot.count;
        expectedCounts.set(slot.roleId, slot.count);
      }
      const scenarioFactions = new Set(snapshot.roleSlots.map(slot => slot.role.team));
      if (scenarioFactions.size !== snapshot.factions.length ||
          snapshot.factions.some(team => !scenarioFactions.has(team))) {
        return { ok: false, error: "Custom scenario faction list does not match its role slots." };
      }
      if (fixedCount > snapshot.minPlayers || snapshot.minPlayers < 5 ||
          snapshot.maxPlayers > 59 || snapshot.minPlayers > snapshot.maxPlayers ||
          !Number.isInteger(snapshot.recommendedPlayers) ||
          snapshot.recommendedPlayers < snapshot.minPlayers || snapshot.recommendedPlayers > snapshot.maxPlayers) {
        return { ok: false, error: "Custom scenario player range or fixed role counts are invalid." };
      }
      if (snapshot.fillerRoleId) {
        if (typeof snapshot.fillerRoleId !== "string" || !snapshot.fillerRole ||
            snapshot.fillerRole.id !== snapshot.fillerRoleId ||
            !snapshot.factions.includes(snapshot.fillerRole.team) ||
            snapshot.minPlayers === fixedCount && snapshot.maxPlayers === fixedCount) {
          return { ok: false, error: "Custom scenario filler role is invalid." };
        }
        const fillerCount = Math.max(0, state.players.length - fixedCount);
        if (fillerCount > 0) expectedCounts.set(snapshot.fillerRoleId,
          (expectedCounts.get(snapshot.fillerRoleId) || 0) + fillerCount);
      } else if (snapshot.minPlayers !== fixedCount || snapshot.maxPlayers !== fixedCount) {
        return { ok: false, error: "Custom scenario is missing its filler role." };
      }
      if (snapshot.winnerRule === "mafia_parity" &&
          (snapshot.factions.length !== 2 || !snapshot.factions.includes("town") || !snapshot.factions.includes("mafia"))) {
        return { ok: false, error: "Custom scenario winner rule is incompatible with its factions." };
      }
      if (state.customNightRound !== undefined &&
          (!Number.isInteger(state.customNightRound) || state.customNightRound < 1)) {
        return { ok: false, error: "Custom night round marker is invalid." };
      }
      if (state.customNightActions !== undefined) {
        if (!Array.isArray(state.customNightActions)) return { ok: false, error: "Custom night schedule is invalid." };
        const actionIds = new Set();
        for (const action of state.customNightActions) {
          if (!action || typeof action.id !== "string" || actionIds.has(action.id) ||
              typeof action.roleId !== "string" || typeof action.roleName !== "string" ||
              !Number.isInteger(action.order) || !Array.isArray(action.playerIds) ||
              !action.playerIds.length || !Array.isArray(action.abilityIds) ||
              !action.abilityIds.length || action.execution !== "manual" ||
              !["pending", "confirmed", "skipped"].includes(action.status)) {
            return { ok: false, error: "Custom night schedule entry is invalid." };
          }
          const definition = snapshot.roleSlots.find(slot => slot.roleId === action.roleId)?.role ||
            (snapshot.fillerRoleId === action.roleId ? snapshot.fillerRole : null);
          if (!definition || !Array.isArray(definition.abilities) ||
              action.abilityIds.some(id => !definition.abilities.includes(id)) ||
              action.playerIds.some(id => {
                const player = state.players.find(item => item.id === id);
                return !ids.has(id) || !player || player.role.id !== action.roleId;
              })) {
            return { ok: false, error: "Custom night schedule entry is invalid." };
          }
          actionIds.add(action.id);
        }
      }
      const roleDefinitions = new Map(snapshot.roleSlots.map(slot => [slot.roleId, slot.role]));
      if (snapshot.fillerRoleId && snapshot.fillerRole &&
          !roleDefinitions.has(snapshot.fillerRoleId)) roleDefinitions.set(snapshot.fillerRoleId, snapshot.fillerRole);
      for (const player of state.players) {
        const definition = roleDefinitions.get(player.role.id);
        if (!definition || player.role.team !== definition.team || player.role.name !== definition.name) {
          return { ok: false, error: "A player role does not match its saved scenario definition." };
        }
      }
      const actualCounts = new Map();
      for (const player of state.players) actualCounts.set(player.role.id, (actualCounts.get(player.role.id) || 0) + 1);
      if (expectedCounts.size !== actualCounts.size ||
          [...expectedCounts].some(([id, count]) => actualCounts.get(id) !== count)) {
        return { ok: false, error: "Player role distribution does not match the custom scenario snapshot." };
      }
    }
    if (state.kanePendingElimination !== undefined && state.kanePendingElimination !== null) {
      const pending = state.kanePendingElimination;
      const player = pending && state.players.find(item => item.id === pending.playerId);
      const target = pending && state.players.find(item => item.id === pending.targetId);
      if (!pending || typeof pending !== "object" || !player || !player.alive ||
          player.role.id !== "citizen_kane" || !target || !target.alive ||
          player.id === target.id || !Number.isInteger(pending.afterRound) || pending.afterRound < 1) {
        return { ok: false, error: "Citizen Kane pending-exit state is invalid." };
      }
    }
    if (state.phase === "reveal" && (!Number.isInteger(state.revealIndex) || state.revealIndex < 0 || state.revealIndex > state.players.length)) {
      return { ok: false, error: "Role reveal position is invalid." };
    }
    if (state.dayCandidates !== undefined && (!Array.isArray(state.dayCandidates) ||
        new Set(state.dayCandidates).size !== state.dayCandidates.length ||
        state.dayCandidates.some(id => !ids.has(id)))) return { ok: false, error: "Day candidates are invalid." };
    if (state.defenseIndex !== undefined && (!Number.isInteger(state.defenseIndex) || state.defenseIndex < 0 || state.defenseIndex > (state.dayCandidates || []).length)) {
      return { ok: false, error: "Defense order is invalid." };
    }
    if (state.voteRecords !== undefined && (!state.voteRecords || typeof state.voteRecords !== "object" || Array.isArray(state.voteRecords))) {
      return { ok: false, error: "Vote records are invalid." };
    }
    if (state.speakerOrder !== undefined) {
      if (!Array.isArray(state.speakerOrder) || new Set(state.speakerOrder).size !== state.speakerOrder.length ||
          state.speakerOrder.some(id => !ids.has(id)) ||
          !Number.isInteger(state.speakerIndex) || state.speakerIndex < -1 || state.speakerIndex > state.speakerOrder.length ||
          !Number.isInteger(state.speakerOrderRound) || state.speakerOrderRound < 1 ||
          state.speakerSkippedIds !== undefined && (!Array.isArray(state.speakerSkippedIds) ||
            new Set(state.speakerSkippedIds).size !== state.speakerSkippedIds.length ||
            state.speakerSkippedIds.some(id => !state.speakerOrder.includes(id)))) {
        return { ok: false, error: "Speaking order state is invalid." };
      }
    }
    if (state.speakerDurationSeconds !== undefined && ![30,45,60,90,120].includes(state.speakerDurationSeconds)) {
      return { ok: false, error: "Speaker duration is invalid." };
    }
    if (state.phase === "last_move") {
      const pending=state.players.find(player=>player.id===state.pendingLastMovePlayerId);
      const restoredByBeautifulMind = pending && pending.alive && state.lastMoveResolved === true && state.lastMoveCardId === "beautiful_mind";
      if(!pending||(pending.alive&&!restoredByBeautifulMind)||!Array.isArray(state.lastMoveDeckRemaining)||
        state.lastMoveDeckRemaining.some(id=>!LAST_MOVE_CARDS.some(card=>card.id===id))) return {ok:false,error:"Pending last-move state is invalid."};
    }
    if(state.lastMoveCardId!==null&&state.lastMoveCardId!==undefined&&!LAST_MOVE_CARDS.some(card=>card.id===state.lastMoveCardId)) return {ok:false,error:"Last-move card is unknown."};
    return { ok: true };
  }

  function transitionPhase(state, targetPhase) {
    const validation = validateGameState(state);
    if (!validation.ok) return { ok: false, error: validation.error };
    const allowed = PHASE_TRANSITIONS[state.phase] || [];
    if (!allowed.includes(targetPhase)) return { ok: false, error: "Phase transition is not allowed: " + state.phase + " -> " + targetPhase };
    if (state.phase === "reveal" && targetPhase === "night" && state.revealIndex !== state.players.length) {
      return { ok: false, error: "Every player must complete private role reveal first." };
    }
    if (state.phase === "night" && targetPhase === "discussion" &&
        (state.scenario === "godfather" || state.scenario === "classic" || state.scenario === "zodiac" || state.scenario === "custom") && state.nightResolved !== true) {
      return { ok: false, error: "Night actions must be resolved before day." };
    }
    if (state.phase === "discussion" && targetPhase === "nomination" &&
        Array.isArray(state.speakerOrder) && state.speakerOrderRound === state.round &&
        state.speakerIndex < state.speakerOrder.length) {
      return { ok: false, error: "Every eligible player must receive a speaking turn before nominations." };
    }
    if (state.phase === "nomination" && targetPhase === "defense" && !(state.dayCandidates || []).length) {
      return { ok: false, error: "At least one living player must be nominated." };
    }
    if (state.phase === "defense" && targetPhase === "voting" &&
        (state.defenseIndex || 0) < (state.dayCandidates || []).length) {
      return { ok: false, error: "Every nominated player must receive a defense turn." };
    }
    if (state.phase === "voting" && targetPhase === "night" && state.dayResultResolved !== true) {
      return { ok: false, error: "Resolve the vote or record no elimination before ending the day." };
    }
    if(state.phase==="voting"&&targetPhase==="last_move"){
      const pending=state.players.find(player=>player.id===state.pendingLastMovePlayerId);
      if(state.scenario!=="godfather"||state.dayResultResolved!==true||!Array.isArray(state.lastMoveDeckRemaining)||!state.lastMoveDeckRemaining.length||!pending||pending.alive) return {ok:false,error:"A voted-out player must be pending before a last-move card can begin."};
    }
    if(state.phase==="last_move"&&targetPhase==="night"&&state.lastMoveResolved!==true) return {ok:false,error:"Resolve the last-move card before starting the next night."};
    const next = JSON.parse(JSON.stringify(state));
    next.phase = targetPhase;
    if (state.phase === "night" && targetPhase === "discussion") {
      next.dayCandidates = []; next.defenseIndex = 0; next.revoteCandidates = null;
      next.voteRecords = {}; next.voteRound = "initial"; next.dayResultResolved = false;
      next.speakerOrder = next.players.filter(player => player.alive)
        .sort((a, b) => a.seat - b.seat).map(player => player.id);
      next.speakerOrderRound = next.round;
      next.speakerIndex = -1;
      next.speakerSkippedIds = [];
    }
    if (state.phase === "discussion" && targetPhase === "nomination") {
      next.dayCandidates = []; next.defenseIndex = 0; next.revoteCandidates = null;
      next.voteRecords = {}; next.voteRound = "initial"; next.dayResultResolved = false;
    }
    if ((state.phase === "voting" && targetPhase === "night") || (state.phase === "last_move" && targetPhase === "night")) {
      next.round += 1; next.nightResolved = false;
      delete next.nightFlow;
      next.classicDetectiveReport = null;
      next.players.forEach(player=>{
        player.vote=null;
        if(Number.isInteger(player.silencedUntilRound)&&player.silencedUntilRound<next.round) delete player.silencedUntilRound;
      });
      next.dayCandidates=[];next.defenseIndex=0;next.revoteCandidates=null;
      next.voteRecords={};next.voteRound="initial";next.dayResultResolved=false;
      next.pendingLastMovePlayerId=null;next.lastMoveCardId=null;next.lastMoveResolved=false;
      delete next.speakerOrder;delete next.speakerOrderRound;delete next.speakerIndex;delete next.speakerSkippedIds;
    }
    return { ok: true, state: next };
  }

  function advanceSpeaker(state) {
    const validation = validateGameState(state);
    if (!validation.ok) return { ok: false, error: validation.error };
    if (state.phase !== "discussion" || !Array.isArray(state.speakerOrder) || state.speakerOrderRound !== state.round) {
      return { ok: false, error: "A current discussion speaking order is not available." };
    }
    if (state.speakerIndex >= state.speakerOrder.length) {
      return { ok: true, state: JSON.parse(JSON.stringify(state)), currentSpeakerId: null, skippedIds: [], done: true };
    }
    const next = JSON.parse(JSON.stringify(state));
    const skippedIds = [];
    let index = state.speakerIndex + 1;
    while (index < state.speakerOrder.length) {
      const id = state.speakerOrder[index];
      const player = next.players.find(item => item.id === id);
      const silenced = player && player.alive && Number.isInteger(player.silencedUntilRound) &&
        player.silencedUntilRound >= state.round;
      if (!player || !player.alive || silenced) {
        if (silenced) skippedIds.push(id);
        index += 1;
        continue;
      }
      break;
    }
    next.speakerIndex = index;
    next.speakerSkippedIds = [...new Set([...(state.speakerSkippedIds || []), ...skippedIds])];
    const currentSpeakerId = index < next.speakerOrder.length ? next.speakerOrder[index] : null;
    return { ok: true, state: next, currentSpeakerId, skippedIds, done: currentSpeakerId === null };
  }

  function tallyVotes(players, candidateIds, votes) {
    if (!Array.isArray(players) || !Array.isArray(candidateIds) || !Array.isArray(votes)) {
      return { ok: false, error: "Players, candidates, and votes must be arrays." };
    }
    const aliveById = new Map(players.filter(player => player.alive).map(player => [player.id, player]));
    const candidates = new Set(candidateIds);
    if (!candidateIds.length || candidates.size !== candidateIds.length || candidateIds.some(id => !aliveById.has(id))) {
      return { ok: false, error: "Candidates must be unique living players." };
    }
    const seenVoters = new Set(), counts = Object.fromEntries(candidateIds.map(id => [id, 0])), invalidVotes = [];
    let totalValidVotes = 0;
    for (const vote of votes) {
      const voter = vote && aliveById.get(vote.voterId);
      if (!voter || seenVoters.has(vote.voterId)) { invalidVotes.push(vote); continue; }
      seenVoters.add(vote.voterId);
      if (vote.targetId === null || vote.targetId === undefined || vote.targetId === "") continue;
      if (vote.targetId === vote.voterId || !candidates.has(vote.targetId)) { invalidVotes.push(vote); continue; }
      counts[vote.targetId] += 1; totalValidVotes += 1;
    }
    if (invalidVotes.length) return { ok: false, error: "One or more votes are invalid.", invalidVotes };
    const maxVotes = Math.max(0, ...Object.values(counts));
    const leaders = maxVotes ? candidateIds.filter(id => counts[id] === maxVotes) : [];
    return { ok: true, counts, leaders, maxVotes, totalValidVotes };
  }


  function buildCustomNightSchedule(players, scenarioSnapshot, round) {
    if (!Array.isArray(players) || !scenarioSnapshot || !Array.isArray(scenarioSnapshot.nightOrder)) return [];
    const roleDefinitions = new Map((scenarioSnapshot.roleSlots || []).map(slot => [slot.roleId, slot.role]));
    if (scenarioSnapshot.fillerRoleId && scenarioSnapshot.fillerRole &&
        !roleDefinitions.has(scenarioSnapshot.fillerRoleId)) {
      roleDefinitions.set(scenarioSnapshot.fillerRoleId, scenarioSnapshot.fillerRole);
    }
    return scenarioSnapshot.nightOrder
      .slice()
      .sort((a, b) => Number(a.order || 0) - Number(b.order || 0))
      .map(step => {
        const definition = roleDefinitions.get(step.roleId);
        if (!definition) return null;
        const abilityIds = (Array.isArray(definition.abilities) ? definition.abilities : [])
          .filter(id => typeof id === "string" && !["passive", "event_triggered"].includes(id));
        const actors = players.filter(player => player && player.alive && player.role &&
          player.role.id === step.roleId);
        if (!actors.length || !abilityIds.length) return null;
        return {
          id: String(step.roleId) + ":" + String(Number.isInteger(round) ? round : 1),
          roleId: step.roleId,
          roleName: definition.name,
          order: Number(step.order || 0),
          playerIds: actors.map(player => player.id),
          abilityIds,
          execution: "manual",
          status: "pending"
        };
      })
      .filter(Boolean);
  }

  function advanceCustomNightAction(state, status) {
    if (!state || state.scenario !== "custom" || state.phase !== "night") {
      return { ok: false, error: "Custom night actions can only advance during a custom night." };
    }
    if (!["confirmed", "skipped"].includes(status)) {
      return { ok: false, error: "Custom night action status is invalid." };
    }
    if (!Array.isArray(state.customNightActions)) {
      return { ok: false, error: "Custom night schedule has not been initialized." };
    }
    const index = state.customNightActions.findIndex(step => step && step.status === "pending");
    if (index < 0) return { ok: false, error: "No pending custom night action remains." };
    const next = JSON.parse(JSON.stringify(state));
    next.customNightActions[index].status = status;
    return {
      ok: true,
      state: next,
      step: JSON.parse(JSON.stringify(next.customNightActions[index])),
      remaining: next.customNightActions.filter(step => step.status === "pending").length
    };
  }

  root.MiniMafiaEngine = Object.freeze({
    getScenario,
    buildClassicDeck,
    buildDeck,
    getNightOrder,
    countFactions,
    evaluateGodfatherWinner,
    evaluateZodiacWinner,
    resolveClassicNight,
    resolvePendingKaneExit,
    resolveGodfatherNight,
    resolveZodiacNight,
    LAST_MOVE_CARDS,
    drawLastMoveCard,
    resolveLastMove,
    PHASE_TRANSITIONS,
    validateGameState,
    transitionPhase,
    tallyVotes,
    advanceSpeaker,
    buildCustomNightSchedule,
    advanceCustomNightAction
  });
})(typeof window !== "undefined" ? window : globalThis);
