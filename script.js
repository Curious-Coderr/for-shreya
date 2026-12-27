/* ==========================================================================
   শ্রেয়ার জন্য আমাদের ছোট্ট মহাবিশ্ব — Fullscreen Interactive Cosmic Script
   Features:
   - Auto-playing YouTube Short song (3HbpeQkEOZg) + Web Audio fallback
   - Twinkling sky + zero-allocation shooting stars
   - Wax-seal envelope opening in space
   - Procedural spiral galaxy + interactive heart/butterfly/star sculpting
   - 10 real couple photos in starlight viewer
   - Disappearing "না" button (completely hidden after repeated taps)
   - Stardust-to-portrait particle morph finale + WhatsApp reply copy
   ========================================================================== */

(() => {
  'use strict';

  const YT_VIDEO_ID = '3HbpeQkEOZg';
  const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const toBn = (n) => String(n).replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)]);
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const MEMORIES = [
    {
      src: 'photos/01-puja-pink-night.jpg',
      caption: 'দুর্গাপূজার আলোয় ম্যাচিং গোলাপি — আমার সবচেয়ে প্রিয় হাসি।',
      alt: 'দুর্গাপূজার প্যান্ডেলের আলোয় ম্যাচিং গোলাপি শার্টে শ্রেয়া ও আমি',
      width: 1024,
      height: 768
    },
    {
      src: 'photos/02-saree-cafe-smirk.jpg',
      caption: 'লাল শাড়ি আর টিপে ওই দুষ্টু হাসিটা দেখলে আমার সব রাগ মুহূর্তেই গলে যায়।',
      alt: 'লাল শাড়ি ও কপালে টিপ পরে ক্যাফেতে শ্রেয়ার দুষ্টু মিষ্টি হাসির সেলফি',
      width: 768,
      height: 1024
    },
    {
      src: 'photos/03-traditional-elegance.jpg',
      caption: 'সাদা-সোনালি শাড়িতে আমার কাঁধে ভর দিয়ে থাকা—তুমি আমার সবচেয়ে দামি দায়িত্ব।',
      alt: 'সাদা ও সোনালি পাড়ের শাড়িতে শ্রেয়া আমার কাঁধে ভর দিয়ে দাঁড়িয়ে আছে',
      width: 683,
      height: 1024
    },
    {
      src: 'photos/04-cafe-pout.jpg',
      caption: 'রাগ করে পাউট করলেও তোমাকে এমন মিষ্টি লাগে যে চোখ ফেরানো যায় না।',
      alt: 'ক্যাফেতে শ্রেয়া ও আমার দুষ্টুমি ভরা পাউট মুখের সেলফি',
      width: 768,
      height: 1024
    },
    {
      src: 'photos/05-midnight-pizza-picnic.jpg',
      caption: 'ঘাসের ওপর বসে পিৎজা ভাগ করে খাওয়া—ছোট ছোট খুশিতেই আমাদের আসল আনন্দ।',
      alt: 'রাতের বেলা ঘাসের ওপর বসে গোলাপি পোশাক ও সোনার চুড়ি পরা শ্রেয়ার সাথে পিৎজা ভাগ করে নেওয়া',
      width: 768,
      height: 1024
    },
    {
      src: 'photos/06-yellow-gingham-fest.jpg',
      caption: 'হলুদ ড্রেসে রোদ্দুরের মতো উজ্জ্বল তুমি, আর গলায় সেই ছোট্ট হার্ট নেকলেস।',
      alt: 'হলুদ গিংহাম ড্রেস ও হার্ট নেকলেস পরা শ্রেয়া এবং স্ট্রাইপ শার্টে আমি পাশাপাশি',
      width: 1024,
      height: 768
    },
    {
      src: 'photos/07-twinning-in-pink.jpg',
      caption: 'একই রঙের শার্ট, একই মন—সবসময় একসাথে।',
      alt: 'উৎসবের সাজানো দরজার সামনে ম্যাচিং গোলাপি শার্টে শ্রেয়া ও আমি',
      width: 1024,
      height: 768
    },
    {
      src: 'photos/08-late-night-videocall.jpg',
      caption: 'রাত ১১:৩৫-এর ভিডিও কল—তুমি চোখ রাঙালেও আমি বোকার মতো হেসে ফেলি!',
      alt: 'রাত ১১টা ৩৫ মিনিটের ভিডিও কলে শ্রেয়া ক্যামেরার দিকে আঙুল তুলে রাগ দেখাচ্ছে আর কোনায় আমি হাসছি',
      width: 473,
      height: 1024
    },
    {
      src: 'photos/09-golden-hour-walk.jpg',
      caption: 'সোনালি বিকেলের রোদ, সানগ্লাস, আর শুধু তোমার পাশে হাঁটার আনন্দ।',
      alt: 'সোনালি বিকেলের রোদে সানগ্লাস পরে লাল শার্টের শ্রেয়া ও সাদা পাঞ্জাবিতে আমি',
      width: 1024,
      height: 768
    },
    {
      src: 'photos/10-matching-titan-watches.jpg',
      caption: 'দুটো হাতে একই টাইটান ঘড়ি—আমাদের প্রতিটা মিনিট শুধু আমাদেরই।',
      alt: 'আমাদের দুজনের হাতে পাশাপাশি পরা ম্যাচিং সোনালি ও রুপালি টাইটান ঘড়ি',
      width: 768,
      height: 1024
    }
  ];

  /* ------------------------------------------------------------------------
     1. Background Song: Auto-Play YouTube Short (3HbpeQkEOZg) + Fallback
     ------------------------------------------------------------------------ */
  const audioPill = document.getElementById('audio-pill');
  const audioText = document.getElementById('audio-text');
  let ytPlayer = null;
  let ytReady = false;
  let musicActive = false;
  let userMuted = false;
  let hasUserInteracted = false;

  // Fallback gentle Web Audio chime if YouTube is unavailable offline/sandboxed
  let fallbackCtx = null;
  let fallbackTimer = null;
  let fallbackStep = 0;
  const CHORD_FREQS = [523.25, 659.25, 783.99, 659.25, 440.0, 523.25, 659.25, 523.25];

  function playFallbackNote() {
    if (!fallbackCtx || userMuted) return;
    const now = fallbackCtx.currentTime;
    const osc = fallbackCtx.createOscillator();
    const gain = fallbackCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(CHORD_FREQS[fallbackStep % CHORD_FREQS.length], now);
    fallbackStep += 1;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.04, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
    osc.connect(gain);
    gain.connect(fallbackCtx.destination);
    osc.start(now);
    osc.stop(now + 1.15);
  }

  function startFallbackMelody() {
    if (userMuted || fallbackTimer) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!fallbackCtx) fallbackCtx = new AC();
    if (fallbackCtx.state === 'suspended') fallbackCtx.resume();
    musicActive = true;
    playFallbackNote();
    fallbackTimer = window.setInterval(playFallbackNote, 680);
    updateAudioUI(true);
  }

  function stopFallbackMelody() {
    if (fallbackTimer) {
      clearInterval(fallbackTimer);
      fallbackTimer = null;
    }
  }

  function updateAudioUI(playing) {
    if (!audioPill || !audioText) return;
    audioPill.setAttribute('aria-pressed', String(playing));
    audioText.textContent = playing ? 'গান চলছে ♪ (মিউট করো)' : 'গান চালু করো ♪';
  }

  function unlockAndPlayMusic() {
    hasUserInteracted = true;
    if (userMuted) return;
    if (ytReady && ytPlayer) {
      try {
        ytPlayer.unMute();
        ytPlayer.setVolume(85);
        ytPlayer.playVideo();
        musicActive = true;
        updateAudioUI(true);
        return;
      } catch {
        // fallback below if player API unavailable
      }
    }
    if (!ytReady) {
      startFallbackMelody();
    }
  }

  window.onYouTubeIframeAPIReady = function () {
    if (!window.YT || !window.YT.Player) return;
    const playerVars = {
      autoplay: 1,
      controls: 0,
      disablekb: 1,
      fs: 0,
      loop: 1,
      playlist: YT_VIDEO_ID,
      playsinline: 1,
      rel: 0
    };
    if (window.location.protocol.startsWith('http')) {
      playerVars.origin = window.location.origin;
    }

    ytPlayer = new window.YT.Player('yt-player', {
      height: '2',
      width: '2',
      videoId: YT_VIDEO_ID,
      playerVars,
      events: {
        onReady: (e) => {
          ytReady = true;
          stopFallbackMelody();
          if (!userMuted) {
            try {
              if (hasUserInteracted) {
                e.target.unMute();
              }
              e.target.setVolume(85);
              e.target.playVideo();
              setTimeout(() => {
                if (!userMuted && ytPlayer && ytPlayer.getPlayerState && ytPlayer.getPlayerState() !== 1) {
                  ytPlayer.mute();
                  ytPlayer.playVideo();
                  updateAudioUI(false);
                } else if (!userMuted) {
                  musicActive = true;
                  updateAudioUI(true);
                }
              }, 500);
            } catch {
              e.target.mute();
              e.target.playVideo();
            }
          }
        },
        onStateChange: (e) => {
          if (e.data === window.YT.PlayerState.ENDED && !userMuted) {
            e.target.playVideo();
          }
          if (e.data === window.YT.PlayerState.PLAYING && !e.target.isMuted()) {
            musicActive = true;
            updateAudioUI(true);
          }
        },
        onError: () => {
          ytReady = false;
        }
      }
    });
  };

  // Load YouTube IFrame API dynamically
  (function loadYouTubeAPI() {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    document.head.appendChild(tag);
  })();

  // Automatically unlock unmuted song on the very first touch/click anywhere
  const firstGestureUnlock = () => {
    if (!userMuted) {
      unlockAndPlayMusic();
    }
    window.removeEventListener('pointerdown', firstGestureUnlock);
    window.removeEventListener('keydown', firstGestureUnlock);
  };
  window.addEventListener('pointerdown', firstGestureUnlock, { passive: true });
  window.addEventListener('keydown', firstGestureUnlock, { passive: true });

  if (audioPill) {
    audioPill.addEventListener('click', (e) => {
      e.stopPropagation();
      if (musicActive) {
        userMuted = true;
        musicActive = false;
        if (ytReady && ytPlayer) {
          ytPlayer.mute();
          ytPlayer.pauseVideo();
        }
        stopFallbackMelody();
        updateAudioUI(false);
      } else {
        userMuted = false;
        if (ytReady && ytPlayer) {
          stopFallbackMelody();
          ytPlayer.unMute();
          ytPlayer.setVolume(85);
          ytPlayer.playVideo();
          musicActive = true;
          updateAudioUI(true);
        } else {
          startFallbackMelody();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Twinkling Starfield + Periodic Shooting Stars (#sky)
     ------------------------------------------------------------------------ */
  const sky = document.getElementById('sky');
  const sctx = sky ? sky.getContext('2d') : null;
  let stars = [];
  const meteors = [];

  function resizeSky() {
    if (!sky || !sctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    sky.width = Math.floor(window.innerWidth * dpr);
    sky.height = Math.floor(window.innerHeight * dpr);
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.min(200, Math.floor(window.innerWidth / 2.2)) }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.2 + 0.25,
      a: Math.random() * 6.28,
      v: 0.004 + Math.random() * 0.01
    }));
  }

  function spawnMeteor() {
    if (meteors.length > 2 || reducedMotion()) return;
    meteors.push({
      x: Math.random() * window.innerWidth * 0.9,
      y: Math.random() * window.innerHeight * 0.35,
      vx: -6 - Math.random() * 4,
      vy: 3.5 + Math.random() * 2.5,
      life: 1
    });
  }

  function drawSky() {
    if (!sctx) return;
    sctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (const q of stars) {
      if (!reducedMotion()) q.a += q.v;
      const alpha = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(q.a));
      sctx.beginPath();
      sctx.arc(q.x, q.y, q.r, 0, Math.PI * 2);
      sctx.fillStyle = `rgba(235, 228, 255, ${alpha})`;
      sctx.fill();
    }

    if (Math.random() < 0.012) spawnMeteor();

    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += m.vx;
      m.y += m.vy;
      m.life -= 0.025;
      if (m.life <= 0) {
        meteors.splice(i, 1);
        continue;
      }
      sctx.strokeStyle = `rgba(255, 232, 195, ${m.life})`;
      sctx.lineWidth = 1.6;
      sctx.beginPath();
      sctx.moveTo(m.x, m.y);
      sctx.lineTo(m.x - m.vx * 5, m.y - m.vy * 5);
      sctx.stroke();
    }

    requestAnimationFrame(drawSky);
  }

  window.addEventListener('resize', resizeSky);
  resizeSky();
  drawSky();

  /* ------------------------------------------------------------------------
     3. Scene 1 -> Scene 2 Transition (Envelope -> Spiral Galaxy)
     ------------------------------------------------------------------------ */
  const envelopeWrap = document.getElementById('envelope-wrap');
  const openEnvelopeBtn = document.getElementById('open-envelope');
  const tapHint = document.getElementById('tap-hint');
  const cosmicLetter = document.getElementById('cosmic-letter');
  const enterUniverseBtn = document.getElementById('enter-universe-btn');
  const sceneEnvelope = document.getElementById('scene-envelope');
  const sceneGalaxy = document.getElementById('scene-galaxy');

  if (openEnvelopeBtn && envelopeWrap) {
    openEnvelopeBtn.addEventListener('click', () => {
      unlockAndPlayMusic();
      envelopeWrap.classList.add('is-open');
      if (tapHint) tapHint.hidden = true;
      if (cosmicLetter) cosmicLetter.hidden = false;
      if (enterUniverseBtn) {
        enterUniverseBtn.hidden = false;
        enterUniverseBtn.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Procedural Spiral Galaxy Canvas (#galaxyCanvas)
     ------------------------------------------------------------------------ */
  const gc = document.getElementById('galaxyCanvas');
  const gctx = gc ? gc.getContext('2d') : null;
  let galaxyParticles = [];
  let galaxyStart = 0;
  let galaxyTime = 0;

  function buildGalaxyParticles() {
    if (!gc) return;
    const w = gc.clientWidth || window.innerWidth;
    const h = gc.clientHeight || window.innerHeight;
    const cx = w / 2;
    const cy = h / 2;
    const R = Math.min(w, h) * 0.46;
    galaxyParticles = [];

    const count = window.innerWidth < 600 ? 4500 : 8500;
    for (let i = 0; i < count; i++) {
      const arm = Math.floor(Math.random() * 4);
      const rad = Math.pow(Math.random(), 0.68) * R;
      const ang = arm * (Math.PI / 2) + rad * 0.052 + (Math.random() - 0.5) * (0.14 + (rad / R) * 0.24);
      const spread = (Math.random() - 0.5) * (3 + rad * 0.075);
      const tx = cx + Math.cos(ang) * rad + Math.cos(ang + Math.PI / 2) * spread;
      const ty = cy + Math.sin(ang) * rad * 0.72 + Math.sin(ang + Math.PI / 2) * spread * 0.72;
      const core = Math.max(0, 1 - rad / R);
      const hue = Math.random() < 0.52 ? 210 + Math.random() * 25 : 325 + Math.random() * 35;

      galaxyParticles.push({
        x: (Math.random() - 0.5) * w * 1.6 + cx,
        y: (Math.random() - 0.5) * h * 1.6 + cy,
        tx,
        ty,
        r: (Math.random() * 0.95 + 0.2) * (0.65 + core * 0.8),
        a: 0.14 + Math.random() * 0.65,
        h: hue,
        phase: Math.random() * 6.28,
        core
      });
    }
  }

  function resizeGalaxy() {
    if (!gc || !gctx) return;
    const r = gc.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    gc.width = Math.max(1, Math.floor(r.width * dpr));
    gc.height = Math.max(1, Math.floor(r.height * dpr));
    gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildGalaxyParticles();
  }

  function drawGalaxy() {
    if (!gc || !gctx) return;
    if (sceneGalaxy && !sceneGalaxy.hidden) {
      const w = gc.clientWidth || window.innerWidth;
      const h = gc.clientHeight || window.innerHeight;
      const cx = w / 2;
      const cy = h / 2;

      gctx.clearRect(0, 0, w, h);
      const elapsed = galaxyStart ? Math.min(1, (performance.now() - galaxyStart) / 2800) : 0;
      const assemble = reducedMotion() ? 1 : 1 - Math.pow(1 - elapsed, 3);

      gctx.save();
      gctx.globalAlpha = elapsed || 1;
      gctx.translate(cx, cy);
      if (!reducedMotion()) gctx.rotate(galaxyTime * 0.000014);
      gctx.translate(-cx, -cy);

      const halo = gctx.createRadialGradient(cx, cy, 2, cx, cy, Math.max(w, h) * 0.45);
      halo.addColorStop(0, 'rgba(255, 245, 224, 0.9)');
      halo.addColorStop(0.05, 'rgba(255, 195, 220, 0.45)');
      halo.addColorStop(0.24, 'rgba(110, 145, 255, 0.16)');
      halo.addColorStop(0.62, 'rgba(60, 75, 160, 0.05)');
      halo.addColorStop(1, 'rgba(4, 6, 20, 0)');
      gctx.fillStyle = halo;
      gctx.fillRect(0, 0, w, h);

      for (const p of galaxyParticles) {
        const twinkle = reducedMotion() ? 0.9 : 0.78 + 0.22 * Math.sin(galaxyTime * 0.0008 + p.phase);
        const px = p.x + (p.tx - p.x) * assemble;
        const py = p.y + (p.ty - p.y) * assemble;
        gctx.fillStyle = `hsla(${p.h}, ${p.core ? 82 : 68}%, ${p.core ? 84 : 74}%, ${p.a * twinkle})`;
        gctx.beginPath();
        gctx.arc(px, py, p.r, 0, Math.PI * 2);
        gctx.fill();
      }

      gctx.restore();
      galaxyTime += 16;
    }
    requestAnimationFrame(drawGalaxy);
  }

  if (gc) {
    new ResizeObserver(resizeGalaxy).observe(gc);
    resizeGalaxy();
    drawGalaxy();
  }

  /* ------------------------------------------------------------------------
     5. Interactive Constellation Sculpting (#shapeCanvas)
     ------------------------------------------------------------------------ */
  (() => {
    const sc = document.getElementById('shapeCanvas');
    if (!sc) return;
    const x = sc.getContext('2d');
    if (!x) return;

    let W = 0;
    let H = 0;
    let shapeIndex = 0;
    let last = 0;
    const bursts = [];
    const shapes = ['heart', 'infinity', 'butterfly', 'star', 'spiral'];

    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      sc.width = Math.floor(W * dpr);
      sc.height = Math.floor(H * dpr);
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', size);
    size();

    function shapeTargets(type, cx, cy, r) {
      const out = [];
      const n = 130;
      for (let i = 0; i < n; i++) {
        const t = (i / n) * Math.PI * 2;
        let px = 0;
        let py = 0;
        if (type === 'heart') {
          px = 16 * Math.pow(Math.sin(t), 3) * (r / 18);
          py = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * (r / 18);
        } else if (type === 'infinity') {
          const denom = 1 + Math.sin(t) * Math.sin(t);
          px = (Math.cos(t) / denom) * r;
          py = ((Math.sin(t) * Math.cos(t)) / denom) * r;
        } else if (type === 'butterfly') {
          const rr = Math.exp(Math.cos(t)) - 2 * Math.cos(4 * t) + Math.pow(Math.sin(t / 12), 5);
          px = Math.sin(t) * rr * r * 0.19;
          py = -Math.cos(t) * rr * r * 0.19;
        } else if (type === 'star') {
          const rr = (i % 2 ? 0.43 : 1) * r;
          px = Math.cos(t) * rr;
          py = Math.sin(t) * rr;
        } else {
          const rr = r * (0.12 + (0.82 * i) / n);
          px = Math.cos(t * 2) * rr;
          py = Math.sin(t * 2) * rr * 0.72;
        }
        out.push({ x: cx + px, y: cy + py });
      }
      return out;
    }

    function spawnBurst(px, py) {
      if (reducedMotion()) return;
      const type = shapes[shapeIndex++ % shapes.length];
      const r = Math.min(W, H) * (0.11 + Math.random() * 0.03);
      const pts = shapeTargets(type, px, py, r);
      const dots = pts.map((p) => ({
        x: px + (Math.random() - 0.5) * r * 1.8,
        y: py + (Math.random() - 0.5) * r * 1.8,
        tx: p.x,
        ty: p.y,
        phase: Math.random() * 6.28,
        size: 0.75 + Math.random() * 1.5,
        h: Math.random() < 0.5 ? 200 + Math.random() * 35 : 325 + Math.random() * 35
      }));
      bursts.push({ dots, age: 0 });
      if (bursts.length > 4) bursts.shift();
    }

    sc.addEventListener('pointermove', (e) => {
      const now = performance.now();
      if (now - last < 220) return;
      last = now;
      const rect = sc.getBoundingClientRect();
      spawnBurst(e.clientX - rect.left, e.clientY - rect.top);
    }, { passive: true });

    sc.addEventListener('pointerdown', (e) => {
      const rect = sc.getBoundingClientRect();
      spawnBurst(e.clientX - rect.left, e.clientY - rect.top);
    }, { passive: true });

    function drawShapes() {
      x.clearRect(0, 0, W, H);
      for (let b = bursts.length - 1; b >= 0; b--) {
        const z = bursts[b];
        z.age += 0.014;
        const fade = z.age > 1 ? Math.max(0, 1 - (z.age - 1) * 0.7) : 1;
        for (const p of z.dots) {
          p.x += (p.tx - p.x) * 0.08;
          p.y += (p.ty - p.y) * 0.08;
          const tw = 0.6 + 0.4 * Math.sin(z.age * 8 + p.phase);
          x.globalAlpha = fade * tw;
          x.fillStyle = `hsla(${p.h}, 100%, 84%, 1)`;
          x.beginPath();
          x.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          x.fill();
        }
        if (z.age > 2.4) bursts.splice(b, 1);
      }
      x.globalAlpha = 1;
      requestAnimationFrame(drawShapes);
    }
    drawShapes();
  })();

  if (enterUniverseBtn && sceneEnvelope && sceneGalaxy) {
    enterUniverseBtn.addEventListener('click', () => {
      unlockAndPlayMusic();
      sceneEnvelope.hidden = true;
      sceneGalaxy.hidden = false;
      requestAnimationFrame(() => {
        sceneGalaxy.classList.add('is-visible');
        resizeGalaxy();
        galaxyStart = performance.now();
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Starlight 10-Photo Memory Deck inside Galaxy
     ------------------------------------------------------------------------ */
  let starIndex = 0;
  const starPhotoImg = document.getElementById('star-photo-img');
  const starCounter = document.getElementById('star-counter');
  const starCaption = document.getElementById('star-caption');
  const starPrev = document.getElementById('star-prev');
  const starNext = document.getElementById('star-next');

  function renderStarMemory(idx) {
    starIndex = (idx + MEMORIES.length) % MEMORIES.length;
    const item = MEMORIES[starIndex];
    if (starPhotoImg) {
      starPhotoImg.src = item.src;
      starPhotoImg.alt = item.alt;
      starPhotoImg.width = item.width;
      starPhotoImg.height = item.height;
    }
    if (starCounter) starCounter.textContent = `স্মৃতি ${toBn(starIndex + 1)} / ${toBn(MEMORIES.length)}`;
    if (starCaption) starCaption.textContent = item.caption;
  }

  if (starPrev) starPrev.addEventListener('click', () => renderStarMemory(starIndex - 1));
  if (starNext) starNext.addEventListener('click', () => renderStarMemory(starIndex + 1));

  /* ------------------------------------------------------------------------
     7. Scene 3: Forgiveness Question & Disappearing "না" Button
     ------------------------------------------------------------------------ */
  const toForgiveBtn = document.getElementById('to-forgive-btn');
  const galaxyHud = document.getElementById('galaxy-hud');
  const spiralWrap = document.getElementById('spiral-wrap');
  const forgiveOverlay = document.getElementById('forgive-overlay');
  const forgiveArena = document.getElementById('forgive-arena');
  const yesBtn = document.getElementById('yes-btn');
  const noBtn = document.getElementById('no-btn');
  const pleaLine = document.getElementById('plea-line');
  const attemptNote = document.getElementById('attempt-note');

  const MAX_NO_CLICKS = 5;
  const PLEA_LINES = [
    'সত্যিই রাগ করে থাকবে, শ্রেয়া? আমার মুখের দিকে তাকাও 🥺',
    'সোনা প্লিজ... আর কখনো এমন করব না 🥺',
    'দুর্গাপূজার ম্যাচিং গোলাপি ছবির কথা মনে করো না!',
    'আচ্ছা এক্সট্রা চিজ পিৎজা আর মোমো ট্রিট দিলেও কি চলবে না? 🍕',
    "দেখো, 'না' বাটনটাও তারাদের মাঝে হারিয়ে গেল... এবার শুধু 'হ্যাঁ' বাকি, শ্রেয়া! 😌❤️"
  ];
  let noClicks = 0;

  if (toForgiveBtn && forgiveOverlay) {
    toForgiveBtn.addEventListener('click', () => {
      if (galaxyHud) galaxyHud.hidden = true;
      if (spiralWrap) spiralWrap.classList.add('is-zoomed');
      forgiveOverlay.hidden = false;
    });
  }

  function dodgeNoButton() {
    if (!forgiveArena || !noBtn || !yesBtn) return;
    const arenaRect = forgiveArena.getBoundingClientRect();
    const yesRect = yesBtn.getBoundingClientRect();
    const noRect = noBtn.getBoundingClientRect();

    const pad = 10;
    const maxL = Math.max(pad, arenaRect.width - noRect.width - pad);
    const maxT = Math.max(pad, arenaRect.height - noRect.height - pad);

    let chosenL = pad;
    let chosenT = maxT;
    let ok = false;

    for (let i = 0; i < 40; i++) {
      const cl = pad + Math.random() * Math.max(1, maxL - pad);
      const ct = pad + Math.random() * Math.max(1, maxT - pad);
      const cx = arenaRect.left + cl;
      const cy = arenaRect.top + ct;
      const overlaps = !(
        cx + noRect.width + 18 < yesRect.left ||
        cx - 18 > yesRect.right ||
        cy + noRect.height + 18 < yesRect.top ||
        cy - 18 > yesRect.bottom
      );
      if (!overlaps) {
        chosenL = cl;
        chosenT = ct;
        ok = true;
        break;
      }
    }

    if (!ok) {
      const yesTopRel = yesRect.top - arenaRect.top;
      chosenL = Math.max(pad, (arenaRect.width - noRect.width) / 2);
      chosenT = yesTopRel - noRect.height - pad >= pad ? pad : maxT;
    }

    noBtn.classList.add('is-dodging');
    noBtn.style.left = `${Math.round(chosenL)}px`;
    noBtn.style.top = `${Math.round(chosenT)}px`;
    const scale = Math.max(0.75, 1 - noClicks * 0.05);
    noBtn.style.transform = `scale(${scale})`;
  }

  if (noBtn) {
    noBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (noClicks >= MAX_NO_CLICKS) return;

      const msg = PLEA_LINES[Math.min(noClicks, PLEA_LINES.length - 1)];
      if (pleaLine) pleaLine.textContent = msg;

      noClicks += 1;

      if (yesBtn) {
        const boost = Math.min(1.16, 1 + noClicks * 0.03);
        yesBtn.style.transform = `scale(${boost.toFixed(3)})`;
      }

      if (noClicks >= MAX_NO_CLICKS) {
        // Completely hide the "না" button after repeated clicks
        noBtn.hidden = true;
        noBtn.style.display = 'none';
        noBtn.disabled = true;
        if (attemptNote) {
          attemptNote.textContent = "'না' বাটনটা সম্পূর্ণ গায়েব হয়ে গেছে! এখন শুধু 'হ্যাঁ' বাকি।";
        }
        if (yesBtn) yesBtn.focus();
      } else {
        dodgeNoButton();
        const left = MAX_NO_CLICKS - noClicks;
        if (attemptNote) {
          attemptNote.textContent = `আর মাত্র ${toBn(left)} বার চেষ্টা করলে 'না' বাটনটা হারিয়ে যাবে!`;
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Scene 4: Stardust Portrait Morph & Fullscreen Cosmic Finale
     ------------------------------------------------------------------------ */
  const portraitStage = document.getElementById('portrait-stage');
  const portraitFrame = document.getElementById('portrait-frame');
  const finalePortrait = document.getElementById('finale-portrait');
  const finaleCounter = document.getElementById('finale-counter');
  const finalePrev = document.getElementById('finale-prev');
  const finaleNext = document.getElementById('finale-next');
  const copyReplyBtn = document.getElementById('copy-reply-btn');
  const savePhotoBtn = document.getElementById('save-photo-btn');
  const replayBtn = document.getElementById('replay-btn');
  const copyFeedback = document.getElementById('copy-feedback');
  let finaleIdx = 0;

  function morphPortraitFromStardust() {
    const img = finalePortrait;
    const canvas = document.getElementById('morphCanvas');
    if (!img || !canvas || !portraitFrame) return;

    if (reducedMotion()) {
      portraitFrame.classList.add('revealed');
      return;
    }

    const ctx = canvas.getContext('2d');
    const box = img.getBoundingClientRect();
    const W = Math.max(180, box.width || 300);
    const H = Math.max(180, box.height || 240);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const off = document.createElement('canvas');
    off.width = 160;
    off.height = Math.max(80, Math.round((160 * H) / W));
    const octx = off.getContext('2d');
    try {
      octx.drawImage(img, 0, 0, off.width, off.height);
      const data = octx.getImageData(0, 0, off.width, off.height).data;
      const pts = [];
      for (let y = 0; y < off.height; y += 3) {
        for (let x = 0; x < off.width; x += 3) {
          const idx = (y * off.width + x) * 4;
          if (data[idx + 3] > 90) {
            pts.push({
              tx: (x / off.width) * W,
              ty: (y / off.height) * H,
              r: 0.7 + Math.random() * 0.9,
              c: `rgba(${data[idx]}, ${data[idx + 1]}, ${data[idx + 2]}, 0.92)`,
              a: Math.random() * Math.PI * 2,
              dist: Math.random() * Math.max(W, H) * 0.7
            });
          }
        }
      }

      const start = performance.now();
      const duration = 2600;
      function frame(now) {
        const t = Math.min(1, (now - start) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        ctx.clearRect(0, 0, W, H);
        for (const p of pts) {
          const sx = W / 2 + Math.cos(p.a + now * 0.00015) * p.dist * (1 - ease);
          const sy = H / 2 + Math.sin(p.a + now * 0.00015) * p.dist * (1 - ease);
          const cx = sx + (p.tx - sx) * ease;
          const cy = sy + (p.ty - sy) * ease;
          ctx.globalAlpha = 0.25 + 0.75 * ease;
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(cx, cy, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        if (t < 1) {
          requestAnimationFrame(frame);
        } else {
          portraitFrame.classList.add('revealed');
        }
      }
      requestAnimationFrame(frame);
    } catch {
      portraitFrame.classList.add('revealed');
    }
  }

  function setFinalePhoto(idx) {
    finaleIdx = (idx + MEMORIES.length) % MEMORIES.length;
    const item = MEMORIES[finaleIdx];
    if (finalePortrait) {
      finalePortrait.src = item.src;
      finalePortrait.alt = item.alt;
      finalePortrait.width = item.width;
      finalePortrait.height = item.height;
    }
    if (finaleCounter) {
      finaleCounter.textContent = `${toBn(finaleIdx + 1)} / ${toBn(MEMORIES.length)}`;
    }
  }

  if (yesBtn) {
    yesBtn.addEventListener('click', () => {
      if (forgiveOverlay) forgiveOverlay.hidden = true;
      if (portraitStage) portraitStage.hidden = false;
      setFinalePhoto(0);
      if (portraitFrame) portraitFrame.classList.remove('revealed');
      setTimeout(() => {
        if (finalePortrait && finalePortrait.complete) {
          morphPortraitFromStardust();
        } else if (finalePortrait) {
          finalePortrait.addEventListener('load', morphPortraitFromStardust, { once: true });
        }
      }, 150);
    });
  }

  if (finalePrev) finalePrev.addEventListener('click', () => setFinalePhoto(finaleIdx - 1));
  if (finaleNext) finaleNext.addEventListener('click', () => setFinalePhoto(finaleIdx + 1));

  if (copyReplyBtn) {
    copyReplyBtn.addEventListener('click', async () => {
      const text = "আচ্ছা যাও বোকা, তোমাকে ক্ষমা করলাম ❤️ এবার জলদি দেখা করো!";
      try {
        await navigator.clipboard.writeText(text);
        if (copyFeedback) copyFeedback.textContent = 'কপি হয়ে গেছে! এবার হোয়াটসঅ্যাপে পেস্ট করে ওকে পাঠিয়ে দাও ❤️';
      } catch {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        helper.remove();
        if (copyFeedback) copyFeedback.textContent = 'উত্তরটি কপি হয়ে গেছে ❤️';
      }
    });
  }

  if (savePhotoBtn) {
    savePhotoBtn.addEventListener('click', () => {
      if (!finalePortrait) return;
      const a = document.createElement('a');
      a.href = finalePortrait.src;
      a.download = `Shreya-and-Me-${finaleIdx + 1}.jpg`;
      a.click();
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      noClicks = 0;
      if (noBtn) {
        noBtn.hidden = false;
        noBtn.style.display = '';
        noBtn.disabled = false;
        noBtn.classList.remove('is-dodging');
        noBtn.style.left = '';
        noBtn.style.top = '';
        noBtn.style.transform = '';
      }
      if (yesBtn) yesBtn.style.transform = '';
      if (pleaLine) pleaLine.textContent = 'এই বোকা ছেলেটাকে কি এবার ক্ষমা করে দেওয়া যায়?';
      if (attemptNote) attemptNote.textContent = '';
      if (copyFeedback) copyFeedback.textContent = '';
      if (portraitStage) portraitStage.hidden = true;
      if (portraitFrame) portraitFrame.classList.remove('revealed');
      if (forgiveOverlay) forgiveOverlay.hidden = true;
      if (spiralWrap) spiralWrap.classList.remove('is-zoomed');
      if (galaxyHud) galaxyHud.hidden = false;
      if (sceneGalaxy) {
        sceneGalaxy.classList.remove('is-visible');
        sceneGalaxy.hidden = true;
      }
      if (sceneEnvelope) sceneEnvelope.hidden = false;
      renderStarMemory(0);
    });
  }
})();
