/* Atomic, validated browser persistence for Mini Mafia. */
(function (root) {
  "use strict";

  const SLOT_KEYS = ["mini_mafia_save_a", "mini_mafia_save_b"];
  const HEAD_KEY = "mini_mafia_save_head";
  const SCHEMA_VERSION = 1;
  const SCENARIOS = new Set(["classic", "godfather", "zodiac", "custom"]);
  const PHASES = new Set(["setup", "reveal", "night", "discussion", "nomination", "defense", "voting", "last_move", "finished"]);

  function checksum(value) {
    const text = JSON.stringify(value);
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16).padStart(8, "0");
  }

  function validateGame(game) {
    if (!game || typeof game !== "object" || Array.isArray(game)) return { ok: false, error: "Game state is not an object." };
    if (!SCENARIOS.has(game.scenario) || !PHASES.has(game.phase)) return { ok: false, error: "Unknown scenario or phase." };
    if (!Array.isArray(game.players) || game.players.length < 5 || game.players.length > 59) return { ok: false, error: "Player count must be between 5 and 59." };
    if (game.scenario === "godfather" && game.players.length < 11) return { ok: false, error: "Godfather requires at least 11 players." };
    if (game.scenario === "zodiac" && game.players.length < 10) return { ok: false, error: "Zodiac requires at least 10 players." };
    if (game.scenario === "custom") {
      const snapshot = game.scenarioSnapshot;
      if (!snapshot || snapshot.schemaVersion !== 1 || typeof snapshot.id !== "string" ||
          !/^scenario_[a-z0-9_-]{4,80}$/.test(snapshot.id) || typeof snapshot.name !== "string" ||
          !Number.isInteger(snapshot.minPlayers) || !Number.isInteger(snapshot.maxPlayers) ||
          game.players.length < snapshot.minPlayers || game.players.length > snapshot.maxPlayers ||
          !Array.isArray(snapshot.roleSlots) || !snapshot.roleSlots.length ||
          !Array.isArray(snapshot.factions) || snapshot.factions.length < 2 ||
          !["manual", "mafia_parity"].includes(snapshot.winnerRule)) {
        return { ok: false, error: "Custom scenario snapshot is invalid." };
      }
    }
    if (!Number.isInteger(game.round) || game.round < 1) return { ok: false, error: "Round must be a positive integer." };
    const handshakePairs = ["town_nostradamus", "town_mafia", "mafia_nostradamus"];
    if (game.godfatherHandshakePair !== undefined &&
        (game.scenario !== "godfather" || !handshakePairs.includes(game.godfatherHandshakePair))) {
      return { ok: false, error: "Godfather handshake state is invalid." };
    }
    if (game.godfatherEndgameOutcome !== undefined) {
      const outcome = game.godfatherEndgameOutcome;
      if (game.scenario !== "godfather" || !outcome || !["town", "mafia"].includes(outcome.winner) ||
          typeof outcome.nostradamusWins !== "boolean" ||
          !handshakePairs.includes(outcome.handshakePair) ||
          outcome.handshakePair !== game.godfatherHandshakePair) {
        return { ok: false, error: "Godfather endgame outcome is invalid." };
      }
    }
    if (game.nightFlow !== undefined) {
      if (!root.MiniMafiaNightScheduler) return { ok: false, error: "Night scheduler is unavailable." };
      const nightValidation = root.MiniMafiaNightScheduler.validateSession(game.nightFlow, game);
      if (!nightValidation.ok) return { ok: false, error: nightValidation.error };
      if (game.nightResolved === true && game.nightFlow.status !== "resolved") {
        return { ok: false, error: "Resolved night and scheduler states do not match." };
      }
      if (game.nightResolved !== true && game.nightFlow.status === "resolved") {
        return { ok: false, error: "Night scheduler resolved before the game night." };
      }
    }
    if (!Array.isArray(game.log)) return { ok: false, error: "Event log must be an array." };

    const ids = new Set();
    const seats = new Set();
    for (const player of game.players) {
      if (!player || typeof player !== "object" || typeof player.id !== "string" || !player.id ||
          typeof player.name !== "string" || !player.name.trim() ||
          !Number.isInteger(player.seat) || player.seat < 1 || player.seat > game.players.length ||
          typeof player.alive !== "boolean" ||
          !player.role || typeof player.role !== "object" ||
          typeof player.role.name !== "string" && typeof player.role.id !== "string" ||
          typeof player.role.team !== "string" || !player.role.team) {
        return { ok: false, error: "A player record is incomplete or invalid." };
      }
      if (ids.has(player.id) || seats.has(player.seat)) return { ok: false, error: "Player IDs and seat numbers must be unique." };
      ids.add(player.id);
      seats.add(player.seat);
      if (game.scenario === "custom" && !game.scenarioSnapshot.roleSlots.some(slot => slot && slot.roleId === player.role.id) &&
          game.scenarioSnapshot.fillerRoleId !== player.role.id) {
        return { ok: false, error: "A player role is not part of the custom scenario snapshot." };
      }
      if (player.vote !== undefined && player.vote !== null &&
          (!Number.isInteger(player.vote) || player.vote < 0 || player.vote >= game.players.length)) {
        return { ok: false, error: "A vote points outside the player list." };
      }
      if (player.abilityUses !== undefined && (!player.abilityUses || typeof player.abilityUses !== "object" || Array.isArray(player.abilityUses))) {
        return { ok: false, error: "Ability-use state is invalid." };
      }
    }
    if (game.scenario === "custom") {
      const snapshot = game.scenarioSnapshot;
      const expectedCounts = new Map();
      let fixedCount = 0;
      const slotIds = new Set();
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
      if (fixedCount > snapshot.minPlayers || snapshot.minPlayers < 5 || snapshot.maxPlayers > 59 ||
          snapshot.minPlayers > snapshot.maxPlayers ||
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
        const fillerCount = Math.max(0, game.players.length - fixedCount);
        if (fillerCount > 0) expectedCounts.set(snapshot.fillerRoleId,
          (expectedCounts.get(snapshot.fillerRoleId) || 0) + fillerCount);
      } else if (snapshot.minPlayers !== fixedCount || snapshot.maxPlayers !== fixedCount) {
        return { ok: false, error: "Custom scenario is missing its filler role." };
      }
      if (snapshot.winnerRule === "mafia_parity" &&
          (snapshot.factions.length !== 2 || !snapshot.factions.includes("town") || !snapshot.factions.includes("mafia"))) {
        return { ok: false, error: "Custom scenario winner rule is incompatible with its factions." };
      }
      const roleDefinitions = new Map(snapshot.roleSlots.map(slot => [slot.roleId, slot.role]));
      if (snapshot.fillerRoleId && snapshot.fillerRole &&
          !roleDefinitions.has(snapshot.fillerRoleId)) roleDefinitions.set(snapshot.fillerRoleId, snapshot.fillerRole);
      for (const player of game.players) {
        const definition = roleDefinitions.get(player.role.id);
        if (!definition || player.role.team !== definition.team || player.role.name !== definition.name) {
          return { ok: false, error: "A player role does not match its saved scenario definition." };
        }
      }
      const actualCounts = new Map();
      for (const player of game.players) actualCounts.set(player.role.id, (actualCounts.get(player.role.id) || 0) + 1);
      if (expectedCounts.size !== actualCounts.size ||
          [...expectedCounts].some(([id, count]) => actualCounts.get(id) !== count)) {
        return { ok: false, error: "Player role distribution does not match the custom scenario snapshot." };
      }
      if (game.customNightRound !== undefined &&
          (!Number.isInteger(game.customNightRound) || game.customNightRound < 1)) {
        return { ok: false, error: "Custom night round marker is invalid." };
      }
      if (game.customNightActions !== undefined) {
        if (!Array.isArray(game.customNightActions)) return { ok: false, error: "Custom night schedule is invalid." };
        const actionIds = new Set();
        for (const action of game.customNightActions) {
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
                const player = game.players.find(item => item.id === id);
                return !ids.has(id) || !player || player.role.id !== action.roleId;
              })) {
            return { ok: false, error: "Custom night schedule entry is invalid." };
          }
          actionIds.add(action.id);
        }
      }
    }
    if (game.kanePendingElimination !== undefined && game.kanePendingElimination !== null) {
      const pending = game.kanePendingElimination;
      const player = pending && game.players.find(item => item.id === pending.playerId);
      const target = pending && game.players.find(item => item.id === pending.targetId);
      if (!pending || typeof pending !== "object" || !player || !player.alive ||
          player.role.id !== "citizen_kane" || !target || !target.alive ||
          player.id === target.id || !Number.isInteger(pending.afterRound) || pending.afterRound < 1) {
        return { ok: false, error: "Citizen Kane pending-exit state is invalid." };
      }
    }
    if (game.phase === "reveal" && (!Number.isInteger(game.revealIndex) || game.revealIndex < 0 || game.revealIndex > game.players.length)) {
      return { ok: false, error: "Role reveal index is invalid." };
    }
    if (game.speakerOrder !== undefined) {
      if (!Array.isArray(game.speakerOrder) || new Set(game.speakerOrder).size !== game.speakerOrder.length ||
          game.speakerOrder.some(id => !ids.has(id)) ||
          !Number.isInteger(game.speakerIndex) || game.speakerIndex < -1 || game.speakerIndex > game.speakerOrder.length ||
          !Number.isInteger(game.speakerOrderRound) || game.speakerOrderRound < 1 ||
          game.speakerSkippedIds !== undefined && (!Array.isArray(game.speakerSkippedIds) ||
            new Set(game.speakerSkippedIds).size !== game.speakerSkippedIds.length ||
            game.speakerSkippedIds.some(id => !game.speakerOrder.includes(id)))) {
        return { ok: false, error: "Speaking order state is invalid." };
      }
    }
    if (game.speakerDurationSeconds !== undefined && ![30,45,60,90,120].includes(game.speakerDurationSeconds)) {
      return { ok: false, error: "Speaker duration is invalid." };
    }
    if (game.phase === "last_move") {
      const pending = game.players.find(player => player.id === game.pendingLastMovePlayerId);
      const restored = pending && pending.alive && game.lastMoveResolved === true && game.lastMoveCardId === "beautiful_mind";
      if (game.scenario !== "godfather" || !pending || (pending.alive && !restored) ||
          !Array.isArray(game.lastMoveDeckRemaining) ||
          game.lastMoveDeckRemaining.some(id => !["identity_disclosure","silence_sheep","handcuff","face_change","beautiful_mind"].includes(id))) {
        return { ok: false, error: "Last-move state is invalid." };
      }
    }
    if (game.winner !== null && game.winner !== undefined && typeof game.winner !== "string") {
      return { ok: false, error: "Winner value is invalid." };
    }
    return { ok: true };
  }

  function validatePayload(payload) {
    if (!payload || typeof payload !== "object" || !payload.game) return { ok: false, error: "Save payload is incomplete." };
    const gameResult = validateGame(payload.game);
    if (!gameResult.ok) return gameResult;
    if (payload.undoStack !== undefined) {
      if (!Array.isArray(payload.undoStack) || payload.undoStack.length > 40) return { ok: false, error: "Undo history is invalid." };
      for (const item of payload.undoStack) {
        if (typeof item !== "string") return { ok: false, error: "Undo snapshot is not text." };
        let snapshot;
        try { snapshot = JSON.parse(item); } catch (_) { return { ok: false, error: "Undo snapshot cannot be parsed." }; }
        if (!validateGame(snapshot).ok) return { ok: false, error: "Undo snapshot failed validation." };
      }
    }
    if (payload.timer !== undefined) {
      const timer = payload.timer;
      if (!timer || typeof timer.running !== "boolean" ||
          !Number.isFinite(timer.remainingMs) || timer.remainingMs < 0 ||
          timer.deadlineAt !== null && timer.deadlineAt !== undefined && !Number.isFinite(timer.deadlineAt) ||
          timer.running && !Number.isFinite(timer.deadlineAt)) {
        return { ok: false, error: "Timer snapshot is invalid." };
      }
    }
    return { ok: true };
  }

  function readSlot(key) {
    try {
      const raw = root.localStorage.getItem(key);
      if (!raw) return null;
      const envelope = JSON.parse(raw);
      if (!envelope || envelope.schema !== SCHEMA_VERSION ||
          !Number.isInteger(envelope.revision) || envelope.revision < 1 ||
          !envelope.payload || envelope.checksum !== checksum(envelope.payload)) return null;
      if (!validatePayload(envelope.payload).ok) return null;
      return envelope;
    } catch (_) {
      return null;
    }
  }

  function load() {
    try {
      const valid = SLOT_KEYS.map(readSlot).filter(Boolean).sort((a, b) => b.revision - a.revision);
      if (!valid.length) return null;
      return { revision: valid[0].revision, payload: valid[0].payload };
    } catch (_) {
      return null;
    }
  }

  function save(payload) {
    try {
      const validation = validatePayload(payload);
      if (!validation.ok) return { ok: false, error: validation.error };
      const previous = load();
      const revision = (previous ? previous.revision : 0) + 1;
      const envelope = { schema: SCHEMA_VERSION, revision, payload, checksum: checksum(payload) };
      const slot = SLOT_KEYS[revision % SLOT_KEYS.length];
      root.localStorage.setItem(slot, JSON.stringify(envelope));
      const verified = readSlot(slot);
      if (!verified || verified.revision !== revision) return { ok: false, error: "Saved data could not be verified after writing." };
      root.localStorage.setItem(HEAD_KEY, JSON.stringify({ slot, revision, checksum: envelope.checksum }));
      return { ok: true, revision, slot };
    } catch (error) {
      return { ok: false, error: String(error && error.message ? error.message : error) };
    }
  }

  function clear() {
    try {
      SLOT_KEYS.forEach(key => root.localStorage.removeItem(key));
      root.localStorage.removeItem(HEAD_KEY);
      return true;
    } catch (_) {
      return false;
    }
  }

  root.MiniMafiaPersistence = Object.freeze({ validateGame, validatePayload, load, save, clear });
})(typeof window !== "undefined" ? window : globalThis);
