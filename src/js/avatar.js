/* ============================================================
 * SeñaLandia — Renderizador de avatar chibi pixel art
 * Dibuja el avatar por capas (piel, ojos, pelo, ropa, accesorios)
 * sobre una cuadrícula de 24x30 unidades, y anima demostraciones
 * de señas moviendo las manos según location + motion.
 * ============================================================ */
(function () {
  const SKINS = ['#ffe3cc', '#f7cba3', '#e0a476', '#b97a4b', '#8a5530', '#5f3a1f'];
  const HAIR_COLORS = ['#ff9ecb', '#b28ae8', '#8eccf5', '#ffd98a', '#9c6b4a', '#4a4158', '#f2ecfa', '#9fe8c7', '#ff8a80'];
  const OUTFIT_COLORS = ['#8eccf5', '#ff9ecb', '#b28ae8', '#9fe8c7', '#ffd98a', '#ffb3a7'];

  function px(ctx, u, ox, oy, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(ox + x * u), Math.round(oy + y * u), Math.ceil(w * u), Math.ceil(h * u));
  }

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.max(0, Math.min(255, (n >> 16) + amt));
    const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
    const b = Math.max(0, Math.min(255, (n & 255) + amt));
    return `rgb(${r},${g},${b})`;
  }

  /* ---------- Piezas ---------- */
  function drawHairBack(c, cfg) {
    const { ctx, u, ox, oy } = c;
    const col = cfg.hairColor, dark = shade(col, -25);
    switch (cfg.hair) {
      case 'largo':
        px(ctx, u, ox, oy, 5, 6, 2, 14, col); px(ctx, u, ox, oy, 17, 6, 2, 14, col);
        px(ctx, u, ox, oy, 5, 18, 2, 2, dark); px(ctx, u, ox, oy, 17, 18, 2, 2, dark);
        break;
      case 'coletas':
        px(ctx, u, ox, oy, 3.5, 7, 2.5, 8, col); px(ctx, u, ox, oy, 18, 7, 2.5, 8, col);
        px(ctx, u, ox, oy, 3.5, 13, 2.5, 2, dark); px(ctx, u, ox, oy, 18, 13, 2.5, 2, dark);
        break;
      case 'espacial':
        // Moños lunares estilo magical girl: dos bolas arriba + colitas largas
        px(ctx, u, ox, oy, 5, 1.5, 3, 3, col); px(ctx, u, ox, oy, 16, 1.5, 3, 3, col);
        px(ctx, u, ox, oy, 5.5, 2, 1, 1, shade(col, 30)); px(ctx, u, ox, oy, 16.5, 2, 1, 1, shade(col, 30));
        px(ctx, u, ox, oy, 4.5, 5, 1.5, 15, col); px(ctx, u, ox, oy, 18, 5, 1.5, 15, col);
        break;
      case 'ondulado':
        px(ctx, u, ox, oy, 5, 7, 1.5, 7, col); px(ctx, u, ox, oy, 17.5, 7, 1.5, 7, col);
        px(ctx, u, ox, oy, 4.5, 11, 1.5, 2, col); px(ctx, u, ox, oy, 18, 11, 1.5, 2, col);
        break;
    }
  }

  function drawHead(c, cfg, expr) {
    const { ctx, u, ox, oy } = c;
    const skin = SKINS[cfg.skin] || SKINS[1];
    // Cabeza chibi grande y redondeada
    px(ctx, u, ox, oy, 7, 5, 10, 9, skin);
    px(ctx, u, ox, oy, 6, 6, 12, 7, skin);
    px(ctx, u, ox, oy, 8, 4.5, 8, 1, skin);
    px(ctx, u, ox, oy, 8, 13.5, 8, 1, skin);
    // Rubor
    px(ctx, u, ox, oy, 7, 10.5, 1.5, 1, '#ffb3c6');
    px(ctx, u, ox, oy, 15.5, 10.5, 1.5, 1, '#ffb3c6');
    drawEyes(c, cfg, expr);
    drawMouth(c, expr);
  }

  function drawEyes(c, cfg, expr) {
    const { ctx, u, ox, oy } = c;
    const dark = '#4a4158';
    if (expr === 'guino') {
      // Un ojo abierto, uno guiñado
      eyeBig(c, 8.5, cfg);
      px(ctx, u, ox, oy, 13.5, 9, 2.5, 0.7, dark);
      return;
    }
    if (expr === 'feliz-cerrado') {
      // Ojos felices ^ ^
      px(ctx, u, ox, oy, 8.5, 9, 1, 0.7, dark); px(ctx, u, ox, oy, 9.3, 8.4, 1, 0.7, dark); px(ctx, u, ox, oy, 10.1, 9, 1, 0.7, dark);
      px(ctx, u, ox, oy, 13.5, 9, 1, 0.7, dark); px(ctx, u, ox, oy, 14.3, 8.4, 1, 0.7, dark); px(ctx, u, ox, oy, 15.1, 9, 1, 0.7, dark);
      return;
    }
    switch (cfg.eyes) {
      case 'estrella':
        starEye(c, 9.5, 9.2); starEye(c, 14.5, 9.2);
        break;
      case 'felices':
        px(ctx, u, ox, oy, 8.5, 9, 1, 0.7, dark); px(ctx, u, ox, oy, 9.3, 8.4, 1, 0.7, dark); px(ctx, u, ox, oy, 10.1, 9, 1, 0.7, dark);
        px(ctx, u, ox, oy, 13.5, 9, 1, 0.7, dark); px(ctx, u, ox, oy, 14.3, 8.4, 1, 0.7, dark); px(ctx, u, ox, oy, 15.1, 9, 1, 0.7, dark);
        break;
      case 'gatuno':
        px(ctx, u, ox, oy, 8.7, 8, 1.4, 2.6, dark); px(ctx, u, ox, oy, 13.9, 8, 1.4, 2.6, dark);
        px(ctx, u, ox, oy, 9, 8.3, 0.6, 0.8, '#fff');
        px(ctx, u, ox, oy, 14.2, 8.3, 0.6, 0.8, '#fff');
        break;
      default: // grandes
        eyeBig(c, 8.5, cfg); eyeBig(c, 13.7, cfg);
    }
    if (expr === 'sorprendido') {
      px(ctx, u, ox, oy, 8.2, 7.3, 2.6, 0.5, dark);
      px(ctx, u, ox, oy, 13.4, 7.3, 2.6, 0.5, dark);
    }
  }

  function eyeBig(c, x, cfg) {
    const { ctx, u, ox, oy } = c;
    px(ctx, u, ox, oy, x, 8, 2, 2.6, '#4a4158');
    px(ctx, u, ox, oy, x + 0.4, 8.4, 0.8, 1, '#fff');
    px(ctx, u, ox, oy, x + 1.3, 9.6, 0.5, 0.5, '#c9b6e8');
  }

  function starEye(c, x, y) {
    const { ctx, u, ox, oy } = c;
    const col = '#ffd97a';
    px(ctx, u, ox, oy, x - 0.3, y - 1.1, 0.7, 2.6, col);
    px(ctx, u, ox, oy, x - 1.2, y - 0.3, 2.6, 0.7, col);
    px(ctx, u, ox, oy, x - 0.2, y - 0.2, 0.5, 0.5, '#4a4158');
  }

  function drawMouth(c, expr) {
    const { ctx, u, ox, oy } = c;
    const dark = '#c96a85';
    switch (expr) {
      case 'sorprendido': px(ctx, u, ox, oy, 11.3, 11.4, 1.4, 1.4, dark); break;
      case 'triste': px(ctx, u, ox, oy, 10.8, 12, 2.4, 0.6, dark); px(ctx, u, ox, oy, 10.4, 11.6, 0.6, 0.6, dark); px(ctx, u, ox, oy, 13, 11.6, 0.6, 0.6, dark); break;
      case 'neutral': px(ctx, u, ox, oy, 11, 11.8, 2, 0.6, dark); break;
      default: // feliz
        px(ctx, u, ox, oy, 10.6, 11.6, 0.7, 0.6, dark);
        px(ctx, u, ox, oy, 11.2, 12.1, 1.6, 0.6, dark);
        px(ctx, u, ox, oy, 12.7, 11.6, 0.7, 0.6, dark);
    }
  }

  function drawHairFront(c, cfg) {
    const { ctx, u, ox, oy } = c;
    const col = cfg.hairColor, light = shade(col, 25);
    // Flequillo base común
    px(ctx, u, ox, oy, 6, 4, 12, 2.5, col);
    px(ctx, u, ox, oy, 6, 6, 2, 2.5, col);
    px(ctx, u, ox, oy, 16, 6, 2, 2.5, col);
    px(ctx, u, ox, oy, 9, 6, 2, 1.4, col);
    px(ctx, u, ox, oy, 13, 6, 2, 1.4, col);
    px(ctx, u, ox, oy, 7, 4.3, 3, 0.8, light);
    switch (cfg.hair) {
      case 'clasico':
        px(ctx, u, ox, oy, 5.5, 6, 1.5, 4, col); px(ctx, u, ox, oy, 17, 6, 1.5, 4, col);
        break;
      case 'ondulado':
        px(ctx, u, ox, oy, 5.5, 6, 1.5, 5, col); px(ctx, u, ox, oy, 17, 6, 1.5, 5, col);
        px(ctx, u, ox, oy, 6, 10.5, 1, 1.2, col); px(ctx, u, ox, oy, 17, 10.5, 1, 1.2, col);
        break;
    }
  }

  function drawBody(c, cfg) {
    const { ctx, u, ox, oy } = c;
    const skin = SKINS[cfg.skin] || SKINS[1];
    const col = cfg.outfitColor || '#8eccf5';
    const dark = shade(col, -25), light = shade(col, 30);
    // Cuello y piernas
    px(ctx, u, ox, oy, 11, 14, 2, 1, skin);
    px(ctx, u, ox, oy, 9.5, 22, 2, 3.5, skin);
    px(ctx, u, ox, oy, 12.5, 22, 2, 3.5, skin);
    // Zapatos
    px(ctx, u, ox, oy, 9, 25, 2.7, 1.5, '#b28ae8');
    px(ctx, u, ox, oy, 12.3, 25, 2.7, 1.5, '#b28ae8');

    switch (cfg.outfit) {
      case 'vestido':
        px(ctx, u, ox, oy, 9, 15, 6, 3, col);
        px(ctx, u, ox, oy, 8, 18, 8, 4, col);
        px(ctx, u, ox, oy, 8, 21, 8, 1, light);
        px(ctx, u, ox, oy, 11.4, 16, 1.2, 1.2, light);
        break;
      case 'hoodie':
        px(ctx, u, ox, oy, 8.5, 15, 7, 7, col);
        px(ctx, u, ox, oy, 9.5, 14.4, 5, 1, dark); // capucha
        px(ctx, u, ox, oy, 10.5, 18.5, 3, 2, dark); // bolsillo
        px(ctx, u, ox, oy, 11.7, 15.5, 0.6, 3, light); // cordones
        break;
      case 'marinero':
        px(ctx, u, ox, oy, 8.5, 15, 7, 4.5, '#fdf6ff'); // blusa
        px(ctx, u, ox, oy, 8.5, 15, 7, 1.6, col);        // cuello marinero
        px(ctx, u, ox, oy, 10.8, 16.2, 2.4, 1.6, col);   // pico del cuello
        px(ctx, u, ox, oy, 11.2, 17.5, 1.6, 1.2, '#ff9ecb'); // moño
        px(ctx, u, ox, oy, 8, 19.5, 8, 2.5, col);        // falda
        px(ctx, u, ox, oy, 8, 21.2, 8, 0.8, dark);
        break;
      case 'magico':
        px(ctx, u, ox, oy, 9, 15, 6, 3.5, col);
        px(ctx, u, ox, oy, 7.5, 18.5, 9, 3.5, shade(col, 15));
        px(ctx, u, ox, oy, 7.5, 21, 9, 1, '#ffd97a');
        // Emblema de luna
        px(ctx, u, ox, oy, 11.2, 16, 1.6, 1.6, '#ffd97a');
        px(ctx, u, ox, oy, 11.8, 16.3, 1, 1, col);
        break;
      case 'estrella':
        px(ctx, u, ox, oy, 8.5, 15, 7, 7, col);
        px(ctx, u, ox, oy, 11.6, 16.2, 0.8, 2.6, '#ffd97a');
        px(ctx, u, ox, oy, 10.7, 17.1, 2.6, 0.8, '#ffd97a');
        break;
      case 'pijama':
        px(ctx, u, ox, oy, 8.5, 15, 7, 7, col);
        px(ctx, u, ox, oy, 9.5, 16, 1.4, 0.9, '#fff');
        px(ctx, u, ox, oy, 13, 17.5, 1.4, 0.9, '#fff');
        px(ctx, u, ox, oy, 10.8, 19.5, 1.4, 0.9, '#fff');
        break;
      default: // camiseta
        px(ctx, u, ox, oy, 8.5, 15, 7, 7, col);
        px(ctx, u, ox, oy, 8.5, 15, 7, 1, light);
    }
  }

  function drawAccessory(c, cfg) {
    const { ctx, u, ox, oy } = c;
    switch (cfg.accessory) {
      case 'mono':
        px(ctx, u, ox, oy, 14.5, 3, 1.6, 1.6, '#ff9ecb');
        px(ctx, u, ox, oy, 16.3, 3, 1.6, 1.6, '#ff9ecb');
        px(ctx, u, ox, oy, 15.9, 3.4, 0.7, 0.8, '#e86a9e');
        break;
      case 'gafas':
        px(ctx, u, ox, oy, 8, 8.2, 3, 2.4, 'rgba(120,90,160,0.25)');
        px(ctx, u, ox, oy, 13.2, 8.2, 3, 2.4, 'rgba(120,90,160,0.25)');
        px(ctx, u, ox, oy, 8, 8.2, 3, 0.5, '#7a5aa0'); px(ctx, u, ox, oy, 13.2, 8.2, 3, 0.5, '#7a5aa0');
        px(ctx, u, ox, oy, 11, 9, 2.2, 0.5, '#7a5aa0');
        break;
      case 'luna':
        px(ctx, u, ox, oy, 15.5, 4.3, 1.8, 1.8, '#ffd97a');
        px(ctx, u, ox, oy, 16.3, 4.6, 1.2, 1.2, cfgHair(cfg));
        break;
      case 'orejas':
        px(ctx, u, ox, oy, 7, 2.5, 2.4, 2.4, cfgHair(cfg));
        px(ctx, u, ox, oy, 14.6, 2.5, 2.4, 2.4, cfgHair(cfg));
        px(ctx, u, ox, oy, 7.7, 3.2, 1, 1.2, '#ffb3c6');
        px(ctx, u, ox, oy, 15.3, 3.2, 1, 1.2, '#ffb3c6');
        break;
      case 'audifonos':
        px(ctx, u, ox, oy, 6, 8, 1.6, 3, '#ff9ecb');
        px(ctx, u, ox, oy, 16.4, 8, 1.6, 3, '#ff9ecb');
        px(ctx, u, ox, oy, 7, 3.4, 10, 1, '#ff9ecb');
        break;
      case 'corona':
        px(ctx, u, ox, oy, 9, 2.6, 6, 1.6, '#ffd97a');
        px(ctx, u, ox, oy, 9, 1.6, 1.2, 1.2, '#ffd97a');
        px(ctx, u, ox, oy, 11.4, 1.2, 1.2, 1.6, '#ffd97a');
        px(ctx, u, ox, oy, 13.8, 1.6, 1.2, 1.2, '#ffd97a');
        px(ctx, u, ox, oy, 11.6, 3, 0.8, 0.8, '#ff8a80');
        break;
      case 'alas':
        px(ctx, u, ox, oy, 4.5, 15, 3.5, 5, 'rgba(230,215,255,0.9)');
        px(ctx, u, ox, oy, 16, 15, 3.5, 5, 'rgba(230,215,255,0.9)');
        px(ctx, u, ox, oy, 5.2, 16, 2, 3, 'rgba(200,175,245,0.9)');
        px(ctx, u, ox, oy, 16.8, 16, 2, 3, 'rgba(200,175,245,0.9)');
        break;
      case 'halo':
        px(ctx, u, ox, oy, 9, 1, 6, 0.9, '#ffd97a');
        px(ctx, u, ox, oy, 8.4, 1.3, 0.9, 0.6, '#ffd97a');
        px(ctx, u, ox, oy, 14.7, 1.3, 0.9, 0.6, '#ffd97a');
        break;
    }
  }

  function cfgHair(cfg) { return cfg.hairColor || '#b28ae8'; }

  /* ---------- Brazos y manos (para demos de señas) ---------- */
  const LOCATIONS = {
    head:    { x: 19.5, y: 5 },
    face:    { x: 17.5, y: 9.5 },
    chin:    { x: 15.5, y: 13 },
    chest:   { x: 15.5, y: 17 },
    neutral: { x: 19,   y: 16 }
  };

  function motionOffset(motion, t) {
    const s = Math.sin(t * Math.PI * 2), s2 = Math.sin(t * Math.PI * 4);
    switch (motion) {
      case 'wave':    return { dx: s2 * 1.6, dy: 0 };
      case 'circle':  return { dx: Math.cos(t * Math.PI * 2) * 1.3, dy: s * 1.3 };
      case 'tap':     return { dx: 0, dy: Math.abs(s2) * 1.6 - 0.8 };
      case 'updown':  return { dx: 0, dy: s * 1.9 };
      case 'side':    return { dx: s * 2.2, dy: 0 };
      case 'forward': return { dx: s * 0.4, dy: Math.abs(s) * -0.8, grow: Math.abs(s) * 0.35 };
      case 'shake':   return { dx: Math.sin(t * Math.PI * 8) * 0.9, dy: 0 };
      default:        return { dx: 0, dy: Math.sin(t * Math.PI * 2) * 0.25 }; // still: respiración sutil
    }
  }

  function drawArm(c, cfg, fromX, fromY, toX, toY) {
    const { ctx, u, ox, oy } = c;
    const skin = SKINS[cfg.skin] || SKINS[1];
    const steps = 5;
    for (let i = 0; i <= steps; i++) {
      const x = fromX + (toX - fromX) * (i / steps);
      const y = fromY + (toY - fromY) * (i / steps);
      px(ctx, u, ox, oy, x - 0.6, y - 0.6, 1.3, 1.3, skin);
    }
  }

  function drawHand(c, cfg, hx, hy, fingers, grow) {
    const { ctx, u, ox, oy } = c;
    const skin = SKINS[cfg.skin] || SKINS[1];
    const g = 1 + (grow || 0);
    // Palma
    px(ctx, u, ox, oy, hx - 1.1 * g, hy - 1.1 * g, 2.2 * g, 2.2 * g, skin);
    // Dedos extendidos (pulgar al lado, 4 dedos arriba)
    const f = fingers || [1, 1, 1, 1, 1];
    if (f[0]) px(ctx, u, ox, oy, hx - 1.9 * g, hy - 0.6 * g, 0.8 * g, 1 * g, skin);
    for (let i = 1; i <= 4; i++) {
      if (f[i]) px(ctx, u, ox, oy, hx - 1.1 * g + (i - 1) * 0.58 * g, hy - 2.1 * g, 0.5 * g, 1.1 * g, skin);
    }
  }

  /* ---------- API principal ---------- */

  // Dibuja el avatar completo dentro de un ctx en (ox,oy) con ancho size.
  function drawAvatarInto(ctx, ox, oy, size, cfg, opts) {
    opts = opts || {};
    const u = size / 24;
    const c = { ctx, u, ox, oy };
    const expr = opts.expression || cfg.expression || 'feliz';

    if (cfg.accessory === 'alas') drawAccessory(c, cfg);
    drawHairBack(c, cfg);
    drawBody(c, cfg);

    if (opts.sign) {
      // Modo demostración: manos animadas según la seña
      const sign = opts.sign, t = opts.t || 0;
      const base = LOCATIONS[sign.location] || LOCATIONS.neutral;
      const off = motionOffset(sign.motion, t);
      const rx = base.x + off.dx, ry = base.y + off.dy;
      drawArm(c, cfg, 15.5, 16, rx, ry + 1.5);
      drawHand(c, cfg, rx, ry, sign.fingers, off.grow);
      if (sign.hand === 'both') {
        const lx = 24 - base.x - off.dx, ly = base.y + off.dy;
        drawArm(c, cfg, 8.5, 16, lx, ly + 1.5);
        drawHand(c, cfg, lx, ly, sign.fingers, off.grow);
      } else {
        px(ctx, u, ox, oy, 7.3, 15.5, 1.4, 5, SKINS[cfg.skin] || SKINS[1]); // brazo izq. relajado
      }
    } else {
      // Pose normal: brazos abajo
      const skin = SKINS[cfg.skin] || SKINS[1];
      px(ctx, u, ox, oy, 7.3, 15.5, 1.4, 5, skin);
      px(ctx, u, ox, oy, 15.3, 15.5, 1.4, 5, skin);
    }

    drawHead(c, cfg, expr);
    drawHairFront(c, cfg);
    if (cfg.accessory !== 'alas') drawAccessory(c, cfg);
  }

  // Conveniencia: limpia el canvas y centra el avatar.
  function renderTo(canvas, cfg, opts) {
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const size = Math.min(canvas.width, canvas.height * 24 / 30);
    const ox = (canvas.width - size) / 2;
    const oy = (canvas.height - size * 30 / 24) / 2;
    drawAvatarInto(ctx, ox, oy, size, cfg, opts);
  }

  /* ---------- Mascotas ---------- */
  function drawPet(ctx, ox, oy, size, petId, t) {
    const u = size / 8;
    const bob = Math.sin((t || 0) * Math.PI * 2) * u * 0.3;
    const p = (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(ox + x * u, oy + y * u + bob, w * u, h * u); };
    if (petId === 'pet-gato') {
      p(1, 3, 6, 4, '#4a4158'); p(1, 2, 1.4, 1.4, '#4a4158'); p(5.6, 2, 1.4, 1.4, '#4a4158');
      p(2.2, 4, 0.8, 0.8, '#ffd97a'); p(5, 4, 0.8, 0.8, '#ffd97a');
      p(6.6, 4.5, 1.2, 0.7, '#4a4158');
      p(3.3, 1.2, 1.4, 1.4, '#ffd97a'); // luna en la frente
    } else if (petId === 'pet-conejo') {
      p(1.5, 3.5, 5, 3.5, '#fdf6ff'); p(2, 0.5, 1.2, 3.2, '#fdf6ff'); p(4.8, 0.5, 1.2, 3.2, '#fdf6ff');
      p(2.3, 1, 0.6, 2, '#ffb3c6'); p(5.1, 1, 0.6, 2, '#ffb3c6');
      p(2.6, 4.5, 0.7, 0.7, '#4a4158'); p(4.7, 4.5, 0.7, 0.7, '#4a4158');
      p(3.6, 5.3, 0.8, 0.6, '#ffb3c6');
    } else if (petId === 'pet-estrella') {
      p(3.3, 1, 1.4, 6, '#ffd97a'); p(1, 3.3, 6, 1.4, '#ffd97a');
      p(2, 2, 4, 4, '#ffd97a');
      p(2.9, 3.2, 0.7, 0.9, '#4a4158'); p(4.4, 3.2, 0.7, 0.9, '#4a4158');
      p(3.5, 4.4, 1, 0.5, '#c96a85');
    }
  }

  window.AvatarKit = {
    SKINS, HAIR_COLORS, OUTFIT_COLORS,
    drawAvatarInto, renderTo, drawPet
  };
})();
