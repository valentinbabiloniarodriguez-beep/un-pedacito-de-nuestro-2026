/* ==========================================================================
   UN PEDACITO DE NUESTRO 2026
   Configuración centralizada y experiencia interactiva (JavaScript vanilla)
   ========================================================================== */

'use strict';

/**
 * CONFIGURACIÓN CENTRALIZADA
 * Administra aquí tus fotografías, dedicatorias, fechas opcionales, música,
 * audio de voz y frases del corazón final.
 * Todas las rutas son relativas para funcionar localmente, en GitHub Pages y Netlify.
 */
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

  /**
   * Galería de recuerdos (assets/fotos/)
   * - date: vacío ('') para mostrar únicamente tus frases en cada Polaroid.
   *   Si más adelante deseas mostrar fecha en alguna foto, solo escríbela aquí.
   */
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

  /**
   * Frases románticas y de cariño al tocar el corazón del cierre (Capítulo 6).
   * Puedes editar, quitar o añadir las que quieras aquí mismo.
   */
  heartPhrases: [
    'Eres mi casualidad más bonita de todo este 2026, mi loquita.',
    'No me arrepiento ni un segundo de haberte pedido formar grupo en matemáticas.',
    'Contigo hasta los momentos más simples se vuelven mis favoritos.',
    'Siempre voy a estar aquí para apoyarte y celebrar cada una de tus metas.',
    'Gracias por cada risa, cada conversación y por quedarte a mi lado.',
    'Aunque a veces discutamos, siempre voy a elegir cuidarte y hablarlo contigo.',
    'Ojalá este 2027 nos regale muchos paseos y momentos divertidos más.',
    'Te quiero muchísimo, Stephany. Con todo cariño, tu vuvu.'
  ]
};

