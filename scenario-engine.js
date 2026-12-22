/* Data-driven, fictional Mafia scenario definitions. No real-world action guidance. */
(function (root) {
  "use strict";

  const godfather = {
    id: "godfather",
    name: "پدرخوانده",
    ruleset: "godfather-11-nostradamus",
    minPlayers: 8,
    recommendedPlayers: 11,
    factions: ["town", "mafia", "independent"],
    roles: [
      { id: "godfather", name: "پدرخوانده", team: "mafia", abilities: ["team_choice", "night_armor", "sixth_sense"], uses: { sixth_sense: 1 }, order: 10, description: "رهبر مافیا؛ یک محافظت شبانه دارد و قابلیت ویژه‌اش جایگزین انتخاب عادی تیم در همان شب می‌شود." },
      { id: "saul", name: "ساول گودمن", team: "mafia", abilities: ["recruit_simple_town"], uses: { recruit_simple_town: 1 }, order: 10, description: "پس از خروج یکی از اعضای مافیا، یک‌بار می‌تواند شهروند ساده را به تیم مافیا ملحق کند؛ این انتخاب جایگزین اقدام تیمی همان شب است." },
      { id: "matador", name: "ماتادور", team: "mafia", abilities: ["block"], uses: {}, order: 10, description: "توانایی شبانهٔ یک بازیکن را برای همان شب مسدود می‌کند؛ هدف در دو شب متوالی تکرار نمی‌شود." },
      { id: "doctor_watson", name: "دکتر واتسون", team: "town", abilities: ["protect"], uses: { self_protect: 1 }, order: 20, description: "از یک بازیکن در برابر نتیجهٔ عادی شب محافظت می‌کند؛ نجات خودش محدود است." },
      { id: "leon", name: "لئون حرفه‌ای", team: "town", abilities: ["day_challenge"], uses: { day_challenge: 1, vest: 1 }, order: 30, description: "نقش ویژهٔ شهر با اقدام محدود و یک محافظت؛ تعامل دقیق آن باید طبق گزینه‌های نسخهٔ انتخابی اجرا شود." },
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

  function getScenario(id) {
    if (id === "godfather") return godfather;
    return null;
  }

  function buildDeck(id, playerCount) {
    const scenario = getScenario(id);
    if (!scenario || !Number.isInteger(playerCount) || playerCount < scenario.minPlayers || playerCount > 35) return null;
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

  function evaluateGodfatherWinner(players, nostradamusAlignment) {
    const counts = countFactions(players);
    if (counts.mafia === 0 && (counts.independent === 0 || nostradamusAlignment === "town")) return "town";
    if (counts.independent === 0 && counts.mafia > 0 && counts.mafia >= counts.town) return "mafia";
    if (counts.independent === 1 && nostradamusAlignment === "mafia" && counts.mafia > 0 && counts.mafia + 1 >= counts.town) return "mafia";
    if (counts.independent === 1 && nostradamusAlignment === "town" && counts.mafia === 0) return "town";
    return null;
  }

  root.MiniMafiaEngine = Object.freeze({
    getScenario,
    buildDeck,
    getNightOrder,
    countFactions,
    evaluateGodfatherWinner
  });
})(typeof window !== "undefined" ? window : globalThis);
