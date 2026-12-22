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
      { id: "leon", name: "لئون حرفه‌ای", team: "town", abilities: ["moderator_managed"], uses: {}, order: 30, description: "نقش ویژهٔ شهروندان؛ اقدام اختصاصی این نقش در این نسخه به‌صورت دستی توسط گرداننده مدیریت می‌شود." },
      { id: "citizen_kane", name: "همشهری کین", team: "town", abilities: ["investigate_mafia"], uses: { investigate_mafia: 1 }, order: 40, description: "یک‌بار می‌تواند وضعیت یک بازیکن را بررسی کند؛ نتیجه و پیامد افشا طبق قوانین سناریو ثبت می‌شود." },
      { id: "constantine", name: "کنستانتین", team: "town", abilities: ["revive"], uses: { revive: 1 }, order: 50, description: "در شرایط مجاز، یک بازیکن حذف‌شده را یک‌بار به بازی بازمی‌گرداند." },
      { id: "nostradamus", name: "نوستراداموس", team: "independent", abilities: ["intro_scan", "choose_alignment"], uses: { intro_scan: 1 }, order: 0, description: "در شب معارفه اطلاعات محدود دریافت می‌کند و سپس مسیر همراهی خود را انتخاب می‌کند؛ وضعیت مستقل/هم‌پیمان باید در موتور بازی جداگانه نگهداری شود." },
      { id: "citizen", name: "شهروند ساده", team: "town", abilities: [], uses: {}, order: 99, description: "توانایی شبانه ندارد." }
    ],
    nightOrder: [
      { order: 0, id: "nostradamus_intro", label: "نوستراداموس", firstNightOnly: true, roleIds: ["nostradamus"] },
      { order: 10, id: "mafia_team", label: "تیم مافیا", roleIds: ["godfather", "saul", "matador"], note: "انتخاب تیمیِ شات، حس ششم یا خرید ساول در هر شب فقط یکی است." },
      { order: 20, id: "doctor_watson", label: "دکتر واتسون", roleIds: ["doctor_watson"] },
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

  function getScenario(id) {
    if (id === "godfather") return godfather;
    if (id === "zodiac") return zodiac;
    return null;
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

  function resolveGodfatherNight(players, actions, options = {}) {
    const round = Number.isInteger(options.round) ? options.round : 1;
    const next = clonePlayers(players);
    const events = [];
    const reports = {};
    const byId = id => next.find(player => player.id === id) || null;
    const matador = findRole(next, "matador");
    const doctor = findRole(next, "doctor_watson");
    const kane = findRole(next, "citizen_kane");
    const constantine = findRole(next, "constantine");
    const godfatherPlayer = findRole(next, "godfather");
    const saul = findRole(next, "saul");
    const nostradamus = findRole(next, "nostradamus");
    const blockedIds = new Set();
    const protectedIds = new Set();
    let nextMatadorTargetId = options.previousMatadorTargetId ?? null;
    const eliminate = (target, source, slashed = false) => {
      target.alive = false;
      target.eliminatedRound = round;
      target.eliminationPhase = "night";
      target.eliminationSource = source;
      target.slashed = slashed;
      events.push({ type: "eliminated", targetId: target.id, source });
    };

    if (matador && actions.matadorTargetId != null) {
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

    const choice = actions.mafiaChoice || null;
    if (choice && choice.mode === "eliminate" && choice.targetId != null) {
      const target = byId(choice.targetId);
      if (target && target.alive && target.role.team !== "mafia") {
        if (protectedIds.has(target.id) || target.role.id === "nostradamus") {
          events.push({ type: "saved", targetId: target.id });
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
      ? { playerId: kane.id, targetId: reports.kane.targetId, afterRound: round + 1 }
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


  const PHASE_TRANSITIONS = Object.freeze({
    reveal: Object.freeze(["night"]),
    night: Object.freeze(["discussion"]),
    discussion: Object.freeze(["nomination"]),
    nomination: Object.freeze(["defense"]),
    defense: Object.freeze(["voting"]),
    voting: Object.freeze(["night"]),
    setup: Object.freeze(["reveal"]),
    finished: Object.freeze([])
  });

  function validateGameState(state) {
    if (!state || typeof state !== "object" || Array.isArray(state)) return { ok: false, error: "Game state must be an object." };
    if (!Object.prototype.hasOwnProperty.call(PHASE_TRANSITIONS, state.phase)) return { ok: false, error: "Unknown game phase." };
    if (!["classic", "godfather", "zodiac"].includes(state.scenario)) return { ok: false, error: "Unknown scenario." };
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
    if (state.phase === "night" && targetPhase === "discussion" && state.scenario === "godfather" && state.nightResolved !== true) {
      return { ok: false, error: "Godfather night actions must be resolved before day." };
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
    const next = JSON.parse(JSON.stringify(state));
    next.phase = targetPhase;
    if (state.phase === "night" && targetPhase === "discussion") {
      next.dayCandidates = []; next.defenseIndex = 0; next.revoteCandidates = null;
      next.voteRecords = {}; next.voteRound = "initial"; next.dayResultResolved = false;
    }
    if (state.phase === "discussion" && targetPhase === "nomination") {
      next.dayCandidates = []; next.defenseIndex = 0; next.revoteCandidates = null;
      next.voteRecords = {}; next.voteRound = "initial"; next.dayResultResolved = false;
    }
    if (state.phase === "voting" && targetPhase === "night") {
      next.round += 1; next.nightResolved = false;
      next.players.forEach(player => { player.vote = null; });
      next.dayCandidates = []; next.defenseIndex = 0; next.revoteCandidates = null;
      next.voteRecords = {}; next.voteRound = "initial"; next.dayResultResolved = false;
    }
    return { ok: true, state: next };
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

  root.MiniMafiaEngine = Object.freeze({
    getScenario,
    buildDeck,
    getNightOrder,
    countFactions,
    evaluateGodfatherWinner,
    evaluateZodiacWinner,
    resolveGodfatherNight,
    PHASE_TRANSITIONS,
    validateGameState,
    transitionPhase,
    tallyVotes
  });
})(typeof window !== "undefined" ? window : globalThis);