(function initStoryApp() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------------
     UTILIDADES
     ------------------------------------------------------------------------ */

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

  /* ------------------------------------------------------------------------
     1. CIELO NOCTURNO CINEMATOGRÁFICO (ESTRELLAS + ESTRELLAS FUGACES SUTILES)
     ------------------------------------------------------------------------ */

  function initStarfield() {
    const canvas = document.getElementById('starfield');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let stars = [];
    let shootingStar = null;
    let nextMeteorAt = 3200;
    let rafId = null;

    function buildStars() {
      const area = width * height;
      const count = Math.max(44, Math.min(110, Math.round(area / 13500)));
      const palette = [
        [247, 241, 230],
        [226, 194, 132],
        [232, 174, 185]
      ];

      stars = Array.from({ length: count }, (_, idx) => {
        const tint = palette[idx % 6 === 0 ? 1 : idx % 11 === 0 ? 2 : 0];
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.55 + Math.random() * 1.25,
          baseAlpha: 0.16 + Math.random() * 0.5,
          speed: 0.0005 + Math.random() * 0.0012,
          phase: Math.random() * Math.PI * 2,
          color: tint,
          sparkle: idx % 17 === 0
        };
      });
    }

    function spawnShootingStar(now) {
      const startX = width * (0.2 + Math.random() * 0.65);
      const startY = height * (0.05 + Math.random() * 0.28);
      shootingStar = {
        x: startX,
        y: startY,
        vx: -(4.2 + Math.random() * 2.2),
        vy: 1.9 + Math.random() * 1.2,
        length: 62 + Math.random() * 42,
        bornAt: now,
        duration: 850
      };
      nextMeteorAt = now + 7500 + Math.random() * 6500;
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
      draw(0);
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const pulse = prefersReducedMotion.matches
          ? 0.55
          : 0.5 + 0.5 * Math.sin(time * s.speed + s.phase);
        const alpha = s.baseAlpha * (0.4 + 0.6 * pulse);

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color[0]}, ${s.color[1]}, ${s.color[2]}, ${alpha.toFixed(3)})`;
        ctx.fill();

        // Pequeño destello en cruz para unas pocas estrellas cálidas
        if (s.sparkle && alpha > 0.36) {
          const arm = s.radius * 3.1;
          ctx.strokeStyle = `rgba(${s.color[0]}, ${s.color[1]}, ${s.color[2]}, ${(alpha * 0.45).toFixed(3)})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(s.x - arm, s.y);
          ctx.lineTo(s.x + arm, s.y);
          ctx.moveTo(s.x, s.y - arm);
          ctx.lineTo(s.x, s.y + arm);
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion.matches && time > 0) {
        if (!shootingStar && time >= nextMeteorAt) {
          spawnShootingStar(time);
        }

        if (shootingStar) {
          const elapsed = time - shootingStar.bornAt;
          const progress = elapsed / shootingStar.duration;
          if (progress >= 1) {
            shootingStar = null;
          } else {
            const x = shootingStar.x + shootingStar.vx * (elapsed / 16);
            const y = shootingStar.y + shootingStar.vy * (elapsed / 16);
            const alpha = Math.sin(progress * Math.PI) * 0.62;
            const tailX = x - shootingStar.vx * (shootingStar.length / 8);
            const tailY = y - shootingStar.vy * (shootingStar.length / 8);

            const grad = ctx.createLinearGradient(x, y, tailX, tailY);
            grad.addColorStop(0, `rgba(247, 241, 230, ${alpha.toFixed(3)})`);
            grad.addColorStop(0.35, `rgba(226, 194, 132, ${(alpha * 0.6).toFixed(3)})`);
            grad.addColorStop(1, 'rgba(226, 194, 132, 0)');

            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(tailX, tailY);
            ctx.stroke();
          }
        }
      }
    }

    function tick(time) {
      if (prefersReducedMotion.matches || document.hidden) {
        rafId = null;
        return;
      }
      draw(time);
      rafId = window.requestAnimationFrame(tick);
    }

    function startLoop() {
      if (prefersReducedMotion.matches) {
        draw(0);
        return;
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    resize();
    startLoop();

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 160);
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    });

    if (typeof prefersReducedMotion.addEventListener === 'function') {
      prefersReducedMotion.addEventListener('change', () => {
        stopLoop();
        shootingStar = null;
        draw(0);
        startLoop();
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. MÚSICA PERSISTENTE (AUTOPLAY + ARRANQUE AUTOMÁTICO AL PRIMER TOQUE)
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
        welcomeAudioNote.textContent = 'Nuestra canción ya está sonando';
      } else if (userManuallyPaused) {
        welcomeAudioNote.textContent = 'Música en pausa (puedes activarla arriba cuando quieras)';
      } else {
        welcomeAudioNote.textContent = 'Al tocar para comenzar sonará nuestra canción';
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
        showMusicStatus('No se pudo reproducir la música. Verifica que assets/musica.mpeg o assets/musica.mp3 exista.');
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

    // 1) Intento de reproducción automática al abrir la página
    attemptStartMusic({ fadeIn: true, silentFail: true }).then((started) => {
      if (started) return;

      // 2) Si el navegador móvil/escritorio bloqueó el autoplay,
      // arranca automáticamente en el primer toque del usuario (salvo si tocó pausar/silenciar)
      const unlockOnFirstGesture = (event) => {
        if (userManuallyPaused) {
          cleanupUnlockListeners();
          return;
        }
        const clickedControls =
          (musicToggle && musicToggle.contains(event.target)) ||
          (volumeToggle && volumeToggle.contains(event.target)) ||
          (volumePopover && volumePopover.contains(event.target)) ||
          (document.getElementById('voiceToggle') && document.getElementById('voiceToggle').contains(event.target));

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
        const nextVol = Math.max(0, Math.min(1, Number(musicVolume.value)));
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
      item.style.setProperty('--stagger', `${index * 110}ms`);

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
        const delay = index === 0 ? 160 : 160 + index * 660;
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
      window.setTimeout(revealPaper, 360);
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
     6. CORAZÓN INTERACTIVO DEL CIERRE CON FRASES Y CHISPAS SUTILES
     ------------------------------------------------------------------------ */

  function initInteractiveClosingHeart() {
    const heartBtn = document.getElementById('closingHeartBtn');
    const sparksLayer = document.getElementById('closingSparks');
    const heartHint = document.getElementById('heartHint');
    const phraseBox = document.getElementById('heartPhraseBox');
    const phraseText = document.getElementById('heartPhraseText');
    const phraseCount = document.getElementById('heartPhraseCount');

    const phrases = Array.isArray(ALBUM_CONFIG.heartPhrases) ? ALBUM_CONFIG.heartPhrases : [];
    if (!heartBtn || !phraseBox || !phraseText || phrases.length === 0) return;

    let currentIndex = -1;
    let switchTimer = null;

    function spawnSparks() {
      if (!sparksLayer || prefersReducedMotion.matches) return;
      const colors = ['#e2c284', '#f0d7a2', '#e8aeb9', '#faf4e8'];
      const count = 8;

      for (let i = 0; i < count; i += 1) {
        const spark = document.createElement('span');
        spark.className = 'spark-dot';
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const distance = 44 + Math.random() * 34;
        const dx = `${Math.round(Math.cos(angle) * distance)}px`;
        const dy = `${Math.round(Math.sin(angle) * distance)}px`;
        const size = `${(3.5 + Math.random() * 3).toFixed(1)}px`;

        spark.style.setProperty('--dx', dx);
        spark.style.setProperty('--dy', dy);
        spark.style.setProperty('--size', size);
        spark.style.setProperty('--spark-color', colors[i % colors.length]);

        sparksLayer.appendChild(spark);
        window.setTimeout(() => spark.remove(), 860);
      }
    }

    function showNextPhrase() {
      currentIndex = (currentIndex + 1) % phrases.length;
      const nextText = phrases[currentIndex];
      const countLabel = `${currentIndex + 1} / ${phrases.length}`;

      heartBtn.classList.remove('is-beating');
      void heartBtn.offsetWidth;
      heartBtn.classList.add('is-beating');
      spawnSparks();

      if (heartHint) {
        heartHint.textContent = 'Toca de nuevo para otra frase';
      }

      if (phraseBox.hidden || prefersReducedMotion.matches) {
        phraseText.textContent = nextText;
        if (phraseCount) phraseCount.textContent = countLabel;
        phraseBox.hidden = false;
        return;
      }

      window.clearTimeout(switchTimer);
      phraseBox.classList.add('is-switching');
      switchTimer = window.setTimeout(() => {
        phraseText.textContent = nextText;
        if (phraseCount) phraseCount.textContent = countLabel;
        phraseBox.classList.remove('is-switching');
      }, 170);
    }

    heartBtn.addEventListener('click', showNextPhrase);
  }

  /* ------------------------------------------------------------------------
     7. NAVEGACIÓN HÍBRIDA Y REVELACIÓN DE CAPÍTULOS
     ------------------------------------------------------------------------ */

  function initNavigationAndReveals() {
    const topBar = document.getElementById('topBar');
    const chapters = Array.from(document.querySelectorAll('.chapter'));
    const chapterDots = Array.from(document.querySelectorAll('.chapter-dot'));
    const chapterCounter = document.getElementById('chapterCounter');
    const startStoryBtn = document.getElementById('startStoryBtn');

    function setActiveChapter(chapterNum) {
      chapterDots.forEach((dot, idx) => {
        if (idx + 1 === chapterNum) {
          dot.setAttribute('aria-current', 'step');
        } else {
          dot.removeAttribute('aria-current');
        }
      });
      if (chapterCounter) {
        chapterCounter.textContent = `${chapterNum} / ${chapters.length}`;
      }
    }

    function goToChapter(targetId) {
      const section = document.getElementById(targetId);
      if (!section) return;
      section.classList.add('is-visible');
      section.scrollIntoView({
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
        block: 'start'
      });
    }

    if (startStoryBtn) {
      startStoryBtn.addEventListener('click', () => {
        attemptStartMusic({ fadeIn: true, silentFail: true });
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

    function updateTopBarState() {
      if (!topBar) return;
      topBar.dataset.scrolled = String(window.scrollY > 36);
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
          rootMargin: '-25% 0px -45% 0px',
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
     INICIALIZACIÓN
     ------------------------------------------------------------------------ */

  initStarfield();
  initMusicPlayer();
  initVoicePlayer();
  initGalleryAndLightbox();
  initEnvelopeAndLetter();
  initInteractiveClosingHeart();
  initNavigationAndReveals();
})();
