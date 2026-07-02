/* ============================================================
 * SeñaLandia — Estado del juego, progresión y catálogo
 * ============================================================ */
(function () {
  const SAVE_KEY = 'senalandia-save-v1';

  /* ---------- Catálogo del armario ----------
   * unlock: {type:'start'} | {type:'level', value:n} | {type:'coins', value:n} | {type:'badge', value:id}
   */
  const CATALOG = [
    // Outfits
    { id: 'camiseta', slot: 'outfit', name: 'Camiseta básica', icon: '👕', unlock: { type: 'start' } },
    { id: 'vestido', slot: 'outfit', name: 'Vestido pastel', icon: '👗', unlock: { type: 'start' } },
    { id: 'hoodie', slot: 'outfit', name: 'Hoodie acogedor', icon: '🧥', unlock: { type: 'level', value: 2 } },
    { id: 'marinero', slot: 'outfit', name: 'Uniforme marinero', icon: '🎀', unlock: { type: 'level', value: 3 } },
    { id: 'magico', slot: 'outfit', name: 'Traje mágico lunar', icon: '🌙', unlock: { type: 'level', value: 6 } },
    { id: 'estrella', slot: 'outfit', name: 'Conjunto estelar', icon: '⭐', unlock: { type: 'coins', value: 120 } },
    { id: 'pijama', slot: 'outfit', name: 'Pijama de nubes', icon: '☁️', unlock: { type: 'coins', value: 80 } },
    // Peinados
    { id: 'clasico', slot: 'hair', name: 'Corte clásico', icon: '💇', unlock: { type: 'start' } },
    { id: 'largo', slot: 'hair', name: 'Cabello largo', icon: '👩', unlock: { type: 'start' } },
    { id: 'coletas', slot: 'hair', name: 'Coletas dobles', icon: '🎀', unlock: { type: 'start' } },
    { id: 'ondulado', slot: 'hair', name: 'Bob ondulado', icon: '🌊', unlock: { type: 'level', value: 2 } },
    { id: 'espacial', slot: 'hair', name: 'Moños lunares', icon: '🌙', unlock: { type: 'level', value: 5 } },
    // Accesorios
    { id: 'ninguno', slot: 'accessory', name: 'Sin accesorio', icon: '➖', unlock: { type: 'start' } },
    { id: 'mono', slot: 'accessory', name: 'Moño rosa', icon: '🎀', unlock: { type: 'start' } },
    { id: 'gafas', slot: 'accessory', name: 'Gafas redondas', icon: '👓', unlock: { type: 'start' } },
    { id: 'luna', slot: 'accessory', name: 'Prendedor de luna', icon: '🌙', unlock: { type: 'level', value: 3 } },
    { id: 'orejas', slot: 'accessory', name: 'Orejas de gato', icon: '🐱', unlock: { type: 'coins', value: 60 } },
    { id: 'audifonos', slot: 'accessory', name: 'Audífonos pastel', icon: '🎧', unlock: { type: 'level', value: 4 } },
    { id: 'corona', slot: 'accessory', name: 'Corona real', icon: '👑', unlock: { type: 'level', value: 9 } },
    { id: 'alas', slot: 'accessory', name: 'Alas de hada', icon: '🧚', unlock: { type: 'level', value: 7 } },
    { id: 'halo', slot: 'accessory', name: 'Halo estelar', icon: '😇', unlock: { type: 'badge', value: 'evaluacion-perfecta' } },
    // Mascotas
    { id: 'pet-ninguna', slot: 'pet', name: 'Sin mascota', icon: '➖', unlock: { type: 'start' } },
    { id: 'pet-gato', slot: 'pet', name: 'Gatito Luna', icon: '🐈‍⬛', unlock: { type: 'level', value: 4 } },
    { id: 'pet-conejo', slot: 'pet', name: 'Conejo Mochi', icon: '🐰', unlock: { type: 'coins', value: 100 } },
    { id: 'pet-estrella', slot: 'pet', name: 'Estrellita', icon: '⭐', unlock: { type: 'badge', value: 'racha-7' } },
    // Marcos de perfil
    { id: 'marco-simple', slot: 'frame', name: 'Marco simple', icon: '⬜', unlock: { type: 'start' } },
    { id: 'marco-flores', slot: 'frame', name: 'Marco floral', icon: '🌸', unlock: { type: 'level', value: 3 } },
    { id: 'marco-lunar', slot: 'frame', name: 'Marco lunar', icon: '🌙', unlock: { type: 'level', value: 6 } },
    { id: 'marco-arcoiris', slot: 'frame', name: 'Marco arcoíris', icon: '🌈', unlock: { type: 'badge', value: 'categoria-completa' } },
    // Fondos de la habitación
    { id: 'fondo-cuarto', slot: 'bg', name: 'Habitación rosa', icon: '🛏️', unlock: { type: 'start' } },
    { id: 'fondo-noche', slot: 'bg', name: 'Cielo nocturno', icon: '🌌', unlock: { type: 'level', value: 5 } },
    { id: 'fondo-escuela', slot: 'bg', name: 'Escuela mágica', icon: '🏫', unlock: { type: 'level', value: 8 } }
  ];

  /* ---------- Insignias ---------- */
  const BADGES = [
    { id: 'primera-sena', name: 'Primera seña', icon: '🌱', desc: 'Completaste tu primera lección.' },
    { id: 'diez-senas', name: 'Diez señas', icon: '🌿', desc: 'Aprendiste 10 señas.' },
    { id: 'categoria-completa', name: 'Categoría dominada', icon: '🏵️', desc: 'Completaste todas las señas de una categoría.' },
    { id: 'racha-3', name: 'Racha x3', icon: '🔥', desc: 'Practicaste 3 días seguidos.' },
    { id: 'racha-7', name: 'Racha x7', icon: '☄️', desc: 'Practicaste 7 días seguidos.' },
    { id: 'nivel-5', name: 'Nivel 5', icon: '🌙', desc: 'Alcanzaste el nivel 5.' },
    { id: 'nivel-10', name: 'Nivel 10', icon: '👑', desc: 'Alcanzaste el nivel 10.' },
    { id: 'evaluacion-perfecta', name: 'Perfección', icon: '💯', desc: 'Obtuviste 3 estrellas en una evaluación.' },
    { id: 'guardian-lunar', name: 'Guardián lunar', icon: '🌛', desc: 'Completaste una evaluación de nivel.' },
    { id: 'coleccionista', name: 'Coleccionista', icon: '🎁', desc: 'Desbloqueaste 10 artículos del armario.' }
  ];

  const DEFAULT_STATE = {
    version: 1,
    profile: null, // {name, avatarName}
    avatar: {
      skin: 1, hair: 'coletas', hairColor: '#b28ae8', eyes: 'grandes',
      outfit: 'marinero', outfitColor: '#8eccf5', accessory: 'mono',
      pet: 'pet-ninguna', frame: 'marco-simple', bg: 'fondo-cuarto', expression: 'feliz'
    },
    xp: 0,
    level: 1,
    coins: 30,
    streak: { count: 0, lastDate: null },
    signs: {},            // signId -> { stars: 0-3, practices: n }
    badges: [],
    unlocked: [],         // ids comprados/desbloqueados manualmente
    dailyDoneDate: null,
    levelExamsPassed: [],
    stats: { lessonsDone: 0, evalsDone: 0, camPractices: 0, totalScoreSum: 0, totalScoreCount: 0 },
    settings: { theme: 'light', reduceMotion: false, noCamera: false, pack: 'lsc' }
  };

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return Object.assign({}, structuredClone(DEFAULT_STATE), parsed, {
          avatar: Object.assign({}, DEFAULT_STATE.avatar, parsed.avatar || {}),
          settings: Object.assign({}, DEFAULT_STATE.settings, parsed.settings || {}),
          stats: Object.assign({}, DEFAULT_STATE.stats, parsed.stats || {})
        });
      }
    } catch (e) { /* guardado corrupto: empezar de cero */ }
    return structuredClone(DEFAULT_STATE);
  }

  function save() { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); }
  function reset() { state = structuredClone(DEFAULT_STATE); save(); }

  /* ---------- Niveles y XP ---------- */
  function xpNeeded(level) { return 80 + (level - 1) * 45; }

  // Devuelve lista de eventos: [{type:'levelup', level}, {type:'item', item}, {type:'badge', badge}]
  function addXP(amount) {
    const events = [];
    state.xp += amount;
    while (state.xp >= xpNeeded(state.level)) {
      state.xp -= xpNeeded(state.level);
      state.level++;
      events.push({ type: 'levelup', level: state.level });
      CATALOG.filter(i => i.unlock.type === 'level' && i.unlock.value === state.level)
        .forEach(i => events.push({ type: 'item', item: i }));
      if (state.level === 5) events.push(...grantBadge('nivel-5'));
      if (state.level === 10) events.push(...grantBadge('nivel-10'));
    }
    save();
    return events;
  }

  function addCoins(n) { state.coins += n; save(); }

  /* ---------- Racha diaria ---------- */
  function todayStr() { return new Date().toISOString().slice(0, 10); }

  function touchStreak() {
    const events = [];
    const today = todayStr();
    if (state.streak.lastDate === today) return events;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    state.streak.count = (state.streak.lastDate === yesterday) ? state.streak.count + 1 : 1;
    state.streak.lastDate = today;
    if (state.streak.count >= 3) events.push(...grantBadge('racha-3'));
    if (state.streak.count >= 7) events.push(...grantBadge('racha-7'));
    save();
    return events;
  }

  /* ---------- Insignias ---------- */
  function grantBadge(id) {
    if (state.badges.includes(id)) return [];
    const badge = BADGES.find(b => b.id === id);
    if (!badge) return [];
    state.badges.push(id);
    const events = [{ type: 'badge', badge }];
    CATALOG.filter(i => i.unlock.type === 'badge' && i.unlock.value === id)
      .forEach(i => events.push({ type: 'item', item: i }));
    const earnedItems = CATALOG.filter(i => i.unlock.type !== 'start' && isUnlocked(i));
    if (earnedItems.length >= 10) {
      if (!state.badges.includes('coleccionista')) {
        state.badges.push('coleccionista');
        events.push({ type: 'badge', badge: BADGES.find(b => b.id === 'coleccionista') });
      }
    }
    save();
    return events;
  }

  /* ---------- Armario ---------- */
  function isUnlocked(item) {
    if (item.unlock.type === 'start') return true;
    if (item.unlock.type === 'level') return state.level >= item.unlock.value;
    if (item.unlock.type === 'badge') return state.badges.includes(item.unlock.value);
    if (item.unlock.type === 'coins') return state.unlocked.includes(item.id);
    return false;
  }

  function unlockedItems() { return CATALOG.filter(isUnlocked); }

  function buyItem(itemId) {
    const item = CATALOG.find(i => i.id === itemId);
    if (!item || item.unlock.type !== 'coins' || state.unlocked.includes(itemId)) return false;
    if (state.coins < item.unlock.value) return false;
    state.coins -= item.unlock.value;
    state.unlocked.push(itemId);
    save();
    return true;
  }

  /* ---------- Progreso de señas ---------- */
  function recordSign(signId, stars) {
    const events = [];
    const prev = state.signs[signId] || { stars: 0, practices: 0 };
    const isNew = prev.practices === 0;
    state.signs[signId] = { stars: Math.max(prev.stars, stars), practices: prev.practices + 1 };
    if (isNew) {
      state.stats.lessonsDone++;
      if (Object.keys(state.signs).length === 1) events.push(...grantBadge('primera-sena'));
      if (Object.keys(state.signs).length >= 10) events.push(...grantBadge('diez-senas'));
    }
    save();
    return events;
  }

  function categoryProgress(category) {
    const done = category.signs.filter(s => state.signs[s.id] && state.signs[s.id].stars > 0).length;
    return { done, total: category.signs.length };
  }

  window.GameState = {
    get: () => state,
    save, reset,
    xpNeeded, addXP, addCoins, touchStreak,
    grantBadge, recordSign, categoryProgress,
    isUnlocked, unlockedItems, buyItem,
    CATALOG, BADGES, todayStr
  };
})();
