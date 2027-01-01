/* ==========================================================================
   UN PEDACITO DE NUESTRO 2026 · EDICIÓN FAROLES JUNTO AL LAGO
   Configuración centralizada, motor lacustre de faroles y experiencia completa
   ========================================================================== */

'use strict';

const ALBUM_CONFIG = {
  music: {
    sources: [
      { src: 'assets/musica.mpeg', type: 'audio/mpeg' },
      { src: 'assets/musica.mp3', type: 'audio/mpeg' },
      { src: 'assets/musica.mpg', type: 'audio/mpeg' }
    ],
    defaultVolume: 0.65
  },

  voice: {
    title: 'Escucha mi voz antes de leer',
    subtitle: 'Un mensaje grabado especialmente para ti',
    sources: [
      { src: 'assets/audio-luis.mp3', type: 'audio/mpeg' }
    ]
  },

  photos: [
    {
      src: 'assets/fotos/WhatsApp Image 2026-12-30 at 9.54.59 PM.jpeg',
      alt: 'Selfie juntos en 2026',
      date: '',
      dedication: 'No soy fotogénico pero tomarme foto contigo me hace feliz',
      width: 864,
      height: 1152
    },
    {
      src: 'assets/fotos/WhatsApp Image 2026-12-30 at 9.56.08 PM.jpeg',
      alt: 'Foto de nuestra primera cita en 2026',
      date: '',
      dedication: 'Nuestra primera cita, caminamos mucho jejeje',
      width: 864,
      height: 1152
    },
    {
      src: 'assets/fotos/WhatsApp Image 2026-12-30 at 9.57.47 PM.jpeg',
      alt: 'Recuerdo de un paseo compartido en 2026',
      date: '',
      dedication: 'Un bonito paseo, deberíamos volver a hacerlo',
      width: 3119,
      height: 4160
    },
    {
      src: 'assets/fotos/WhatsApp Image 2026-12-30 at 10.07.25 PM.jpeg',
      alt: 'Momento divertido juntos alrededor de la mesa en 2026',
      date: '',
      dedication: 'Momento xd, fue muy divertido',
      width: 1080,
      height: 603
    }
  ],

  heartPhrases: [
    'Eres mi casualidad más bonita de todo este 2026, mi loquita.',
    'No me arrepiento ni un segundo de haberte pedido formar grupo en matemáticas.',
    'Contigo hasta los momentos más simples se vuelven mis favoritos.',
    'Siempre voy a estar aquí para apoyarte y celebrar cada una de tus metas.',
    'Gracias por cada risa, cada conversación y por quedarte a mi lado.',
    'Aunque a veces discutamos, siempre voy a elegir cuidarte y hablarlo contigo.',
    'Ojalá este 2027 nos regale muchos paseos y momentos divertidos más.',
    'Te quiero muchísimo, Stephany. Con todo cariño, tu vuvu.'
  ],

  lanternWishes: [
    'Por un 2027 con muchos más paseos juntos sin mirar la hora.',
    'Por el día en que te pedí formar grupo en matemáticas: mi mejor decisión.',
    'Por cada risa, cada tontería y cada historia que guardamos juntos.',
    'Porque sigamos hablándolo todo con cariño y creciendo los dos.',
    'Por cada una de tus metas en este 2027; siempre estaré ahí para apoyarte.',
    'Por más salidas bonitas y más fotos juntos aunque no sea fotogénico.',
    'Porque contigo los días sencillos terminan siendo mis favoritos.'
  ],

  midnightShow: {
    line1: 'Feliz 2027',
    line2: 'mi loquita'
  }
};

