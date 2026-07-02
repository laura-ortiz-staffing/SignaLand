/* ============================================================
 * SeñaLandia — Práctica con cámara
 * Usa MediaPipe Hands (CDN) para detectar la mano y calificar:
 *  - Forma de la mano (dedos extendidos vs. esperados)
 *  - Presencia y estabilidad
 *  - Movimiento (quieto vs. en movimiento según la seña)
 * Si no hay internet o cámara, la app ofrece el "modo visual"
 * (autoevaluación paso a paso) — ver app.js.
 * ============================================================ */
(function () {
  let hands = null;
  let stream = null;
  let videoEl = null;
  let overlayEl = null;
  let running = false;
  let lastLandmarks = null; // [{landmarks, ts}]
  let rafId = null;

  const CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/hands';

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error('No se pudo cargar MediaPipe (¿sin internet?)'));
      document.head.appendChild(s);
    });
  }

  async function ensureHands() {
    if (hands) return hands;
    await loadScript(`${CDN}/hands.js`);
    hands = new window.Hands({ locateFile: f => `${CDN}/${f}` });
    hands.setOptions({
      maxNumHands: 2,
      modelComplexity: 0,
      minDetectionConfidence: 0.6,
      minTrackingConfidence: 0.5
    });
    hands.onResults(onResults);
    return hands;
  }

  function onResults(results) {
    lastLandmarks = {
      hands: results.multiHandLandmarks || [],
      ts: performance.now()
    };
    drawOverlay();
  }

  function drawOverlay() {
    if (!overlayEl || !lastLandmarks) return;
    const ctx = overlayEl.getContext('2d');
    const W = overlayEl.width, H = overlayEl.height;
    ctx.clearRect(0, 0, W, H);
    for (const lm of lastLandmarks.hands) {
      // Puntos cute estilo estrella pastel sobre cada articulación
      for (const p of lm) {
        ctx.fillStyle = 'rgba(255,158,203,0.85)';
        ctx.beginPath();
        ctx.arc(p.x * W, p.y * H, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(178,138,232,0.7)';
      ctx.lineWidth = 2;
      const CONN = [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];
      for (const [a, b] of CONN) {
        ctx.beginPath();
        ctx.moveTo(lm[a].x * W, lm[a].y * H);
        ctx.lineTo(lm[b].x * W, lm[b].y * H);
        ctx.stroke();
      }
    }
  }

  async function start(video, overlay) {
    videoEl = video;
    overlayEl = overlay;
    stream = await navigator.mediaDevices.getUserMedia({
      video: { width: 640, height: 480, facingMode: 'user' }
    });
    video.srcObject = stream;
    await video.play();
    if (overlay) {
      overlay.width = video.videoWidth || 640;
      overlay.height = video.videoHeight || 480;
    }
    let mpOk = true;
    try {
      await ensureHands();
    } catch (e) {
      mpOk = false; // cámara sí, detección no (sin internet) → modo demo
    }
    running = true;
    if (mpOk) pump();
    return { detection: mpOk };
  }

  async function pump() {
    if (!running || !videoEl) return;
    try {
      await hands.send({ image: videoEl });
    } catch (e) { /* frame perdido, seguimos */ }
    rafId = requestAnimationFrame(pump);
  }

  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
    if (videoEl) videoEl.srcObject = null;
    if (overlayEl) {
      const ctx = overlayEl.getContext('2d');
      ctx.clearRect(0, 0, overlayEl.width, overlayEl.height);
    }
    lastLandmarks = null;
  }

  /* ---------- Análisis de la seña ---------- */

  // ¿Qué dedos están extendidos? [pulgar,índice,medio,anular,meñique]
  function extendedFingers(lm) {
    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const wrist = lm[0];
    const out = [0, 0, 0, 0, 0];
    // Pulgar: punta lejos de la base del índice
    out[0] = dist(lm[4], lm[5]) > dist(lm[3], lm[5]) * 1.1 ? 1 : 0;
    // Otros dedos: punta más lejos de la muñeca que la articulación media
    const tips = [8, 12, 16, 20], pips = [6, 10, 14, 18];
    for (let i = 0; i < 4; i++) {
      out[i + 1] = dist(lm[tips[i]], wrist) > dist(lm[pips[i]], wrist) * 1.05 ? 1 : 0;
    }
    return out;
  }

  /**
   * Graba `seconds` de práctica y devuelve una calificación.
   * onTick(remainingSeconds) para la cuenta regresiva en pantalla.
   */
  function evaluateSign(sign, seconds, onTick) {
    return new Promise(resolve => {
      const samples = [];
      const startTs = performance.now();
      const totalMs = seconds * 1000;

      const timer = setInterval(() => {
        const elapsed = performance.now() - startTs;
        if (onTick) onTick(Math.max(0, Math.ceil((totalMs - elapsed) / 1000)));

        if (lastLandmarks && performance.now() - lastLandmarks.ts < 400 && lastLandmarks.hands.length > 0) {
          const lm = lastLandmarks.hands[0];
          samples.push({
            fingers: extendedFingers(lm),
            wrist: { x: lm[0].x, y: lm[0].y },
            twoHands: lastLandmarks.hands.length >= 2
          });
        } else {
          samples.push(null);
        }

        if (elapsed >= totalMs) {
          clearInterval(timer);
          resolve(scoreSamples(sign, samples));
        }
      }, 120);
    });
  }

  function scoreSamples(sign, samples) {
    const valid = samples.filter(Boolean);
    const presence = valid.length / Math.max(1, samples.length);

    if (valid.length < 3) {
      return {
        score: 0, stars: 0, detected: false,
        breakdown: { forma: 0, presencia: 0, movimiento: 0, fluidez: 0 },
        tips: ['No pude ver tu mano. Acércate un poco a la cámara y asegúrate de tener buena luz. 💡']
      };
    }

    // 1) Forma de la mano: coincidencia de dedos extendidos
    const expected = sign.fingers || [1, 1, 1, 1, 1];
    let matchSum = 0;
    for (const s of valid) {
      let m = 0;
      for (let i = 0; i < 5; i++) if (s.fingers[i] === expected[i]) m++;
      matchSum += m / 5;
    }
    const forma = matchSum / valid.length;

    // 2) Movimiento: desplazamiento de la muñeca vs. lo que pide la seña
    let disp = 0;
    for (let i = 1; i < valid.length; i++) {
      disp += Math.hypot(valid[i].wrist.x - valid[i - 1].wrist.x, valid[i].wrist.y - valid[i - 1].wrist.y);
    }
    const avgDisp = disp / valid.length;
    const wantsMotion = sign.motion && sign.motion !== 'still';
    let movimiento;
    if (wantsMotion) {
      movimiento = Math.min(1, avgDisp / 0.02); // premia moverse
    } else {
      movimiento = Math.max(0, 1 - avgDisp / 0.03); // premia quietud
    }

    // 3) Dos manos si la seña lo pide
    let bonusManos = 1;
    if (sign.hand === 'both') {
      const twoRate = valid.filter(s => s.twoHands).length / valid.length;
      bonusManos = 0.6 + 0.4 * twoRate;
    }

    // 4) Fluidez: continuidad de la detección
    let gaps = 0;
    for (let i = 1; i < samples.length; i++) if (!samples[i] && samples[i - 1]) gaps++;
    const fluidez = Math.max(0, 1 - gaps / 5);

    let score = Math.round((forma * 45 + presence * 20 + movimiento * 20 + fluidez * 15) * bonusManos);
    score = Math.max(25, Math.min(99, score));

    const stars = score >= 85 ? 3 : score >= 65 ? 2 : score >= 45 ? 1 : 0;

    const tips = [];
    if (forma < 0.7) tips.push('Revisa la posición de tus dedos: mira la demostración otra vez con calma. 🖐️');
    if (wantsMotion && movimiento < 0.5) tips.push('Esta seña lleva movimiento: ¡no olvides mover la mano! ✨');
    if (!wantsMotion && movimiento < 0.5) tips.push('Intenta mantener la mano más quieta y firme. 🌙');
    if (presence < 0.7) tips.push('Mantén la mano dentro del cuadro de la cámara todo el tiempo. 📷');
    if (sign.hand === 'both' && bonusManos < 0.85) tips.push('Recuerda que esta seña usa las dos manos. 🙌');
    if (tips.length === 0) tips.push('¡Seña hermosa! Sigue practicando para mantener la fluidez. 💖');

    return {
      score, stars, detected: true,
      breakdown: {
        forma: Math.round(forma * 100),
        presencia: Math.round(presence * 100),
        movimiento: Math.round(movimiento * 100),
        fluidez: Math.round(fluidez * 100)
      },
      tips
    };
  }

  window.CameraCoach = { start, stop, evaluateSign, isRunning: () => running };
})();
