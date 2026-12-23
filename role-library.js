(function (root) {
  "use strict";

  const STORE_KEY = "mini_mafia_role_library_v1";
  const DB_NAME = "mini-mafia-assets";
  const DB_VERSION = 1;
  const IMAGE_STORE = "role-images";
  const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
  const IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];
  const memoryImages = new Map();
  let dbPromise = null;

  const ABILITY_REGISTRY = Object.freeze([
    { id: "protect", label: "محافظت", category: "دفاعی", description: "محافظت از یک بازیکن در یک مرحله." },
    { id: "investigate", label: "استعلام", category: "اطلاعاتی", description: "دریافت گزارش دربارهٔ یک بازیکن." },
    { id: "block", label: "مسدودسازی", category: "کنترلی", description: "جلوگیری از اجرای توانایی یک هدف." },
    { id: "revive", label: "بازگشت به بازی", category: "تغییر وضعیت", description: "بازگرداندن یک بازیکن طبق قانون سناریو." },
    { id: "role_change", label: "تغییر نقش", category: "تغییر وضعیت", description: "تغییر نقش یک بازیکن." },
    { id: "recruit", label: "جذب به تیم", category: "تغییر تیم", description: "تغییر وابستگی تیمی یک بازیکن." },
    { id: "silence", label: "محدودیت صحبت", category: "کنترلی", description: "اعمال محدودیت صحبت در یک مرحله." },
    { id: "reveal", label: "افشای هویت", category: "اطلاعاتی", description: "نمایش عمومی یا خصوصی اطلاعات نقش." },
    { id: "passive", label: "اثر منفعل", category: "منفعل", description: "اثری که بدون انتخاب هدف فعال می‌شود." },
    { id: "event_triggered", label: "وابسته به رویداد", category: "رویدادی", description: "فعال‌شدن در پاسخ به یک رویداد بازی." },
    { id: "target_selection", label: "انتخاب هدف", category: "انتخاب", description: "انتخاب یک یا چند هدف مجاز." }
  ]);

  const TEAMS = Object.freeze([
    { id: "town", label: "شهروندان" },
    { id: "mafia", label: "مافیا" },
    { id: "independent", label: "مستقل" }
  ]);
  const abilityIds = new Set(ABILITY_REGISTRY.map(item => item.id));
  const teamIds = new Set(TEAMS.map(item => item.id));

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function createId() {
    return "custom_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
  }

  function readStore() {
    try {
      const raw = root.localStorage.getItem(STORE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.schemaVersion !== 1 || !Array.isArray(parsed.items)) return [];
      return parsed.items.filter(item => item && typeof item.id === "string");
    } catch (_) {
      return [];
    }
  }

  function writeStore(items) {
    root.localStorage.setItem(STORE_KEY, JSON.stringify({ schemaVersion: 1, items }));
  }

  function validateImage(blob) {
    if (!blob || typeof blob.size !== "number" || typeof blob.type !== "string") {
      return { ok: false, error: "فایل تصویر معتبر نیست." };
    }
    if (!IMAGE_TYPES.includes(blob.type.toLowerCase())) {
      return { ok: false, error: "فقط تصویر PNG، JPG یا WebP پذیرفته می‌شود." };
    }
    if (blob.size <= 0 || blob.size > MAX_IMAGE_BYTES) {
      return { ok: false, error: "حجم تصویر باید حداکثر ۵ مگابایت باشد." };
    }
    return { ok: true };
  }

  function validate(role) {
    if (!role || typeof role !== "object") return { ok: false, error: "اطلاعات شخصیت معتبر نیست." };
    if (typeof role.id !== "string" || !/^custom_[a-z0-9_-]{4,80}$/.test(role.id)) {
      return { ok: false, error: "شناسهٔ شخصیت معتبر نیست." };
    }
    if (typeof role.name !== "string" || role.name.trim().length < 2 || role.name.trim().length > 40) {
      return { ok: false, error: "نام شخصیت باید بین ۲ تا ۴۰ نویسه باشد." };
    }
    if (role.englishName != null && (typeof role.englishName !== "string" || role.englishName.length > 50)) {
      return { ok: false, error: "نام انگلیسی حداکثر ۵۰ نویسه است." };
    }
    if (!teamIds.has(role.team)) return { ok: false, error: "تیم شخصیت را از فهرست مجاز انتخاب کن." };
    if (typeof role.description !== "string" || role.description.trim().length < 3 || role.description.length > 700) {
      return { ok: false, error: "توضیحات کامل باید بین ۳ تا ۷۰۰ نویسه باشد." };
    }
    if (typeof role.winCondition !== "string" || role.winCondition.trim().length < 3 || role.winCondition.length > 300) {
      return { ok: false, error: "شرایط پیروزی را مشخص کن." };
    }
    if (role.shortDescription != null && (typeof role.shortDescription !== "string" || role.shortDescription.length > 140)) {
      return { ok: false, error: "توضیح کوتاه حداکثر ۱۴۰ نویسه است." };
    }
    if (!Number.isInteger(role.nightOrder) || role.nightOrder < 0 || role.nightOrder > 99) {
      return { ok: false, error: "ترتیب شب باید عددی بین ۰ تا ۹۹ باشد." };
    }
    if (!Array.isArray(role.abilities) || role.abilities.length > ABILITY_REGISTRY.length) {
      return { ok: false, error: "فهرست توانایی‌ها معتبر نیست." };
    }
    const seen = new Set();
    for (const ability of role.abilities) {
      if (!ability || !abilityIds.has(ability.id) || seen.has(ability.id)) {
        return { ok: false, error: "یکی از توانایی‌ها ناشناخته یا تکراری است." };
      }
      seen.add(ability.id);
      if (!Number.isInteger(ability.uses) || ability.uses < 0 || ability.uses > 99) {
        return { ok: false, error: "تعداد استفاده باید بین صفر تا ۹۹ باشد." };
      }
      if (ability.execution !== "manual") {
        return { ok: false, error: "توانایی‌های سفارشی در این نسخه فقط با مدیریت دستی ثبت می‌شوند." };
      }
    }
    const textFields = [
      ["activationCondition", 300], ["targetRule", 300],
      ["limitations", 300], ["effectDuration", 120]
    ];
    for (const entry of textFields) {
      const value = role[entry[0]];
      if (value != null && (typeof value !== "string" || value.length > entry[1])) {
        return { ok: false, error: "یکی از توضیحات تکمیلی بیش از حد مجاز طولانی است." };
      }
    }
    if (role.active != null && typeof role.active !== "boolean") {
      return { ok: false, error: "وضعیت فعال‌بودن شخصیت معتبر نیست." };
    }
    return { ok: true };
  }

  function normalize(role, previous) {
    const source = role || {};
    const old = previous || {};
    const abilities = Array.isArray(source.abilities) ? source.abilities.map(item => ({
      id: item.id,
      uses: Number(item.uses) || 0,
      execution: "manual"
    })) : [];
    return {
      schemaVersion: 1,
      id: String(source.id || old.id || createId()),
      name: String(source.name || "").trim(),
      englishName: String(source.englishName || "").trim(),
      team: String(source.team || "town"),
      shortDescription: String(source.shortDescription || source.description || "").trim(),
      description: String(source.description || "").trim(),
      winCondition: String(source.winCondition || "").trim(),
      activationCondition: String(source.activationCondition || "").trim(),
      targetRule: String(source.targetRule || "").trim(),
      limitations: String(source.limitations || "").trim(),
      effectDuration: String(source.effectDuration || "").trim(),
      nightOrder: Number.isInteger(Number(source.nightOrder)) ? Number(source.nightOrder) : 50,
      abilities,
      active: source.active !== false,
      hasImage: old.hasImage === true,
      createdAt: old.createdAt || Number(source.createdAt) || Date.now(),
      updatedAt: Date.now()
    };
  }

  function openDb() {
    if (!root.indexedDB) {
      if (typeof window === "undefined") return Promise.resolve(null);
      return Promise.reject(new Error("ذخیره‌سازی تصویر در این مرورگر در دسترس نیست."));
    }
    if (!dbPromise) {
      dbPromise = new Promise((resolve, reject) => {
        const request = root.indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains(IMAGE_STORE)) db.createObjectStore(IMAGE_STORE);
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error("بازکردن پایگاه تصویر ناموفق بود."));
      });
    }
    return dbPromise;
  }

  async function putImage(id, blob) {
    const db = await openDb();
    if (!db) {
      memoryImages.set(id, blob);
      return;
    }
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IMAGE_STORE, "readwrite");
      tx.objectStore(IMAGE_STORE).put(blob, id);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error || new Error("ذخیرهٔ تصویر ناموفق بود."));
      tx.onabort = () => reject(tx.error || new Error("ذخیرهٔ تصویر لغو شد."));
    });
  }

  async function getImage(id) {
    const db = await openDb();
    if (!db) return memoryImages.get(id) || null;
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IMAGE_STORE, "readonly");
      const request = tx.objectStore(IMAGE_STORE).get(id);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error || new Error("خواندن تصویر ناموفق بود."));
    });
  }

  async function deleteImage(id) {
    const db = await openDb();
    if (!db) {
      memoryImages.delete(id);
      return;
    }
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IMAGE_STORE, "readwrite");
      tx.objectStore(IMAGE_STORE).delete(id);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error || new Error("حذف تصویر ناموفق بود."));
    });
  }

  function list() {
    return readStore().map(clone).sort((a, b) => Number(b.updatedAt || 0) - Number(a.updatedAt || 0));
  }

  function get(id) {
    const role = readStore().find(item => item.id === id);
    return role ? clone(role) : null;
  }

  async function save(role, imageBlob, options) {
    const previous = readStore().find(item => item.id === role.id) || null;
    const normalized = normalize(role, previous);
    const validation = validate(normalized);
    if (!validation.ok) return validation;

    const config = options || {};
    try {
      if (imageBlob) {
        const imageValidation = validateImage(imageBlob);
        if (!imageValidation.ok) return imageValidation;
        await putImage(normalized.id, imageBlob);
        normalized.hasImage = true;
      } else if (config.removeImage === true) {
        await deleteImage(normalized.id);
        normalized.hasImage = false;
      } else {
        normalized.hasImage = !!(previous && previous.hasImage);
      }

      const items = readStore();
      const index = items.findIndex(item => item.id === normalized.id);
      if (index >= 0) items[index] = normalized;
      else items.push(normalized);
      writeStore(items);
      return { ok: true, role: clone(normalized) };
    } catch (error) {
      return { ok: false, error: String(error && error.message ? error.message : error) };
    }
  }

  async function remove(id) {
    const items = readStore();
    const next = items.filter(item => item.id !== id);
    if (next.length === items.length) return { ok: false, error: "شخصیت پیدا نشد." };
    try {
      writeStore(next);
      await deleteImage(id);
      return { ok: true };
    } catch (error) {
      return { ok: false, error: String(error && error.message ? error.message : error) };
    }
  }

  const api = Object.freeze({
    STORE_KEY,
    MAX_IMAGE_BYTES,
    ABILITY_REGISTRY,
    TEAMS,
    createId,
    validate,
    validateImage,
    normalize,
    list,
    get,
    getImage,
    save,
    remove
  });
  root.MiniMafiaRoleLibrary = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