(function initStoryApp() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const CHAPTER_TITLES = {
    1: 'Para mi loquita',
    2: 'Nuestro 2026',
    3: 'Nuestros recuerdos',
    4: 'Curiosidad 2027',
    5: 'Una carta para ti',
    6: 'Medianoche 2027'
  };

  /* ------------------------------------------------------------------------
     UTILIDADES COMPARTIDAS
     ------------------------------------------------------------------------ */

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpRgb(c1, c2, t) {
    const r = Math.round(lerp(c1[0], c2[0], t));
    const g = Math.round(lerp(c1[1], c2[1], t));
    const b = Math.round(lerp(c1[2], c2[2], t));
    return `rgb(${r}, ${g}, ${b})`;
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) {
      return '--:--';
    }
    const total = Math.floor(seconds);
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins}:${String(secs).padStart(2, '0')}`;
  }

  function safeAssetUrl(path) {
    return encodeURI(path);
  }

  function populateAudioSources(audioEl, sources) {
    audioEl.innerHTML = '';
    sources.forEach((item) => {
      const sourceEl = document.createElement('source');
      sourceEl.src = safeAssetUrl(item.src);
      if (item.type) {
        sourceEl.type = item.type;
      }
      audioEl.appendChild(sourceEl);
    });
    audioEl.load();
  }

  function waitMs(ms, signalObj) {
    return new Promise((resolve) => {
      const id = window.setTimeout(() => resolve(!signalObj || !signalObj.cancelled), ms);
      if (signalObj) {
        signalObj.timers.push(id);
      }
    });
  }

  /* ------------------------------------------------------------------------
     SUSURROS POÉTICOS EN EL CIELO (#skyWhisper)
     ------------------------------------------------------------------------ */

  const skyWhisper = document.getElementById('skyWhisper');
  const skyWhisperText = document.getElementById('skyWhisperText');
  let whisperHideTimer = null;
  let whisperFadeTimer = null;
  let nextWishIndex = 0;

  function showSkyWhisper(message, durationMs = 3400) {
    if (!skyWhisper || !skyWhisperText || !message) return;
    window.clearTimeout(whisperHideTimer);
    window.clearTimeout(whisperFadeTimer);

    skyWhisperText.textContent = message;
    skyWhisper.hidden = false;
    window.requestAnimationFrame(() => {
      skyWhisper.classList.add('is-shown');
    });

    whisperHideTimer = window.setTimeout(() => {
      skyWhisper.classList.remove('is-shown');
      whisperFadeTimer = window.setTimeout(() => {
        skyWhisper.hidden = true;
      }, 280);
    }, durationMs);
  }

  function pullNextLanternWish() {
    const wishes = ALBUM_CONFIG.lanternWishes;
    if (!Array.isArray(wishes) || wishes.length === 0) return '';
    const text = wishes[nextWishIndex % wishes.length];
    nextWishIndex += 1;
    return text;
  }

  /* ------------------------------------------------------------------------
     1. ESCENARIO VIVO FRENTE AL LAGO (CIELO, AGUA, REFLEJOS, FAROLES, FUEGOS)
     ------------------------------------------------------------------------ */

  const lakesideWorld = document.getElementById('lakesideWorld');
  const lakesideCanvas = document.getElementById('lakesideCanvas');
  const shoreWaterline = document.getElementById('shoreWaterline');
  const shoreCoupleWrap = document.getElementById('shoreCoupleWrap');
  const lanternOriginAnchor = document.getElementById('lanternOriginAnchor');
  const skyMotionToggle = document.getElementById('skyMotionToggle');

  let revealNextHeartPhraseExternal = null;

  const sceneController = (function createLakesideEngine() {
    if (!lakesideCanvas) {
      return {
        isFirstLit: () => false,
        setIgnitionProgress: () => {},
        releaseFirstLantern: () => {},
        spawnWishLantern: () => {},
        setChapterSky: () => {},
        runMidnightShow: async () => {},
        cancelMidnightShow: () => {}
      };
    }

    const ctx = lakesideCanvas.getContext('2d');
    const maskCanvas = document.createElement('canvas');
    const maskCtx = maskCanvas.getContext('2d', { willReadFrequently: true });

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = 1;
    let horizonY = Math.round(height * 0.62);
    let waterBottomY = Math.round(height * 0.92);

    // Progresión del cielo: 0 = crepúsculo cálido, 1 = medianoche profunda
    let nightMix = 0;
    let targetNightMix = 0;
    let chapterNightTarget = 0;
    let midnightLocked = false;

    // Estado de animación y accesibilidad
    let userPausedSky = prefersReducedMotion.matches;
    let rafId = null;
    let lastFrameTime = performance.now();
    let elapsedClock = 0;

    // Estado narrativo de los faroles
    let firstLanternReleased = false;
    let ambientTargetCount = prefersReducedMotion.matches ? 46 : 16;
    let ambientCurrentCount = prefersReducedMotion.matches ? 46 : 12;
    let formationMode = 'none'; // 'none' | 'numero' | 'corazon' | 'letras'
    let formationPulsePhase = 0;
    let formationPulseActive = false;
    let fireworkIntensity = 0; // 0 | 1 | 2
    let nextFireworkTime = 0;

    // Colecciones de entidades
    const POOL_SIZE = 720;
    const lanterns = [];
    let stars = [];
    let shoreLights = [];
    let waterRipples = [];
    let heroLantern = null;
    let descendedLantern = null;
    const sparks = [];
    const fireworks = [];

    // Sprites pre-renderizados para 60fps estables
    const sprites = {
      detailed: null,
      medium: null,
      ember: null
    };

    function buildSprites() {
      // 1. Farol detallado con corazón sutil y llama cálida
      const c1 = document.createElement('canvas');
      c1.width = 96;
      c1.height = 112;
      const g1 = c1.getContext('2d');

      const halo1 = g1.createRadialGradient(48, 58, 3, 48, 58, 46);
      halo1.addColorStop(0, 'rgba(255, 240, 190, 0.62)');
      halo1.addColorStop(0.38, 'rgba(245, 176, 72, 0.34)');
      halo1.addColorStop(0.75, 'rgba(226, 114, 38, 0.12)');
      halo1.addColorStop(1, 'rgba(226, 114, 38, 0)');
      g1.fillStyle = halo1;
      g1.beginPath();
      g1.arc(48, 58, 46, 0, Math.PI * 2);
      g1.fill();

      const bodyGrad = g1.createLinearGradient(48, 22, 48, 78);
      bodyGrad.addColorStop(0, '#DF7626');
      bodyGrad.addColorStop(0.45, '#F9B952');
      bodyGrad.addColorStop(1, '#FFF4C8');
      g1.fillStyle = bodyGrad;
      g1.beginPath();
      g1.moveTo(31, 38);
      g1.bezierCurveTo(31, 25, 40, 20, 48, 20);
      g1.bezierCurveTo(56, 20, 65, 25, 65, 38);
      g1.lineTo(60, 72);
      g1.quadraticCurveTo(59.4, 76, 55.5, 76);
      g1.lineTo(40.5, 76);
      g1.quadraticCurveTo(36.6, 76, 36, 72);
      g1.closePath();
      g1.fill();

      // Pequeño corazón pintado en el papel del farol
      g1.fillStyle = 'rgba(134, 34, 50, 0.56)';
      g1.beginPath();
      g1.moveTo(48, 53.5);
      g1.bezierCurveTo(47.2, 52.8, 41.2, 47.8, 41.2, 43.4);
      g1.bezierCurveTo(41.2, 40.9, 43.1, 39.2, 45.3, 39.2);
      g1.bezierCurveTo(46.6, 39.2, 47.5, 39.9, 48, 40.9);
      g1.bezierCurveTo(48.5, 39.9, 49.4, 39.2, 50.7, 39.2);
      g1.bezierCurveTo(52.9, 39.2, 54.8, 40.9, 54.8, 43.4);
      g1.bezierCurveTo(54.8, 47.8, 48.8, 52.8, 48, 53.5);
      g1.fill();

      // Núcleo brillante de la llama
      g1.fillStyle = '#FFFCEE';
      g1.beginPath();
      g1.ellipse(48, 73.5, 6.2, 3.8, 0, 0, Math.PI * 2);
      g1.fill();
      sprites.detailed = c1;

      // 2. Farol mediano para el mar de faroles flotantes
      const c2 = document.createElement('canvas');
      c2.width = 52;
      c2.height = 60;
      const g2 = c2.getContext('2d');

      const halo2 = g2.createRadialGradient(26, 31, 2, 26, 31, 24);
      halo2.addColorStop(0, 'rgba(255, 242, 198, 0.58)');
      halo2.addColorStop(0.42, 'rgba(245, 178, 74, 0.3)');
      halo2.addColorStop(1, 'rgba(226, 114, 38, 0)');
      g2.fillStyle = halo2;
      g2.beginPath();
      g2.arc(26, 31, 24, 0, Math.PI * 2);
      g2.fill();

      const medGrad = g2.createLinearGradient(26, 13, 26, 43);
      medGrad.addColorStop(0, '#E37C29');
      medGrad.addColorStop(0.5, '#FCC25E');
      medGrad.addColorStop(1, '#FFF5CE');
      g2.fillStyle = medGrad;
      g2.beginPath();
      g2.moveTo(17.5, 22);
      g2.bezierCurveTo(17.5, 15, 21.8, 12.5, 26, 12.5);
      g2.bezierCurveTo(30.2, 12.5, 34.5, 15, 34.5, 22);
      g2.lineTo(32, 40.5);
      g2.quadraticCurveTo(31.5, 42.5, 29.6, 42.5);
      g2.lineTo(22.4, 42.5);
      g2.quadraticCurveTo(20.5, 42.5, 20, 40.5);
      g2.closePath();
      g2.fill();

      g2.fillStyle = '#FFFDF2';
      g2.beginPath();
      g2.ellipse(26, 41, 3.5, 2.2, 0, 0, Math.PI * 2);
      g2.fill();
      sprites.medium = c2;

      // 3. Punto de farol nítido para formaciones caligráficas (3, 2, 1, corazón y letras)
      const c3 = document.createElement('canvas');
      c3.width = 28;
      c3.height = 28;
      const g3 = c3.getContext('2d');

      const halo3 = g3.createRadialGradient(14, 14, 1, 14, 14, 13);
      halo3.addColorStop(0, 'rgba(255, 250, 226, 1)');
      halo3.addColorStop(0.24, 'rgba(255, 206, 108, 0.92)');
      halo3.addColorStop(0.55, 'rgba(236, 138, 44, 0.36)');
      halo3.addColorStop(1, 'rgba(236, 138, 44, 0)');
      g3.fillStyle = halo3;
      g3.beginPath();
      g3.arc(14, 14, 13, 0, Math.PI * 2);
      g3.fill();
      sprites.ember = c3;
    }

    function buildStarsAndShore() {
      const starCount = clamp(Math.round((width * horizonY) / 9200), 46, 115);
      stars = Array.from({ length: starCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * (horizonY * 0.84),
        r: 0.55 + (i % 5 === 0 ? 0.9 : Math.random() * 0.65),
        alpha: 0.22 + Math.random() * 0.58,
        speed: 0.001 + Math.random() * 0.0018,
        phase: Math.random() * Math.PI * 2
      }));

      // Lucecitas cálidas en la orilla lejana (dejando despejado el centro detrás de la pareja)
      shoreLights = [];
      const clusters = [
        [0.07, 0.39, 11],
        [0.61, 0.93, 12]
      ];
      clusters.forEach(([minRatio, maxRatio, count]) => {
        for (let i = 0; i < count; i += 1) {
          const ratio = minRatio + (i / count) * (maxRatio - minRatio) + (Math.random() - 0.5) * 0.02;
          shoreLights.push({
            x: clamp(ratio, 0.03, 0.97) * width,
            size: 1.1 + Math.random() * 1.25,
            alpha: 0.45 + Math.random() * 0.45,
            phase: Math.random() * Math.PI * 2
          });
        }
      });

      // Líneas finas horizontales de brillo en el lago
      waterRipples = Array.from({ length: 38 }, (_, idx) => {
        const t = (idx + 0.5) / 38;
        return {
          t,
          xOffset: (Math.random() - 0.5) * 0.35,
          span: 0.16 + (1 - t) * 0.42 + Math.random() * 0.18,
          phase: Math.random() * Math.PI * 2
        };
      });
    }

    function resetAmbientLantern(item, initialScatter) {
      const depth = 0.32 + Math.pow(Math.random(), 1.45) * 0.88;
      item.x = Math.random() * width;
      item.y = initialScatter
        ? lerp(16, horizonY - 8, Math.random())
        : horizonY - 4 - Math.random() * 18;
      item.depth = depth;
      item.vy = -(0.14 + depth * 0.34);
      item.vx = (Math.random() - 0.5) * 0.16;
      item.swayAmp = 0.18 + Math.random() * 0.35;
      item.swayFreq = 0.0009 + Math.random() * 0.0012;
      item.phase = Math.random() * Math.PI * 2;
      item.flare = 0;
      item.tx = item.x;
      item.ty = item.y;
      item.baseTx = item.x;
      item.baseTy = item.y;
      item.inFormation = false;
    }

    function initLanternPool() {
      lanterns.length = 0;
      for (let i = 0; i < POOL_SIZE; i += 1) {
        const obj = {};
        resetAmbientLantern(obj, true);
        lanterns.push(obj);
      }
    }

    function measureLayout() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      lakesideCanvas.width = Math.floor(width * dpr);
      lakesideCanvas.height = Math.floor(height * dpr);
      lakesideCanvas.style.width = `${width}px`;
      lakesideCanvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (shoreWaterline) {
        const rect = shoreWaterline.getBoundingClientRect();
        if (rect.top > 120) {
          waterBottomY = Math.round(rect.top + 2);
        } else {
          waterBottomY = Math.round(height * 0.93);
        }
      } else {
        waterBottomY = Math.round(height * 0.93);
      }

      if (shoreCoupleWrap) {
        const cRect = shoreCoupleWrap.getBoundingClientRect();
        if (cRect.height > 40) {
          const desiredHorizon = cRect.top + cRect.height * 0.25;
          horizonY = Math.round(clamp(desiredHorizon, height * 0.53, waterBottomY - 76));
        } else {
          horizonY = Math.round(height * 0.62);
        }
      } else {
        horizonY = Math.round(height * 0.62);
      }

      buildStarsAndShore();
      if (lanterns.length === 0) {
        initLanternPool();
      } else {
        // Reescalar suavemente faroles fuera de rango tras redimensionar pantalla
        for (let i = 0; i < lanterns.length; i += 1) {
          const l = lanterns[i];
          if (!l.inFormation && (l.x > width + 20 || l.y > horizonY + 10)) {
            l.x = Math.random() * width;
            l.y = lerp(14, horizonY - 10, Math.random());
          }
        }
        if (formationMode !== 'none') {
          recomputeCurrentFormation();
        }
      }
    }

    /* ----------------------------------------------------------------------
       MUESTREO CALIGRÁFICO DE FORMACIONES (3, 2, 1, CORAZÓN, FELIZ 2027)
       ---------------------------------------------------------------------- */

    let currentFormationArgs = null;

    function sampleCanvasMaskPoints(drawCallback, targetCount) {
      const mW = clamp(Math.round(width), 320, 960);
      const mH = clamp(Math.round(horizonY), 220, 620);
      maskCanvas.width = mW;
      maskCanvas.height = mH;
      maskCtx.clearRect(0, 0, mW, mH);

      drawCallback(maskCtx, mW, mH);

      const img = maskCtx.getImageData(0, 0, mW, mH).data;
      const rawCandidates = [];

      for (let y = 2; y < mH - 2; y += 2) {
        for (let x = 2; x < mW - 2; x += 2) {
          const alpha = img[(y * mW + x) * 4 + 3];
          if (alpha > 115) {
            rawCandidates.push([x, y]);
          }
        }
      }

      if (rawCandidates.length === 0) return [];

      // Selección espacial uniforme con distancia mínima adaptativa
      const approxAreaPerPoint = rawCandidates.length * 4 / targetCount;
      let minDist = clamp(Math.sqrt(approxAreaPerPoint) * 0.86, 3.2, 13);
      let chosen = [];

      for (let attempt = 0; attempt < 3; attempt += 1) {
        chosen = [];
        const cell = Math.max(2, minDist);
        const cols = Math.ceil(mW / cell) + 1;
        const rows = Math.ceil(mH / cell) + 1;
        const grid = new Array(cols * rows);
        const minDistSq = minDist * minDist;

        // Recorrido mezclado determinista para evitar sesgo direccional
        const stride = 17;
        const total = rawCandidates.length;
        for (let i = 0; i < total; i += 1) {
          const pt = rawCandidates[(i * stride) % total];
          const px = pt[0];
          const py = pt[1];
          const gx = Math.floor(px / cell);
          const gy = Math.floor(py / cell);

          let tooClose = false;
          for (let ny = Math.max(0, gy - 1); ny <= Math.min(rows - 1, gy + 1) && !tooClose; ny += 1) {
            for (let nx = Math.max(0, gx - 1); nx <= Math.min(cols - 1, gx + 1); nx += 1) {
              const bucket = grid[ny * cols + nx];
              if (bucket) {
                for (let b = 0; b < bucket.length; b += 1) {
                  const dx = bucket[b][0] - px;
                  const dy = bucket[b][1] - py;
                  if (dx * dx + dy * dy < minDistSq) {
                    tooClose = true;
                    break;
                  }
                }
              }
            }
          }

          if (!tooClose) {
            chosen.push([px, py]);
            const idx = gy * cols + gx;
            if (!grid[idx]) grid[idx] = [];
            grid[idx].push([px, py]);
            if (chosen.length >= targetCount) break;
          }
        }

        if (chosen.length >= targetCount * 0.78) break;
        minDist *= 0.78;
      }

      const scaleX = width / mW;
      const scaleY = horizonY / mH;
      const offsetX = 0;
      return chosen.map(([px, py]) => ({
        x: offsetX + px * scaleX,
        y: py * scaleY
      }));
    }

    function buildHeartPoints(count) {
      const cx = width * 0.5;
      const cy = clamp(horizonY * 0.47, 115, horizonY - 75);
      const scale = Math.min(width * 0.0145, horizonY * 0.0142);
      const pts = [];
      const rings = [
        { mult: 1.0, n: Math.round(count * 0.44) },
        { mult: 0.91, n: Math.round(count * 0.32) },
        { mult: 0.82, n: count - Math.round(count * 0.44) - Math.round(count * 0.32) }
      ];

      rings.forEach((ring) => {
        for (let i = 0; i < ring.n; i += 1) {
          const t = (i / ring.n) * Math.PI * 2;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          pts.push({
            x: cx + hx * scale * ring.mult + (Math.random() - 0.5) * 2.2,
            y: cy + hy * scale * ring.mult + (Math.random() - 0.5) * 2.2
          });
        }
      });

      return { points: pts, cx, cy };
    }

    function assignFormationTargets(type, payload) {
      currentFormationArgs = { type, payload };
      formationMode = type;
      const usableSkyTop = 64;
      const usableSkyBottom = horizonY - 18;
      const centerY = (usableSkyTop + usableSkyBottom) * 0.5;

      let points = [];
      let heartCenter = { cx: width * 0.5, cy: centerY };

      if (type === 'corazon') {
        const built = buildHeartPoints(POOL_SIZE - 26);
        points = built.points;
        heartCenter = { cx: built.cx, cy: built.cy };
      } else if (type === 'numero') {
        points = sampleCanvasMaskPoints((mCtx, mW, mH) => {
          const fontSize = Math.round(Math.min(mW * 0.46, mH * 0.62));
          mCtx.fillStyle = '#FFFFFF';
          mCtx.strokeStyle = '#FFFFFF';
          mCtx.lineWidth = Math.max(2, fontSize * 0.02);
          mCtx.textAlign = 'center';
          mCtx.textBaseline = 'middle';
          mCtx.font = `600 italic ${fontSize}px "Cormorant Garamond", Georgia, serif`;
          const cy = Math.round((usableSkyTop / horizonY + 0.88) * 0.5 * mH);
          mCtx.fillText(String(payload), mW * 0.5, cy);
          mCtx.strokeText(String(payload), mW * 0.5, cy);
        }, POOL_SIZE - 40);
      } else if (type === 'letras') {
        const line1 = (payload && payload.line1) || ALBUM_CONFIG.midnightShow.line1;
        const line2 = (payload && payload.line2) || ALBUM_CONFIG.midnightShow.line2;

        points = sampleCanvasMaskPoints((mCtx, mW, mH) => {
          const maxTextW = Math.min(mW * 0.9, 680);
          let size1 = Math.round(Math.min(mH * 0.28, 102));
          if ('letterSpacing' in mCtx) {
            mCtx.letterSpacing = '2px';
          }
          mCtx.font = `500 italic ${size1}px "Cormorant Garamond", Georgia, serif`;
          const measured = mCtx.measureText(line1).width;
          if (measured > maxTextW && measured > 0) {
            size1 = Math.max(34, Math.floor(size1 * (maxTextW / measured)));
          }
          let size2 = Math.max(30, Math.round(size1 * 0.88));
          mCtx.font = `500 italic ${size2}px "Cormorant Garamond", Georgia, serif`;
          const measured2 = mCtx.measureText(line2).width;
          if (measured2 > maxTextW && measured2 > 0) {
            size2 = Math.max(28, Math.floor(size2 * (maxTextW / measured2)));
          }

          mCtx.fillStyle = '#FFFFFF';
          mCtx.textAlign = 'center';
          mCtx.textBaseline = 'middle';

          const topGuard = (usableSkyTop / horizonY) * mH + size1 * 0.54;
          const y1 = Math.max(topGuard, mH * 0.35);
          const y2 = Math.min(mH - size2 * 0.6, y1 + size1 * 1.02);

          mCtx.font = `500 italic ${size1}px "Cormorant Garamond", Georgia, serif`;
          mCtx.fillText(line1, mW * 0.5, y1);

          mCtx.font = `500 italic ${size2}px "Cormorant Garamond", Georgia, serif`;
          mCtx.fillText(line2, mW * 0.5, y2);
        }, POOL_SIZE - 24);
      }

      if (points.length === 0) return;

      // Ordenar puntos por X para transiciones fluidas y coherentes entre figuras
      points.sort((a, b) => a.x - b.x || a.y - b.y);
      const sortedLanterns = lanterns.slice().sort((a, b) => a.x - b.x || a.y - b.y);

      for (let i = 0; i < sortedLanterns.length; i += 1) {
        const l = sortedLanterns[i];
        if (i < points.length) {
          l.inFormation = true;
          l.baseTx = points[i].x;
          l.baseTy = points[i].y;
          l.tx = points[i].x;
          l.ty = points[i].y;
          l.heartCx = heartCenter.cx;
          l.heartCy = heartCenter.cy;
        } else {
          // Un pequeño grupo queda flotando suavemente en el horizonte como ambiente
          l.inFormation = false;
        }
      }
    }

    function recomputeCurrentFormation() {
      if (currentFormationArgs && formationMode !== 'none') {
        assignFormationTargets(currentFormationArgs.type, currentFormationArgs.payload);
      }
    }

    function releaseFormationToAmbient() {
      formationMode = 'none';
      formationPulseActive = false;
      currentFormationArgs = null;
      lanterns.forEach((l) => {
        l.inFormation = false;
      });
    }

    /* ----------------------------------------------------------------------
       FUEGOS ARTIFICIALES Y CHISPAS EN EL CIELO
       ---------------------------------------------------------------------- */

    function spawnFireworkBurst(customX, customY) {
      const bx = customX !== undefined ? customX : width * (0.14 + Math.random() * 0.72);
      const by = customY !== undefined ? customY : lerp(72, horizonY * 0.58, Math.random());
      const rayCount = 34 + Math.floor(Math.random() * 12);
      const palette = [
        [255, 246, 214],
        [255, 214, 118],
        [246, 174, 188]
      ];
      const tint = palette[Math.floor(Math.random() * palette.length)];
      const rays = [];

      for (let i = 0; i < rayCount; i += 1) {
        const angle = (Math.PI * 2 * i) / rayCount + (Math.random() - 0.5) * 0.1;
        const speed = 1.9 + Math.random() * 2.5;
        rays.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          trailLen: 5.5 + Math.random() * 3.5
        });
      }

      fireworks.push({
        cx: bx,
        cy: by,
        age: 0,
        maxAge: 68,
        tint,
        rays
      });
    }

    function spawnLanternSparkBurst(x, y, count = 12) {
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.5 + Math.random() * 1.7;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.35,
          life: 1,
          decay: 0.022 + Math.random() * 0.018,
          size: 1.2 + Math.random() * 1.8
        });
      }
    }

    /* ----------------------------------------------------------------------
       RENDERIZADO CAPA POR CAPA DEL PAISAJE LACUSTRE
       ---------------------------------------------------------------------- */

    function drawSkyAndStars() {
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, lerpRgb([9, 8, 26], [4, 3, 13], nightMix));
      skyGrad.addColorStop(0.36, lerpRgb([38, 19, 64], [17, 10, 36], nightMix));
      skyGrad.addColorStop(0.68, lerpRgb([112, 39, 93], [46, 22, 54], nightMix));
      skyGrad.addColorStop(0.88, lerpRgb([196, 82, 86], [84, 42, 64], nightMix));
      skyGrad.addColorStop(1, lerpRgb([240, 146, 78], [116, 63, 72], nightMix));

      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, horizonY + 2);

      // Estrellas finas en la mitad superior del cielo
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const twinkle = 0.55 + 0.45 * Math.sin(elapsedClock * s.speed + s.phase);
        const a = s.alpha * twinkle * (0.72 + nightMix * 0.28);
        ctx.fillStyle = `rgba(238, 234, 255, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawHillsAndFarLights() {
      const ridgeBackColor = lerpRgb([46, 23, 62], [22, 12, 36], nightMix);
      const ridgeFrontColor = lerpRgb([28, 15, 44], [13, 8, 25], nightMix);
      const hillScale = clamp(height * 0.095, 44, 88);

      // Cordillera suave trasera (con valle central detrás de la pareja y colina alta a la derecha)
      ctx.fillStyle = ridgeBackColor;
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(0, horizonY - hillScale * 0.34);
      ctx.bezierCurveTo(
        width * 0.14, horizonY - hillScale * 0.52,
        width * 0.28, horizonY - hillScale * 0.18,
        width * 0.46, horizonY - hillScale * 0.2
      );
      ctx.bezierCurveTo(
        width * 0.58, horizonY - hillScale * 0.22,
        width * 0.68, horizonY - hillScale * 0.94,
        width * 0.81, horizonY - hillScale * 0.88
      );
      ctx.bezierCurveTo(
        width * 0.9, horizonY - hillScale * 0.82,
        width * 0.96, horizonY - hillScale * 0.44,
        width, horizonY - hillScale * 0.48
      );
      ctx.lineTo(width, horizonY + 2);
      ctx.closePath();
      ctx.fill();

      // Colina cercana junto a la orilla opuesta
      ctx.fillStyle = ridgeFrontColor;
      ctx.beginPath();
      ctx.moveTo(0, horizonY + 2);
      ctx.lineTo(0, horizonY - hillScale * 0.16);
      ctx.bezierCurveTo(
        width * 0.18, horizonY - hillScale * 0.26,
        width * 0.34, horizonY - hillScale * 0.48,
        width * 0.5, horizonY - hillScale * 0.09
      );
      ctx.bezierCurveTo(
        width * 0.65, horizonY - hillScale * 0.06,
        width * 0.8, horizonY - hillScale * 0.42,
        width, horizonY - hillScale * 0.24
      );
      ctx.lineTo(width, horizonY + 2);
      ctx.closePath();
      ctx.fill();

      // Lucecitas doradas distantes en la orilla opuesta
      for (let i = 0; i < shoreLights.length; i += 1) {
        const sl = shoreLights[i];
        const flicker = 0.78 + 0.22 * Math.sin(elapsedClock * 0.0024 + sl.phase);
        const alpha = sl.alpha * flicker;
        const ly = horizonY - 1.5;

        ctx.fillStyle = `rgba(245, 168, 76, ${(alpha * 0.28).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sl.x, ly, sl.size * 3.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 228, 152, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sl.x, ly, sl.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawLakeAndReflections() {
      const lakeHeight = Math.max(40, waterBottomY - horizonY);
      const waterGrad = ctx.createLinearGradient(0, horizonY, 0, waterBottomY);
      waterGrad.addColorStop(0, lerpRgb([178, 86, 102], [68, 36, 62], nightMix));
      waterGrad.addColorStop(0.24, lerpRgb([112, 52, 98], [44, 24, 54], nightMix));
      waterGrad.addColorStop(0.62, lerpRgb([54, 29, 72], [23, 14, 38], nightMix));
      waterGrad.addColorStop(1, lerpRgb([12, 8, 24], [7, 5, 16], nightMix));

      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, horizonY, width, lakeHeight + 4);

      // Ondas horizontales suaves del lago
      for (let i = 0; i < waterRipples.length; i += 1) {
        const rp = waterRipples[i];
        const ry = horizonY + rp.t * lakeHeight;
        const wave = Math.sin(elapsedClock * 0.0014 + rp.phase) * 10;
        const rw = width * rp.span;
        const rx = width * (0.5 + rp.xOffset) - rw * 0.5 + wave;
        const alpha = (1 - rp.t) * lerp(0.18, 0.09, nightMix);

        ctx.fillStyle = `rgba(255, 198, 136, ${alpha.toFixed(3)})`;
        ctx.fillRect(rx, ry, rw, 1.1);
      }

      // Reflejos dinámicos en tiempo real de faroles y formaciones sobre el agua
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, horizonY, width, lakeHeight);
      ctx.clip();
      ctx.globalCompositeOperation = 'lighter';

      const activeAmbientLimit = Math.round(ambientCurrentCount);

      for (let i = 0; i < POOL_SIZE; i += 1) {
        const l = lanterns[i];
        const isVisible = l.inFormation || i < activeAmbientLimit;
        if (!isVisible || l.y > horizonY + 4) continue;

        const distAbove = Math.max(0, horizonY - l.y);
        const normDist = clamp(distAbove / Math.max(1, horizonY), 0, 1);

        if (l.inFormation) {
          // Reflejo invertido nítido en el agua para 3, 2, 1, Corazón y Feliz 2027
          const ry = horizonY + 8 + normDist * (lakeHeight * 0.78);
          if (ry < waterBottomY) {
            const rippleShift = Math.sin(ry * 0.34 + elapsedClock * 0.0042) * 3.1;
            const rx = l.x + rippleShift;
            ctx.fillStyle = 'rgba(255, 196, 98, 0.32)';
            ctx.beginPath();
            ctx.ellipse(rx, ry, 4.6, 1.55, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          // Estelas cálidas onduladas para los faroles flotantes libres
          const ry = horizonY + 6 + normDist * (lakeHeight * 0.82);
          if (ry < waterBottomY) {
            const shimmer = Math.sin(elapsedClock * 0.003 + l.phase) * 4;
            const alpha = (0.07 + l.depth * 0.11) * (1 - normDist * 0.45);
            const rx = l.x + shimmer;
            const rxRadius = (5 + l.depth * 9) * (1 + l.flare * 0.6);
            ctx.fillStyle = `rgba(250, 184, 84, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.ellipse(rx, ry, rxRadius, 1.7, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Reflejo del farol principal al despegar o del farol especial que desciende
      [heroLantern, descendedLantern].forEach((special) => {
        if (!special || !special.active || special.y > horizonY) return;
        const norm = clamp((horizonY - special.y) / Math.max(1, horizonY), 0, 1);
        const baseRy = horizonY + 10 + norm * (lakeHeight * 0.72);
        for (let k = 0; k < 4; k += 1) {
          const ry = baseRy + k * 5.5;
          if (ry >= waterBottomY) break;
          const shift = Math.sin(elapsedClock * 0.0036 + k * 1.4) * (3 + k);
          ctx.fillStyle = `rgba(255, 206, 114, ${(0.22 - k * 0.045).toFixed(3)})`;
          ctx.beginPath();
          ctx.ellipse(special.x + shift, ry, 14 - k * 2, 2.1, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Resplandor de los fuegos artificiales en la superficie del agua
      for (let f = 0; f < fireworks.length; f += 1) {
        const fw = fireworks[f];
        const lifeRatio = 1 - fw.age / fw.maxAge;
        if (lifeRatio <= 0) continue;
        const norm = clamp((horizonY - fw.cy) / Math.max(1, horizonY), 0, 1);
        const ry = horizonY + 12 + norm * (lakeHeight * 0.65);
        ctx.fillStyle = `rgba(${fw.tint[0]}, ${fw.tint[1]}, ${fw.tint[2]}, ${(lifeRatio * 0.14).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(fw.cx, ry, 28, 7, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    function drawFireworksAndSparks() {
      if (fireworks.length === 0 && sparks.length === 0) return;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      for (let f = 0; f < fireworks.length; f += 1) {
        const fw = fireworks[f];
        const life = clamp(1 - fw.age / fw.maxAge, 0, 1);
        ctx.strokeStyle = `rgba(${fw.tint[0]}, ${fw.tint[1]}, ${fw.tint[2]}, ${(life * 0.92).toFixed(3)})`;
        ctx.lineWidth = 1.75;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let r = 0; r < fw.rays.length; r += 1) {
          const ray = fw.rays[r];
          const tailScale = ray.trailLen * (0.4 + life * 0.8);
          ctx.moveTo(ray.x - ray.vx * tailScale, ray.y - ray.vy * tailScale);
          ctx.lineTo(ray.x, ray.y);
        }
        ctx.stroke();

        // Destello cálido central al estallar
        if (fw.age < 18) {
          const flashAlpha = (1 - fw.age / 18) * 0.45;
          ctx.fillStyle = `rgba(255, 245, 210, ${flashAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(fw.cx, fw.cy, 8 + fw.age * 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = 0; i < sparks.length; i += 1) {
        const sp = sparks[i];
        ctx.fillStyle = `rgba(255, 230, 156, ${clamp(sp.life, 0, 1).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    function drawLanterns() {
      const activeAmbientLimit = Math.round(ambientCurrentCount);

      for (let i = 0; i < POOL_SIZE; i += 1) {
        const l = lanterns[i];
        const isVisible = l.inFormation || i < activeAmbientLimit;
        if (!isVisible) continue;

        if (l.inFormation) {
          const size = formationMode === 'letras'
            ? (width < 480 ? 8.2 : 9.8)
            : (width < 480 ? 10.2 : 12.2);
          ctx.drawImage(sprites.ember, l.x - size * 0.5, l.y - size * 0.5, size, size);
        } else {
          const flareBoost = 1 + l.flare * 0.36;
          const useDetailed = l.depth > 0.92;
          const sprite = useDetailed ? sprites.detailed : sprites.medium;
          const baseW = useDetailed ? 38 : 24;
          const baseH = useDetailed ? 44 : 28;
          const drawW = baseW * l.depth * flareBoost;
          const drawH = baseH * l.depth * flareBoost;

          ctx.globalAlpha = clamp(0.55 + l.depth * 0.45, 0, 1);
          ctx.drawImage(sprite, l.x - drawW * 0.5, l.y - drawH * 0.5, drawW, drawH);
          ctx.globalAlpha = 1;
        }
      }

      // Farol principal recién encendido por Luis y Stephany
      if (heroLantern && heroLantern.active) {
        const w = 52 * heroLantern.scale;
        const h = 60 * heroLantern.scale;
        ctx.drawImage(sprites.detailed, heroLantern.x - w * 0.5, heroLantern.y - h * 0.5, w, h);
      }

      // Farol especial que baja para Stephany al final de medianoche
      if (descendedLantern && descendedLantern.active) {
        const bob = Math.sin(elapsedClock * 0.003) * 3.5;
        const w = 54;
        const h = 62;
        ctx.drawImage(
          sprites.detailed,
          descendedLantern.x - w * 0.5,
          descendedLantern.y + bob - h * 0.5,
          w,
          h
        );
      }
    }

    function updateSimulation(dtMs) {
      const dtFactor = clamp(dtMs / 16.667, 0.25, 2.5);
      elapsedClock += dtMs;

      nightMix = lerp(nightMix, targetNightMix, 0.045 * dtFactor);
      ambientCurrentCount = lerp(ambientCurrentCount, ambientTargetCount, 0.025 * dtFactor);

      // Pulso rítmico del corazón de faroles en medianoche
      let heartPulseScale = 1;
      if (formationMode === 'corazon' && formationPulseActive) {
        formationPulsePhase += dtMs * 0.0036;
        const s = Math.sin(formationPulsePhase);
        heartPulseScale = 1 + 0.056 * s * s;
      }

      const activeAmbientLimit = Math.round(ambientCurrentCount);

      for (let i = 0; i < POOL_SIZE; i += 1) {
        const l = lanterns[i];

        if (l.inFormation) {
          let goalX = l.baseTx;
          let goalY = l.baseTy;
          if (formationMode === 'corazon') {
            goalX = l.heartCx + (l.baseTx - l.heartCx) * heartPulseScale;
            goalY = l.heartCy + (l.baseTy - l.heartCy) * heartPulseScale;
          }
          const driftX = Math.sin(elapsedClock * 0.0022 + l.phase) * 0.7;
          const driftY = Math.cos(elapsedClock * 0.002 + l.phase) * 0.7;
          l.x = lerp(l.x, goalX + driftX, 0.085 * dtFactor);
          l.y = lerp(l.y, goalY + driftY, 0.085 * dtFactor);
        } else if (i < activeAmbientLimit) {
          l.y += l.vy * dtFactor;
          l.x += (l.vx + Math.sin(elapsedClock * l.swayFreq + l.phase) * l.swayAmp * 0.35) * dtFactor;
          if (l.flare > 0.005) {
            l.flare *= Math.pow(0.93, dtFactor);
          } else {
            l.flare = 0;
          }

          if (l.y < -36 || l.x < -40 || l.x > width + 40) {
            resetAmbientLantern(l, false);
          }
        }
      }

      // Ascenso del primer farol encendido juntos
      if (heroLantern && heroLantern.active) {
        heroLantern.y += heroLantern.vy * dtFactor;
        heroLantern.x += Math.sin(elapsedClock * 0.0022) * 0.24 * dtFactor;
        heroLantern.scale = Math.max(0.62, heroLantern.scale - 0.0007 * dtFactor);
        if (heroLantern.y < -50) {
          heroLantern.active = false;
        }
      }

      // Descenso suave del farol especial al cierre
      if (descendedLantern && descendedLantern.active) {
        descendedLantern.x = lerp(descendedLantern.x, width * 0.5, 0.05 * dtFactor);
        descendedLantern.y = lerp(descendedLantern.y, descendedLantern.targetY, 0.042 * dtFactor);
      }

      // Fuegos artificiales automáticos durante el corazón y el saludo de medianoche
      if (fireworkIntensity > 0 && elapsedClock >= nextFireworkTime) {
        spawnFireworkBurst();
        if (fireworkIntensity === 2 && Math.random() > 0.42) {
          spawnFireworkBurst();
        }
        const gap = fireworkIntensity === 2 ? 520 + Math.random() * 440 : 1050 + Math.random() * 650;
        nextFireworkTime = elapsedClock + gap;
      }

      for (let f = fireworks.length - 1; f >= 0; f -= 1) {
        const fw = fireworks[f];
        fw.age += dtFactor;
        for (let r = 0; r < fw.rays.length; r += 1) {
          const ray = fw.rays[r];
          ray.x += ray.vx * dtFactor;
          ray.y += ray.vy * dtFactor;
          ray.vx *= Math.pow(0.962, dtFactor);
          ray.vy = ray.vy * Math.pow(0.962, dtFactor) + 0.028 * dtFactor;
        }
        if (fw.age >= fw.maxAge) {
          fireworks.splice(f, 1);
        }
      }

      for (let s = sparks.length - 1; s >= 0; s -= 1) {
        const sp = sparks[s];
        sp.x += sp.vx * dtFactor;
        sp.y += sp.vy * dtFactor;
        sp.life -= sp.decay * dtFactor;
        if (sp.life <= 0) {
          sparks.splice(s, 1);
        }
      }
    }

    function renderFrame() {
      ctx.clearRect(0, 0, width, height);
      drawSkyAndStars();
      drawHillsAndFarLights();
      drawLakeAndReflections();
      drawFireworksAndSparks();
      drawLanterns();
    }

    function loop(now) {
      if (userPausedSky || document.hidden) {
        rafId = null;
        return;
      }
      const dt = now - lastFrameTime;
      lastFrameTime = now;
      updateSimulation(dt);
      renderFrame();
      rafId = window.requestAnimationFrame(loop);
    }

    function startLoop() {
      if (userPausedSky) {
        renderFrame();
        return;
      }
      if (!rafId) {
        lastFrameTime = performance.now();
        rafId = window.requestAnimationFrame(loop);
      }
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function syncSkyPauseUI() {
      if (lakesideWorld) {
        lakesideWorld.dataset.skyPaused = String(userPausedSky);
      }
      if (skyMotionToggle) {
        skyMotionToggle.setAttribute('aria-pressed', String(userPausedSky));
        skyMotionToggle.setAttribute(
          'aria-label',
          userPausedSky
            ? 'Reanudar animación de faroles en el cielo'
            : 'Pausar animación de faroles en el cielo'
        );
      }
    }

    if (skyMotionToggle) {
      skyMotionToggle.addEventListener('click', () => {
        userPausedSky = !userPausedSky;
        syncSkyPauseUI();
        if (userPausedSky) {
          stopLoop();
          renderFrame();
        } else {
          startLoop();
        }
      });
    }

    // Interacción: tocar un farol flotante en el cielo abierto para leer su deseo
    document.addEventListener('click', (event) => {
      const interactiveHit = event.target.closest(
        'button, a, input, label, select, textarea, .polaroid-card, .letter-paper, .envelope-cover, .voice-keepsake, .twilight-panel, .closing-scrim, .volume-popover, .chapter-menu-popover, .lightbox'
      );
      if (interactiveHit) return;

      const px = event.clientX;
      const py = event.clientY;

      // Si tocó el farol especial que bajó para ella en el cierre
      if (descendedLantern && descendedLantern.active) {
        const dx = px - descendedLantern.x;
        const dy = py - descendedLantern.y;
        if (dx * dx + dy * dy <= 44 * 44) {
          spawnLanternSparkBurst(descendedLantern.x, descendedLantern.y, 16);
          if (typeof revealNextHeartPhraseExternal === 'function') {
            const phrase = revealNextHeartPhraseExternal();
            if (phrase) showSkyWhisper(phrase, 4200);
          }
          renderFrame();
          return;
        }
      }

      if (py > horizonY + 12) return;

      const activeAmbientLimit = Math.round(ambientCurrentCount);
      let bestLantern = null;
      let bestDistSq = 40 * 40;

      for (let i = 0; i < POOL_SIZE; i += 1) {
        const l = lanterns[i];
        const isVisible = l.inFormation || i < activeAmbientLimit;
        if (!isVisible) continue;
        const dx = px - l.x;
        const dy = py - l.y;
        const dSq = dx * dx + dy * dy;
        if (dSq < bestDistSq) {
          bestDistSq = dSq;
          bestLantern = l;
        }
      }

      if (bestLantern) {
        bestLantern.flare = 1;
        spawnLanternSparkBurst(bestLantern.x, bestLantern.y, 14);
        const wish = pullNextLanternWish();
        if (wish) showSkyWhisper(wish, 4000);
        if (userPausedSky) renderFrame();
      }
    });

    // Coreografía completa de medianoche (3 -> 2 -> 1 -> Corazón -> Feliz 2027 mi loquita)
    let activeMidnightRun = null;

    function cancelMidnightShow() {
      if (activeMidnightRun) {
        activeMidnightRun.cancelled = true;
        activeMidnightRun.timers.forEach((id) => window.clearTimeout(id));
        activeMidnightRun = null;
      }
      fireworkIntensity = 0;
      formationPulseActive = false;
      document.body.classList.remove('is-midnight-theater');
      const theaterBar = document.getElementById('midnightTheaterBar');
      if (theaterBar) theaterBar.hidden = true;
    }

    async function runMidnightShow({ onComplete } = {}) {
      cancelMidnightShow();
      const runState = { cancelled: false, timers: [] };
      activeMidnightRun = runState;

      // Si el cielo estaba en pausa, reactivarlo temporalmente salvo que prefiera movimiento reducido
      if (userPausedSky && !prefersReducedMotion.matches) {
        userPausedSky = false;
        syncSkyPauseUI();
        startLoop();
      }

      midnightLocked = true;
      targetNightMix = 1;
      descendedLantern = null;

      if (lakesideWorld) {
        lakesideWorld.dataset.pose = 'embrace';
        lakesideWorld.dataset.lanternLit = 'true';
        lakesideWorld.dataset.dimShore = 'false';
      }

      // Modo movimiento reducido: mostrar saludo final directamente sin parpadeos ni espera larga
      if (prefersReducedMotion.matches) {
        nightMix = 1;
        assignFormationTargets('letras', ALBUM_CONFIG.midnightShow);
        lanterns.forEach((l) => {
          if (l.inFormation) {
            l.x = l.baseTx;
            l.y = l.baseTy;
          }
        });
        descendedLantern = {
          active: true,
          x: width * 0.5,
          y: Math.max(120, horizonY - 46),
          targetY: Math.max(120, horizonY - 46)
        };
        renderFrame();
        if (typeof onComplete === 'function') onComplete();
        return;
      }

      const theaterBar = document.getElementById('midnightTheaterBar');
      document.body.classList.add('is-midnight-theater');
      if (theaterBar) theaterBar.hidden = false;

      // Cuenta regresiva 3 -> 2 -> 1
      const counts = ['3', '2', '1'];
      for (let c = 0; c < counts.length; c += 1) {
        assignFormationTargets('numero', counts[c]);
        const ok = await waitMs(1250, runState);
        if (!ok) return;
      }

      // Corazón gigante latiendo + primeros fuegos artificiales
      assignFormationTargets('corazon');
      formationPulsePhase = 0;
      formationPulseActive = true;
      fireworkIntensity = 1;
      nextFireworkTime = elapsedClock + 120;
      if (!(await waitMs(2550, runState))) return;

      // Saludo "Feliz 2027 / mi loquita" con fuegos artificiales y reflejo en el lago
      formationPulseActive = false;
      fireworkIntensity = 2;
      spawnFireworkBurst(width * 0.22, horizonY * 0.26);
      spawnFireworkBurst(width * 0.78, horizonY * 0.24);
      nextFireworkTime = elapsedClock + 480;
      assignFormationTargets('letras', ALBUM_CONFIG.midnightShow);
      if (!(await waitMs(3500, runState))) return;

      // Desciende un farol especial con corazón sobre la silueta de los dos
      fireworkIntensity = 0;
      const targetHoverY = clamp(horizonY - 42, 110, horizonY - 26);
      descendedLantern = {
        active: true,
        x: width * 0.5,
        y: Math.max(78, horizonY * 0.42),
        targetY: targetHoverY
      };
      showSkyWhisper('Este farol bajó para ti. Toca el corazón para leer cada mensaje.', 4200);

      if (!(await waitMs(1100, runState))) return;

      document.body.classList.remove('is-midnight-theater');
      if (theaterBar) theaterBar.hidden = true;
      activeMidnightRun = null;

      if (typeof onComplete === 'function') {
        onComplete();
      }
    }

    // Inicializar motor
    buildSprites();
    measureLayout();
    syncSkyPauseUI();
    renderFrame();
    startLoop();

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        measureLayout();
        renderFrame();
      }, 140);
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    });

    if (typeof prefersReducedMotion.addEventListener === 'function') {
      prefersReducedMotion.addEventListener('change', (e) => {
        userPausedSky = e.matches;
        syncSkyPauseUI();
        if (userPausedSky) {
          stopLoop();
          renderFrame();
        } else {
          startLoop();
        }
      });
    }

    return {
      isFirstLit: () => firstLanternReleased,

      setIgnitionProgress(progress) {
        if (!lakesideWorld || firstLanternReleased) return;
        lakesideWorld.style.setProperty('--ignition', clamp(progress, 0, 1).toFixed(3));
      },

      releaseFirstLantern() {
        if (firstLanternReleased) return;
        firstLanternReleased = true;

        let startX = width * 0.5;
        let startY = horizonY + 18;
        if (lanternOriginAnchor) {
          const rect = lanternOriginAnchor.getBoundingClientRect();
          if (rect.width >= 0 && rect.top > 40) {
            startX = rect.left + rect.width * 0.5;
            startY = rect.top + rect.height * 0.5;
          }
        }

        if (lakesideWorld) {
          lakesideWorld.style.setProperty('--ignition', '1');
          lakesideWorld.dataset.lanternLit = 'true';
          lakesideWorld.dataset.pose = 'embrace';
        }

        heroLantern = {
          active: true,
          x: startX,
          y: startY,
          vy: -0.78,
          scale: 1
        };

        spawnLanternSparkBurst(startX, startY, 18);
        ambientTargetCount = 158;

        showSkyWhisper('Lleva un deseo para ti...', 2200);
        window.setTimeout(() => {
          if (!activeMidnightRun) {
            showSkyWhisper('Y no viaja solo', 2600);
          }
        }, 2350);

        if (userPausedSky) renderFrame();
      },

      spawnWishLantern() {
        const spawnX = width * (0.28 + Math.random() * 0.44);
        const spawnY = horizonY - 12;
        const candidate = lanterns[Math.floor(Math.random() * Math.min(80, POOL_SIZE))];
        if (candidate && !candidate.inFormation) {
          candidate.x = spawnX;
          candidate.y = spawnY;
          candidate.depth = 1.05;
          candidate.flare = 1;
        }
        spawnLanternSparkBurst(spawnX, spawnY - 16, 15);
        const wish = pullNextLanternWish();
        if (wish) showSkyWhisper(wish, 4100);
        if (userPausedSky) renderFrame();
      },

      setChapterSky(chapterNum) {
        const skyMap = {
          1: 0.0,
          2: 0.16,
          3: 0.28,
          4: 0.46,
          5: 0.68,
          6: 0.92
        };
        chapterNightTarget = skyMap[chapterNum] !== undefined ? skyMap[chapterNum] : 0.2;

        if (chapterNum !== 6 && formationMode !== 'none') {
          cancelMidnightShow();
          releaseFormationToAmbient();
          midnightLocked = false;
        }

        if (!midnightLocked) {
          targetNightMix = chapterNightTarget;
        }

        // Atenuar sutilmente la orilla en capítulos de lectura densa (3 y 5)
        if (lakesideWorld) {
          const dimShore = chapterNum === 3 || chapterNum === 5;
          lakesideWorld.dataset.dimShore = String(dimShore);
          if (chapterNum > 1 && !firstLanternReleased) {
            // Si avanzó haciendo scroll directo, pasar la pareja al abrazo y llenar suavemente el cielo
            lakesideWorld.dataset.pose = 'embrace';
            lakesideWorld.dataset.lanternLit = 'true';
            firstLanternReleased = true;
            ambientTargetCount = 148;
            syncIgniteButtonAfterRelease();
          }
        }
      },

      runMidnightShow,
      cancelMidnightShow
    };
  })();

  /* ------------------------------------------------------------------------
     2. MÚSICA PERSISTENTE (AUTOPLAY + DESBLOQUEO AL PRIMER TOQUE)
     ------------------------------------------------------------------------ */

  const bgMusic = document.getElementById('bgMusic');
  const musicDock = document.getElementById('musicDock');
  const musicToggle = document.getElementById('musicToggle');
  const musicLabel = document.getElementById('musicLabel');
  const welcomeAudioNote = document.getElementById('welcomeAudioNote');
  const volumeToggle = document.getElementById('volumeToggle');
  const volumePopover = document.getElementById('volumePopover');
  const muteToggle = document.getElementById('muteToggle');
  const musicVolume = document.getElementById('musicVolume');
  const volumeValue = document.getElementById('volumeValue');
  const musicStatus = document.getElementById('musicStatus');

  let userManuallyPaused = false;
  let musicPausedForVoice = false;
  let isStartingMusic = false;
  let targetMusicVolume = ALBUM_CONFIG.music.defaultVolume;
  let fadeRafId = null;

  function showMusicStatus(message) {
    if (!musicStatus) return;
    musicStatus.textContent = message;
    musicStatus.hidden = !message;
  }

  function updateMusicUI() {
    const isPlaying = Boolean(bgMusic && !bgMusic.paused && !bgMusic.ended);

    if (musicDock) {
      musicDock.dataset.playing = String(isPlaying);
    }
    if (musicToggle) {
      musicToggle.setAttribute('aria-pressed', String(isPlaying));
      musicToggle.setAttribute(
        'aria-label',
        isPlaying ? 'Pausar música de fondo' : 'Reproducir música de fondo'
      );
    }
    if (musicLabel) {
      musicLabel.textContent = isPlaying ? 'Pausar' : 'Música';
    }
    if (welcomeAudioNote) {
      if (isPlaying) {
        welcomeAudioNote.textContent = 'Nuestra canción ya está sonando junto al lago';
      } else if (userManuallyPaused) {
        welcomeAudioNote.textContent = 'Música en pausa (puedes activarla arriba cuando quieras)';
      } else {
        welcomeAudioNote.textContent = 'Al encender el farol o comenzar sonará nuestra canción';
      }
    }
  }

  function updateVolumeUI() {
    if (!bgMusic) return;
    const isMuted = bgMusic.muted || targetMusicVolume === 0;
    const percent = isMuted ? 0 : Math.round(targetMusicVolume * 100);

    if (volumeToggle) {
      volumeToggle.dataset.muted = String(isMuted);
    }
    if (muteToggle) {
      muteToggle.setAttribute('aria-pressed', String(isMuted));
      muteToggle.textContent = isMuted ? 'Activar sonido' : 'Silenciar';
    }
    if (musicVolume) {
      musicVolume.value = String(isMuted ? 0 : targetMusicVolume);
    }
    if (volumeValue) {
      volumeValue.textContent = `${percent}%`;
    }
  }

  function fadeInMusicVolume() {
    if (!bgMusic || bgMusic.muted) return;
    if (fadeRafId) window.cancelAnimationFrame(fadeRafId);

    const startVol = 0.08;
    const goalVol = targetMusicVolume;
    const startTime = performance.now();
    const duration = 1200;

    try {
      bgMusic.volume = Math.min(startVol, goalVol);
    } catch (e) {
      return;
    }

    function step(now) {
      if (!bgMusic || bgMusic.paused || bgMusic.muted) {
        fadeRafId = null;
        return;
      }
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      try {
        bgMusic.volume = startVol + (goalVol - startVol) * eased;
      } catch (e) {
        fadeRafId = null;
        return;
      }
      if (progress < 1) {
        fadeRafId = window.requestAnimationFrame(step);
      } else {
        fadeRafId = null;
      }
    }

    fadeRafId = window.requestAnimationFrame(step);
  }

  async function attemptStartMusic({ fadeIn = true, silentFail = false } = {}) {
    if (!bgMusic || userManuallyPaused || !bgMusic.paused || isStartingMusic) return false;
    isStartingMusic = true;

    try {
      if (fadeIn && !bgMusic.muted) {
        bgMusic.volume = Math.min(0.08, targetMusicVolume);
      } else {
        bgMusic.volume = targetMusicVolume;
      }
      await bgMusic.play();
      showMusicStatus('');
      if (fadeIn) fadeInMusicVolume();
      updateMusicUI();
      return true;
    } catch (error) {
      if (!silentFail) {
        showMusicStatus('No se pudo reproducir la música. Verifica que assets/musica.mpeg exista.');
      }
      updateMusicUI();
      return false;
    } finally {
      isStartingMusic = false;
    }
  }

  async function toggleBackgroundMusic() {
    if (!bgMusic) return;

    if (!bgMusic.paused) {
      userManuallyPaused = true;
      musicPausedForVoice = false;
      if (fadeRafId) window.cancelAnimationFrame(fadeRafId);
      bgMusic.pause();
      updateMusicUI();
      return;
    }

    userManuallyPaused = false;
    showMusicStatus('');
    await attemptStartMusic({ fadeIn: false, silentFail: false });
  }

  function initMusicPlayer() {
    if (!bgMusic) return;

    populateAudioSources(bgMusic, ALBUM_CONFIG.music.sources);
    bgMusic.volume = targetMusicVolume;
    updateVolumeUI();
    updateMusicUI();

    bgMusic.addEventListener('play', updateMusicUI);
    bgMusic.addEventListener('pause', updateMusicUI);
    bgMusic.addEventListener('canplay', () => showMusicStatus(''));

    attemptStartMusic({ fadeIn: true, silentFail: true }).then((started) => {
      if (started) return;

      const unlockOnFirstGesture = (event) => {
        if (userManuallyPaused) {
          cleanupUnlockListeners();
          return;
        }
        const voiceBtn = document.getElementById('voiceToggle');
        const clickedControls =
          (musicToggle && musicToggle.contains(event.target)) ||
          (volumeToggle && volumeToggle.contains(event.target)) ||
          (volumePopover && volumePopover.contains(event.target)) ||
          (voiceBtn && voiceBtn.contains(event.target));

        if (clickedControls) {
          cleanupUnlockListeners();
          return;
        }

        attemptStartMusic({ fadeIn: true, silentFail: true }).then((ok) => {
          if (ok) cleanupUnlockListeners();
        });
      };

      const cleanupUnlockListeners = () => {
        document.removeEventListener('click', unlockOnFirstGesture, true);
        document.removeEventListener('touchend', unlockOnFirstGesture, true);
        document.removeEventListener('keydown', unlockOnFirstGesture, true);
      };

      document.addEventListener('click', unlockOnFirstGesture, { capture: true });
      document.addEventListener('touchend', unlockOnFirstGesture, { capture: true, passive: true });
      document.addEventListener('keydown', unlockOnFirstGesture, { capture: true });
    });

    if (musicToggle) {
      musicToggle.addEventListener('click', toggleBackgroundMusic);
    }

    if (volumeToggle && volumePopover) {
      volumeToggle.addEventListener('click', () => {
        const willOpen = volumePopover.hidden;
        volumePopover.hidden = !willOpen;
        volumeToggle.setAttribute('aria-expanded', String(willOpen));
      });

      document.addEventListener('click', (event) => {
        if (volumePopover.hidden) return;
        if (!volumePopover.contains(event.target) && !volumeToggle.contains(event.target)) {
          volumePopover.hidden = true;
          volumeToggle.setAttribute('aria-expanded', 'false');
        }
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !volumePopover.hidden) {
          volumePopover.hidden = true;
          volumeToggle.setAttribute('aria-expanded', 'false');
          volumeToggle.focus();
        }
      });
    }

    if (musicVolume) {
      musicVolume.addEventListener('input', () => {
        if (fadeRafId) window.cancelAnimationFrame(fadeRafId);
        const nextVol = clamp(Number(musicVolume.value), 0, 1);
        targetMusicVolume = nextVol;
        bgMusic.volume = nextVol;
        bgMusic.muted = nextVol === 0;
        updateVolumeUI();
      });
    }

    if (muteToggle) {
      muteToggle.addEventListener('click', () => {
        if (bgMusic.muted || targetMusicVolume === 0) {
          bgMusic.muted = false;
          if (targetMusicVolume === 0) {
            targetMusicVolume = ALBUM_CONFIG.music.defaultVolume;
          }
          bgMusic.volume = targetMusicVolume;
        } else {
          bgMusic.muted = true;
        }
        updateVolumeUI();
      });
    }
  }

  /* ------------------------------------------------------------------------
     2B. RITUAL DE ENCENDER EL PRIMER FAROL (CAPÍTULO 1 Y DESEOS CAPÍTULO 2)
     ------------------------------------------------------------------------ */

  const igniteLanternBtn = document.getElementById('igniteLanternBtn');
  const igniteLanternLabel = document.getElementById('igniteLanternLabel');
  const wishPromptBtn = document.getElementById('wishPromptBtn');

  function syncIgniteButtonAfterRelease() {
    if (!igniteLanternBtn || !igniteLanternLabel) return;
    igniteLanternBtn.style.setProperty('--hold-progress', '0');
    igniteLanternBtn.classList.remove('is-holding');
    igniteLanternLabel.textContent = 'Pedir otro deseo al cielo';
  }

  function initLanternIgnitionRitual() {
    if (wishPromptBtn) {
      wishPromptBtn.addEventListener('click', () => {
        sceneController.spawnWishLantern();
      });
    }

    if (!igniteLanternBtn) return;

    let holdRaf = null;
    let holdStart = 0;
    let currentProgress = 0;
    let isPointerHolding = false;
    let isAutoCompleting = false;
    const HOLD_DURATION_MS = 950;

    function applyProgress(p) {
      currentProgress = clamp(p, 0, 1);
      igniteLanternBtn.style.setProperty('--hold-progress', currentProgress.toFixed(3));
      sceneController.setIgnitionProgress(currentProgress);
    }

    function completeIgnition() {
      if (holdRaf) window.cancelAnimationFrame(holdRaf);
      holdRaf = null;
      isPointerHolding = false;
      isAutoCompleting = false;
      applyProgress(1);
      attemptStartMusic({ fadeIn: true, silentFail: true });
      sceneController.releaseFirstLantern();
      syncIgniteButtonAfterRelease();
    }

    function autoCompleteSmoothly() {
      if (sceneController.isFirstLit() || isAutoCompleting) return;
      isAutoCompleting = true;
      const fromP = currentProgress;
      const start = performance.now();
      const dur = prefersReducedMotion.matches ? 40 : 620;

      function tick(now) {
        if (sceneController.isFirstLit()) return;
        const t = clamp((now - start) / dur, 0, 1);
        applyProgress(lerp(fromP, 1, t));
        if (t >= 1) {
          completeIgnition();
        } else {
          holdRaf = window.requestAnimationFrame(tick);
        }
      }
      holdRaf = window.requestAnimationFrame(tick);
    }

    function beginHold() {
      if (sceneController.isFirstLit() || isAutoCompleting || isPointerHolding) return;
      isPointerHolding = true;
      igniteLanternBtn.classList.add('is-holding');
      attemptStartMusic({ fadeIn: true, silentFail: true });
      holdStart = performance.now() - currentProgress * HOLD_DURATION_MS;

      function step(now) {
        if (!isPointerHolding) return;
        const p = (now - holdStart) / HOLD_DURATION_MS;
        if (p >= 1) {
          completeIgnition();
          return;
        }
        applyProgress(p);
        holdRaf = window.requestAnimationFrame(step);
      }

      if (prefersReducedMotion.matches) {
        completeIgnition();
      } else {
        holdRaf = window.requestAnimationFrame(step);
      }
    }

    function endHold() {
      if (!isPointerHolding || sceneController.isFirstLit()) return;
      isPointerHolding = false;
      igniteLanternBtn.classList.remove('is-holding');
      if (holdRaf) {
        window.cancelAnimationFrame(holdRaf);
        holdRaf = null;
      }
      // Si hizo un toque corto o ya avanzó bastante, completamos suavemente el encendido
      autoCompleteSmoothly();
    }

    igniteLanternBtn.addEventListener('pointerdown', (event) => {
      if (event.button && event.button !== 0) return;
      if (sceneController.isFirstLit()) return;
      beginHold();
    });

    window.addEventListener('pointerup', endHold);
    window.addEventListener('pointercancel', endHold);

    igniteLanternBtn.addEventListener('click', () => {
      if (sceneController.isFirstLit()) {
        attemptStartMusic({ fadeIn: true, silentFail: true });
        sceneController.spawnWishLantern();
        return;
      }
      // Respaldo completo para activación con teclado (Enter / Space) o clic rápido
      autoCompleteSmoothly();
    });
  }

  /* ------------------------------------------------------------------------
     3. REPRODUCTOR DE AUDIO PERSONAL (CAPÍTULO 5, ANTES DE LA CARTA)
     ------------------------------------------------------------------------ */

  function initVoicePlayer() {
    const voiceAudio = document.getElementById('voiceAudio');
    const voiceCard = document.getElementById('voiceCard');
    const voiceToggle = document.getElementById('voiceToggle');
    const voiceSeek = document.getElementById('voiceSeek');
    const voiceCurrent = document.getElementById('voiceCurrent');
    const voiceDuration = document.getElementById('voiceDuration');
    const voiceNotice = document.getElementById('voiceNotice');
    const voiceTitle = document.getElementById('voiceCardTitle');
    const voiceSubtitle = document.getElementById('voiceSubtitle');

    if (!voiceAudio || !voiceCard || !voiceToggle || !voiceSeek) return;

    if (voiceTitle && ALBUM_CONFIG.voice.title) {
      voiceTitle.textContent = ALBUM_CONFIG.voice.title;
    }
    if (voiceSubtitle && ALBUM_CONFIG.voice.subtitle) {
      voiceSubtitle.textContent = ALBUM_CONFIG.voice.subtitle;
    }

    populateAudioSources(voiceAudio, ALBUM_CONFIG.voice.sources);

    let isScrubbing = false;
    let voiceAvailable = true;

    function setVoiceNotice(message) {
      if (!voiceNotice) return;
      voiceNotice.textContent = message;
      voiceNotice.hidden = !message;
    }

    function updateVoiceUI() {
      const playing = !voiceAudio.paused && !voiceAudio.ended;
      voiceCard.dataset.playing = String(playing);
      voiceToggle.setAttribute('aria-pressed', String(playing));
      voiceToggle.setAttribute(
        'aria-label',
        playing ? 'Pausar mensaje de voz' : 'Reproducir mensaje de voz'
      );
    }

    function syncProgress() {
      if (isScrubbing) return;
      const duration = voiceAudio.duration;
      const current = voiceAudio.currentTime || 0;
      if (voiceCurrent) {
        voiceCurrent.textContent = formatTime(current);
      }
      if (Number.isFinite(duration) && duration > 0) {
        voiceSeek.disabled = false;
        voiceSeek.value = String((current / duration) * 100);
      }
    }

    voiceAudio.addEventListener('loadedmetadata', () => {
      voiceAvailable = true;
      setVoiceNotice('');
      if (voiceDuration) {
        voiceDuration.textContent = formatTime(voiceAudio.duration);
      }
      voiceSeek.disabled = !Number.isFinite(voiceAudio.duration) || voiceAudio.duration <= 0;
      syncProgress();
    });

    voiceAudio.addEventListener('timeupdate', syncProgress);

    voiceAudio.addEventListener('play', () => {
      if (bgMusic && !bgMusic.paused) {
        musicPausedForVoice = true;
        bgMusic.pause();
      }
      updateVoiceUI();
    });

    voiceAudio.addEventListener('pause', updateVoiceUI);

    voiceAudio.addEventListener('ended', () => {
      syncProgress();
      updateVoiceUI();
      if (musicPausedForVoice && bgMusic && !userManuallyPaused) {
        musicPausedForVoice = false;
        bgMusic.play().catch(() => {});
      }
    });

    const sourceNodes = voiceAudio.querySelectorAll('source');
    const lastVoiceSource = sourceNodes[sourceNodes.length - 1];
    if (lastVoiceSource) {
      lastVoiceSource.addEventListener('error', () => {
        voiceAvailable = false;
        voiceSeek.disabled = true;
        if (voiceDuration) voiceDuration.textContent = '--:--';
        setVoiceNotice('Espacio preparado para el mensaje de voz (assets/audio-luis.mp3).');
      });
    }

    voiceToggle.addEventListener('click', async () => {
      if (!voiceAudio.paused) {
        voiceAudio.pause();
        if (musicPausedForVoice && bgMusic && !userManuallyPaused) {
          musicPausedForVoice = false;
          bgMusic.play().catch(() => {});
        }
        return;
      }

      if (!voiceAvailable) {
        voiceAudio.load();
      }

      try {
        await voiceAudio.play();
        voiceAvailable = true;
        setVoiceNotice('');
      } catch (error) {
        setVoiceNotice('No se pudo reproducir el mensaje de voz. Verifica que assets/audio-luis.mp3 exista.');
        updateVoiceUI();
      }
    });

    voiceSeek.addEventListener('pointerdown', () => {
      isScrubbing = true;
    });

    voiceSeek.addEventListener('input', () => {
      const duration = voiceAudio.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;
      const previewTime = (Number(voiceSeek.value) / 100) * duration;
      if (voiceCurrent) {
        voiceCurrent.textContent = formatTime(previewTime);
      }
    });

    const commitSeek = () => {
      isScrubbing = false;
      const duration = voiceAudio.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;
      voiceAudio.currentTime = (Number(voiceSeek.value) / 100) * duration;
    };

    voiceSeek.addEventListener('change', commitSeek);
    voiceSeek.addEventListener('pointerup', commitSeek);
  }

  /* ------------------------------------------------------------------------
     4. GALERÍA POLAROID CON CINTA WASHI Y LIGHTBOX (CAPÍTULO 3)
     ------------------------------------------------------------------------ */

  function initGalleryAndLightbox() {
    const gallery = document.getElementById('polaroidGallery');
    const lightbox = document.getElementById('photoLightbox');
    const lightboxDialog = document.getElementById('lightboxDialog');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxDate = document.getElementById('lightboxDate');
    const lightboxDedication = document.getElementById('lightboxDedication');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    if (!gallery) return;

    const photos = Array.isArray(ALBUM_CONFIG.photos) ? ALBUM_CONFIG.photos : [];
    const tilts = ['-1.6deg', '1.4deg', '-1.1deg', '1.5deg'];
    const tapeTilts = ['-3.5deg', '2.8deg', '-2.2deg', '3.4deg'];
    let activeIndex = -1;
    let lastTrigger = null;

    if (photos.length === 0) {
      const emptyBox = document.createElement('div');
      emptyBox.className = 'polaroid-empty';
      emptyBox.innerHTML = `
        <p>Este espacio está reservado para nuestros recuerdos.</p>
        <p>Agrega tus fotografías en <strong>assets/fotos/</strong> y regístralas en <strong>js/script.js</strong>.</p>
      `;
      gallery.appendChild(emptyBox);
      return;
    }

    function renderLightboxPhoto(index) {
      if (!lightbox || !lightboxImage) return;
      const clamped = (index + photos.length) % photos.length;
      const photo = photos[clamped];
      activeIndex = clamped;

      lightboxImage.src = safeAssetUrl(photo.src);
      lightboxImage.alt = photo.alt || `Recuerdo ${clamped + 1}`;
      if (photo.width && photo.height) {
        lightboxImage.width = photo.width;
        lightboxImage.height = photo.height;
      }

      if (lightboxCounter) {
        lightboxCounter.textContent = `${clamped + 1} / ${photos.length}`;
      }

      const hasDate = Boolean(photo.date && photo.date.trim());
      const hasDedication = Boolean(photo.dedication && photo.dedication.trim());

      if (lightboxDate) {
        lightboxDate.textContent = hasDate ? photo.date.trim() : '';
        lightboxDate.hidden = !hasDate;
      }
      if (lightboxDedication) {
        lightboxDedication.textContent = hasDedication ? photo.dedication.trim() : '';
        lightboxDedication.hidden = !hasDedication;
      }

      const disableNav = photos.length <= 1;
      if (lightboxPrev) lightboxPrev.disabled = disableNav;
      if (lightboxNext) lightboxNext.disabled = disableNav;
    }

    function openLightbox(index, triggerEl) {
      if (!lightbox) return;
      lastTrigger = triggerEl || document.activeElement;
      renderLightboxPhoto(index);
      lightbox.hidden = false;
      document.body.classList.add('is-modal-open');

      window.requestAnimationFrame(() => {
        lightbox.classList.add('is-open');
        if (lightboxClose) lightboxClose.focus();
      });
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.classList.remove('is-open');
      document.body.classList.remove('is-modal-open');

      const finishClose = () => {
        lightbox.hidden = true;
        if (lastTrigger && typeof lastTrigger.focus === 'function') {
          lastTrigger.focus();
        }
      };

      if (prefersReducedMotion.matches) {
        finishClose();
      } else {
        window.setTimeout(finishClose, 210);
      }
    }

    photos.forEach((photo, index) => {
      const item = document.createElement('div');
      item.className = 'polaroid-item';
      item.setAttribute('role', 'listitem');
      item.style.setProperty('--tilt', tilts[index % tilts.length]);
      item.style.setProperty('--tape-tilt', tapeTilts[index % tapeTilts.length]);
      item.style.setProperty('--stagger', `${index * 85}ms`);

      const isLandscape = photo.width && photo.height && photo.width > photo.height;
      if (isLandscape) {
        item.classList.add('polaroid-item--landscape');
      }

      const tape = document.createElement('span');
      tape.className = 'polaroid-tape';
      tape.setAttribute('aria-hidden', 'true');
      item.appendChild(tape);

      const cardBtn = document.createElement('button');
      cardBtn.type = 'button';
      cardBtn.className = 'polaroid-card';
      const labelParts = [`Ver fotografía ${index + 1} de ${photos.length}`];
      if (photo.dedication && photo.dedication.trim()) labelParts.push(photo.dedication.trim());
      cardBtn.setAttribute('aria-label', labelParts.join('. '));

      const photoWrap = document.createElement('div');
      photoWrap.className = 'polaroid-photo-wrap';

      const img = document.createElement('img');
      img.className = 'polaroid-photo';
      img.src = safeAssetUrl(photo.src);
      img.alt = photo.alt || `Recuerdo ${index + 1}`;
      img.loading = 'lazy';
      img.decoding = 'async';
      if (photo.width && photo.height) {
        img.width = photo.width;
        img.height = photo.height;
      }

      img.addEventListener('load', () => {
        if (img.naturalWidth > img.naturalHeight) {
          item.classList.add('polaroid-item--landscape');
        }
      });

      img.addEventListener('error', () => {
        photoWrap.innerHTML = `
          <div class="polaroid-fallback">
            <span>Fotografía pendiente</span>
            <small>${photo.src}</small>
          </div>
        `;
        cardBtn.disabled = true;
      });

      photoWrap.appendChild(img);
      cardBtn.appendChild(photoWrap);

      const hasDate = Boolean(photo.date && photo.date.trim());
      const hasDedication = Boolean(photo.dedication && photo.dedication.trim());
      const chin = document.createElement('div');
      chin.className = 'polaroid-chin';

      if (hasDate) {
        const dateEl = document.createElement('span');
        dateEl.className = 'polaroid-date';
        dateEl.textContent = photo.date.trim();
        chin.appendChild(dateEl);
      }

      if (hasDedication) {
        const dedEl = document.createElement('p');
        dedEl.className = 'polaroid-dedication';
        dedEl.textContent = photo.dedication.trim();
        chin.appendChild(dedEl);
      }

      cardBtn.appendChild(chin);

      const zoomHint = document.createElement('span');
      zoomHint.className = 'polaroid-zoom-icon';
      zoomHint.setAttribute('aria-hidden', 'true');
      zoomHint.innerHTML = `
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 3 21 3 21 9"/>
          <polyline points="9 21 3 21 3 15"/>
          <line x1="21" y1="3" x2="14" y2="10"/>
          <line x1="3" y1="21" x2="10" y2="14"/>
        </svg>
      `;
      cardBtn.appendChild(zoomHint);

      cardBtn.addEventListener('click', () => {
        if (cardBtn.disabled) return;
        openLightbox(index, cardBtn);
      });

      item.appendChild(cardBtn);
      gallery.appendChild(item);
    });

    if (lightbox) {
      lightbox.addEventListener('click', (event) => {
        if (event.target.dataset.closeLightbox === 'true') {
          closeLightbox();
        }
      });

      if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
      if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderLightboxPhoto(activeIndex - 1));
      if (lightboxNext) lightboxNext.addEventListener('click', () => renderLightboxPhoto(activeIndex + 1));

      document.addEventListener('keydown', (event) => {
        if (lightbox.hidden) return;
        if (event.key === 'Escape') {
          closeLightbox();
        } else if (event.key === 'ArrowLeft' && photos.length > 1) {
          renderLightboxPhoto(activeIndex - 1);
        } else if (event.key === 'ArrowRight' && photos.length > 1) {
          renderLightboxPhoto(activeIndex + 1);
        }
      });

      let touchStartX = 0;
      let touchStartY = 0;
      if (lightboxDialog) {
        lightboxDialog.addEventListener('touchstart', (event) => {
          if (event.touches.length !== 1) return;
          touchStartX = event.touches[0].clientX;
          touchStartY = event.touches[0].clientY;
        }, { passive: true });

        lightboxDialog.addEventListener('touchend', (event) => {
          if (photos.length <= 1 || event.changedTouches.length !== 1) return;
          const dx = event.changedTouches[0].clientX - touchStartX;
          const dy = event.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            renderLightboxPhoto(dx < 0 ? activeIndex + 1 : activeIndex - 1);
          }
        }, { passive: true });
      }
    }
  }

  /* ------------------------------------------------------------------------
     5. SOBRE CON SELLO DE LACRE Y REVELACIÓN PROGRESIVA DE LA CARTA
     ------------------------------------------------------------------------ */

  function initEnvelopeAndLetter() {
    const envelopeStage = document.getElementById('envelopeStage');
    const envelopeCover = document.getElementById('envelopeCover');
    const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
    const letterPaper = document.getElementById('letterPaper');
    const letterRevealBtn = document.getElementById('letterRevealBtn');

    if (!letterPaper) return;

    const paragraphs = Array.from(letterPaper.querySelectorAll('.letter-paragraph'));
    let timers = [];
    let isOpened = false;
    let isComplete = false;

    function clearTimers() {
      timers.forEach((id) => window.clearTimeout(id));
      timers = [];
    }

    function updateButtonLabel() {
      if (!letterRevealBtn) return;
      if (prefersReducedMotion.matches) {
        letterRevealBtn.hidden = true;
        return;
      }
      letterRevealBtn.hidden = false;
      letterRevealBtn.textContent = isComplete
        ? 'Volver a revelar suavemente'
        : 'Mostrar carta completa';
    }

    function showAllImmediately() {
      clearTimers();
      letterPaper.classList.add('is-progressive');
      paragraphs.forEach((p) => p.classList.add('is-shown'));
      isComplete = true;
      updateButtonLabel();
    }

    function startProgressiveReveal() {
      if (prefersReducedMotion.matches) {
        showAllImmediately();
        return;
      }

      clearTimers();
      isComplete = false;
      letterPaper.classList.add('is-progressive');
      paragraphs.forEach((p) => p.classList.remove('is-shown'));
      updateButtonLabel();

      paragraphs.forEach((paragraph, index) => {
        const delay = index === 0 ? 140 : 140 + index * 620;
        const id = window.setTimeout(() => {
          paragraph.classList.add('is-shown');
          if (index === paragraphs.length - 1) {
            isComplete = true;
            updateButtonLabel();
          }
        }, delay);
        timers.push(id);
      });
    }

    function openEnvelope() {
      if (isOpened) return;
      isOpened = true;

      if (openEnvelopeBtn) {
        openEnvelopeBtn.setAttribute('aria-expanded', 'true');
      }
      if (envelopeStage) {
        envelopeStage.dataset.opened = 'true';
      }

      const revealPaper = () => {
        if (envelopeCover) envelopeCover.hidden = true;
        letterPaper.hidden = false;
        startProgressiveReveal();
      };

      if (!envelopeCover || prefersReducedMotion.matches) {
        revealPaper();
        return;
      }

      envelopeCover.classList.add('is-opening');
      window.setTimeout(revealPaper, 340);
    }

    if (openEnvelopeBtn) {
      openEnvelopeBtn.addEventListener('click', openEnvelope);
    }

    if (letterRevealBtn) {
      letterRevealBtn.addEventListener('click', () => {
        if (isComplete) {
          startProgressiveReveal();
        } else {
          showAllImmediately();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. MEDIANOCHE 2027 + CORAZÓN INTERACTIVO CON LAS 8 FRASES DE CARIÑO
     ------------------------------------------------------------------------ */

  function initMidnightAndClosingHeart() {
    const heartBtn = document.getElementById('closingHeartBtn');
    const sparksLayer = document.getElementById('closingSparks');
    const heartHint = document.getElementById('heartHint');
    const phraseBox = document.getElementById('heartPhraseBox');
    const phraseText = document.getElementById('heartPhraseText');
    const phraseCount = document.getElementById('heartPhraseCount');

    const midnightShowBtn = document.getElementById('midnightShowBtn');
    const midnightShowLabel = document.getElementById('midnightShowLabel');
    const skipMidnightBtn = document.getElementById('skipMidnightBtn');
    const closingSkyInvite = document.getElementById('closingSkyInvite');
    const closingChapter = document.getElementById('capitulo-6');

    const phrases = Array.isArray(ALBUM_CONFIG.heartPhrases) ? ALBUM_CONFIG.heartPhrases : [];
    let currentIndex = -1;
    let switchTimer = null;

    function spawnHeartSparks() {
      if (!sparksLayer || prefersReducedMotion.matches) return;
      const colors = ['#f5b952', '#ffd98e', '#e8879a', '#fff8ec'];
      const count = 8;

      for (let i = 0; i < count; i += 1) {
        const spark = document.createElement('span');
        spark.className = 'spark-dot';
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const distance = 42 + Math.random() * 32;
        spark.style.setProperty('--dx', `${Math.round(Math.cos(angle) * distance)}px`);
        spark.style.setProperty('--dy', `${Math.round(Math.sin(angle) * distance)}px`);
        spark.style.setProperty('--size', `${(3.5 + Math.random() * 2.8).toFixed(1)}px`);
        spark.style.setProperty('--spark-color', colors[i % colors.length]);

        sparksLayer.appendChild(spark);
        window.setTimeout(() => spark.remove(), 800);
      }
    }

    function showNextPhrase() {
      if (!heartBtn || !phraseBox || !phraseText || phrases.length === 0) return '';
      currentIndex = (currentIndex + 1) % phrases.length;
      const nextText = phrases[currentIndex];
      const countLabel = `${currentIndex + 1} / ${phrases.length}`;

      heartBtn.classList.remove('is-beating');
      void heartBtn.offsetWidth;
      heartBtn.classList.add('is-beating');
      spawnHeartSparks();

      if (heartHint) {
        heartHint.textContent = 'Toca de nuevo para descubrir otra frase';
      }

      if (phraseBox.hidden || prefersReducedMotion.matches) {
        phraseText.textContent = nextText;
        if (phraseCount) phraseCount.textContent = countLabel;
        phraseBox.hidden = false;
        return nextText;
      }

      window.clearTimeout(switchTimer);
      phraseBox.classList.add('is-switching');
      switchTimer = window.setTimeout(() => {
        phraseText.textContent = nextText;
        if (phraseCount) phraseCount.textContent = countLabel;
        phraseBox.classList.remove('is-switching');
      }, 160);

      return nextText;
    }

    revealNextHeartPhraseExternal = showNextPhrase;

    if (heartBtn) {
      heartBtn.addEventListener('click', showNextPhrase);
    }

    if (midnightShowBtn) {
      midnightShowBtn.addEventListener('click', () => {
        attemptStartMusic({ fadeIn: true, silentFail: true });
        if (closingChapter) {
          closingChapter.scrollIntoView({
            behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
            block: 'start'
          });
        }

        sceneController.runMidnightShow({
          onComplete: () => {
            if (midnightShowLabel) {
              midnightShowLabel.textContent = 'Volver a vivir la medianoche';
            }
            if (closingSkyInvite) {
              closingSkyInvite.textContent = 'Un farol especial bajó para ti · Toca el corazón para leer cada mensaje';
            }
            if (currentIndex === -1) {
              showNextPhrase();
            }
          }
        });
      });
    }

    if (skipMidnightBtn) {
      skipMidnightBtn.addEventListener('click', () => {
        sceneController.cancelMidnightShow();
        if (midnightShowLabel) {
          midnightShowLabel.textContent = 'Volver a vivir la medianoche';
        }
        if (currentIndex === -1) {
          showNextPhrase();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. NAVEGACIÓN HÍBRIDA, MENÚ MÓVIL ACCESIBLE Y REVELACIÓN DE CAPÍTULOS
     ------------------------------------------------------------------------ */

  function initNavigationAndReveals() {
    const topBar = document.getElementById('topBar');
    const chapters = Array.from(document.querySelectorAll('.chapter'));
    const chapterDots = Array.from(document.querySelectorAll('.chapter-dot'));
    const chapterCounter = document.getElementById('chapterCounter');
    const startStoryBtn = document.getElementById('startStoryBtn');

    const chapterMenuBtn = document.getElementById('chapterMenuBtn');
    const chapterMenuPopover = document.getElementById('chapterMenuPopover');
    const chapterMobileCount = document.getElementById('chapterMobileCount');
    const chapterMobileName = document.getElementById('chapterMobileName');
    const chapterMenuItems = Array.from(document.querySelectorAll('.chapter-menu-item'));

    function closeMobileChapterMenu(restoreFocus = false) {
      if (!chapterMenuPopover || !chapterMenuBtn || chapterMenuPopover.hidden) return;
      chapterMenuPopover.hidden = true;
      chapterMenuBtn.setAttribute('aria-expanded', 'false');
      if (restoreFocus) chapterMenuBtn.focus();
    }

    function setActiveChapter(chapterNum) {
      chapterDots.forEach((dot, idx) => {
        if (idx + 1 === chapterNum) {
          dot.setAttribute('aria-current', 'step');
        } else {
          dot.removeAttribute('aria-current');
        }
      });

      chapterMenuItems.forEach((item, idx) => {
        if (idx + 1 === chapterNum) {
          item.setAttribute('aria-current', 'step');
        } else {
          item.removeAttribute('aria-current');
        }
      });

      const countText = `${chapterNum} / ${chapters.length}`;
      if (chapterCounter) chapterCounter.textContent = countText;
      if (chapterMobileCount) chapterMobileCount.textContent = countText;
      if (chapterMobileName && CHAPTER_TITLES[chapterNum]) {
        chapterMobileName.textContent = CHAPTER_TITLES[chapterNum];
      }

      sceneController.setChapterSky(chapterNum);
    }

    function goToChapter(targetId) {
      const section = document.getElementById(targetId);
      if (!section) return;
      section.classList.add('is-visible');
      if (targetId === 'capitulo-1') {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion.matches ? 'auto' : 'smooth'
        });
        return;
      }
      section.scrollIntoView({
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
        block: 'start'
      });
    }

    if (startStoryBtn) {
      startStoryBtn.addEventListener('click', () => {
        attemptStartMusic({ fadeIn: true, silentFail: true });
        if (!sceneController.isFirstLit()) {
          sceneController.releaseFirstLantern();
          syncIgniteButtonAfterRelease();
          if (prefersReducedMotion.matches) {
            goToChapter('capitulo-2');
          } else {
            window.setTimeout(() => goToChapter('capitulo-2'), 1150);
          }
          return;
        }
        goToChapter('capitulo-2');
      });
    }

    document.querySelectorAll('[data-go]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-go');
        if (targetId) goToChapter(targetId);
      });
    });

    chapterDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const targetId = dot.getAttribute('data-target');
        if (targetId) goToChapter(targetId);
      });
    });

    if (chapterMenuBtn && chapterMenuPopover) {
      chapterMenuBtn.addEventListener('click', () => {
        const willOpen = chapterMenuPopover.hidden;
        chapterMenuPopover.hidden = !willOpen;
        chapterMenuBtn.setAttribute('aria-expanded', String(willOpen));
      });

      chapterMenuItems.forEach((item) => {
        item.addEventListener('click', () => {
          const targetId = item.getAttribute('data-target');
          closeMobileChapterMenu(false);
          if (targetId) goToChapter(targetId);
        });
      });

      document.addEventListener('click', (event) => {
        if (chapterMenuPopover.hidden) return;
        if (!chapterMenuPopover.contains(event.target) && !chapterMenuBtn.contains(event.target)) {
          closeMobileChapterMenu(false);
        }
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !chapterMenuPopover.hidden) {
          closeMobileChapterMenu(true);
        }
      });
    }

    function updateTopBarState() {
      if (!topBar) return;
      topBar.dataset.scrolled = String(window.scrollY > 32);
    }

    updateTopBarState();
    window.addEventListener('scroll', updateTopBarState, { passive: true });

    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
            }
          });
        },
        { threshold: 0.14 }
      );

      const activeObserver = new IntersectionObserver(
        (entries) => {
          let topCandidate = null;
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (!topCandidate || entry.intersectionRatio > topCandidate.intersectionRatio) {
                topCandidate = entry;
              }
            }
          });
          if (topCandidate) {
            const num = Number(topCandidate.target.dataset.chapter || 1);
            setActiveChapter(num);
          }
        },
        {
          rootMargin: '-24% 0px -44% 0px',
          threshold: [0.1, 0.35, 0.6]
        }
      );

      chapters.forEach((chapter) => {
        revealObserver.observe(chapter);
        activeObserver.observe(chapter);
      });
    } else {
      chapters.forEach((chapter) => chapter.classList.add('is-visible'));
    }
  }

  /* ------------------------------------------------------------------------
     INICIALIZACIÓN COMPLETA
     ------------------------------------------------------------------------ */

  initMusicPlayer();
  initLanternIgnitionRitual();
  initVoicePlayer();
  initGalleryAndLightbox();
  initEnvelopeAndLetter();
  initMidnightAndClosingHeart();
  initNavigationAndReveals();
})();
