/* ==========================================================================
   শ্রেয়ার জন্য আমাদের ছোট্ট মহাবিশ্ব — Interactive Cosmic Experience
   - Song: "Ek Minute Er Chumu" (YouTube: SZkiwWV88oQ)
   - Global top-layer touch/drag heart, butterfly, infinity & star sculpting
   - Reference-grade 10,500-star spiral galaxy + counter-rotating gas clouds
   - Unobstructed galaxy stage -> 10-photo star album -> no-countdown vanish
     "না" button -> galaxy zoom -> stardust portrait morph finale
   ========================================================================== */

(() => {
  'use strict';

  const YT_VIDEO_ID = 'SZkiwWV88oQ';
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
     1. Background Song: "Ek Minute Er Chumu" (YouTube SZkiwWV88oQ)
     ------------------------------------------------------------------------ */
  const audioPill = document.getElementById('audio-pill');
  const audioText = document.getElementById('audio-text');
  const ytHost = document.getElementById('yt-player-host');
  const ytIframe = document.getElementById('yt-player');
  let ytPlayer = null;
  let ytReady = false;
  let musicActive = false;
  let userMuted = false;
  let hasUserInteracted = false;

  if (ytIframe) {
    const params = new URLSearchParams({
      enablejsapi: '1',
      autoplay: '1',
      mute: '1',
      loop: '1',
      playlist: YT_VIDEO_ID,
      playsinline: '1',
      controls: '1',
      rel: '0'
    });
    if (window.location.protocol.startsWith('http')) {
      params.set('origin', window.location.origin);
    }
    ytIframe.src = `https://www.youtube.com/embed/${YT_VIDEO_ID}?${params.toString()}`;
    ytIframe.addEventListener('load', () => {
      if (ytIframe.contentWindow) {
        ytIframe.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1 }), '*');
      }
    });
  }

  function sendYTCommand(func, args = []) {
    if (!ytIframe || !ytIframe.contentWindow) return;
    ytIframe.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*'
    );
  }

  function updateAudioUI(playing) {
    if (!audioPill || !audioText) return;
    audioPill.setAttribute('aria-pressed', String(playing));
    audioText.textContent = playing ? 'এক মিনিটের চুমু ♪ (থামাও)' : 'এক মিনিটের চুমু ♪ (চালাও)';
  }

  function verifyPlaybackOrShowCard() {
    setTimeout(() => {
      if (userMuted || !ytHost) return;
      const state = ytPlayer && ytPlayer.getPlayerState ? ytPlayer.getPlayerState() : -1;
      const muted = ytPlayer && ytPlayer.isMuted ? ytPlayer.isMuted() : false;
      if (ytReady && (state === 3 || state === -1)) {
        // Still buffering on slow mobile connection — check once more gently
        setTimeout(() => {
          if (userMuted || !ytHost) return;
          const s2 = ytPlayer && ytPlayer.getPlayerState ? ytPlayer.getPlayerState() : -1;
          const m2 = ytPlayer && ytPlayer.isMuted ? ytPlayer.isMuted() : false;
          if (s2 !== 1 || m2) {
            ytHost.classList.add('is-card');
            updateAudioUI(false);
          }
        }, 1800);
        return;
      }
      if (ytReady && (state !== 1 || muted)) {
        ytHost.classList.add('is-card');
        updateAudioUI(false);
      } else if (ytReady && state === 1 && !muted) {
        ytHost.classList.remove('is-card');
        musicActive = true;
        updateAudioUI(true);
      }
    }, 1500);
  }

  function unlockAndPlayMusic() {
    hasUserInteracted = true;
    if (userMuted) return;

    sendYTCommand('unMute');
    sendYTCommand('setVolume', [90]);
    sendYTCommand('playVideo');

    if (ytReady && ytPlayer) {
      try {
        ytPlayer.unMute();
        ytPlayer.setVolume(90);
        ytPlayer.playVideo();
      } catch {
        // ignore player proxy hiccup
      }
    }
    musicActive = true;
    updateAudioUI(true);
    verifyPlaybackOrShowCard();
  }

  window.onYouTubeIframeAPIReady = function () {
    if (!window.YT || !window.YT.Player || !ytIframe) return;
    ytPlayer = new window.YT.Player('yt-player', {
      events: {
        onReady: (e) => {
          ytReady = true;
          if (!userMuted) {
            if (hasUserInteracted) {
              e.target.unMute();
              e.target.setVolume(90);
              e.target.playVideo();
              verifyPlaybackOrShowCard();
            } else {
              e.target.mute();
              e.target.playVideo();
            }
          }
        },
        onStateChange: (e) => {
          if (e.data === window.YT.PlayerState.ENDED && !userMuted) {
            e.target.playVideo();
          }
          if (e.data === window.YT.PlayerState.PLAYING && !userMuted) {
            if (hasUserInteracted && e.target.isMuted && e.target.isMuted()) {
              e.target.unMute();
              e.target.setVolume(90);
            }
            if (e.target.isMuted && !e.target.isMuted()) {
              musicActive = true;
              if (ytHost) ytHost.classList.remove('is-card');
              updateAudioUI(true);
            }
          }
        },
        onError: () => {
          ytReady = false;
          updateAudioUI(false);
        }
      }
    });
  };

  (function loadYouTubeAPI() {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    document.head.appendChild(tag);
  })();

  const firstGestureUnlock = () => {
    if (!userMuted) {
      unlockAndPlayMusic();
    }
    if (ytReady && ytPlayer && ytPlayer.getPlayerState && ytPlayer.getPlayerState() === 1 && !ytPlayer.isMuted()) {
      window.removeEventListener('pointerdown', firstGestureUnlock);
      window.removeEventListener('click', firstGestureUnlock);
      window.removeEventListener('keydown', firstGestureUnlock);
    }
  };
  window.addEventListener('pointerdown', firstGestureUnlock, { passive: true });
  window.addEventListener('click', firstGestureUnlock, { passive: true });
  window.addEventListener('keydown', firstGestureUnlock, { passive: true });

  if (audioPill) {
    audioPill.addEventListener('click', (e) => {
      e.stopPropagation();
      hasUserInteracted = true;
      if (musicActive) {
        userMuted = true;
        musicActive = false;
        sendYTCommand('mute');
        sendYTCommand('pauseVideo');
        if (ytReady && ytPlayer) {
          ytPlayer.mute();
          ytPlayer.pauseVideo();
        }
        if (ytHost) ytHost.classList.remove('is-card');
        updateAudioUI(false);
      } else {
        userMuted = false;
        sendYTCommand('unMute');
        sendYTCommand('setVolume', [90]);
        sendYTCommand('playVideo');
        if (ytReady && ytPlayer) {
          ytPlayer.unMute();
          ytPlayer.setVolume(90);
          ytPlayer.playVideo();
        }
        musicActive = true;
        updateAudioUI(true);
        verifyPlaybackOrShowCard();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Quiet Meditative Twinkling Night Sky (#sky) + Shooting Stars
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
    stars = Array.from({ length: Math.min(220, Math.floor(window.innerWidth / 2)) }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.2 + 0.2,
      a: Math.random() * 6.28,
      v: 0.002 + Math.random() * 0.007
    }));
  }

  function spawnMeteor() {
    if (meteors.length > 2 || reducedMotion()) return;
    meteors.push({
      x: Math.random() * window.innerWidth * 0.9,
      y: Math.random() * window.innerHeight * 0.35,
      vx: -5.5 - Math.random() * 3.5,
      vy: 3 + Math.random() * 2,
      life: 1
    });
  }

  function drawSky() {
    if (!sctx) return;
    sctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (const q of stars) {
      if (!reducedMotion()) q.a += q.v;
      sctx.beginPath();
      sctx.arc(q.x, q.y, q.r, 0, Math.PI * 2);
      sctx.fillStyle = `rgba(222, 226, 255, ${0.18 + 0.48 * (0.5 + 0.5 * Math.sin(q.a))})`;
      sctx.fill();
    }

    if (Math.random() < 0.008) spawnMeteor();
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += m.vx;
      m.y += m.vy;
      m.life -= 0.022;
      if (m.life <= 0) {
        meteors.splice(i, 1);
        continue;
      }
      sctx.strokeStyle = `rgba(255, 232, 195, ${m.life})`;
      sctx.lineWidth = 1.5;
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
     3. GLOBAL Interactive Constellation Sculpting (#shapeCanvas)
        Always on top, listens on document so NO overlay can ever block it!
     ------------------------------------------------------------------------ */
  const triggerConstellationBurst = (() => {
    const c = document.getElementById('shapeCanvas');
    if (!c) return () => {};
    const x = c.getContext('2d');
    if (!x) return () => {};

    let W = 0;
    let H = 0;
    let shapeIndex = 0;
    let last = 0;
    const bursts = [];
    const shapes = ['heart', 'butterfly', 'infinity', 'star', 'spiral'];

    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      c.width = Math.floor(W * dpr);
      c.height = Math.floor(H * dpr);
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', size);
    size();

    function targets(type, cx, cy, r) {
      const out = [];
      const n = 150;
      for (let i = 0; i < n; i++) {
        const t = (i / n) * Math.PI * 2;
        let px = 0;
        let py = 0;
        if (type === 'heart') {
          px = 16 * Math.pow(Math.sin(t), 3) * (r / 17);
          py = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * (r / 17);
        } else if (type === 'infinity') {
          const d = 1 + Math.sin(t) * Math.sin(t);
          px = (Math.cos(t) / d) * r * 1.1;
          py = ((Math.sin(t) * Math.cos(t)) / d) * r * 1.1;
        } else if (type === 'butterfly') {
          const rr = Math.exp(Math.cos(t)) - 2 * Math.cos(4 * t) + Math.pow(Math.sin(t / 12), 5);
          px = Math.sin(t) * rr * r * 0.21;
          py = -Math.cos(t) * rr * r * 0.21;
        } else if (type === 'star') {
          const rr = (i % 2 ? 0.43 : 1) * r;
          px = Math.cos(t) * rr;
          py = Math.sin(t) * rr;
        } else {
          const rr = r * (0.12 + (0.86 * i) / n);
          px = Math.cos(t * 2.2) * rr;
          py = Math.sin(t * 2.2) * rr * 0.72;
        }
        out.push({ x: cx + px, y: cy + py });
      }
      return out;
    }

    function burst(px, py) {
      if (reducedMotion()) return;
      const type = shapes[shapeIndex++ % shapes.length];
      const r = Math.min(W, H) * (0.14 + Math.random() * 0.04);
      const pts = targets(type, px, py, r);
      const dots = pts.map((p) => ({
        x: px + (Math.random() - 0.5) * r * 1.9,
        y: py + (Math.random() - 0.5) * r * 1.9,
        tx: p.x,
        ty: p.y,
        phase: Math.random() * 6.28,
        size: 1.1 + Math.random() * 1.8,
        h: Math.random() < 0.48 ? 192 + Math.random() * 42 : 285 + Math.random() * 58
      }));
      bursts.push({ dots, age: 0 });
      if (bursts.length > 6) bursts.shift();
    }

    // Listen globally on document so cards, HUD, and mobile touch never swallow star sculpting!
    document.addEventListener('pointerdown', (e) => {
      if (e.target && e.target.closest('button, a, iframe')) return;
      burst(e.clientX, e.clientY);
    }, { passive: true });

    document.addEventListener('pointermove', (e) => {
      const now = performance.now();
      if (now - last < 190) return;
      if (e.pointerType === 'touch' && e.target && e.target.closest('.memory-overlay, .forgive-overlay, .portrait-stage')) return;
      last = now;
      burst(e.clientX, e.clientY);
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
      if (!e.touches || !e.touches[0]) return;
      const now = performance.now();
      if (now - last < 190) return;
      last = now;
      burst(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    function draw() {
      x.clearRect(0, 0, W, H);
      for (let b = bursts.length - 1; b >= 0; b--) {
        const z = bursts[b];
        z.age += 0.011;
        const fade = z.age > 1.1 ? Math.max(0, 1 - (z.age - 1.1) * 0.65) : 1;
        for (const p of z.dots) {
          p.x += (p.tx - p.x) * 0.085;
          p.y += (p.ty - p.y) * 0.085;
          const tw = 0.65 + 0.35 * Math.sin(z.age * 8 + p.phase);
          x.globalAlpha = fade * tw;
          x.fillStyle = `hsla(${p.h}, 100%, 84%, 1)`;
          x.shadowBlur = 10;
          x.shadowColor = `hsla(${p.h}, 100%, 74%, 0.92)`;
          x.beginPath();
          x.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          x.fill();
        }
        if (z.age > 2.8) bursts.splice(b, 1);
      }
      x.globalAlpha = 1;
      x.shadowBlur = 0;
      requestAnimationFrame(draw);
    }
    draw();
    return burst;
  })();

  /* ------------------------------------------------------------------------
     4. Reference-Grade Realistic Spiral Galaxy (#galaxyCanvas)
     ------------------------------------------------------------------------ */
  const sceneGalaxy = document.getElementById('scene-galaxy');
  const gc = document.getElementById('galaxyCanvas');
  const gctx = gc ? gc.getContext('2d') : null;
  let galaxyParticles = [];
  let galaxyStart = 0;
  let gt = 0;

  function makeGalaxy() {
    if (!gc) return;
    const w = gc.clientWidth || window.innerWidth;
    const h = gc.clientHeight || window.innerHeight;
    const cx = w / 2;
    const cy = h / 2;
    const R = Math.min(w, h) * 0.47;
    galaxyParticles = [];

    const armStars = window.innerWidth < 600 ? 6000 : 10500;
    for (let i = 0; i < armStars; i++) {
      const arm = Math.floor(Math.random() * 4);
      const rad = Math.pow(Math.random(), 0.66) * R;
      const ang = arm * (Math.PI / 2) + rad * 0.052 + (Math.random() - 0.5) * (0.13 + (rad / R) * 0.22);
      const spread = (Math.random() - 0.5) * (3 + rad * 0.075);
      const tx = cx + Math.cos(ang) * rad + Math.cos(ang + Math.PI / 2) * spread;
      const ty = cy + Math.sin(ang) * rad * 0.72 + Math.sin(ang + Math.PI / 2) * spread * 0.72;
      const core = Math.max(0, 1 - rad / R);
      const hue = Math.random() < 0.62 ? 205 + Math.random() * 28 : 255 + Math.random() * 38;
      galaxyParticles.push({
        x: (Math.random() - 0.5) * w * 1.8 + cx,
        y: (Math.random() - 0.5) * h * 1.8 + cy,
        tx,
        ty,
        r: (Math.random() * 0.9 + 0.18) * (0.65 + core * 0.8),
        a: 0.12 + Math.random() * 0.66,
        h: hue,
        phase: Math.random() * 6.28,
        core
      });
    }

    const haloStars = window.innerWidth < 600 ? 700 : 1200;
    for (let i = 0; i < haloStars; i++) {
      const a = Math.random() * Math.PI * 2;
      const rad = R * (0.55 + Math.random() * 0.55);
      galaxyParticles.push({
        x: (Math.random() - 0.5) * w * 1.8 + cx,
        y: (Math.random() - 0.5) * h * 1.8 + cy,
        tx: cx + Math.cos(a) * rad,
        ty: cy + Math.sin(a) * rad * 0.72,
        r: Math.random() * 0.65 + 0.12,
        a: 0.08 + Math.random() * 0.3,
        h: 205 + Math.random() * 55,
        phase: Math.random() * 6.28,
        core: 0
      });
    }
  }

  function galaxySize() {
    if (!gc || !gctx) return;
    const r = gc.getBoundingClientRect();
    const d = Math.min(window.devicePixelRatio || 1, 2);
    gc.width = Math.max(1, Math.floor(r.width * d));
    gc.height = Math.max(1, Math.floor(r.height * d));
    gctx.setTransform(d, 0, 0, d, 0, 0);
    makeGalaxy();
  }

  function drawGalaxy() {
    if (!gc || !gctx) return;
    if (sceneGalaxy && !sceneGalaxy.hidden) {
      const w = gc.clientWidth || window.innerWidth;
      const h = gc.clientHeight || window.innerHeight;
      const cx = w / 2;
      const cy = h / 2;

      gctx.clearRect(0, 0, w, h);
      const progress = galaxyStart ? Math.min(1, (performance.now() - galaxyStart) / 3000) : 1;
      const assemble = reducedMotion() ? 1 : 1 - Math.pow(1 - progress, 3);

      gctx.save();
      gctx.globalAlpha = progress;
      gctx.translate(cx, cy);
      if (!reducedMotion()) gctx.rotate(gt * 0.000018);
      gctx.translate(-cx, -cy);

      // Soft galactic halo
      const halo = gctx.createRadialGradient(cx, cy, 2, cx, cy, Math.max(w, h) * 0.49);
      halo.addColorStop(0, 'rgba(255,248,231,.96)');
      halo.addColorStop(0.025, 'rgba(255,237,211,.78)');
      halo.addColorStop(0.09, 'rgba(196,197,255,.35)');
      halo.addColorStop(0.28, 'rgba(112,133,222,.16)');
      halo.addColorStop(0.62, 'rgba(68,77,157,.055)');
      halo.addColorStop(1, 'rgba(4,7,24,0)');
      gctx.fillStyle = halo;
      gctx.fillRect(0, 0, w, h);

      // 5 Counter-rotating elliptical gas clouds (exact reference feel)
      for (let k = 0; k < 5; k++) {
        gctx.save();
        gctx.translate(cx, cy);
        gctx.rotate(gt * 0.00002 * (k % 2 ? 1 : -1) + k * 1.19);
        gctx.scale(1, 0.28 + k * 0.105);
        const rad = Math.max(w, h) * (0.19 + k * 0.065);
        const neb = gctx.createRadialGradient(0, 0, 5, 0, 0, rad);
        neb.addColorStop(0, k === 0 ? 'rgba(255,244,220,.25)' : 'rgba(155,174,255,.14)');
        neb.addColorStop(0.28, k % 2 ? 'rgba(102,139,255,.16)' : 'rgba(190,126,226,.14)');
        neb.addColorStop(0.65, 'rgba(65,90,170,.065)');
        neb.addColorStop(1, 'rgba(0,0,0,0)');
        gctx.fillStyle = neb;
        gctx.beginPath();
        gctx.arc(0, 0, rad, 0, Math.PI * 2);
        gctx.fill();
        gctx.restore();
      }

      // 10,500+ star clusters
      for (const p of galaxyParticles) {
        const twinkle = reducedMotion() ? 0.9 : 0.78 + 0.22 * Math.sin(gt * 0.0008 + p.phase);
        const px = p.x + (p.tx - p.x) * assemble;
        const py = p.y + (p.ty - p.y) * assemble;
        gctx.fillStyle = `hsla(${p.h}, ${p.core ? 78 : 65}%, ${p.core ? 82 : 73}%, ${p.a * twinkle})`;
        gctx.beginPath();
        gctx.arc(px, py, p.r, 0, Math.PI * 2);
        gctx.fill();
      }

      // Bright soft galactic nucleus
      const coreGrad = gctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.115);
      coreGrad.addColorStop(0, 'rgba(255,255,246,.98)');
      coreGrad.addColorStop(0.035, 'rgba(255,239,214,.86)');
      coreGrad.addColorStop(0.13, 'rgba(216,213,255,.4)');
      coreGrad.addColorStop(0.42, 'rgba(144,159,255,.12)');
      coreGrad.addColorStop(1, 'rgba(100,120,255,0)');
      gctx.fillStyle = coreGrad;
      gctx.beginPath();
      gctx.arc(cx, cy, Math.max(w, h) * 0.12, 0, Math.PI * 2);
      gctx.fill();

      // Subtle lens-flare glints
      for (let i = 0; i < 6; i++) {
        const a = i * 2.399 + gt * 0.000018;
        const r = Math.min(w, h) * (0.16 + (i % 3) * 0.09);
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r * 0.72;
        gctx.fillStyle = 'rgba(225,235,255,.32)';
        gctx.beginPath();
        gctx.arc(x, y, 1.3, 0, Math.PI * 2);
        gctx.fill();
      }

      gctx.restore();
      gt += 16;
    }
    requestAnimationFrame(drawGalaxy);
  }

  if (gc) {
    new ResizeObserver(galaxySize).observe(gc);
    galaxySize();
    drawGalaxy();
  }

  /* ------------------------------------------------------------------------
     5. Scene Navigation (Envelope -> Galaxy -> Memories -> Forgive -> Finale)
     ------------------------------------------------------------------------ */
  const envelopeWrap = document.getElementById('envelope-wrap');
  const openEnvelopeBtn = document.getElementById('open-envelope');
  const tapHint = document.getElementById('tap-hint');
  const cosmicLetter = document.getElementById('cosmic-letter');
  const enterUniverseBtn = document.getElementById('enter-universe-btn');
  const sceneEnvelope = document.getElementById('scene-envelope');
  const spiralWrap = document.getElementById('spiral-wrap');
  const galaxyHud = document.getElementById('galaxy-hud');
  const openMemoriesBtn = document.getElementById('open-memories-btn');
  const memoryOverlay = document.getElementById('memory-overlay');
  const backToGalaxyBtn = document.getElementById('back-to-galaxy-btn');
  const toForgiveBtn = document.getElementById('to-forgive-btn');
  const forgiveOverlay = document.getElementById('forgive-overlay');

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

  if (enterUniverseBtn && sceneEnvelope && sceneGalaxy) {
    enterUniverseBtn.addEventListener('click', () => {
      unlockAndPlayMusic();
      sceneEnvelope.hidden = true;
      sceneGalaxy.hidden = false;
      if (spiralWrap) spiralWrap.classList.remove('is-soft', 'is-zoomed');
      if (galaxyHud) galaxyHud.hidden = false;
      if (memoryOverlay) memoryOverlay.hidden = true;
      if (forgiveOverlay) forgiveOverlay.hidden = true;

      requestAnimationFrame(() => {
        sceneGalaxy.classList.add('is-visible');
        galaxySize();
        galaxyStart = performance.now();
        // Welcome heart constellation automatically so user immediately sees glowing stars!
        setTimeout(() => {
          triggerConstellationBurst(window.innerWidth * 0.5, window.innerHeight * 0.52);
        }, 700);
        setTimeout(() => {
          triggerConstellationBurst(window.innerWidth * 0.34, window.innerHeight * 0.42);
        }, 1600);
      });
    });
  }

  if (openMemoriesBtn && memoryOverlay) {
    openMemoriesBtn.addEventListener('click', () => {
      if (galaxyHud) galaxyHud.hidden = true;
      if (spiralWrap) spiralWrap.classList.add('is-soft');
      memoryOverlay.hidden = false;
    });
  }

  if (backToGalaxyBtn && memoryOverlay) {
    backToGalaxyBtn.addEventListener('click', () => {
      memoryOverlay.hidden = true;
      if (spiralWrap) spiralWrap.classList.remove('is-soft');
      if (galaxyHud) galaxyHud.hidden = false;
    });
  }

  if (toForgiveBtn && forgiveOverlay) {
    toForgiveBtn.addEventListener('click', () => {
      if (memoryOverlay) memoryOverlay.hidden = true;
      if (galaxyHud) galaxyHud.hidden = true;
      if (spiralWrap) spiralWrap.classList.add('is-soft');
      forgiveOverlay.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
     6. Starlight 10-Photo Memory Deck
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
     7. Forgiveness Question & Silently Disappearing "না" Button (NO countdown!)
     ------------------------------------------------------------------------ */
  const forgiveArena = document.getElementById('forgive-arena');
  const yesBtn = document.getElementById('yes-btn');
  const noBtn = document.getElementById('no-btn');
  const pleaLine = document.getElementById('plea-line');

  const MAX_NO_CLICKS = 5;
  const PLEA_LINES = [
    'সত্যিই রাগ করে থাকবে, শ্রেয়া? আমার মুখের দিকে তাকাও 🥺',
    'সোনা প্লিজ... আর কখনো এমন করব না 🥺',
    'দুর্গাপূজার ম্যাচিং গোলাপি ছবির কথা মনে করো না!',
    'আচ্ছা এক্সট্রা চিজ পিৎজা আর মোমো ট্রিট দিলেও কি চলবে না? 🍕',
    "দেখো, 'না' বাটনটাও তারাদের মাঝে হারিয়ে গেল... এবার শুধু 'হ্যাঁ' বাকি, শ্রেয়া! 😌❤️"
  ];
  let noClicks = 0;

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
    noBtn.style.transform = `scale(${Math.max(0.75, 1 - noClicks * 0.05)})`;
  }

  if (noBtn) {
    noBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (noClicks >= MAX_NO_CLICKS) return;

      const msg = PLEA_LINES[Math.min(noClicks, PLEA_LINES.length - 1)];
      if (pleaLine) pleaLine.textContent = msg;

      noClicks += 1;

      if (yesBtn) {
        yesBtn.style.transform = `scale(${Math.min(1.16, 1 + noClicks * 0.03).toFixed(3)})`;
      }

      if (noClicks >= MAX_NO_CLICKS) {
        // Silently vanish — no prior countdown shown anywhere
        noBtn.hidden = true;
        noBtn.style.display = 'none';
        noBtn.disabled = true;
        if (yesBtn) yesBtn.focus();
      } else {
        dodgeNoButton();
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

  function formPortraitFromGalaxy() {
    const img = finalePortrait;
    const canvas = document.getElementById('morphCanvas');
    if (!img || !canvas || !portraitFrame) return;

    if (reducedMotion()) {
      portraitFrame.classList.add('revealed');
      return;
    }

    const ctx = canvas.getContext('2d');
    const box = img.getBoundingClientRect();
    const W = Math.max(160, box.width || 280);
    const H = Math.max(140, box.height || 220);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const off = document.createElement('canvas');
    off.width = 200;
    off.height = Math.max(80, Math.round((200 * H) / W));
    const octx = off.getContext('2d');
    try {
      octx.drawImage(img, 0, 0, off.width, off.height);
      const data = octx.getImageData(0, 0, off.width, off.height).data;
      const pts = [];
      for (let y = 0; y < off.height; y += 3) {
        for (let x = 0; x < off.width; x += 3) {
          const i = (y * off.width + x) * 4;
          if (data[i + 3] > 90 && (data[i] + data[i + 1] + data[i + 2]) > 70) {
            pts.push({
              tx: (x / off.width) * W,
              ty: (y / off.height) * H,
              r: 0.65 + Math.random() * 0.9,
              c: `rgba(${data[i]}, ${data[i + 1]}, ${data[i + 2]}, 0.92)`,
              a: Math.random() * Math.PI * 2,
              dist: Math.random() * Math.max(W, H) * 0.72
            });
          }
        }
      }

      const start = performance.now();
      const duration = 2200;
      function frame(now) {
        const t = Math.min(1, (now - start) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        ctx.clearRect(0, 0, W, H);
        for (const p of pts) {
          const sx = W / 2 + Math.cos(p.a + now * 0.00014) * p.dist * (1 - ease);
          const sy = H / 2 + Math.sin(p.a + now * 0.00014) * p.dist * (1 - ease);
          const cx = sx + (p.tx - sx) * ease;
          const cy = sy + (p.ty - sy) * ease;
          ctx.globalAlpha = 0.25 + 0.75 * ease;
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(cx, cy, p.r * (0.7 + 0.3 * ease), 0, Math.PI * 2);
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
      if (spiralWrap) spiralWrap.classList.add('is-zoomed');
      if (portraitStage) portraitStage.hidden = false;
      setFinalePhoto(0);
      if (portraitFrame) portraitFrame.classList.remove('revealed');
      triggerConstellationBurst(window.innerWidth * 0.5, window.innerHeight * 0.32);

      setTimeout(() => {
        if (finalePortrait && finalePortrait.complete) {
          formPortraitFromGalaxy();
        } else if (finalePortrait) {
          finalePortrait.addEventListener('load', formPortraitFromGalaxy, { once: true });
        }
      }, 150);
    });
  }

  if (finalePrev) finalePrev.addEventListener('click', () => setFinalePhoto(finaleIdx - 1));
  if (finaleNext) finaleNext.addEventListener('click', () => setFinalePhoto(finaleIdx + 1));

  if (copyReplyBtn) {
    copyReplyBtn.addEventListener('click', async () => {
      const text = 'আচ্ছা যাও বোকা, তোমাকে ক্ষমা করলাম ❤️ এবার জলদি দেখা করো!';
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
      if (copyFeedback) copyFeedback.textContent = '';
      if (portraitStage) portraitStage.hidden = true;
      if (portraitFrame) portraitFrame.classList.remove('revealed');
      if (forgiveOverlay) forgiveOverlay.hidden = true;
      if (memoryOverlay) memoryOverlay.hidden = true;
      if (spiralWrap) spiralWrap.classList.remove('is-soft', 'is-zoomed');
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
