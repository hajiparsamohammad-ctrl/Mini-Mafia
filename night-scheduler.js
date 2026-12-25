/* Deterministic night sequencing for Mini Mafia. UI-independent and safe to persist. */
(function (root) {
  "use strict";

  const clone = value => JSON.parse(JSON.stringify(value));
  const AUTOMATED_SCENARIOS = new Set(["classic", "godfather", "zodiac"]);

  function aliveRolePlayers(state, roleId) {
    return state.players.filter(player => player.alive && player.role && player.role.id === roleId);
  }
  function isBlocked(player, round) {
    return Number.isInteger(player.handcuffedUntilRound) && player.handcuffedUntilRound >= round;
  }
  function abilityAvailable(player, abilityId) {
    const limits = player.role && player.role.uses || {};
    const limit = limits[abilityId];
    if (limit === undefined || limit === null || Number(limit) === 0) return true;
    return Number((player.abilityUses || {})[abilityId] || 0) < Number(limit);
  }
  function hasEligibleDeadTarget(state) {
    return state.players.some(player => !player.alive && !player.slashed && !player.roleRevealed);
  }
  function makeStep(id, labelFa, labelEn, roleIds, cardIds, wakeFa, wakeEn, options = {}) {
    return {
      id,
      labelFa,
      labelEn,
      roleIds: [...roleIds],
      cardIds: [...cardIds],
      wakeFa,
      wakeEn,
      sleepFa: options.sleepFa || "این نقش بخوابد.",
      sleepEn: options.sleepEn || "This role may sleep.",
      inputRequired: options.inputRequired !== false,
      actionKey: options.actionKey || id,
      noteFa: options.noteFa || "",
      noteEn: options.noteEn || ""
    };
  }

  function buildNightPlan(state) {
    if (!state || !Array.isArray(state.players) || !Number.isInteger(state.round) || state.round < 1) {
      return { ok: false, error: "وضعیت بازی برای ساخت ترتیب شب معتبر نیست." };
    }
    if (!AUTOMATED_SCENARIOS.has(state.scenario)) {
      return {
        ok: true,
        automated: false,
        reason: state.scenario === "zodiac"
          ? "عملیات اختصاصی زودیاک هنوز به حل‌کننده خودکار متصل نشده است."
          : "قابلیت‌های سناریوی سفارشی در این نسخه به مدیریت دستی نیاز دارند.",
        steps: []
      };
    }

    const round = state.round;
    const steps = [];
    const active = roleId => aliveRolePlayers(state, roleId).filter(player => !isBlocked(player, round));
    const add = step => steps.push(step);

    if (state.scenario === "classic") {
      const mafia = active("mafia");
      if (mafia.length) add(makeStep(
        "classic_mafia", "تیم مافیا", "Mafia team", mafia.map(p => p.id), ["classic_mafia"],
        "تیم مافیا بیدار شود و هدف شب را انتخاب کند.",
        "The Mafia team wakes and chooses its night target.",
        { sleepFa: "تیم مافیا بخوابد.", sleepEn: "The Mafia team may sleep.", actionKey: "classic_mafia" }
      ));
      const doctor = active("doctor");
      if (doctor.length) add(makeStep(
        "classic_doctor", "دکتر", "Doctor", doctor.map(p => p.id), ["classic_doctor"],
        "دکتر بیدار شود و بازیکنی را که می‌خواهد محافظت کند انتخاب کند.",
        "The Doctor wakes and chooses a player to protect.",
        { sleepFa: "دکتر بخوابد.", sleepEn: "The Doctor may sleep.", actionKey: "classic_doctor" }
      ));
      const detective = active("detective");
      if (detective.length) add(makeStep(
        "classic_detective", "کارآگاه", "Detective", detective.map(p => p.id), ["classic_detective"],
        "کارآگاه بیدار شود و بازیکنی را برای بررسی انتخاب کند.",
        "The Detective wakes and selects a player to investigate.",
        { sleepFa: "کارآگاه بخوابد.", sleepEn: "The Detective may sleep.", actionKey: "classic_detective" }
      ));
    } else if (state.scenario === "zodiac") {
      const mafia = ["al_capone", "magician", "mafia_member"].flatMap(roleId => active(roleId));
      if (mafia.length) add(makeStep(
        "zodiac_mafia_team", "تیم مافیا", "Mafia team", mafia.map(p => p.id),
        ["zodiac_mafia_team"],
        "تیم مافیا بیدار شود و اقدام گروهی شب را طبق قوانین زودیاک انجام دهد.",
        "The Mafia team wakes and performs its shared Zodiac-scenario action.",
        { sleepFa: "تیم مافیا بخوابد.", sleepEn: "The Mafia team may sleep." }
      ));
      const zodiac = active("zodiac");
      if (zodiac.length) add(makeStep(
        "zodiac_independent", "زودیاک", "Zodiac", zodiac.map(p => p.id), ["zodiac_independent"],
        "زودیاک بیدار شود و اقدام شبانهٔ خود را طبق قوانین سناریو انجام دهد.",
        "Zodiac wakes and performs its night action under the scenario rules.",
        { sleepFa: "زودیاک بخوابد.", sleepEn: "Zodiac may sleep." }
      ));
      const doctor = active("doctor").filter(p => abilityAvailable(p, "protect"));
      if (doctor.length) add(makeStep(
        "zodiac_doctor", "پزشک", "Doctor", doctor.map(p => p.id), ["zodiac_doctor"],
        "پزشک بیدار شود و بازیکن مورد حفاظت را انتخاب کند.",
        "The Doctor wakes and selects a player to protect.",
        { sleepFa: "پزشک بخوابد.", sleepEn: "The Doctor may sleep." }
      ));
      const detective = active("detective").filter(p => abilityAvailable(p, "investigate"));
      if (detective.length) add(makeStep(
        "zodiac_detective", "کارآگاه", "Detective", detective.map(p => p.id), ["zodiac_detective"],
        "کارآگاه بیدار شود و هدف استعلام را انتخاب کند.",
        "The Detective wakes and selects a player to investigate.",
        { sleepFa: "کارآگاه بخوابد.", sleepEn: "The Detective may sleep." }
      ));
      const ocean = active("ocean").filter(p => abilityAvailable(p, "form_alliance"));
      if (ocean.length) add(makeStep(
        "zodiac_ocean", "اوشن", "Ocean", ocean.map(p => p.id), ["zodiac_ocean"],
        "اوشن بیدار شود و اقدام آشنایی یا هم‌پیمانی خود را انجام دهد.",
        "Ocean wakes and performs the alliance or introduction action.",
        { sleepFa: "اوشن بخوابد.", sleepEn: "Ocean may sleep." }
      ));
    } else {
      const nostradamus = active("nostradamus");
      if (round === 1 && nostradamus.length && abilityAvailable(nostradamus[0], "intro_scan")) {
        add(makeStep(
          "nostradamus_intro", "نوستراداموس", "Nostradamus", nostradamus.map(p => p.id), ["nostradamus_intro"],
          "نوستراداموس بیدار شود و سه بازیکن را برای بررسی انتخاب کند.",
          "Nostradamus wakes and selects three players to inspect.",
          { sleepFa: "نوستراداموس بخوابد.", sleepEn: "Nostradamus may sleep.", actionKey: "nostradamus_intro" }
        ));
      }

      const mafiaCore = [...active("godfather"), ...active("saul")];
      const matador = active("matador");
      if (mafiaCore.length || matador.length) {
        const labels = [...mafiaCore, ...matador].map(p => p.role.name);
        add(makeStep(
          "mafia_team", "تیم مافیا", "Mafia team", [...mafiaCore, ...matador].map(p => p.id),
          [...(matador.length ? ["matador"] : []), ...(mafiaCore.length ? ["mafia_team"] : [])],
          "تیم مافیا بیدار شود و عملیات گروهی شب را انجام دهد.",
          "The Mafia team wakes and resolves its shared night action.",
          {
            sleepFa: "تیم مافیا بخوابد.",
            sleepEn: "The Mafia team may sleep.",
            actionKey: "mafia_team",
            noteFa: labels.length ? "نقش‌های فعال: " + labels.join("، ") : "",
            noteEn: labels.length ? "Active roles: " + labels.join(", ") : ""
          }
        ));
      }

      const doctor = active("doctor_watson");
      if (doctor.length) add(makeStep(
        "doctor_watson", "دکتر واتسون", "Doctor Watson", doctor.map(p => p.id), ["doctor_watson"],
        "دکتر واتسون بیدار شود و بازیکن مورد حفاظت را انتخاب کند.",
        "Doctor Watson wakes and selects a player to protect.",
        { sleepFa: "دکتر واتسون بخوابد.", sleepEn: "Doctor Watson may sleep.", actionKey: "doctor_watson" }
      ));

      const leon = active("leon").filter(p => abilityAvailable(p, "leon_shot"));
      if (leon.length) add(makeStep(
        "leon", "لئون حرفه‌ای", "Professional Leon", leon.map(p => p.id), ["leon"],
        "لئون بیدار شود و در صورت تمایل اقدام شبانهٔ خود را ثبت کند.",
        "Professional Leon wakes and may submit the role action.",
        { sleepFa: "لئون بخوابد.", sleepEn: "Professional Leon may sleep.", actionKey: "leon" }
      ));

      const kane = active("citizen_kane").filter(p => abilityAvailable(p, "investigate_mafia"));
      if (kane.length) add(makeStep(
        "citizen_kane", "همشهری کین", "Citizen Kane", kane.map(p => p.id), ["citizen_kane"],
        "همشهری کین بیدار شود و بازیکنی را برای استعلام انتخاب کند.",
        "Citizen Kane wakes and selects a player to investigate.",
        { sleepFa: "همشهری کین بخوابد.", sleepEn: "Citizen Kane may sleep.", actionKey: "citizen_kane" }
      ));

      const constantine = active("constantine").filter(p => abilityAvailable(p, "revive"));
      if (constantine.length && hasEligibleDeadTarget(state)) add(makeStep(
        "constantine", "کنستانتین", "Constantine", constantine.map(p => p.id), ["constantine"],
        "کنستانتین بیدار شود و بازیکن واجد شرایط برای بازگشت را انتخاب کند.",
        "Constantine wakes and selects an eligible player to revive.",
        { sleepFa: "کنستانتین بخوابد.", sleepEn: "Constantine may sleep.", actionKey: "constantine" }
      ));
    }

    return { ok: true, automated: true, steps };
  }

  function getTimerState(session, now = Date.now()) {
    const timer = session && session.timer;
    if (!timer) return { active: false, remainingMs: 0, expired: false, status: "stopped" };
    if (!Number.isFinite(now)) now = Date.now();
    let remainingMs = Math.max(0, Number(timer.remainingMs) || 0);
    if (timer.status === "running") {
      const elapsed = Math.max(0, now - Number(timer.startedAt || now));
      remainingMs = Math.max(0, remainingMs - elapsed);
    }
    return {
      active: timer.status === "running" || timer.status === "paused",
      remainingMs,
      expired: remainingMs === 0 && timer.status !== "stopped",
      status: remainingMs === 0 && timer.status === "running" ? "expired" : timer.status,
      stepId: timer.stepId,
      durationMs: timer.durationMs
    };
  }

  function startTimer(session, durationSeconds, now = Date.now()) {
    const active = getActiveStep(session);
    if (!session || session.status !== "running" || !active) {
      return { ok: false, error: "برای این مرحله تایمر فعالی وجود ندارد." };
    }
    if (!Number.isInteger(durationSeconds) || durationSeconds < 5 || durationSeconds > 900) {
      return { ok: false, error: "مدت تایمر باید بین ۵ تا ۹۰۰ ثانیه باشد." };
    }
    const next = clone(session);
    const durationMs = durationSeconds * 1000;
    next.timer = { stepId: active.id, durationMs, remainingMs: durationMs, startedAt: Number.isFinite(now) ? now : Date.now(), status: "running" };
    return { ok: true, session: next, timer: getTimerState(next, now) };
  }

  function pauseTimer(session, now = Date.now()) {
    if (!session || !session.timer || session.timer.status !== "running") {
      return { ok: false, error: "تایمر در حال اجرا نیست." };
    }
    const state = getTimerState(session, now);
    const next = clone(session);
    next.timer.remainingMs = state.remainingMs;
    next.timer.status = state.expired ? "expired" : "paused";
    next.timer.startedAt = null;
    return { ok: true, session: next, timer: getTimerState(next, now) };
  }

  function resumeTimer(session, now = Date.now()) {
    if (!session || !session.timer || session.timer.status !== "paused" ||
        session.status !== "running" || getActiveStep(session)?.id !== session.timer.stepId) {
      return { ok: false, error: "تایمر این مرحله قابل ادامه‌دادن نیست." };
    }
    const next = clone(session);
    next.timer.startedAt = Number.isFinite(now) ? now : Date.now();
    next.timer.status = "running";
    return { ok: true, session: next, timer: getTimerState(next, now) };
  }

  function stopTimer(session) {
    if (!session) return { ok: false, error: "وضعیت زمان‌بند معتبر نیست." };
    const next = clone(session);
    next.timer = null;
    return { ok: true, session: next };
  }

  function createSession(state) {
    const plan = buildNightPlan(state);
    if (!plan.ok) return plan;
    return {
      version: 1,
      round: state.round,
      scenario: state.scenario,
      automated: plan.automated,
      reason: plan.reason || "",
      steps: plan.steps.map((step, index) => ({
        ...clone(step),
        index,
        status: "pending",
        completedAt: null
      })),
      currentIndex: 0,
      status: plan.steps.length ? "running" : "ready_to_resolve",
      actions: {},
      openingAnnounced: false,
      announcedStepId: null,
      resolvedAt: null
    };
  }

  function getActiveStep(session) {
    if (!session || !["running", "paused"].includes(session.status)) return null;
    return session.steps[session.currentIndex] || null;
  }

  function completeStep(session, stepId, actionData, status = "confirmed", now = Date.now()) {
    if (!session || !["confirmed", "skipped"].includes(status) || !Array.isArray(session.steps)) {
      return { ok: false, error: "وضعیت مرحله شب معتبر نیست." };
    }
    const active = getActiveStep(session);
    if (!session || session.status !== "running" || !active || active.id !== stepId || active.status !== "pending") {
      return { ok: false, error: "این مرحله نوبت فعال شب نیست." };
    }
    const next = clone(session);
    next.timer = null;
    const step = next.steps[next.currentIndex];
    step.status = status;
    step.completedAt = Number.isFinite(now) ? now : Date.now();
    if (status === "confirmed" && actionData !== undefined) next.actions[step.id] = clone(actionData);
    next.currentIndex += 1;
    next.status = next.currentIndex >= next.steps.length ? "ready_to_resolve" : "running";
    next.announcedStepId = null;
    return { ok: true, session: next, completedStep: clone(step), activeStep: getActiveStep(next) };
  }

  function validateSession(session, state) {
    if (!session || session.version !== 1 || !Array.isArray(session.steps) ||
        !Number.isInteger(session.round) || session.round < 1 ||
        !Number.isInteger(session.currentIndex) || session.currentIndex < 0 ||
        session.currentIndex > session.steps.length ||
        !["running", "ready_to_resolve", "paused", "resolved"].includes(session.status) ||
        !session.actions || typeof session.actions !== "object" || Array.isArray(session.actions)) {
      return { ok: false, error: "ذخیرهٔ زمان‌بند شب معتبر نیست." };
    }
    if (state && (session.round !== state.round || session.scenario !== state.scenario)) {
      return { ok: false, error: "زمان‌بند به دور یا سناریوی دیگری تعلق دارد." };
    }
    const ids = new Set();
    for (let i = 0; i < session.steps.length; i++) {
      const step = session.steps[i];
      if (!step || typeof step.id !== "string" || ids.has(step.id) ||
          !Array.isArray(step.roleIds) || !Array.isArray(step.cardIds) ||
          !["pending", "confirmed", "skipped"].includes(step.status) ||
          step.index !== i || typeof step.wakeFa !== "string" || typeof step.sleepFa !== "string") {
        return { ok: false, error: "یکی از مراحل زمان‌بند شب خراب است." };
      }
      ids.add(step.id);
      if (i < session.currentIndex && step.status === "pending") {
        return { ok: false, error: "مرحله‌ای پیش از موقعیت فعلی هنوز تکمیل نشده است." };
      }
      if (i >= session.currentIndex && session.status === "running" && step.status !== "pending") {
        return { ok: false, error: "وضعیت مراحل آینده با موقعیت زمان‌بند هماهنگ نیست." };
      }
    }
    return { ok: true };
  }

  function ensureSession(state) {
    if (state && state.nightFlow) {
      const valid = validateSession(state.nightFlow, state);
      if (valid.ok) return { ok: true, session: clone(state.nightFlow), created: false };
    }
    const created = createSession(state);
    if (!created.ok) return created;
    return { ok: true, session: created, created: true };
  }

  function pauseSession(session) {
    if (!session || session.status !== "running") return { ok: false, error: "زمان‌بند شب در حال اجرا نیست." };
    const next = clone(session);
    next.status = "paused";
    return { ok: true, session: next };
  }

  function resumeSession(session) {
    if (!session || session.status !== "paused") return { ok: false, error: "زمان‌بند شب متوقف نشده است." };
    const next = clone(session);
    next.status = next.currentIndex >= next.steps.length ? "ready_to_resolve" : "running";
    return { ok: true, session: next };
  }

  function markResolved(session, now = Date.now()) {
    if (!session || session.status !== "ready_to_resolve") {
      return { ok: false, error: "تمام مراحل شب هنوز تکمیل نشده‌اند." };
    }
    const next = clone(session);
    next.status = "resolved";
    next.resolvedAt = Number.isFinite(now) ? now : Date.now();
    return { ok: true, session: next };
  }

  const api = Object.freeze({
    AUTOMATED_SCENARIOS,
    buildNightPlan,
    createSession,
    ensureSession,
    getActiveStep,
    getTimerState,
    startTimer,
    pauseTimer,
    resumeTimer,
    stopTimer,
    completeStep,
    pauseSession,
    resumeSession,
    validateSession,
    markResolved
  });
  root.MiniMafiaNightScheduler = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
