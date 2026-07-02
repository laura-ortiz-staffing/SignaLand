/* ============================================================
 * SeñaLandia — Avatar chibi estilo VTuber 2D (vectorial)
 * Formas suaves con curvas bézier, ojos anime con brillos y
 * contornos definidos. Mantiene la misma API de personalización:
 * skin, hair, hairColor, eyes, outfit, outfitColor, accessory,
 * pet, frame, bg, expression.
 * ============================================================ */
(function () {
  const SKINS = ['#ffe3cc', '#f7cba3', '#e0a476', '#b97a4b', '#8a5530', '#5f3a1f'];
  const HAIR_COLORS = ['#ff9ecb', '#b28ae8', '#8eccf5', '#ffd98a', '#9c6b4a', '#4a4158', '#f2ecfa', '#9fe8c7', '#ff8a80'];
  const OUTFIT_COLORS = ['#8eccf5', '#ff9ecb', '#b28ae8', '#9fe8c7', '#ffd98a', '#ffb3a7'];
  const INK = '#4a4158';

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.max(0, Math.min(255, (n >> 16) + amt));
    const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
    const b = Math.max(0, Math.min(255, (n & 255) + amt));
    return `rgb(${r},${g},${b})`;
  }

  function outline(ctx, w) {
    ctx.lineWidth = w;
    ctx.strokeStyle = 'rgba(74,65,88,0.55)';
    ctx.stroke();
  }

  /* ============ Avatar principal ============ */
  // Dibuja dentro de un rect (ox,oy,S ancho, 1.25S alto)
  function drawAvatarInto(ctx, ox, oy, S, cfg, opts) {
    opts = opts || {};
    const expr = opts.expression || cfg.expression || 'feliz';
    const skin = SKINS[cfg.skin] || SKINS[1];
    const hairC = cfg.hairColor || '#b28ae8';
    const outC = cfg.outfitColor || '#8eccf5';

    const H = S * 1.25;
    const cx = ox + S / 2;
    const R = S * 0.245;               // radio de cabeza
    const hy = oy + H * 0.30;          // centro de cabeza
    const bodyTop = hy + R * 1.02;
    const bodyBot = oy + H * 0.86;
    const legBot = oy + H * 0.985;

    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    if (cfg.accessory === 'alas') drawWings(ctx, cx, bodyTop + S * 0.1, S);
    drawHairBack(ctx, cfg.hair, hairC, cx, hy, R, bodyBot);
    drawBody(ctx, cfg.outfit, outC, skin, cx, bodyTop, bodyBot, legBot, S);
    drawHead(ctx, skin, cx, hy, R);
    drawFace(ctx, cfg.eyes, expr, cx, hy, R, hairC);
    drawHairFront(ctx, cfg.hair, hairC, cx, hy, R);
    drawAccessory(ctx, cfg.accessory, hairC, cx, hy, R, S);

    ctx.restore();
  }

  /* ---------- Cabeza y rostro ---------- */
  function drawHead(ctx, skin, cx, hy, R) {
    // Orejas
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(cx + s * R * 0.98, hy + R * 0.12, R * 0.16, 0, Math.PI * 2);
      ctx.fillStyle = skin;
      ctx.fill();
      outline(ctx, 2);
    }
    // Cara con mentón suave (chibi definido)
    ctx.beginPath();
    ctx.moveTo(cx - R, hy - R * 0.15);
    ctx.quadraticCurveTo(cx - R * 1.02, hy - R * 1.1, cx, hy - R * 1.08);
    ctx.quadraticCurveTo(cx + R * 1.02, hy - R * 1.1, cx + R, hy - R * 0.15);
    ctx.quadraticCurveTo(cx + R * 0.92, hy + R * 0.72, cx + R * 0.38, hy + R * 0.98);
    ctx.quadraticCurveTo(cx, hy + R * 1.12, cx - R * 0.38, hy + R * 0.98);
    ctx.quadraticCurveTo(cx - R * 0.92, hy + R * 0.72, cx - R, hy - R * 0.15);
    ctx.closePath();
    ctx.fillStyle = skin;
    ctx.fill();
    outline(ctx, 2.2);
  }

  function drawFace(ctx, eyeStyle, expr, cx, hy, R, hairC) {
    const eyeY = hy + R * 0.12;
    const eyeDX = R * 0.42;

    // Rubor suave
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(cx + s * R * 0.62, hy + R * 0.5, R * 0.16, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,158,203,0.4)';
      ctx.fill();
    }

    const closedLeft = expr === 'guino';
    const happyClosed = expr === 'feliz-cerrado' || eyeStyle === 'felices';

    for (const s of [-1, 1]) {
      const ex = cx + s * eyeDX;
      if (happyClosed || (closedLeft && s === 1)) {
        // Ojo feliz cerrado ^
        ctx.beginPath();
        ctx.moveTo(ex - R * 0.22, eyeY + R * 0.06);
        ctx.quadraticCurveTo(ex, eyeY - R * 0.22, ex + R * 0.22, eyeY + R * 0.06);
        ctx.lineWidth = 3;
        ctx.strokeStyle = INK;
        ctx.stroke();
        continue;
      }
      drawAnimeEye(ctx, ex, eyeY, R, eyeStyle, expr, hairC, s);
    }

    // Cejas
    if (expr === 'sorprendido' || expr === 'triste') {
      for (const s of [-1, 1]) {
        const ex = cx + s * eyeDX;
        ctx.beginPath();
        const lift = expr === 'sorprendido' ? -R * 0.5 : -R * 0.42;
        const tilt = expr === 'triste' ? s * R * 0.08 : 0;
        ctx.moveTo(ex - R * 0.2, eyeY + lift + tilt);
        ctx.quadraticCurveTo(ex, eyeY + lift - R * 0.08, ex + R * 0.2, eyeY + lift - tilt);
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = INK;
        ctx.stroke();
      }
    }

    // Boca
    const my = hy + R * 0.62;
    ctx.strokeStyle = '#c96a85';
    ctx.fillStyle = '#c96a85';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    if (expr === 'sorprendido') {
      ctx.arc(cx, my, R * 0.13, 0, Math.PI * 2);
      ctx.fill();
    } else if (expr === 'triste') {
      ctx.moveTo(cx - R * 0.18, my + R * 0.06);
      ctx.quadraticCurveTo(cx, my - R * 0.12, cx + R * 0.18, my + R * 0.06);
      ctx.stroke();
    } else if (expr === 'neutral') {
      ctx.moveTo(cx - R * 0.14, my);
      ctx.lineTo(cx + R * 0.14, my);
      ctx.stroke();
    } else { // feliz
      ctx.moveTo(cx - R * 0.2, my - R * 0.05);
      ctx.quadraticCurveTo(cx, my + R * 0.16, cx + R * 0.2, my - R * 0.05);
      ctx.stroke();
    }
  }

  function drawAnimeEye(ctx, ex, ey, R, style, expr, hairC, side) {
    const big = expr === 'sorprendido' ? 1.15 : 1;
    const w = R * 0.24 * big, h = R * 0.32 * big;

    if (style === 'gatuno') {
      // Ojo felino: almendra con pupila vertical
      ctx.beginPath();
      ctx.ellipse(ex, ey, w, h, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ffd97a';
      ctx.fill();
      outline(ctx, 2);
      ctx.beginPath();
      ctx.ellipse(ex, ey, w * 0.28, h * 0.85, 0, 0, Math.PI * 2);
      ctx.fillStyle = INK;
      ctx.fill();
    } else {
      // Iris grande con degradado (estilo anime)
      const grad = ctx.createLinearGradient(ex, ey - h, ex, ey + h);
      grad.addColorStop(0, INK);
      grad.addColorStop(0.45, style === 'estrella' ? '#8a6fd8' : '#6a5a8f');
      grad.addColorStop(1, style === 'estrella' ? '#c9b0ff' : '#9d8fc4');
      ctx.beginPath();
      ctx.ellipse(ex, ey, w, h, 0, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      // Pestaña superior
      ctx.beginPath();
      ctx.moveTo(ex - w * 1.15, ey - h * 0.35);
      ctx.quadraticCurveTo(ex, ey - h * 1.45, ex + w * 1.15, ey - h * 0.35);
      ctx.lineWidth = 3;
      ctx.strokeStyle = INK;
      ctx.stroke();
      if (style === 'estrella') {
        // Destello de estrella en el iris
        drawStar(ctx, ex, ey + h * 0.05, w * 0.55, '#ffd97a');
      }
    }
    // Brillos
    ctx.beginPath();
    ctx.arc(ex - w * 0.35, ey - h * 0.35, w * 0.32, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ex + w * 0.35, ey + h * 0.4, w * 0.16, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.fill();
  }

  function drawStar(ctx, x, y, r, col) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + i * Math.PI * 2 / 5;
      const a2 = a + Math.PI / 5;
      ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      ctx.lineTo(x + Math.cos(a2) * r * 0.45, y + Math.sin(a2) * r * 0.45);
    }
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
  }

  /* ---------- Cabello ---------- */
  function drawHairBack(ctx, style, col, cx, hy, R, bodyBot) {
    const dark = shade(col, -30);
    ctx.fillStyle = col;
    switch (style) {
      case 'largo':
        ctx.beginPath();
        ctx.moveTo(cx - R * 1.1, hy - R * 0.3);
        ctx.quadraticCurveTo(cx - R * 1.45, hy + R * 2.2, cx - R * 0.9, bodyBot);
        ctx.quadraticCurveTo(cx, bodyBot + R * 0.28, cx + R * 0.9, bodyBot);
        ctx.quadraticCurveTo(cx + R * 1.45, hy + R * 2.2, cx + R * 1.1, hy - R * 0.3);
        ctx.closePath();
        ctx.fill();
        outline(ctx, 2);
        break;
      case 'coletas':
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(cx + s * R * 1.05, hy - R * 0.2);
          ctx.quadraticCurveTo(cx + s * R * 1.9, hy + R * 0.8, cx + s * R * 1.35, hy + R * 2.4);
          ctx.quadraticCurveTo(cx + s * R * 1.05, hy + R * 2.7, cx + s * R * 0.85, hy + R * 2.3);
          ctx.quadraticCurveTo(cx + s * R * 1.15, hy + R * 1, cx + s * R * 0.8, hy + R * 0.1);
          ctx.closePath();
          ctx.fillStyle = col;
          ctx.fill();
          outline(ctx, 2);
        }
        break;
      case 'espacial':
        // Moños lunares + colitas largas (magical girl)
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.arc(cx + s * R * 0.75, hy - R * 1.12, R * 0.34, 0, Math.PI * 2);
          ctx.fillStyle = col;
          ctx.fill();
          outline(ctx, 2);
          ctx.beginPath();
          ctx.arc(cx + s * R * 0.68, hy - R * 1.2, R * 0.1, 0, Math.PI * 2);
          ctx.fillStyle = shade(col, 35);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(cx + s * R * 0.85, hy - R * 0.85);
          ctx.quadraticCurveTo(cx + s * R * 1.7, hy + R * 1.2, cx + s * R * 1.15, hy + R * 2.9);
          ctx.quadraticCurveTo(cx + s * R * 0.95, hy + R * 3, cx + s * R * 0.82, hy + R * 2.8);
          ctx.quadraticCurveTo(cx + s * R * 1.25, hy + R * 1.2, cx + s * R * 0.6, hy - R * 0.4);
          ctx.closePath();
          ctx.fillStyle = col;
          ctx.fill();
          outline(ctx, 2);
        }
        break;
      case 'ondulado':
        ctx.beginPath();
        ctx.moveTo(cx - R * 1.12, hy - R * 0.3);
        ctx.quadraticCurveTo(cx - R * 1.35, hy + R * 0.7, cx - R * 1.0, hy + R * 1.15);
        ctx.quadraticCurveTo(cx - R * 1.25, hy + R * 1.5, cx - R * 0.85, hy + R * 1.7);
        ctx.lineTo(cx + R * 0.85, hy + R * 1.7);
        ctx.quadraticCurveTo(cx + R * 1.25, hy + R * 1.5, cx + R * 1.0, hy + R * 1.15);
        ctx.quadraticCurveTo(cx + R * 1.35, hy + R * 0.7, cx + R * 1.12, hy - R * 0.3);
        ctx.closePath();
        ctx.fill();
        outline(ctx, 2);
        break;
      default: // clasico: nuca corta
        ctx.beginPath();
        ctx.moveTo(cx - R * 1.08, hy - R * 0.2);
        ctx.quadraticCurveTo(cx - R * 1.15, hy + R * 0.9, cx - R * 0.8, hy + R * 1.05);
        ctx.lineTo(cx + R * 0.8, hy + R * 1.05);
        ctx.quadraticCurveTo(cx + R * 1.15, hy + R * 0.9, cx + R * 1.08, hy - R * 0.2);
        ctx.closePath();
        ctx.fill();
        outline(ctx, 2);
    }
  }

  function drawHairFront(ctx, style, col, cx, hy, R) {
    const light = shade(col, 28);
    // Casquete superior con flequillo de 3 mechones
    ctx.beginPath();
    ctx.moveTo(cx - R * 1.05, hy - R * 0.1);
    ctx.quadraticCurveTo(cx - R * 1.12, hy - R * 1.25, cx, hy - R * 1.22);
    ctx.quadraticCurveTo(cx + R * 1.12, hy - R * 1.25, cx + R * 1.05, hy - R * 0.1);
    // mechones del flequillo (derecha → izquierda)
    ctx.quadraticCurveTo(cx + R * 0.95, hy - R * 0.55, cx + R * 0.72, hy - R * 0.18);
    ctx.quadraticCurveTo(cx + R * 0.55, hy - R * 0.62, cx + R * 0.28, hy - R * 0.3);
    ctx.quadraticCurveTo(cx + R * 0.05, hy - R * 0.68, cx - R * 0.22, hy - R * 0.32);
    ctx.quadraticCurveTo(cx - R * 0.48, hy - R * 0.66, cx - R * 0.7, hy - R * 0.2);
    ctx.quadraticCurveTo(cx - R * 0.92, hy - R * 0.55, cx - R * 1.05, hy - R * 0.1);
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
    outline(ctx, 2.2);
    // Brillo del cabello
    ctx.beginPath();
    ctx.moveTo(cx - R * 0.55, hy - R * 0.95);
    ctx.quadraticCurveTo(cx, hy - R * 1.12, cx + R * 0.55, hy - R * 0.95);
    ctx.lineWidth = 3;
    ctx.strokeStyle = light;
    ctx.stroke();

    // Mechones laterales según estilo
    if (style === 'largo' || style === 'espacial' || style === 'ondulado') {
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(cx + s * R * 1.02, hy - R * 0.15);
        ctx.quadraticCurveTo(cx + s * R * 1.12, hy + R * 0.5, cx + s * R * 0.88, hy + R * 0.95);
        ctx.quadraticCurveTo(cx + s * R * 0.78, hy + R * 0.5, cx + s * R * 0.78, hy - R * 0.05);
        ctx.closePath();
        ctx.fillStyle = col;
        ctx.fill();
        outline(ctx, 1.8);
      }
    }
  }

  /* ---------- Cuerpo y ropa ---------- */
  function drawBody(ctx, outfit, col, skin, cx, top, bot, legBot, S) {
    const dark = shade(col, -28), light = shade(col, 30);
    const w = S * 0.19;             // medio ancho de torso
    const isDress = outfit === 'vestido' || outfit === 'magico' || outfit === 'marinero';

    // Cuello
    ctx.fillStyle = skin;
    ctx.fillRect(cx - S * 0.045, top - S * 0.06, S * 0.09, S * 0.08);

    // Piernas
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.roundRect(cx + s * S * 0.1 - S * 0.05, bot - S * 0.02, S * 0.1, legBot - bot, S * 0.04);
      ctx.fillStyle = skin;
      ctx.fill();
      outline(ctx, 1.8);
      // Zapato
      ctx.beginPath();
      ctx.roundRect(cx + s * S * 0.1 - S * 0.065, legBot - S * 0.055, S * 0.13, S * 0.06, S * 0.03);
      ctx.fillStyle = '#b28ae8';
      ctx.fill();
      outline(ctx, 1.8);
    }

    // Torso / falda
    ctx.beginPath();
    if (isDress) {
      ctx.moveTo(cx - w, top);
      ctx.quadraticCurveTo(cx - w * 1.05, top + S * 0.16, cx - w * 1.65, bot);
      ctx.lineTo(cx + w * 1.65, bot);
      ctx.quadraticCurveTo(cx + w * 1.05, top + S * 0.16, cx + w, top);
      ctx.quadraticCurveTo(cx, top - S * 0.03, cx - w, top);
    } else {
      ctx.roundRect(cx - w * 1.15, top - S * 0.01, w * 2.3, bot - top + S * 0.01, S * 0.05);
    }
    ctx.closePath();
    ctx.fillStyle = outfit === 'marinero' ? '#fdf6ff' : col;
    ctx.fill();
    outline(ctx, 2.2);

    // Brazos relajados
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.roundRect(cx + s * w * 1.18 - S * 0.045, top + S * 0.02, S * 0.09, S * 0.30, S * 0.045);
      ctx.fillStyle = skin;
      ctx.fill();
      outline(ctx, 1.8);
    }

    // Detalles por outfit
    switch (outfit) {
      case 'marinero': {
        // Cuello marinero en V + moño + franja de falda
        ctx.beginPath();
        ctx.moveTo(cx - w, top);
        ctx.lineTo(cx, top + S * 0.16);
        ctx.lineTo(cx + w, top);
        ctx.lineTo(cx + w * 0.75, top - S * 0.02);
        ctx.lineTo(cx, top + S * 0.1);
        ctx.lineTo(cx - w * 0.75, top - S * 0.02);
        ctx.closePath();
        ctx.fillStyle = col;
        ctx.fill();
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.ellipse(cx + s * S * 0.05, top + S * 0.17, S * 0.05, S * 0.032, s * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = '#ff9ecb';
          ctx.fill();
          outline(ctx, 1.5);
        }
        ctx.beginPath();
        ctx.moveTo(cx - w * 1.55, bot - S * 0.035);
        ctx.lineTo(cx + w * 1.55, bot - S * 0.035);
        ctx.lineWidth = S * 0.028;
        ctx.strokeStyle = col;
        ctx.stroke();
        break;
      }
      case 'magico': {
        ctx.beginPath();
        ctx.moveTo(cx - w * 1.55, bot - S * 0.03);
        ctx.lineTo(cx + w * 1.55, bot - S * 0.03);
        ctx.lineWidth = S * 0.03;
        ctx.strokeStyle = '#ffd97a';
        ctx.stroke();
        drawStar(ctx, cx, top + S * 0.12, S * 0.05, '#ffd97a');
        break;
      }
      case 'vestido':
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.7, top + S * 0.06);
        ctx.quadraticCurveTo(cx, top + S * 0.11, cx + w * 0.7, top + S * 0.06);
        ctx.lineWidth = 2;
        ctx.strokeStyle = light;
        ctx.stroke();
        break;
      case 'hoodie': {
        // Capucha + bolsillo + cordones
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.9, top + S * 0.015);
        ctx.quadraticCurveTo(cx, top + S * 0.09, cx + w * 0.9, top + S * 0.015);
        ctx.lineWidth = S * 0.035;
        ctx.strokeStyle = dark;
        ctx.stroke();
        ctx.beginPath();
        ctx.roundRect(cx - w * 0.6, bot - S * 0.14, w * 1.2, S * 0.1, S * 0.03);
        ctx.fillStyle = dark;
        ctx.fill();
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(cx + s * S * 0.03, top + S * 0.06);
          ctx.lineTo(cx + s * S * 0.045, top + S * 0.16);
          ctx.lineWidth = 2;
          ctx.strokeStyle = light;
          ctx.stroke();
        }
        break;
      }
      case 'estrella':
        drawStar(ctx, cx, top + S * 0.15, S * 0.07, '#ffd97a');
        break;
      case 'pijama':
        for (const [dx, dy] of [[-0.09, 0.06], [0.07, 0.12], [-0.03, 0.2]]) {
          ctx.beginPath();
          ctx.ellipse(cx + S * dx, top + S * dy, S * 0.035, S * 0.022, 0, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.85)';
          ctx.fill();
        }
        break;
      default: // camiseta
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.5, top + S * 0.015);
        ctx.quadraticCurveTo(cx, top + S * 0.06, cx + w * 0.5, top + S * 0.015);
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = light;
        ctx.stroke();
    }
  }

  /* ---------- Accesorios ---------- */
  function drawWings(ctx, cx, y, S) {
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + s * S * 0.16, y);
      ctx.quadraticCurveTo(cx + s * S * 0.5, y - S * 0.18, cx + s * S * 0.44, y + S * 0.12);
      ctx.quadraticCurveTo(cx + s * S * 0.4, y + S * 0.26, cx + s * S * 0.16, y + S * 0.16);
      ctx.closePath();
      ctx.fillStyle = 'rgba(230,215,255,0.9)';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(178,138,232,0.8)';
      ctx.stroke();
    }
  }

  function drawAccessory(ctx, acc, hairC, cx, hy, R, S) {
    switch (acc) {
      case 'mono':
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.ellipse(cx + R * 0.62 + s * R * 0.17, hy - R * 1.02, R * 0.18, R * 0.13, s * 0.55, 0, Math.PI * 2);
          ctx.fillStyle = '#ff9ecb';
          ctx.fill();
          outline(ctx, 1.8);
        }
        ctx.beginPath();
        ctx.arc(cx + R * 0.62, hy - R * 1.02, R * 0.07, 0, Math.PI * 2);
        ctx.fillStyle = '#e86a9e';
        ctx.fill();
        break;
      case 'gafas':
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.arc(cx + s * R * 0.42, hy + R * 0.12, R * 0.3, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(120,90,160,0.14)';
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = '#7a5aa0';
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx - R * 0.12, hy + R * 0.08);
        ctx.lineTo(cx + R * 0.12, hy + R * 0.08);
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#7a5aa0';
        ctx.stroke();
        break;
      case 'luna': {
        const mx = cx + R * 0.6, my = hy - R * 0.95;
        ctx.beginPath();
        ctx.arc(mx, my, R * 0.18, 0, Math.PI * 2);
        ctx.fillStyle = '#ffd97a';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(mx + R * 0.08, my - R * 0.03, R * 0.14, 0, Math.PI * 2);
        ctx.fillStyle = hairC;
        ctx.fill();
        break;
      }
      case 'orejas':
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(cx + s * R * 0.4, hy - R * 1.05);
          ctx.lineTo(cx + s * R * 0.85, hy - R * 1.55);
          ctx.lineTo(cx + s * R * 0.95, hy - R * 0.85);
          ctx.closePath();
          ctx.fillStyle = hairC;
          ctx.fill();
          outline(ctx, 2);
          ctx.beginPath();
          ctx.moveTo(cx + s * R * 0.55, hy - R * 1.08);
          ctx.lineTo(cx + s * R * 0.8, hy - R * 1.36);
          ctx.lineTo(cx + s * R * 0.85, hy - R * 0.95);
          ctx.closePath();
          ctx.fillStyle = '#ffb3c6';
          ctx.fill();
        }
        break;
      case 'audifonos':
        ctx.beginPath();
        ctx.arc(cx, hy - R * 0.25, R * 1.12, Math.PI * 1.15, Math.PI * 1.85);
        ctx.lineWidth = R * 0.14;
        ctx.strokeStyle = '#ff9ecb';
        ctx.stroke();
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.ellipse(cx + s * R * 1.02, hy + R * 0.1, R * 0.14, R * 0.24, 0, 0, Math.PI * 2);
          ctx.fillStyle = '#ff9ecb';
          ctx.fill();
          outline(ctx, 2);
        }
        break;
      case 'corona': {
        const cy = hy - R * 1.28;
        ctx.beginPath();
        ctx.moveTo(cx - R * 0.5, cy + R * 0.22);
        ctx.lineTo(cx - R * 0.5, cy - R * 0.1);
        ctx.lineTo(cx - R * 0.25, cy + R * 0.05);
        ctx.lineTo(cx, cy - R * 0.22);
        ctx.lineTo(cx + R * 0.25, cy + R * 0.05);
        ctx.lineTo(cx + R * 0.5, cy - R * 0.1);
        ctx.lineTo(cx + R * 0.5, cy + R * 0.22);
        ctx.closePath();
        ctx.fillStyle = '#ffd97a';
        ctx.fill();
        outline(ctx, 2);
        ctx.beginPath();
        ctx.arc(cx, cy + R * 0.08, R * 0.06, 0, Math.PI * 2);
        ctx.fillStyle = '#ff8a80';
        ctx.fill();
        break;
      }
      case 'halo':
        ctx.beginPath();
        ctx.ellipse(cx, hy - R * 1.45, R * 0.55, R * 0.16, 0, 0, Math.PI * 2);
        ctx.lineWidth = R * 0.1;
        ctx.strokeStyle = '#ffd97a';
        ctx.stroke();
        break;
    }
  }

  /* ---------- API ---------- */
  function renderTo(canvas, cfg, opts) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const size = Math.min(canvas.width, canvas.height / 1.25);
    const ox = (canvas.width - size) / 2;
    const oy = (canvas.height - size * 1.25) / 2;
    drawAvatarInto(ctx, ox, oy, size, cfg, opts);
  }

  /* ---------- Mascotas (mini pixel, siguen siendo cute) ---------- */
  function drawPet(ctx, ox, oy, size, petId, t) {
    const u = size / 8;
    const bob = Math.sin((t || 0) * Math.PI * 2) * u * 0.3;
    const p = (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(ox + x * u, oy + y * u + bob, w * u, h * u); };
    if (petId === 'pet-gato') {
      p(1, 3, 6, 4, '#4a4158'); p(1, 2, 1.4, 1.4, '#4a4158'); p(5.6, 2, 1.4, 1.4, '#4a4158');
      p(2.2, 4, 0.8, 0.8, '#ffd97a'); p(5, 4, 0.8, 0.8, '#ffd97a');
      p(6.6, 4.5, 1.2, 0.7, '#4a4158');
      p(3.3, 1.2, 1.4, 1.4, '#ffd97a');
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
