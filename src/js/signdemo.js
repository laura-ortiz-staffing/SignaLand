/* ============================================================
 * SeñaLandia — Demostración de señas con manos vectoriales
 * Dibuja MANOS GRANDES y articuladas (dedos extendidos/doblados
 * según sign.fingers), una silueta que marca DÓNDE se articula
 * la seña (sign.location) y flechas que indican el MOVIMIENTO
 * (sign.motion). Prioriza la claridad de la seña sobre lo cute.
 * ============================================================ */
(function () {
  const INK = '#4a4158';

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.max(0, Math.min(255, (n >> 16) + amt));
    const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
    const b = Math.max(0, Math.min(255, (n & 255) + amt));
    return `rgb(${r},${g},${b})`;
  }

  /* Cápsula redondeada entre dos puntos (para dedos y pulgar) */
  function capsule(ctx, x1, y1, x2, y2, r, fill) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    ctx.beginPath();
    ctx.arc(x1, y1, r, a + Math.PI / 2, a - Math.PI / 2);
    ctx.arc(x2, y2, r, a - Math.PI / 2, a + Math.PI / 2);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = INK;
    ctx.stroke();
  }

  /**
   * Dibuja una mano grande. (hx,hy) = centro de la palma, S = tamaño,
   * fingers = [pulgar,índice,medio,anular,meñique] (1 extendido / 0 doblado),
   * mirror = true para la mano izquierda.
   */
  function drawHand(ctx, hx, hy, S, fingers, skin, mirror) {
    const m = mirror ? -1 : 1;
    const dark = shade(skin, -28);
    const light = shade(skin, 22);
    const f = fingers || [1, 1, 1, 1, 1];

    ctx.save();
    ctx.translate(hx, hy);
    ctx.scale(m, 1);

    // --- Dedos (índice → meñique), detrás de la palma ---
    // Posiciones de nudillo sobre el borde superior de la palma
    const knuckles = [
      { x: -0.30 * S, len: 0.72 * S, ang: -0.10 }, // índice
      { x: -0.10 * S, len: 0.82 * S, ang: -0.03 }, // medio
      { x: 0.10 * S, len: 0.74 * S, ang: 0.04 },  // anular
      { x: 0.30 * S, len: 0.56 * S, ang: 0.12 }   // meñique
    ];
    const fw = 0.095 * S; // grosor de dedo
    const topY = -0.48 * S;

    for (let i = 0; i < 4; i++) {
      const k = knuckles[i];
      if (f[i + 1]) {
        // Extendido: cápsula recta hacia arriba con ligera separación
        const tx = k.x + Math.sin(k.ang) * k.len;
        const ty = topY - Math.cos(k.ang) * k.len;
        capsule(ctx, k.x, topY, tx, ty, fw, skin);
        // Uña sutil para definir la punta
        ctx.beginPath();
        ctx.arc(tx, ty, fw * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = light;
        ctx.fill();
      }
    }

    // --- Palma ---
    ctx.beginPath();
    ctx.moveTo(-0.42 * S, topY + 0.06 * S);
    ctx.quadraticCurveTo(-0.5 * S, 0.1 * S, -0.36 * S, 0.42 * S);
    ctx.quadraticCurveTo(0, 0.56 * S, 0.36 * S, 0.42 * S);
    ctx.quadraticCurveTo(0.5 * S, 0.1 * S, 0.42 * S, topY + 0.06 * S);
    ctx.quadraticCurveTo(0, topY - 0.06 * S, -0.42 * S, topY + 0.06 * S);
    ctx.closePath();
    ctx.fillStyle = skin;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Línea de la palma (definición)
    ctx.beginPath();
    ctx.moveTo(-0.26 * S, -0.1 * S);
    ctx.quadraticCurveTo(0, 0.06 * S, 0.24 * S, -0.06 * S);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = dark;
    ctx.stroke();

    // --- Dedos doblados: nudillos visibles sobre la palma ---
    for (let i = 0; i < 4; i++) {
      const k = knuckles[i];
      if (!f[i + 1]) {
        ctx.beginPath();
        ctx.arc(k.x, topY + 0.10 * S, fw * 1.05, 0, Math.PI * 2);
        ctx.fillStyle = dark;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = INK;
        ctx.stroke();
      }
    }

    // --- Pulgar ---
    if (f[0]) {
      // Extendido: sale del lado de la palma hacia afuera/arriba
      capsule(ctx, -0.40 * S, 0.14 * S, -0.72 * S, -0.26 * S, 0.105 * S, skin);
      ctx.beginPath();
      ctx.arc(-0.72 * S, -0.26 * S, 0.055 * S, 0, Math.PI * 2);
      ctx.fillStyle = light;
      ctx.fill();
    } else {
      // Doblado: cruzado sobre la palma
      capsule(ctx, -0.38 * S, 0.16 * S, -0.02 * S, 0.3 * S, 0.10 * S, dark);
    }

    // --- Muñeca ---
    ctx.beginPath();
    ctx.rect(-0.22 * S, 0.46 * S, 0.44 * S, 0.22 * S);
    ctx.fillStyle = skin;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = INK;
    ctx.stroke();

    ctx.restore();
  }

  /* Silueta de persona con punto de articulación de la seña */
  const ANCHORS = { // en fracción del alto/ancho de la silueta
    head:    { x: 0.68, y: 0.10 },
    face:    { x: 0.60, y: 0.22 },
    chin:    { x: 0.50, y: 0.34 },
    chest:   { x: 0.50, y: 0.62 },
    neutral: { x: 0.78, y: 0.60 }
  };

  function drawSilhouette(ctx, x, y, w, h, t) {
    const cx = x + w / 2;
    ctx.save();
    ctx.fillStyle = 'rgba(178,138,232,0.22)';
    ctx.strokeStyle = 'rgba(178,138,232,0.55)';
    ctx.lineWidth = 2;
    // Cabeza
    ctx.beginPath();
    ctx.arc(cx, y + h * 0.16, h * 0.15, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Hombros y torso
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.44, y + h);
    ctx.quadraticCurveTo(cx - w * 0.46, y + h * 0.42, cx - w * 0.16, y + h * 0.36);
    ctx.lineTo(cx + w * 0.16, y + h * 0.36);
    ctx.quadraticCurveTo(cx + w * 0.46, y + h * 0.42, cx + w * 0.44, y + h);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function anchorPoint(sign, x, y, w, h) {
    const a = ANCHORS[sign.location] || ANCHORS.neutral;
    return { x: x + w * a.x, y: y + h * a.y };
  }

  /* Punto pulsante donde se articula la seña */
  function drawAnchorDot(ctx, px, py, t) {
    const pulse = 4 + Math.sin(t * Math.PI * 2) * 2;
    ctx.beginPath();
    ctx.arc(px, py, pulse + 4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,158,203,0.3)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#e86a9e';
    ctx.fill();
  }

  /* Flechas que explican el movimiento */
  function arrowHead(ctx, x, y, ang, size, col) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - size * Math.cos(ang - 0.45), y - size * Math.sin(ang - 0.45));
    ctx.lineTo(x - size * Math.cos(ang + 0.45), y - size * Math.sin(ang + 0.45));
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
  }

  function drawMotionGuide(ctx, motion, hx, hy, S) {
    const col = '#b28ae8';
    ctx.save();
    ctx.strokeStyle = col;
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 6]);
    const R = S * 0.95;
    switch (motion) {
      case 'wave': case 'side': case 'shake': {
        const y = hy - S * 0.95;
        ctx.beginPath();
        ctx.moveTo(hx - R * 0.7, y);
        ctx.quadraticCurveTo(hx, y - S * 0.22, hx + R * 0.7, y);
        ctx.stroke();
        ctx.setLineDash([]);
        arrowHead(ctx, hx - R * 0.72, y + 2, Math.PI * 1.05, 11, col);
        arrowHead(ctx, hx + R * 0.72, y + 2, -Math.PI * 0.05, 11, col);
        break;
      }
      case 'updown': case 'tap': {
        const x = hx + R * 0.85;
        ctx.beginPath();
        ctx.moveTo(x, hy - R * 0.55);
        ctx.lineTo(x, hy + R * 0.55);
        ctx.stroke();
        ctx.setLineDash([]);
        arrowHead(ctx, x, hy + R * 0.6, Math.PI / 2, 11, col);
        if (motion === 'updown') arrowHead(ctx, x, hy - R * 0.6, -Math.PI / 2, 11, col);
        break;
      }
      case 'circle': {
        ctx.beginPath();
        ctx.arc(hx, hy, R * 0.8, -0.4, Math.PI * 1.35);
        ctx.stroke();
        ctx.setLineDash([]);
        const a = Math.PI * 1.35;
        arrowHead(ctx, hx + Math.cos(a) * R * 0.8, hy + Math.sin(a) * R * 0.8, a + Math.PI / 2, 11, col);
        break;
      }
      case 'forward': {
        // Hacia el frente: anillos que crecen (hacia quien mira)
        ctx.setLineDash([]);
        for (let i = 1; i <= 2; i++) {
          ctx.beginPath();
          ctx.arc(hx, hy, R * (0.75 + i * 0.22), -0.5, 0.5);
          ctx.globalAlpha = 0.75 - i * 0.25;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        break;
      }
      // 'still': sin guía — la seña se mantiene quieta
    }
    ctx.restore();
  }

  function motionOffset(motion, t, S) {
    const s = Math.sin(t * Math.PI * 2), s2 = Math.sin(t * Math.PI * 4);
    switch (motion) {
      case 'wave':    return { dx: s2 * S * 0.5, dy: 0 };
      case 'circle':  return { dx: Math.cos(t * Math.PI * 2) * S * 0.4, dy: s * S * 0.4 };
      case 'tap':     return { dx: 0, dy: Math.abs(s2) * S * 0.5 - S * 0.25 };
      case 'updown':  return { dx: 0, dy: s * S * 0.55 };
      case 'side':    return { dx: s * S * 0.65, dy: 0 };
      case 'forward': return { dx: 0, dy: -Math.abs(s) * S * 0.2, grow: Math.abs(s) * 0.3 };
      case 'shake':   return { dx: Math.sin(t * Math.PI * 8) * S * 0.28, dy: 0 };
      default:        return { dx: 0, dy: Math.sin(t * Math.PI * 2) * S * 0.06 };
    }
  }

  /**
   * API principal: dibuja la demostración de una seña en un canvas.
   * t ∈ [0,1) anima el ciclo. skin = color de piel (hex).
   */
  function render(canvas, sign, t, skin) {
    skin = skin || '#f7cba3';
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Silueta a la izquierda como referencia corporal
    const silW = W * 0.5, silH = H * 0.86;
    const silX = W * 0.04, silY = H * 0.08;
    drawSilhouette(ctx, silX, silY, silW, silH, t);

    const anchor = anchorPoint(sign, silX, silY, silW, silH);
    drawAnchorDot(ctx, anchor.x, anchor.y, t);

    // Tamaño de mano GRANDE para máxima claridad
    const S = Math.min(W, H) * 0.34;
    const off = motionOffset(sign.motion, t, S);
    const grow = 1 + (off.grow || 0);

    // La mano principal se dibuja grande a la derecha, conectada
    // visualmente al punto de articulación con una línea guía sutil
    const hx = W * 0.68 + off.dx;
    const hy = H * 0.48 + off.dy;

    ctx.save();
    ctx.strokeStyle = 'rgba(232,106,158,0.4)';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.moveTo(anchor.x, anchor.y);
    ctx.lineTo(hx - S * 0.6, hy - S * 0.2);
    ctx.stroke();
    ctx.restore();

    drawMotionGuide(ctx, sign.motion, W * 0.68, H * 0.48, S);

    if (sign.hand === 'both') {
      const sep = S * 0.78;
      drawHand(ctx, hx - sep, hy, S * 0.88 * grow, sign.fingers, skin, true);
      drawHand(ctx, hx + sep * 0.35, hy, S * 0.88 * grow, sign.fingers, skin, false);
    } else {
      drawHand(ctx, hx, hy, S * grow, sign.fingers, skin, false);
    }
  }

  window.SignDemo = { render };
})();
