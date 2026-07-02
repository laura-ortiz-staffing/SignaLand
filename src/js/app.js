/* ============================================================
 * SeñaLandia — Lógica principal de la app
 * Navegación, pantallas, gamificación y evaluaciones.
 * ============================================================ */
(function () {
  const S = window.GameState;
  const AK = window.AvatarKit;

  /* ================= Utilidades ================= */
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  function toast(msg) {
    const t = el('div', 'toast', msg);
    $('#toasts').appendChild(t);
    setTimeout(() => t.remove(), 3200);
  }

  function pack() {
    const st = S.get();
    return window.SIGN_PACKS[st.settings.pack] || window.SIGN_PACKS.lsc;
  }

  function allSigns() {
    const out = [];
    for (const lvl of pack().levels)
      for (const cat of lvl.categories)
        for (const s of cat.signs) out.push({ ...s, _cat: cat, _lvl: lvl });
    return out;
  }

  function learnedSigns() {
    const st = S.get();
    return allSigns().filter(s => st.signs[s.id] && st.signs[s.id].stars > 0);
  }

  function starsStr(n) {
    return '★'.repeat(n) + '<span class="dim">' + '★'.repeat(3 - n) + '</span>';
  }

  /* ================= Navegación ================= */
  let currentScreen = 'welcome';
  let demoAnimId = null;

  function goto(name) {
    if (currentScreen === 'practice') CameraCoach.stop();
    if (demoAnimId) { cancelAnimationFrame(demoAnimId); demoAnimId = null; }
    $$('.screen').forEach(s => s.classList.remove('active'));
    const screen = $('#screen-' + name);
    if (!screen) return;
    screen.classList.add('active');
    currentScreen = name;
    const enter = SCREEN_ENTER[name];
    if (enter) enter();
    updateHUD();
  }

  $$('[data-goto]').forEach(b => b.addEventListener('click', () => {
    const target = b.dataset.goto;
    if (target === 'daily') return startDailyChallenge();
    if (target === 'free-practice') return startFreePractice();
    goto(target);
  }));

  /* ================= HUD ================= */
  function updateHUD() {
    const st = S.get();
    const hud = $('#hud');
    if (!st.profile) { hud.classList.add('hidden'); return; }
    hud.classList.remove('hidden');
    $('#hud-name').textContent = st.profile.avatarName || st.profile.name;
    $('#hud-level').textContent = 'Nv. ' + st.level;
    $('#hud-coins').textContent = st.coins;
    $('#hud-streak').textContent = st.streak.count;
    const need = S.xpNeeded(st.level);
    $('#hud-xp-fill').style.width = Math.min(100, (st.xp / need) * 100) + '%';
    $('#hud-xp-text').textContent = `${st.xp} / ${need} XP`;
    AK.renderTo($('#hud-avatar'), st.avatar);
  }
  $('#hud-home-btn').addEventListener('click', () => goto('home'));
  $('#hud-avatar-btn').addEventListener('click', () => goto('profile-view'));

  /* ================= Celebraciones ================= */
  const modalQueue = [];
  function celebrate(icon, title, text) {
    modalQueue.push({ icon, title, text });
    if (modalQueue.length === 1) showNextModal();
  }
  function showNextModal() {
    const item = modalQueue[0];
    if (!item) return;
    $('#modal-icon').textContent = item.icon;
    $('#modal-title').textContent = item.title;
    $('#modal-text').innerHTML = item.text;
    const conf = $('#modal-confetti');
    conf.innerHTML = '';
    if (!S.get().settings.reduceMotion) {
      const colors = ['#ff9ecb', '#b28ae8', '#8eccf5', '#ffd97a', '#9fe8c7'];
      for (let i = 0; i < 24; i++) {
        const c = el('div', 'confetti');
        c.style.left = Math.random() * 100 + '%';
        c.style.background = colors[i % colors.length];
        c.style.animationDelay = Math.random() * 1.4 + 's';
        conf.appendChild(c);
      }
    }
    $('#modal').classList.remove('hidden');
  }
  let confirmResolve = null; // si está activo, el modal es una confirmación

  $('#modal-close').addEventListener('click', () => {
    if (confirmResolve) { finishConfirm(true); return; }
    modalQueue.shift();
    if (modalQueue.length) showNextModal();
    else $('#modal').classList.add('hidden');
  });
  $('#modal-cancel').addEventListener('click', () => finishConfirm(false));

  // Confirmación cute (reemplaza al confirm() nativo, que bloquea la ventana)
  function askConfirm(icon, title, text) {
    return new Promise(resolve => {
      confirmResolve = resolve;
      $('#modal-icon').textContent = icon;
      $('#modal-title').textContent = title;
      $('#modal-text').innerHTML = text;
      $('#modal-confetti').innerHTML = '';
      $('#modal-close').textContent = 'Sí, adelante';
      $('#modal-cancel').classList.remove('hidden');
      $('#modal').classList.remove('hidden');
    });
  }

  function finishConfirm(answer) {
    if (!confirmResolve) return;
    const resolve = confirmResolve;
    confirmResolve = null;
    $('#modal').classList.add('hidden');
    $('#modal-cancel').classList.add('hidden');
    $('#modal-close').textContent = '¡Genial! ✨';
    resolve(answer);
  }

  // Procesa eventos devueltos por GameState (levelups, items, insignias)
  function processEvents(events) {
    for (const ev of events || []) {
      if (ev.type === 'levelup') {
        celebrate('🌙', '¡Nivel ' + ev.level + '!', 'Subiste de nivel. ¡Tu aventura en SeñaLandia sigue creciendo! ✨');
      } else if (ev.type === 'item') {
        celebrate(ev.item.icon, '¡Nuevo desbloqueo!', `Desbloqueaste <b>${ev.item.name}</b> para tu avatar. Encuéntralo en el armario 👗`);
      } else if (ev.type === 'badge') {
        celebrate(ev.badge.icon, '¡Nueva insignia!', `<b>${ev.badge.name}</b>: ${ev.badge.desc}`);
      }
    }
    updateHUD();
  }

  /* ================= Fondo de estrellas ================= */
  (function stars() {
    const bg = $('#stars-bg');
    const glyphs = ['✦', '✧', '⋆', '🌙', '·'];
    for (let i = 0; i < 26; i++) {
      const s = el('span', 'star', glyphs[i % glyphs.length]);
      s.style.left = Math.random() * 100 + '%';
      s.style.top = Math.random() * 100 + '%';
      s.style.animationDelay = Math.random() * 3 + 's';
      s.style.fontSize = (8 + Math.random() * 10) + 'px';
      bg.appendChild(s);
    }
  })();

  /* ================= 1. Bienvenida ================= */
  function enterWelcome() {
    const st = S.get();
    AK.renderTo($('#welcome-avatar'), st.avatar, { expression: 'feliz' });
    $('#btn-continue').classList.toggle('hidden', !st.profile);
  }
  $('#btn-start').addEventListener('click', async () => {
    if (S.get().profile) {
      const ok = await askConfirm('🌸', '¿Nueva aventura?', 'Ya tienes una partida guardada. Si empiezas de cero, <b>se borrará tu progreso</b>.');
      if (!ok) return;
      S.reset();
      applySettings();
    }
    goto('profile');
  });
  $('#btn-continue').addEventListener('click', () => goto('home'));

  /* ================= 2. Perfil ================= */
  $('#btn-to-creator').addEventListener('click', () => {
    const name = $('#input-name').value.trim();
    const avatarName = $('#input-avatar-name').value.trim();
    if (!name) { toast('✏️ Escribe tu nombre primero'); return; }
    const st = S.get();
    st.profile = { name, avatarName: avatarName || name, createdAt: S.todayStr() };
    S.save();
    goto('creator');
  });

  /* ================= 3. Creador de avatar ================= */
  const CREATOR_GROUPS = [
    { key: 'skin', label: 'Tono de piel', type: 'swatch', values: AK.SKINS.map((c, i) => ({ v: i, c })) },
    { key: 'hair', label: 'Peinado', type: 'pill', slot: 'hair' },
    { key: 'hairColor', label: 'Color de cabello', type: 'swatch', values: AK.HAIR_COLORS.map(c => ({ v: c, c })) },
    { key: 'eyes', label: 'Ojos', type: 'pill', values: [{ v: 'grandes', n: '✨ Grandes' }, { v: 'estrella', n: '⭐ Estrella' }, { v: 'felices', n: '😊 Felices' }, { v: 'gatuno', n: '🐱 Gatunos' }] },
    { key: 'outfit', label: 'Ropa', type: 'pill', slot: 'outfit' },
    { key: 'outfitColor', label: 'Color de ropa', type: 'swatch', values: AK.OUTFIT_COLORS.map(c => ({ v: c, c })) },
    { key: 'accessory', label: 'Accesorio', type: 'pill', slot: 'accessory' },
    { key: 'expression', label: 'Expresión', type: 'pill', values: [{ v: 'feliz', n: '😊 Feliz' }, { v: 'neutral', n: '😌 Tranquila' }, { v: 'guino', n: '😉 Guiño' }, { v: 'sorprendido', n: '😮 Sorpresa' }] }
  ];

  function renderCreator() {
    const st = S.get();
    const box = $('#creator-options');
    box.innerHTML = '';
    $('#creator-title').textContent = '✧ ' + (st.profile ? st.profile.avatarName : 'Tu avatar') + ' ✧';

    for (const g of CREATOR_GROUPS) {
      const group = el('div', 'opt-group');
      group.appendChild(el('h4', '', g.label));
      const row = el('div', 'opt-row');

      let values = g.values;
      if (g.slot) {
        values = S.CATALOG.filter(i => i.slot === g.slot).map(i => ({
          v: i.id, n: i.icon + ' ' + i.name, locked: !S.isUnlocked(i)
        }));
      }

      for (const opt of values) {
        let btn;
        if (g.type === 'swatch') {
          btn = el('button', 'opt-swatch');
          btn.style.background = opt.c;
          btn.title = String(opt.v);
        } else {
          btn = el('button', 'opt-pill' + (opt.locked ? ' locked' : ''), opt.n);
        }
        if (String(st.avatar[g.key]) === String(opt.v)) btn.classList.add('selected');
        btn.addEventListener('click', () => {
          if (opt.locked) { toast('🔒 Se desbloquea jugando — ¡sigue aprendiendo!'); return; }
          st.avatar[g.key] = opt.v;
          S.save();
          renderCreator();
        });
        row.appendChild(btn);
      }
      group.appendChild(row);
      box.appendChild(group);
    }
    AK.renderTo($('#creator-canvas'), st.avatar);
  }

  $('#btn-randomize').addEventListener('click', () => {
    const st = S.get();
    const rnd = arr => arr[Math.floor(Math.random() * arr.length)];
    const unlockedIn = slot => S.CATALOG.filter(i => i.slot === slot && S.isUnlocked(i));
    st.avatar.skin = Math.floor(Math.random() * AK.SKINS.length);
    st.avatar.hair = rnd(unlockedIn('hair')).id;
    st.avatar.hairColor = rnd(AK.HAIR_COLORS);
    st.avatar.eyes = rnd(['grandes', 'estrella', 'felices', 'gatuno']);
    st.avatar.outfit = rnd(unlockedIn('outfit')).id;
    st.avatar.outfitColor = rnd(AK.OUTFIT_COLORS);
    st.avatar.accessory = rnd(unlockedIn('accessory')).id;
    S.save();
    renderCreator();
  });

  $('#btn-creator-done').addEventListener('click', () => {
    toast('💖 ¡Avatar listo!');
    goto('home');
  });

  /* ================= 4. Habitación ================= */
  let roomAnimId = null;
  function enterHome() {
    const st = S.get();
    const greetings = [
      `¡Hola, ${st.profile.name}! ¿Qué seña aprendemos hoy? ✨`,
      `¡${st.profile.avatarName} te espera para practicar! 🌙`,
      `Racha de ${st.streak.count} día(s)... ¡a mantenerla! 🔥`,
      '¡Cada seña que aprendes abre una puerta nueva! 💗'
    ];
    $('#room-greeting').textContent = greetings[Math.floor(Math.random() * greetings.length)];
    const daily = $('#tile-daily');
    daily.innerHTML = st.dailyDoneDate === S.todayStr()
      ? '<span class="tile-icon">✅</span>Reto diario'
      : '<span class="tile-icon">🌟</span>Reto diario';
    drawRoomLoop();
  }

  function drawRoomLoop() {
    if (roomAnimId) cancelAnimationFrame(roomAnimId);
    const canvas = $('#room-canvas');
    const ctx = canvas.getContext('2d');
    const st = S.get();
    const reduce = st.settings.reduceMotion;
    const start = performance.now();

    function frame(now) {
      if (currentScreen !== 'home') return;
      const t = reduce ? 0 : ((now - start) / 2400) % 1;
      drawRoom(ctx, canvas, st, t);
      roomAnimId = requestAnimationFrame(frame);
    }
    drawRoom(ctx, canvas, st, 0); // primer frame síncrono
    roomAnimId = requestAnimationFrame(frame);
  }

  function drawRoom(ctx, canvas, st, t) {
    const W = canvas.width, H = canvas.height;
    ctx.imageSmoothingEnabled = false;
    const bg = st.avatar.bg || 'fondo-cuarto';

    // Pared y piso
    if (bg === 'fondo-noche') {
      ctx.fillStyle = '#2a2450'; ctx.fillRect(0, 0, W, H * 0.72);
      ctx.fillStyle = '#3a3266'; ctx.fillRect(0, H * 0.72, W, H * 0.28);
    } else if (bg === 'fondo-escuela') {
      ctx.fillStyle = '#e6d7ff'; ctx.fillRect(0, 0, W, H * 0.72);
      ctx.fillStyle = '#c9b6e8'; ctx.fillRect(0, H * 0.72, W, H * 0.28);
    } else {
      ctx.fillStyle = '#ffd6e8'; ctx.fillRect(0, 0, W, H * 0.72);
      ctx.fillStyle = '#f5b8d0'; ctx.fillRect(0, H * 0.72, W, H * 0.28);
    }
    // Zócalo
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(0, H * 0.70, W, 6);

    // Ventana con luna
    ctx.fillStyle = bg === 'fondo-noche' ? '#151233' : '#a5d8f5';
    ctx.fillRect(W * 0.62, H * 0.12, W * 0.24, H * 0.34);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 6;
    ctx.strokeRect(W * 0.62, H * 0.12, W * 0.24, H * 0.34);
    ctx.beginPath();
    ctx.fillStyle = '#ffd97a';
    ctx.arc(W * 0.74, H * 0.24, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = bg === 'fondo-noche' ? '#151233' : '#a5d8f5';
    ctx.beginPath(); ctx.arc(W * 0.755, H * 0.23, 13, 0, Math.PI * 2); ctx.fill();

    // Estantería con libros pastel
    ctx.fillStyle = '#d8a47e';
    ctx.fillRect(W * 0.06, H * 0.18, W * 0.2, H * 0.4);
    const bookColors = ['#ff9ecb', '#b28ae8', '#8eccf5', '#9fe8c7', '#ffd97a'];
    for (let shelf = 0; shelf < 3; shelf++) {
      for (let b = 0; b < 5; b++) {
        ctx.fillStyle = bookColors[(shelf + b) % 5];
        ctx.fillRect(W * 0.075 + b * W * 0.033, H * (0.21 + shelf * 0.125), W * 0.026, H * 0.09);
      }
    }

    // Planta
    ctx.fillStyle = '#e8734a';
    ctx.fillRect(W * 0.9, H * 0.6, W * 0.05, H * 0.1);
    ctx.fillStyle = '#7cc98a';
    ctx.fillRect(W * 0.895, H * 0.5, W * 0.06, H * 0.11);
    ctx.fillRect(W * 0.91, H * 0.45, W * 0.03, H * 0.08);

    // Alfombra
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.ellipse(W * 0.42, H * 0.86, W * 0.2, H * 0.07, 0, 0, Math.PI * 2);
    ctx.fill();

    // Estrellitas flotantes
    ctx.fillStyle = '#ffd97a';
    for (let i = 0; i < 5; i++) {
      const sx = W * (0.15 + i * 0.17), sy = H * 0.08 + Math.sin(t * Math.PI * 2 + i) * 4;
      ctx.fillRect(sx, sy, 5, 5);
    }

    // Avatar (con respiración sutil)
    const bob = Math.sin(t * Math.PI * 2) * 2;
    const size = H * 0.52;
    AK.drawAvatarInto(ctx, W * 0.42 - size / 2, H * 0.30 + bob, size, st.avatar);

    // Mascota
    if (st.avatar.pet && st.avatar.pet !== 'pet-ninguna') {
      AK.drawPet(ctx, W * 0.58, H * 0.72, H * 0.16, st.avatar.pet, t);
    }
  }

  /* ================= 5. Lecciones ================= */
  function enterLessons() { renderCategoryMap(); }

  function renderCategoryMap() {
    const st = S.get();
    const box = $('#lessons-container');
    box.innerHTML = '';
    for (const lvl of pack().levels) {
      const locked = st.level < lvl.minLevel;
      const block = el('div', 'level-block');
      const head = el('div', 'level-header',
        `<span>${lvl.icon} ${lvl.name}</span>` +
        (locked ? `<span class="level-locked-note">🔒 Se abre en nivel ${lvl.minLevel}</span>` : ''));
      block.appendChild(head);
      const grid = el('div', 'cat-grid');
      for (const cat of lvl.categories) {
        const prog = S.categoryProgress(cat);
        const card = el('div', 'cat-card' + (locked ? ' locked' : ''), `
          <div class="cat-icon">${cat.icon}</div>
          <div class="cat-name">${cat.name}</div>
          <div class="cat-progress"><div class="cat-progress-fill" style="width:${(prog.done / prog.total) * 100}%"></div></div>
          <div class="cat-count">${prog.done}/${prog.total} señas</div>`);
        if (!locked) card.addEventListener('click', () => renderSignList(cat, lvl));
        grid.appendChild(card);
      }
      block.appendChild(grid);
      box.appendChild(block);
    }
  }

  function renderSignList(cat, lvl) {
    const st = S.get();
    const box = $('#lessons-container');
    box.innerHTML = '';
    const head = el('div', 'level-header', `<span>${cat.icon} ${cat.name}</span>`);
    const backBtn = el('button', 'btn btn-back', '← Categorías');
    backBtn.addEventListener('click', renderCategoryMap);
    box.appendChild(backBtn);
    box.appendChild(head);
    const list = el('div', 'sign-list');
    for (const sign of cat.signs) {
      const rec = st.signs[sign.id];
      const stars = rec ? rec.stars : 0;
      const card = el('div', 'sign-card',
        `<span>${sign.word}</span><span class="stars">${starsStr(stars)}</span>`);
      card.addEventListener('click', () => openLesson(sign, cat, lvl));
      list.appendChild(card);
    }
    box.appendChild(list);
  }

  /* ================= 6. Lección / demo ================= */
  let currentSign = null;
  let currentCat = null;

  function openLesson(sign, cat) {
    currentSign = sign;
    currentCat = cat;
    goto('lesson');
  }

  function enterLesson() {
    const st = S.get();
    const sign = currentSign;
    if (!sign) return goto('lessons');
    $('#lesson-title').textContent = sign.word;
    $('#lesson-meaning').textContent = '💡 ' + sign.meaning;
    $('#lesson-context').textContent = '📍 ' + sign.context;
    const rec = st.signs[sign.id];
    $('#lesson-stars').innerHTML = starsStr(rec ? rec.stars : 0);
    const steps = $('#lesson-steps');
    steps.innerHTML = '';
    sign.steps.forEach(s => steps.appendChild(el('li', '', s)));
    playDemo($('#demo-canvas'));
  }

  function playDemo(canvas) {
    if (demoAnimId) cancelAnimationFrame(demoAnimId);
    const st = S.get();
    const sign = currentSign;
    const skin = AK.SKINS[st.avatar.skin] || AK.SKINS[1];
    const start = performance.now();
    const reduce = st.settings.reduceMotion;
    function frame(now) {
      const t = reduce ? 0.25 : ((now - start) / 2400) % 1;
      SignDemo.render(canvas, sign, t, skin);
      demoAnimId = requestAnimationFrame(frame);
    }
    frame(performance.now()); // primer frame síncrono: el canvas nunca queda vacío
  }

  function signExpression(sign) {
    if (!sign.face) return 'feliz';
    if (sign.face.includes('triste')) return 'triste';
    if (sign.face.includes('sorpr') || sign.face.includes('ojos abiertos') || sign.face.includes('cejas')) return 'sorprendido';
    if (sign.face.includes('ceño') || sign.face.includes('duda')) return 'neutral';
    return 'feliz';
  }

  $('#btn-lesson-back').addEventListener('click', () => { goto('lessons'); if (currentCat) renderSignList(currentCat); });
  $('#btn-repeat-demo').addEventListener('click', () => playDemo($('#demo-canvas')));
  $('#btn-practice-cam').addEventListener('click', () => startPractice(false));
  $('#btn-practice-visual').addEventListener('click', () => startVisualPractice());
  $('#btn-lesson-eval').addEventListener('click', () => startPractice(true));

  /* ================= Práctica visual (sin cámara) ================= */
  function startVisualPractice() {
    const sign = currentSign;
    celebrate('👀', 'Modo visual', `Haz la seña <b>${sign.word}</b> siguiendo los pasos frente a un espejo (o como te sientas cómoda/o). Cuando la tengas, ¡celebra! Ganaste <b>+10 XP</b> por practicar. 💗`);
    const events = [];
    events.push(...S.recordSign(sign.id, Math.max(1, (S.get().signs[sign.id] || {}).stars || 1)));
    events.push(...S.addXP(10));
    events.push(...S.touchStreak());
    S.addCoins(2);
    processEvents(events);
  }

  /* ================= 7. Práctica con cámara ================= */
  let practiceIsEval = false;
  let camReady = false;
  let camDetection = false;

  function startPractice(isEval) {
    practiceIsEval = isEval;
    goto('practice');
  }

  async function enterPractice() {
    const sign = currentSign;
    if (!sign) return goto('home');
    const st = S.get();
    $('#practice-title').textContent = (practiceIsEval ? '⚔️ Evaluación: ' : '📷 Práctica: ') + sign.word;
    $('#practice-sign-name').textContent = practiceIsEval ? '¡Hazla de memoria!' : sign.word;
    $('#practice-feedback').textContent = '';
    $('#btn-cam-go').disabled = true;

    // En evaluación no se muestra la demo (memoria); en práctica sí
    const demoCanvas = $('#practice-demo-canvas');
    if (practiceIsEval) {
      const ctx = demoCanvas.getContext('2d');
      ctx.clearRect(0, 0, demoCanvas.width, demoCanvas.height);
      ctx.fillStyle = '#b28ae8';
      ctx.font = '60px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('?', demoCanvas.width / 2, demoCanvas.height / 2 + 20);
    } else {
      playPracticeDemo();
    }

    if (st.settings.noCamera) {
      $('#cam-message').textContent = 'Modo sin cámara activado. Usa «Practicar sin cámara» en la lección, o desactívalo en Ajustes. 💜';
      return;
    }

    $('#cam-message').textContent = 'Encendiendo cámara... 🎥';
    try {
      const res = await CameraCoach.start($('#cam-video'), $('#cam-overlay'));
      camReady = true;
      camDetection = res.detection;
      $('#cam-message').textContent = camDetection
        ? 'Cámara lista. Presiona «Empezar» y haz la seña ✨'
        : 'Cámara lista (sin detección: no hay internet para el modelo). Puedes practicar viéndote. 💗';
      $('#btn-cam-go').disabled = false;
    } catch (e) {
      camReady = false;
      $('#cam-message').textContent = 'No pude acceder a la cámara 😢 Revisa permisos, o usa el modo sin cámara en Ajustes.';
    }
  }

  function playPracticeDemo() {
    const canvas = $('#practice-demo-canvas');
    if (demoAnimId) cancelAnimationFrame(demoAnimId);
    const st = S.get();
    const sign = currentSign;
    const skin = AK.SKINS[st.avatar.skin] || AK.SKINS[1];
    const start = performance.now();
    function frame(now) {
      if (currentScreen !== 'practice') return;
      const t = st.settings.reduceMotion ? 0.25 : ((now - start) / 2400) % 1;
      SignDemo.render(canvas, sign, t, skin);
      demoAnimId = requestAnimationFrame(frame);
    }
    frame(performance.now());
  }

  $('#btn-practice-back').addEventListener('click', () => { CameraCoach.stop(); goto('lesson'); });
  $('#btn-cam-demo').addEventListener('click', () => {
    if (practiceIsEval) { toast('🙈 ¡En evaluación es de memoria! Tú puedes.'); return; }
    playPracticeDemo();
  });

  $('#btn-cam-go').addEventListener('click', async () => {
    if (!camReady) return;
    const sign = currentSign;
    const btn = $('#btn-cam-go');
    btn.disabled = true;

    // Cuenta regresiva 3..2..1
    const cd = $('#cam-countdown');
    cd.classList.remove('hidden');
    for (const n of ['3', '2', '1', '✧']) {
      cd.textContent = n;
      await new Promise(r => setTimeout(r, 700));
    }
    cd.classList.add('hidden');
    $('#cam-message').textContent = '¡Haz la seña ahora! 🖐️';

    let result;
    if (camDetection) {
      result = await CameraCoach.evaluateSign(sign, 4, secs => {
        $('#cam-message').textContent = `¡Haz la seña! ⏱️ ${secs}s`;
      });
    } else {
      // Sin modelo de detección: práctica en espejo con calificación simbólica
      await new Promise(r => setTimeout(r, 4000));
      result = {
        score: 70, stars: 2, detected: false,
        breakdown: null,
        tips: ['Modo espejo: sin internet no puedo calificar la forma de tu mano, ¡pero practicar frente a la cámara ya cuenta! 💗']
      };
    }

    btn.disabled = false;
    finishPractice(result);
  });

  function finishPractice(result) {
    CameraCoach.stop();
    const st = S.get();
    const sign = currentSign;
    st.stats.camPractices++;
    st.stats.totalScoreSum += result.score;
    st.stats.totalScoreCount++;

    const xp = Math.max(5, Math.round(result.score / 5)) + (practiceIsEval ? 10 : 0);
    const coins = result.stars * 5 + (practiceIsEval ? 5 : 0);
    const events = [];
    if (result.stars > 0) events.push(...S.recordSign(sign.id, result.stars));
    if (practiceIsEval) {
      st.stats.evalsDone++;
      if (result.stars === 3) events.push(...S.grantBadge('evaluacion-perfecta'));
      checkCategoryComplete(events);
    }
    events.push(...S.addXP(xp));
    events.push(...S.touchStreak());
    S.addCoins(coins);
    S.save();

    showResults({
      score: result.score,
      stars: result.stars,
      message: resultMessage(result),
      rewards: [`✨ +${xp} XP`, `🪙 +${coins} monedas`],
      tips: result.tips || [],
      breakdown: result.breakdown,
      onRetry: () => startPractice(practiceIsEval),
      onContinue: () => goto('lesson')
    });
    processEvents(events);
  }

  function checkCategoryComplete(events) {
    if (!currentCat) return;
    const prog = S.categoryProgress(currentCat);
    if (prog.done >= prog.total) events.push(...S.grantBadge('categoria-completa'));
  }

  function resultMessage(result) {
    if (!result.detected) return '¡Practicaste frente a la cámara! 💗';
    if (result.score >= 85) return '¡Excelente seña! ✨';
    if (result.score >= 65) return '¡Muy bien! Solo ajusta un poco la posición de la mano.';
    if (result.score >= 45) return '¡Vas por buen camino! Intenta repetir el movimiento más despacio.';
    return '¡Casi lo logras! Mira otra vez la demostración. 🌙';
  }

  /* ================= 9. Resultados ================= */
  let resultsCtx = { onRetry: null, onContinue: null };

  function showResults(r) {
    resultsCtx = r;
    $('#results-stars').innerHTML = starsStr(r.stars);
    $('#results-score').textContent = r.score + '%';
    $('#results-message').textContent = r.message;
    const rew = $('#results-rewards');
    rew.innerHTML = '';
    (r.rewards || []).forEach((txt, i) => {
      const row = el('div', 'reward-row', txt);
      row.style.animationDelay = (i * 0.15) + 's';
      rew.appendChild(row);
    });
    const tips = $('#results-tips');
    tips.innerHTML = '';
    if (r.breakdown) {
      tips.appendChild(el('div', '', `🖐️ Forma: ${r.breakdown.forma}% · 📍 Presencia: ${r.breakdown.presencia}% · 🌀 Movimiento: ${r.breakdown.movimiento}% · 💫 Fluidez: ${r.breakdown.fluidez}%`));
    }
    (r.tips || []).forEach(t => tips.appendChild(el('div', '', '💡 ' + t)));
    goto('results');
  }

  $('#btn-results-retry').addEventListener('click', () => resultsCtx.onRetry && resultsCtx.onRetry());
  $('#btn-results-continue').addEventListener('click', () => resultsCtx.onContinue ? resultsCtx.onContinue() : goto('home'));

  /* ================= 8. Evaluaciones ================= */
  const EVALS = [
    { id: 'individual', icon: '🖐️', name: 'Seña individual', desc: 'Repite frente a la cámara una seña que ya aprendiste.', needs: 1 },
    { id: 'memoria', icon: '🧠', name: 'Por memoria', desc: 'Te damos la palabra... ¡haz la seña sin ver la demo!', needs: 1 },
    { id: 'comprension', icon: '👁️', name: 'Comprensión', desc: 'Tu avatar hace una seña y tú eliges el significado.', needs: 4 },
    { id: 'categoria', icon: '📦', name: 'Por categoría', desc: 'Completa una categoría entera en secuencia.', needs: 1 },
    { id: 'nivel', icon: '🌙', name: 'Evaluación de nivel', desc: 'La gran prueba: apruébala y desbloquea recompensas.', needs: 5 },
    { id: 'diario', icon: '🌟', name: 'Reto diario', desc: 'Pequeña prueba de hoy para mantener tu racha.', needs: 1 },
    { id: 'libre', icon: '🎈', name: 'Práctica libre', desc: 'Practica cualquier seña sin presión ni penalización.', needs: 1 }
  ];

  function enterEvals() {
    const learned = learnedSigns();
    const box = $('#evals-container');
    box.innerHTML = '';
    for (const ev of EVALS) {
      const locked = learned.length < ev.needs;
      const card = el('div', 'eval-card' + (locked ? ' locked' : ''), `
        <div class="eval-icon">${ev.icon}</div>
        <div class="eval-name">${ev.name}</div>
        <div class="eval-desc">${locked ? `🔒 Aprende ${ev.needs} seña(s) primero` : ev.desc}</div>`);
      if (!locked) card.addEventListener('click', () => startEval(ev.id));
      box.appendChild(card);
    }
  }

  function startEval(id) {
    const learned = learnedSigns();
    const rnd = arr => arr[Math.floor(Math.random() * arr.length)];
    switch (id) {
      case 'individual': {
        const sign = rnd(learned);
        currentSign = sign; currentCat = sign._cat;
        startPractice(false);
        break;
      }
      case 'memoria': {
        const sign = rnd(learned);
        currentSign = sign; currentCat = sign._cat;
        startPractice(true);
        break;
      }
      case 'comprension': return startComprehension();
      case 'categoria': return startCategoryEvalPicker();
      case 'nivel': return startLevelExam();
      case 'diario': return startDailyChallenge();
      case 'libre': return startFreePractice();
    }
  }

  /* ---- Quiz de comprensión (avatar hace la seña, elige significado) ---- */
  function startComprehension(opts) {
    opts = opts || {};
    const signsPool = opts.pool || learnedSigns();
    const rounds = opts.rounds || Math.min(5, signsPool.length);
    const distractors = allSigns();
    let round = 0, correct = 0;

    const box = $('#evals-container');

    function nextRound() {
      if (round >= rounds) {
        const score = Math.round((correct / rounds) * 100);
        const stars = score >= 85 ? 3 : score >= 65 ? 2 : score >= 45 ? 1 : 0;
        const xp = correct * 8, coins = stars * 6;
        const events = [...S.addXP(xp), ...S.touchStreak()];
        S.addCoins(coins);
        S.get().stats.evalsDone++;
        if (stars === 3) events.push(...S.grantBadge('evaluacion-perfecta'));
        S.save();
        if (opts.onDone) return opts.onDone(score, stars);
        showResults({
          score, stars,
          message: score >= 65 ? '¡Gran comprensión! 👁️✨' : '¡Sigue observando las señas, cada vez verás más! 🌙',
          rewards: [`✨ +${xp} XP`, `🪙 +${coins} monedas`],
          tips: [],
          onRetry: () => { goto('evals'); startComprehension(); },
          onContinue: () => goto('evals')
        });
        processEvents(events);
        return;
      }

      const sign = signsPool[Math.floor(Math.random() * signsPool.length)];
      const options = [sign];
      const pool = distractors.filter(s => s.id !== sign.id);
      while (options.length < 4 && pool.length) {
        const cand = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
        options.push(cand);
      }
      options.sort(() => Math.random() - 0.5);

      box.innerHTML = '';
      const card = el('div', 'card card-center');
      card.appendChild(el('h3', 'title-pixel-sm', `Ronda ${round + 1} / ${rounds}`));
      card.appendChild(el('p', '', '¿Qué seña es esta? 🤔'));
      const canvas = el('canvas');
      canvas.width = 300; canvas.height = 240;
      canvas.style.background = 'var(--sky-soft)';
      canvas.style.borderRadius = '14px';
      card.appendChild(canvas);

      const optBox = el('div', 'quiz-options');
      options.forEach(opt => {
        const b = el('button', 'quiz-opt', opt.word);
        b.addEventListener('click', () => {
          if (b.dataset.done) return;
          optBox.querySelectorAll('.quiz-opt').forEach(x => x.dataset.done = '1');
          if (opt.id === sign.id) {
            b.classList.add('correct');
            correct++;
            toast('💖 ¡Correcto!');
          } else {
            b.classList.add('wrong');
            optBox.querySelectorAll('.quiz-opt').forEach(x => {
              if (x.textContent === sign.word) x.classList.add('correct');
            });
          }
          setTimeout(() => { round++; nextRound(); }, 1000);
        });
        optBox.appendChild(b);
      });
      card.appendChild(optBox);
      box.appendChild(card);

      // Animar la seña en el canvas
      const st = S.get();
      const skin = AK.SKINS[st.avatar.skin] || AK.SKINS[1];
      const start = performance.now();
      function frame(now) {
        if (currentScreen !== 'evals' || !canvas.isConnected) return;
        const t = st.settings.reduceMotion ? 0.25 : ((now - start) / 2400) % 1;
        SignDemo.render(canvas, sign, t, skin);
        requestAnimationFrame(frame);
      }
      frame(performance.now());
    }

    goto('evals');
    nextRound();
  }

  /* ---- Evaluación por categoría ---- */
  function startCategoryEvalPicker() {
    const st = S.get();
    const box = $('#evals-container');
    box.innerHTML = '';
    box.appendChild(el('div', 'level-header', '<span>📦 Elige una categoría</span>'));
    const grid = el('div', 'cat-grid');
    for (const lvl of pack().levels) {
      if (st.level < lvl.minLevel) continue;
      for (const cat of lvl.categories) {
        const prog = S.categoryProgress(cat);
        if (prog.done === 0) continue;
        const card = el('div', 'cat-card', `
          <div class="cat-icon">${cat.icon}</div>
          <div class="cat-name">${cat.name}</div>
          <div class="cat-count">${prog.done}/${prog.total} aprendidas</div>`);
        card.addEventListener('click', () => {
          const learnedInCat = cat.signs.filter(s => st.signs[s.id] && st.signs[s.id].stars > 0)
            .map(s => ({ ...s, _cat: cat }));
          startComprehension({
            pool: learnedInCat,
            rounds: Math.min(6, Math.max(3, learnedInCat.length)),
            onDone: (score, stars) => {
              showResults({
                score, stars,
                message: `Categoría ${cat.name}: ${score >= 65 ? '¡dominada! 🏵️' : '¡sigue practicando! 🌱'}`,
                rewards: [`✨ +${score >= 65 ? 25 : 10} XP extra por categoría`],
                tips: [],
                onRetry: () => startCategoryEvalPicker(),
                onContinue: () => goto('evals')
              });
              processEvents(S.addXP(score >= 65 ? 25 : 10));
            }
          });
        });
        grid.appendChild(card);
      }
    }
    if (!grid.children.length) {
      box.appendChild(el('p', 'subtitle', 'Aprende señas primero para evaluar una categoría 💜'));
    }
    box.appendChild(grid);
  }

  /* ---- Evaluación de nivel ---- */
  function startLevelExam() {
    const st = S.get();
    const learned = learnedSigns();
    startComprehension({
      pool: learned,
      rounds: Math.min(8, learned.length),
      onDone: (score, stars) => {
        const passed = score >= 70;
        const events = [];
        if (passed) {
          events.push(...S.grantBadge('guardian-lunar'));
          events.push(...S.addXP(60));
          S.addCoins(30);
          if (!st.levelExamsPassed.includes(st.level)) st.levelExamsPassed.push(st.level);
          S.save();
        }
        showResults({
          score, stars,
          message: passed ? '¡Aprobaste la evaluación de nivel! 🌙👑' : 'Necesitas 70% para aprobar. ¡Tú puedes, guardiana/án! 💪',
          rewards: passed ? ['✨ +60 XP', '🪙 +30 monedas', '🏅 Insignia Guardián lunar'] : [],
          tips: passed ? [] : ['Repasa las categorías con menos estrellas y vuelve a intentarlo.'],
          onRetry: () => startLevelExam(),
          onContinue: () => goto('evals')
        });
        processEvents(events);
      }
    });
  }

  /* ---- Reto diario ---- */
  function startDailyChallenge() {
    const st = S.get();
    if (st.dailyDoneDate === S.todayStr()) {
      celebrate('✅', 'Reto de hoy completado', '¡Ya hiciste tu reto diario! Vuelve mañana para mantener tu racha 🔥');
      return;
    }
    const learned = learnedSigns();
    if (learned.length < 1) {
      celebrate('🌱', '¡Primero a aprender!', 'Completa tu primera lección y el reto diario se activará. 📚');
      goto('lessons');
      return;
    }
    goto('evals');
    startComprehension({
      pool: learned,
      rounds: Math.min(3, learned.length),
      onDone: (score, stars) => {
        st.dailyDoneDate = S.todayStr();
        const events = [...S.addXP(30), ...S.touchStreak()];
        S.addCoins(15);
        S.save();
        showResults({
          score, stars,
          message: `¡Reto diario completado! Racha: ${S.get().streak.count} día(s) 🔥`,
          rewards: ['✨ +30 XP', '🪙 +15 monedas', '🔥 Racha protegida'],
          tips: [],
          onRetry: null,
          onContinue: () => goto('home')
        });
        processEvents(events);
      }
    });
  }

  /* ---- Práctica libre ---- */
  function startFreePractice() {
    const learned = learnedSigns();
    if (!learned.length) {
      celebrate('🎈', 'Práctica libre', 'Aún no has aprendido señas. ¡Ve a Lecciones y empieza tu aventura! 📚');
      goto('lessons');
      return;
    }
    goto('evals');
    const box = $('#evals-container');
    box.innerHTML = '';
    box.appendChild(el('div', 'level-header', '<span>🎈 Elige una seña para practicar sin presión</span>'));
    const list = el('div', 'sign-list');
    for (const sign of learned) {
      const card = el('div', 'sign-card', `<span>${sign._cat.icon} ${sign.word}</span>`);
      card.addEventListener('click', () => {
        currentSign = sign; currentCat = sign._cat;
        goto('lesson');
      });
      list.appendChild(card);
    }
    box.appendChild(list);
  }

  /* ================= 10. Armario ================= */
  const WARDROBE_TABS = [
    { slot: 'outfit', name: '👕 Ropa' },
    { slot: 'hair', name: '💇 Peinados' },
    { slot: 'accessory', name: '🎀 Accesorios' },
    { slot: 'pet', name: '🐾 Mascotas' },
    { slot: 'frame', name: '🖼️ Marcos' },
    { slot: 'bg', name: '🏠 Fondos' }
  ];
  let wardrobeTab = 'outfit';

  function enterWardrobe() {
    const st = S.get();
    $('#wardrobe-coins').textContent = st.coins;
    const tabs = $('#wardrobe-tabs');
    tabs.innerHTML = '';
    for (const t of WARDROBE_TABS) {
      const b = el('button', 'opt-pill' + (wardrobeTab === t.slot ? ' selected' : ''), t.name);
      b.addEventListener('click', () => { wardrobeTab = t.slot; enterWardrobe(); });
      tabs.appendChild(b);
    }
    const grid = $('#wardrobe-grid');
    grid.innerHTML = '';
    const slotKey = { outfit: 'outfit', hair: 'hair', accessory: 'accessory', pet: 'pet', frame: 'frame', bg: 'bg' }[wardrobeTab];
    for (const item of S.CATALOG.filter(i => i.slot === wardrobeTab)) {
      const unlocked = S.isUnlocked(item);
      const equipped = st.avatar[slotKey] === item.id;
      let lockTxt = '';
      if (!unlocked) {
        if (item.unlock.type === 'level') lockTxt = `🔒 Nivel ${item.unlock.value}`;
        else if (item.unlock.type === 'coins') lockTxt = `🪙 ${item.unlock.value} monedas`;
        else if (item.unlock.type === 'badge') {
          const b = S.BADGES.find(x => x.id === item.unlock.value);
          lockTxt = `🏅 Insignia: ${b ? b.name : item.unlock.value}`;
        }
      }
      const card = el('div', 'ward-item' + (equipped ? ' equipped' : '') + (unlocked ? '' : ' locked'), `
        <div class="wi-icon">${item.icon}</div>
        <div class="wi-name">${item.name}</div>
        ${lockTxt ? `<div class="wi-lock">${lockTxt}</div>` : (equipped ? '<div class="wi-lock">✓ Puesto</div>' : '')}`);
      card.addEventListener('click', () => {
        if (unlocked) {
          st.avatar[slotKey] = item.id;
          S.save();
          enterWardrobe();
          toast('✨ ¡' + item.name + ' equipado!');
        } else if (item.unlock.type === 'coins') {
          if (S.buyItem(item.id)) {
            st.avatar[slotKey] = item.id;
            S.save();
            enterWardrobe();
            celebrate(item.icon, '¡Comprado!', `<b>${item.name}</b> ya es tuyo y tu avatar lo está estrenando 💖`);
          } else {
            toast(`🪙 Te faltan monedas (cuesta ${item.unlock.value})`);
          }
        } else {
          toast('🔒 ' + lockTxt + ' — ¡sigue jugando!');
        }
      });
      grid.appendChild(card);
    }
    AK.renderTo($('#wardrobe-canvas'), st.avatar);
  }

  /* ================= 11-12. Perfil y progreso ================= */
  function enterProfileView() {
    const st = S.get();
    const box = $('#profile-container');
    box.innerHTML = '';

    const left = el('div', 'card');
    left.style.textAlign = 'center';
    const frame = st.avatar.frame || 'marco-simple';
    const frameStyle = {
      'marco-flores': '4px solid #ff9ecb', 'marco-lunar': '4px solid #ffd97a',
      'marco-arcoiris': '4px solid transparent', 'marco-simple': '4px solid var(--border)'
    }[frame];
    const cv = el('canvas');
    cv.width = 180; cv.height = 225;
    cv.style.imageRendering = 'pixelated';
    cv.style.background = 'var(--sky-soft)';
    cv.style.borderRadius = '16px';
    cv.style.border = frameStyle;
    if (frame === 'marco-arcoiris') cv.style.borderImage = 'linear-gradient(45deg,#ff9ecb,#ffd97a,#9fe8c7,#8eccf5,#b28ae8) 1';
    left.appendChild(cv);
    left.appendChild(el('h3', 'title-pixel-sm', st.profile.avatarName));
    left.appendChild(el('p', 'subtitle', 'Jugadora/or: ' + st.profile.name));
    left.appendChild(el('p', '', `<span class="chip chip-level">Nv. ${st.level}</span> <span class="chip chip-streak">🔥 ${st.streak.count}</span>`));
    box.appendChild(left);
    AK.renderTo(cv, st.avatar);

    const right = el('div', 'card');
    right.appendChild(el('h4', 'title-pixel-sm', '📊 Estadísticas'));
    const stats = [
      ['Señas aprendidas', Object.keys(st.signs).length],
      ['Lecciones completadas', st.stats.lessonsDone],
      ['Evaluaciones hechas', st.stats.evalsDone],
      ['Prácticas con cámara', st.stats.camPractices],
      ['Precisión promedio', st.stats.totalScoreCount ? Math.round(st.stats.totalScoreSum / st.stats.totalScoreCount) + '%' : '—'],
      ['Insignias', st.badges.length + ' / ' + S.BADGES.length],
      ['Monedas', '🪙 ' + st.coins]
    ];
    stats.forEach(([k, v]) => right.appendChild(el('div', 'stat-row', `<span>${k}</span><b>${v}</b>`)));

    right.appendChild(el('h4', 'title-pixel-sm', '<br>🌸 Progreso por categoría'));
    for (const lvl of pack().levels) {
      for (const cat of lvl.categories) {
        const prog = S.categoryProgress(cat);
        const pct = Math.round((prog.done / prog.total) * 100);
        const row = el('div', 'progress-cat', `
          <div class="progress-cat-label"><span>${cat.icon} ${cat.name}</span><span>${prog.done}/${prog.total}</span></div>
          <div class="progress-bar-lg"><div style="width:${pct}%"></div></div>`);
        right.appendChild(row);
      }
    }
    box.appendChild(right);
  }

  /* ================= 13. Logros ================= */
  function enterAchievements() {
    const st = S.get();
    const box = $('#achievements-container');
    box.innerHTML = '';
    for (const b of S.BADGES) {
      const earned = st.badges.includes(b.id);
      box.appendChild(el('div', 'badge-card ' + (earned ? 'earned' : 'locked'), `
        <div class="badge-icon">${b.icon}</div>
        <div class="badge-name">${b.name}</div>
        <div class="badge-desc">${b.desc}</div>`));
    }
  }

  /* ================= 14-15. Ajustes ================= */
  function enterSettings() {
    const st = S.get();
    const box = $('#settings-container');
    box.innerHTML = '';

    function toggleRow(label, sub, value, onChange) {
      const row = el('div', 'setting-row', `<div><div class="setting-label">${label}</div><div class="setting-sub">${sub}</div></div>`);
      const t = el('button', 'toggle' + (value ? ' on' : ''));
      t.setAttribute('aria-label', label);
      t.addEventListener('click', () => { onChange(!value); enterSettings(); });
      row.appendChild(t);
      box.appendChild(row);
    }

    toggleRow('Modo oscuro 🌙', 'Colores suaves para la noche.', st.settings.theme === 'dark', v => {
      st.settings.theme = v ? 'dark' : 'light';
      S.save(); applySettings();
    });
    toggleRow('Reducir animaciones ✋', 'Menos movimiento en toda la app.', st.settings.reduceMotion, v => {
      st.settings.reduceMotion = v; S.save(); applySettings();
    });
    toggleRow('Modo sin cámara 👀', 'Practica de forma visual, sin usar la cámara.', st.settings.noCamera, v => {
      st.settings.noCamera = v; S.save();
    });

    // Selector de paquete de idioma (¡open source!)
    const packRow = el('div', 'setting-row', `<div><div class="setting-label">Lengua de señas 🌎</div><div class="setting-sub">SeñaLandia es open source: cualquiera puede añadir su lengua de señas.</div></div>`);
    const sel = el('select', 'select-cute');
    for (const [id, p] of Object.entries(window.SIGN_PACKS)) {
      const o = el('option', '', `${p.flag} ${p.name}`);
      o.value = id;
      if (st.settings.pack === id) o.selected = true;
      sel.appendChild(o);
    }
    sel.addEventListener('change', () => {
      st.settings.pack = sel.value;
      S.save();
      toast('🌎 Paquete cambiado: ' + window.SIGN_PACKS[sel.value].name);
    });
    packRow.appendChild(sel);
    box.appendChild(packRow);

    const disc = pack().disclaimer;
    if (disc) box.appendChild(el('p', 'tiny-note', '⚠️ ' + disc));

    // Editar nombres del perfil
    const nameBox = el('div', 'setting-row');
    nameBox.style.flexWrap = 'wrap';
    nameBox.appendChild(el('div', '', `<div class="setting-label">Tu perfil ✏️</div><div class="setting-sub">Cambia tu nombre o el de tu avatar cuando quieras.</div>`));
    const nameInputs = el('div', '');
    nameInputs.style.cssText = 'display:flex; flex-direction:column; gap:8px; flex:1; min-width:200px;';
    const inName = el('input', 'input-cute');
    inName.value = st.profile ? st.profile.name : '';
    inName.placeholder = 'Tu nombre';
    inName.maxLength = 20;
    const inAvatar = el('input', 'input-cute');
    inAvatar.value = st.profile ? st.profile.avatarName : '';
    inAvatar.placeholder = 'Nombre de tu avatar';
    inAvatar.maxLength = 20;
    const saveNames = el('button', 'btn btn-ghost', '💾 Guardar nombres');
    saveNames.addEventListener('click', () => {
      const n = inName.value.trim(), a = inAvatar.value.trim();
      if (!n) { toast('✏️ Tu nombre no puede quedar vacío'); return; }
      st.profile.name = n;
      st.profile.avatarName = a || n;
      S.save();
      updateHUD();
      toast('💖 Nombres actualizados');
    });
    nameInputs.appendChild(inName);
    nameInputs.appendChild(inAvatar);
    nameInputs.appendChild(saveNames);
    nameBox.appendChild(nameInputs);
    box.appendChild(nameBox);

    // Editar avatar y reinicio
    const editRow = el('div', 'setting-row', `<div><div class="setting-label">Editar avatar 🎨</div><div class="setting-sub">Vuelve al creador de personaje.</div></div>`);
    const editBtn = el('button', 'btn btn-ghost', 'Abrir');
    editBtn.addEventListener('click', () => goto('creator'));
    editRow.appendChild(editBtn);
    box.appendChild(editRow);

    const resetRow = el('div', 'setting-row', `<div><div class="setting-label">Reiniciar aventura 🗑️</div><div class="setting-sub">Borra todo el progreso. ¡Cuidado!</div></div>`);
    const resetBtn = el('button', 'btn btn-ghost', 'Reiniciar');
    resetBtn.addEventListener('click', async () => {
      const ok = await askConfirm('🗑️', '¿Reiniciar todo?', 'Se borrará <b>todo</b> tu progreso, avatar y desbloqueos. Esta acción no se puede deshacer.');
      if (ok) { S.reset(); applySettings(); goto('welcome'); }
    });
    resetRow.appendChild(resetBtn);
    box.appendChild(resetRow);
  }

  function applySettings() {
    const st = S.get();
    document.body.dataset.theme = st.settings.theme;
    document.body.classList.toggle('reduce-motion', st.settings.reduceMotion);
  }

  /* ================= Registro de pantallas ================= */
  const SCREEN_ENTER = {
    welcome: enterWelcome,
    creator: renderCreator,
    home: enterHome,
    lessons: enterLessons,
    lesson: enterLesson,
    practice: enterPractice,
    evals: enterEvals,
    wardrobe: enterWardrobe,
    'profile-view': enterProfileView,
    achievements: enterAchievements,
    settings: enterSettings
  };

  /* ================= Arranque ================= */
  applySettings();
  const st = S.get();
  if (st.profile) {
    goto('home');
  } else {
    goto('welcome');
  }
})();
