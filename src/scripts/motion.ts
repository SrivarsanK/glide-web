import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { mountPixelTrail } from './pixel-trail';
import { PIXEL_BUBBLE_SIZES, type PixelBubbleName } from '../data/pixel-bubbles';

gsap.registerPlugin(ScrollTrigger);

const prefersReduced = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const isTouchViewport = () =>
  window.matchMedia('(pointer: coarse)').matches ||
  (navigator.maxTouchPoints > 0 && window.innerWidth < 1024);

// Set before first paint in Layout.astro on devices with ≤4 cores, ≤4 GB memory, or Save-Data on.
const isLiteDevice = () => document.documentElement.classList.contains('perf-lite');

/**
 * Runs each element's setup now when it is within two screens of the viewport, otherwise once it
 * scrolls within a screen of it. Building every offscreen ScrollTrigger at load forced a layout
 * per trigger and blocked the home page for ~0.8 s on a 4x-slowed CPU. Returns a cleanup.
 */
function setupWhenNear(jobs: Map<Element, () => void>): () => void {
  const els = [...jobs.keys()];
  const rects = els.map((el) => el.getBoundingClientRect()); // measure all before any setup writes
  const later = els.filter((el, i) => {
    const near = rects[i].bottom > -window.innerHeight && rects[i].top < window.innerHeight * 2;
    if (near) jobs.get(el)!();
    return !near;
  });
  if (!later.length) return () => {};
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        jobs.get(entry.target)?.();
      }
    },
    { rootMargin: '100% 0px' }
  );
  later.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/* --------------------------------------------------------------------------
 * 1. Lenis smooth scroll synced cleanly with GSAP ScrollTrigger
 * -------------------------------------------------------------------------- */
function initSmoothScroll(): Lenis | null {
  if (prefersReduced() || isTouchViewport() || isLiteDevice()) return null;

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    syncTouch: false,
    allowNestedScroll: true,
    overscroll: true,
    wheelMultiplier: 0.95,
    prevent: (node) => {
      if (!(node instanceof Element)) return false;
      const scrollable = node.closest<HTMLElement>(
        '.prompt-code, .docs-sidebar, .code-panel pre, .diff-code, .docs-flow, .docs-table-wrap, textarea, [data-lenis-prevent]'
      );
      if (!scrollable) return false;
      return (
        scrollable.scrollHeight > scrollable.clientHeight + 1 ||
        scrollable.scrollWidth > scrollable.clientWidth + 1
      );
    },
  });

  lenis.on('scroll', ScrollTrigger.update);

  const tick = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // Smooth anchor scrolling via Lenis
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -72 });
      const details = anchor.closest('details');
      if (details) details.removeAttribute('open');
    });
  });

  return lenis;
}

/* --------------------------------------------------------------------------
 * 2. Glide pixel mascot squash-and-stretch reaction (motion-design skill)
 * -------------------------------------------------------------------------- */
function hopMascot(selector = '[data-mascot]', animateBubbleFade = false) {
  if (prefersReduced()) return;
  const compactViewport = window.matchMedia('(max-width: 47.9375rem)').matches;
  const jumpY = compactViewport ? -8 : -11;
  const bubbleJumpY = compactViewport ? -9 : -13;

  document.querySelectorAll<HTMLElement>(selector).forEach((wrap) => {
    const sprite = wrap.querySelector<SVGElement>('.mascot-sprite');
    const g1 = wrap.querySelector<SVGElement>('.mascot-ghost--1');
    const g2 = wrap.querySelector<SVGElement>('.mascot-ghost--2');
    const rig = wrap.closest<HTMLElement>('[data-section-mascot]');
    const bubble =
      rig?.querySelector<HTMLElement>('[data-mascot-bubble]') ??
      (wrap.id === 'hero-mascot' ? document.querySelector<HTMLElement>('#hero-atomic-bubble .px-bubble') : null);
    if (!sprite) return;

    gsap.killTweensOf([sprite, g1, g2, bubble].filter(Boolean));
    const tl = gsap.timeline();
    tl.to(sprite, { scaleX: 1.14, scaleY: 0.84, y: 2, duration: 0.08, ease: 'power2.out' }, 0)
      .to(sprite, { scaleX: 0.92, scaleY: 1.12, y: jumpY, duration: 0.16, ease: 'power3.out' }, 0.08)
      .to(sprite, { scaleX: 1.05, scaleY: 0.95, y: 0, duration: 0.13, ease: 'power2.in' }, 0.24)
      .to(sprite, { scaleX: 1, scaleY: 1, y: 0, duration: 0.11, ease: 'power2.out', clearProps: 'transform' }, 0.37);

    if (bubble) {
      if (animateBubbleFade) gsap.set(bubble, { opacity: 0.55 });
      tl.to(bubble, { y: 2, scale: 0.96, rotation: -1.5, duration: 0.08, ease: 'power2.out' }, 0)
        .to(
          bubble,
          { y: bubbleJumpY, x: 2, scale: 1.04, rotation: 2.5, opacity: 1, duration: 0.17, ease: 'power3.out' },
          0.08
        )
        .to(bubble, { y: 1, x: 0, scale: 0.98, rotation: -1, duration: 0.13, ease: 'power2.in' }, 0.25)
        .to(
          bubble,
          { y: 0, x: 0, scale: 1, rotation: 0, duration: 0.12, ease: 'power2.out', clearProps: 'transform,opacity' },
          0.38
        );
    }

    if (g1 && g2) {
      gsap.fromTo(
        g1,
        { opacity: 0.45, x: -6, y: -4 },
        { opacity: 0, x: -16, y: 0, duration: 0.36, ease: 'power2.out' }
      );
      gsap.fromTo(
        g2,
        { opacity: 0.25, x: -12, y: -2 },
        { opacity: 0, x: -28, y: 0, duration: 0.42, ease: 'power2.out' }
      );
    }
  });
}

function setMascotBubble(mascotId: string, bubbleName: string, hop = true) {
  const rig = document.querySelector<HTMLElement>(`[data-section-mascot="${mascotId}"]`);
  const bubbleEl = rig?.querySelector<HTMLImageElement>('[data-mascot-bubble]');
  let changed = false;
  if (bubbleEl && bubbleName) {
    const targetSrc = `/assets/pixel/bubbles/${bubbleName}.svg`;
    if (bubbleEl.getAttribute('src') !== targetSrc) {
      bubbleEl.setAttribute('src', targetSrc);
      const dims = PIXEL_BUBBLE_SIZES[bubbleName as PixelBubbleName];
      if (dims) {
        bubbleEl.setAttribute('width', String(dims[0]));
        bubbleEl.setAttribute('height', String(dims[1]));
      }
      changed = true;
    }
  }
  if (hop) hopMascot(`#${mascotId}`, changed);
}

function initSectionTrail(lenis: Lenis | null) {
  const trail = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-trail]'));
  if (!trail.length) return;

  const stops = trail
    .map((link) => ({
      link,
      el: document.getElementById(link.dataset.trail || ''),
    }))
    .filter((item): item is { link: HTMLAnchorElement; el: HTMLElement } => Boolean(item.el));
  if (!stops.length) return;

  const syncTrail = () => {
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    let activeIdx = 0;
    if (atEnd) {
      activeIdx = stops.length - 1;
    } else {
      const mid = window.innerHeight * 0.45;
      stops.forEach((s, i) => {
        if (s.el.getBoundingClientRect().top <= mid) activeIdx = i;
      });
    }
    stops.forEach((s, i) => {
      s.link.classList.toggle('is-done', i < activeIdx);
      if (i === activeIdx) s.link.setAttribute('aria-current', 'location');
      else s.link.removeAttribute('aria-current');
    });
  };

  window.addEventListener('scroll', syncTrail, { passive: true });
  window.addEventListener('resize', syncTrail, { passive: true });
  syncTrail();

  stops.forEach((s) => {
    s.link.addEventListener('click', (event) => {
      event.preventDefault();
      const topOffset = s.el.id === 'hero' || s.el.id === 'about-hook' ? 0 : -74;
      if (lenis) {
        lenis.scrollTo(s.el, { offset: topOffset });
      } else {
        s.el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' });
      }
      history.replaceState(null, '', `#${s.el.id}`);
    });
  });
}

function initSectionMascots() {
  const rigs = Array.from(document.querySelectorAll<HTMLElement>('[data-section-mascot]'));
  const heroMascot = document.getElementById('hero-mascot');

  // Interactive click-to-hop + cycle contextual bubbles
  rigs.forEach((rig) => {
    const id = rig.dataset.sectionMascot || '';
    const bubbles = (rig.dataset.mascotBubbles || '').split(',').filter(Boolean);
    let idx = 0;
    const triggerRig = () => {
      if (bubbles.length > 1) {
        idx = (idx + 1) % bubbles.length;
        setMascotBubble(id, bubbles[idx], true);
      } else {
        setMascotBubble(id, bubbles[0] || '', true);
      }
    };
    rig.addEventListener('click', triggerRig);
  });

  // Home FAQ toggles make the FAQ mascot react warmly
  document.querySelectorAll<HTMLDetailsElement>('#faq .faq-item').forEach((details) => {
    details.addEventListener('toggle', () => {
      setMascotBubble('faq-mascot', details.open ? 'yes' : 'zero-reformats', true);
    });
  });

  if (prefersReduced()) return;

  // Each visible section mascot bounces gently while in viewport and pauses cleanly offscreen
  const bounceTargets: { id: string; host: Element; hasBubble: boolean; delay: number }[] = rigs.map((rig, i) => ({
    id: rig.dataset.sectionMascot || '',
    host: rig,
    hasBubble: true,
    delay: 2.7 + (i % 3) * 0.45,
  }));

  if (heroMascot) {
    bounceTargets.push({
      id: 'hero-mascot',
      host: heroMascot,
      hasBubble: false,
      delay: 3.0,
    });
  }

  bounceTargets.forEach(({ id, host, hasBubble, delay }) => {
    if (!id) return;
    let timer = 0;
    const stopLoop = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = 0;
      }
    };
    const startLoop = () => {
      stopLoop();
      timer = window.setInterval(() => hopMascot(`#${id}`), delay * 1000);
    };

    const popOnce = () => {
      hopMascot(`#${id}`, hasBubble);
    };

    ScrollTrigger.create({
      trigger: host,
      start: 'top 88%',
      end: 'bottom 8%',
      onEnter: () => {
        popOnce();
        startLoop();
      },
      onEnterBack: () => {
        popOnce();
        startLoop();
      },
      onLeave: stopLoop,
      onLeaveBack: stopLoop,
    });
  });
}

/* --------------------------------------------------------------------------
 * 3. GSAP Polish-lens entrance & ScrollTrigger choreography
 * -------------------------------------------------------------------------- */
function initScrollChoreography() {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // Reading progress spine along viewport edge
    const spineFill = document.querySelector<HTMLElement>('.scroll-spine__fill');
    if (spineFill) {
      gsap.to(spineFill, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.2,
        },
      });
    }

    // Hero settle choreography (visible at first paint for LCP, opacity-only so parallax transforms never fight)
    if (document.querySelector('.mast-title')) {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('.mast-title', { opacity: 0.72, duration: 0.36, clearProps: 'opacity' })
        .from('.hero .pixel-ribbon', { y: 8, opacity: 0.4, duration: 0.3, clearProps: 'transform,opacity' }, '-=0.28')
        .from('.hero-side', { opacity: 0.72, duration: 0.32, clearProps: 'opacity' }, '-=0.26')
        .from('.hero-workbench', { opacity: 0.78, duration: 0.38, clearProps: 'opacity' }, '-=0.24');
    }

    // Section scroll reveals (opacity-only so continuous section parallax owns transform cleanly without reset jumps)
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        opacity: 0.01,
        duration: 0.46,
        ease: 'power3.out',
        clearProps: 'opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    });

    // Micro-cascade for chapter rows, workspace beats, agent commands, next cards, and homepage FAQ items
    const groups = [
      '.chapter-list .chapter-row',
      '#workspace .story-beat',
      '.agent-commands .cmd-copy-row',
      '#agents .prompt-quick-btn',
      '#next .next-card',
      '#faq .faq-list .faq-item',
    ];
    groups.forEach((selector) => {
      const items = gsap.utils.toArray<HTMLElement>(selector);
      if (!items.length) return;
      gsap.from(items, {
        y: 12,
        opacity: 0.01,
        duration: 0.36,
        stagger: 0.055,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: items[0].closest('ul, dl, ol, section') ?? items[0].parentElement,
          start: 'top 86%',
          once: true,
        },
      });
    });

    // /about hero, ELI5 diagram, idea rows, timeline scroll progress + item reveals, and maker card
    initAboutMotion();

    // /faq hero entrance + filter-safe group reveals (keeps sticky headings & search visibility intact)
    initFaqPageMotion();

    // Interactive AST write-guard simulator plays automatically once on scroll entry (see initSafetySimulator)

    // Subtle diff token highlight pulse on scroll into view
    document.querySelectorAll<HTMLElement>('.diff-pane').forEach((pane) => {
      const changed = pane.querySelectorAll<HTMLElement>('.diff-line--del, .diff-line--add');
      if (!changed.length) return;
      gsap.from(changed, {
        x: -8,
        opacity: 0.25,
        duration: 0.36,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: pane,
          start: 'top 85%',
          once: true,
        },
      });
    });
  });
}

function initAboutMotion() {
  const storyHook = document.querySelector<HTMLElement>('.story-hook');
  if (storyHook) {
    const hookTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    hookTl
      .from('.story-hook__title span', { y: 12, opacity: 0.15, duration: 0.4, stagger: 0.09, clearProps: 'transform,opacity' })
      .from('.story-hook__lede, .story-hook__actions', { opacity: 0.35, duration: 0.36, stagger: 0.08, clearProps: 'opacity' }, '-=0.22')
      .from('.story-hook .refresh-demo', { opacity: 0.45, duration: 0.42, clearProps: 'opacity' }, '-=0.28');
  }

  const eli5Diagram = document.querySelector<HTMLElement>('.eli5-diagram');
  if (eli5Diagram) {
    const parts = eli5Diagram.querySelectorAll<HTMLElement>('.eli5-figure, .eli5-bridge');
    if (parts.length) {
      gsap.from(parts, {
        y: 16,
        opacity: 0.01,
        duration: 0.42,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: eli5Diagram, start: 'top 85%', once: true },
      });
    }
  }

  const cascade = (parentSelector: string, childSelector: string, stagger = 0.085) => {
    const parent = document.querySelector<HTMLElement>(parentSelector);
    if (!parent) return;
    const items = parent.querySelectorAll<HTMLElement>(childSelector);
    if (!items.length) return;
    gsap.from(items, {
      y: 14,
      opacity: 0.01,
      duration: 0.38,
      stagger,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: parent, start: 'top 86%', once: true },
    });
  };

  cascade('.eli5-steps', 'li');
  cascade('.idea-list', '.idea-list__row', 0.1);

  const timeline = document.querySelector<HTMLElement>('.timeline');
  if (timeline) {
    const progress = timeline.querySelector<HTMLElement>('.timeline__progress');
    if (progress) {
      gsap.to(progress, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timeline,
          start: 'top 72%',
          end: 'bottom 68%',
          scrub: 0.35,
        },
      });
    }

    timeline.querySelectorAll<HTMLElement>('.timeline__item').forEach((item) => {
      const content = item.querySelectorAll<HTMLElement>('.timeline__when, .timeline__name, .timeline__text');
      if (content.length) {
        gsap.from(content, {
          y: 14,
          opacity: 0.01,
          duration: 0.4,
          stagger: 0.055,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: item, start: 'top 86%', once: true },
        });
      }

      ScrollTrigger.create({
        trigger: item,
        start: 'top 72%',
        onEnter: () => item.classList.add('is-lit'),
        onLeaveBack: () => item.classList.remove('is-lit'),
      });
    });
  }

  const makerCard = document.querySelector<HTMLElement>('.story-maker__card');
  const makerHello = makerCard?.querySelector<HTMLElement>('.story-maker__hello');
  if (makerCard && makerHello) {
    gsap.from(makerHello, {
      y: 8,
      scale: 0.72,
      opacity: 0.01,
      duration: 0.42,
      delay: 0.16,
      ease: 'back.out(2.1)',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: makerCard, start: 'top 84%', once: true },
    });
  }

  cascade('.story-maker__links', 'li', 0.07);
}

function initFaqPageMotion() {
  const faqHero = document.querySelector<HTMLElement>('.faq-hero');
  if (faqHero) {
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTl
      .from('.faq-hero__title', { opacity: 0.35, duration: 0.34, clearProps: 'opacity' })
      .from('.faq-hero__lede', { opacity: 0.35, duration: 0.34, clearProps: 'opacity' }, '-=0.22')
      .from('.faq-hero .faq-search', { opacity: 0.35, duration: 0.32, clearProps: 'opacity' }, '-=0.2')
      .from('.faq-hero .faq-topics__link', { y: 8, opacity: 0.01, duration: 0.3, stagger: 0.035, clearProps: 'transform,opacity' }, '-=0.18');
  }

  const faqGroups = document.getElementById('faq-groups');
  if (faqGroups) {
    faqGroups.querySelectorAll<HTMLElement>('.faq-group').forEach((group) => {
      gsap.from(group, {
        opacity: 0.25,
        duration: 0.38,
        ease: 'power2.out',
        clearProps: 'opacity',
        scrollTrigger: { trigger: group, start: 'top 90%', once: true },
      });
    });

    const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh());
    faqGroups.addEventListener('toggle', refresh, true);
    document.getElementById('faq-filter')?.addEventListener('input', refresh, { passive: true });
  }

  const errorBand = document.querySelector<HTMLElement>('.error-band');
  if (errorBand) {
    const items = errorBand.querySelectorAll<HTMLElement>('.container > div > *');
    if (items.length) {
      gsap.from(items, { y: 12, opacity: 0.25, duration: 0.36, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity' });
    }
  }
}

/* --------------------------------------------------------------------------
 * 4. Video Stage Controls (WCAG 2.2.2 + Gate 18: pause/play icon, viewport sync)
 * -------------------------------------------------------------------------- */
function formatVideoClock(sec: number): string {
  const clamped = Math.max(0, Math.floor(sec));
  const mins = Math.floor(clamped / 60);
  const rem = clamped % 60;
  return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
}

type FullscreenEl = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };
type FullscreenDoc = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};
type FullscreenVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

function initVideoPlayers() {
  const reduced = prefersReduced();
  const speeds = [1, 1.25, 1.5, 2];

  document.querySelectorAll<HTMLElement>('[data-video-stage]').forEach((stage) => {
    const video = stage.querySelector<HTMLVideoElement>('video');
    const toggleBtn = stage.querySelector<HTMLButtonElement>('[data-video-toggle]');
    const muteBtn = stage.querySelector<HTMLButtonElement>('[data-video-mute]');
    const muteLabel = muteBtn?.querySelector<HTMLElement>('[data-mute-label]');
    const restartBtn = stage.querySelector<HTMLButtonElement>('[data-video-restart]');
    const seekInput = stage.querySelector<HTMLInputElement>('[data-video-seek]');
    const timeEl = stage.querySelector<HTMLElement>('[data-video-time]');
    const volumeInput = stage.querySelector<HTMLInputElement>('[data-video-volume]');
    const speedBtn = stage.querySelector<HTMLButtonElement>('[data-video-speed]');
    const fullscreenBtn = stage.querySelector<HTMLButtonElement>('[data-video-fullscreen]');
    const surfaceEl = stage.querySelector<HTMLElement>('[data-video-surface]');
    if (!video) return;

    let userPaused = reduced;
    let inView = false;
    let hasUnmutedOnce = false;
    let lastVolume = 1;
    let isScrubbing = false;
    let rafId = 0;
    let lastTimeText = '';
    let lastValueText = '';
    let lastSeekPct = '';
    let lastBufPct = '';
    const hasProgressUI = Boolean(seekInput || timeEl);

    const getDuration = () =>
      Number.isFinite(video.duration) && video.duration > 0
        ? video.duration
        : Number(stage.dataset.videoDuration || '0');

    const getBufferedRatio = (duration: number, current: number) => {
      if (duration <= 0 || video.buffered.length === 0) return 0;
      let bufEnd = 0;
      for (let i = 0; i < video.buffered.length; i++) {
        const start = video.buffered.start(i);
        const end = video.buffered.end(i);
        if (current >= start - 0.5 && current <= end + 0.5) {
          bufEnd = Math.max(bufEnd, end);
        }
      }
      if (bufEnd === 0) {
        bufEnd = video.buffered.end(video.buffered.length - 1);
      }
      return Math.max(0, Math.min(1, bufEnd / duration));
    };

    const syncProgress = (force = false) => {
      if (!hasProgressUI) return;
      const duration = getDuration();
      const current =
        isScrubbing && seekInput && !force
          ? (Number(seekInput.value) / 1000) * duration
          : video.currentTime || 0;
      const ratio = duration > 0 ? Math.max(0, Math.min(1, current / duration)) : 0;
      const seekPct = `${(ratio * 100).toFixed(2)}%`;
      const bufPct = `${(Math.max(ratio, getBufferedRatio(duration, current)) * 100).toFixed(2)}%`;

      if (seekInput) {
        if (!isScrubbing || force) {
          const sliderVal = String(Math.round(ratio * 1000));
          if (seekInput.value !== sliderVal) seekInput.value = sliderVal;
        }
        if (seekPct !== lastSeekPct) {
          lastSeekPct = seekPct;
          seekInput.style.setProperty('--seek-pct', seekPct);
        }
        if (bufPct !== lastBufPct) {
          lastBufPct = bufPct;
          seekInput.style.setProperty('--buf-pct', bufPct);
        }
        const valueText =
          duration > 0
            ? `${formatVideoClock(current)} of ${formatVideoClock(duration)}`
            : formatVideoClock(current);
        if (valueText !== lastValueText) {
          lastValueText = valueText;
          seekInput.setAttribute('aria-valuetext', valueText);
        }
      }

      if (timeEl) {
        const timeText =
          duration > 0
            ? `${formatVideoClock(current)} / ${formatVideoClock(duration)}`
            : formatVideoClock(current);
        if (timeText !== lastTimeText) {
          lastTimeText = timeText;
          timeEl.textContent = timeText;
        }
      }
    };

    const syncButtons = () => {
      const playing = !video.paused && !video.ended;
      stage.dataset.playing = playing ? 'true' : 'false';

      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
        toggleBtn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
        toggleBtn.setAttribute('title', playing ? 'Pause' : 'Play');
      }
      const unmuted = !video.muted && video.volume > 0;
      if (muteBtn) {
        muteBtn.setAttribute('aria-pressed', unmuted ? 'true' : 'false');
        muteBtn.setAttribute('aria-label', unmuted ? 'Mute video' : 'Unmute video');
        muteBtn.setAttribute('title', unmuted ? 'Mute' : 'Turn sound on');
        if (muteLabel) muteLabel.textContent = unmuted ? 'Sound on' : 'Sound';
      }
      if (volumeInput) {
        const effectiveVol = video.muted ? 0 : video.volume;
        const nextVol = String(Number(effectiveVol.toFixed(2)));
        if (volumeInput.value !== nextVol) volumeInput.value = nextVol;
        volumeInput.style.setProperty('--vol-pct', `${Math.round(effectiveVol * 100)}%`);
      }
      if (speedBtn) {
        const rate = Number(video.playbackRate || 1);
        const label = `${rate}×`;
        if (speedBtn.textContent?.trim() !== label) speedBtn.textContent = label;
        speedBtn.setAttribute('aria-pressed', rate !== 1 ? 'true' : 'false');
        speedBtn.setAttribute('aria-label', `Playback speed ${rate}x`);
      }
      if (fullscreenBtn) {
        const fsDoc = document as FullscreenDoc;
        const fsActive = fsDoc.fullscreenElement === stage || fsDoc.webkitFullscreenElement === stage;
        fullscreenBtn.setAttribute('aria-pressed', fsActive ? 'true' : 'false');
        fullscreenBtn.setAttribute('aria-label', fsActive ? 'Exit fullscreen' : 'Enter fullscreen');
        fullscreenBtn.setAttribute('title', fsActive ? 'Exit fullscreen' : 'Fullscreen');
      }
    };

    const tickProgress = () => {
      syncProgress(false);
      if (hasProgressUI && !video.paused && !video.ended) {
        rafId = window.requestAnimationFrame(tickProgress);
      } else {
        rafId = 0;
      }
    };

    const startProgressRaf = () => {
      if (hasProgressUI && !rafId) {
        rafId = window.requestAnimationFrame(tickProgress);
      }
    };

    const stopProgressRaf = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      syncProgress(true);
    };

    const syncPlayState = () => {
      if (inView && !userPaused && !stage.hidden) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
      syncButtons();
    };

    const togglePlay = () => {
      userPaused = !video.paused;
      if (userPaused) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
      syncButtons();
    };

    const toggleMute = () => {
      if (video.muted || video.volume === 0) {
        video.volume = lastVolume > 0 ? lastVolume : 1;
        video.muted = false;
        if (!hasUnmutedOnce && video.currentTime > 4) {
          video.currentTime = 0;
        }
        hasUnmutedOnce = true;
        userPaused = false;
        video.play().catch(() => {});
      } else {
        if (video.volume > 0) lastVolume = video.volume;
        video.muted = true;
      }
      syncButtons();
    };

    const toggleFullscreen = () => {
      const fsDoc = document as FullscreenDoc;
      const fsActive = Boolean(fsDoc.fullscreenElement || fsDoc.webkitFullscreenElement);
      if (fsActive) {
        if (fsDoc.exitFullscreen) fsDoc.exitFullscreen().catch(() => {});
        else fsDoc.webkitExitFullscreen?.();
        return;
      }
      const fsStage = stage as FullscreenEl;
      if (fsStage.requestFullscreen) {
        fsStage.requestFullscreen().catch(() => {});
      } else if (fsStage.webkitRequestFullscreen) {
        fsStage.webkitRequestFullscreen();
      } else {
        const fsVideo = video as FullscreenVideo;
        fsVideo.webkitEnterFullscreen?.();
      }
    };

    if (reduced) {
      video.removeAttribute('autoplay');
      video.pause();
    }

    toggleBtn?.addEventListener('click', togglePlay);
    surfaceEl?.addEventListener('click', togglePlay);
    surfaceEl?.addEventListener('dblclick', () => {
      if (fullscreenBtn) toggleFullscreen();
    });
    muteBtn?.addEventListener('click', toggleMute);

    restartBtn?.addEventListener('click', () => {
      video.currentTime = 0;
      userPaused = false;
      video.play().catch(() => {});
      syncButtons();
      syncProgress(true);
    });

    if (seekInput) {
      const endScrub = () => {
        if (!isScrubbing) return;
        isScrubbing = false;
        syncProgress(true);
      };
      seekInput.addEventListener('pointerdown', () => {
        isScrubbing = true;
      });
      seekInput.addEventListener('input', () => {
        const duration = getDuration();
        const ratio = Math.max(0, Math.min(1, Number(seekInput.value) / 1000));
        if (duration > 0) {
          video.currentTime = ratio * duration;
        }
        syncProgress(false);
      });
      seekInput.addEventListener('change', endScrub);
      window.addEventListener('pointerup', endScrub);
      window.addEventListener('pointercancel', endScrub);
    }

    volumeInput?.addEventListener('input', () => {
      const val = Math.max(0, Math.min(1, Number(volumeInput.value)));
      video.volume = val;
      if (val === 0) {
        video.muted = true;
      } else {
        lastVolume = val;
        video.muted = false;
        hasUnmutedOnce = true;
      }
      syncButtons();
    });

    speedBtn?.addEventListener('click', () => {
      const idx = speeds.findIndex((s) => Math.abs(s - video.playbackRate) < 0.01);
      video.playbackRate = speeds[(idx + 1) % speeds.length];
      syncButtons();
    });

    if (fullscreenBtn) {
      fullscreenBtn.addEventListener('click', toggleFullscreen);
      document.addEventListener('fullscreenchange', syncButtons);
      document.addEventListener('webkitfullscreenchange', syncButtons);
    }

    if (seekInput) {
      stage.addEventListener('keydown', (event) => {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        const target = event.target as HTMLElement | null;
        const isInput =
          target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;
        const key = event.key.toLowerCase();
        if (key === 'm') {
          event.preventDefault();
          toggleMute();
        } else if (key === 'f' && fullscreenBtn) {
          event.preventDefault();
          toggleFullscreen();
        } else if (key === 'k') {
          event.preventDefault();
          togglePlay();
        } else if (!isInput && (event.key === 'ArrowLeft' || key === 'j')) {
          event.preventDefault();
          const duration = getDuration();
          const nextTime = Math.max(0, (video.currentTime || 0) - 5);
          video.currentTime = duration > 0 ? Math.min(duration, nextTime) : nextTime;
          syncProgress(true);
        } else if (!isInput && (event.key === 'ArrowRight' || key === 'l')) {
          event.preventDefault();
          const duration = getDuration();
          const nextTime = (video.currentTime || 0) + 5;
          video.currentTime = duration > 0 ? Math.min(duration, nextTime) : nextTime;
          syncProgress(true);
        }
      });
    }

    video.addEventListener('play', () => {
      syncButtons();
      startProgressRaf();
    });
    video.addEventListener('pause', () => {
      syncButtons();
      stopProgressRaf();
    });
    video.addEventListener('ended', () => {
      syncButtons();
      stopProgressRaf();
    });
    video.addEventListener('volumechange', syncButtons);
    video.addEventListener('ratechange', syncButtons);
    if (hasProgressUI) {
      video.addEventListener('timeupdate', () => syncProgress(false));
      video.addEventListener('seeked', () => syncProgress(true));
      video.addEventListener('loadedmetadata', () => syncProgress(true));
      video.addEventListener('durationchange', () => syncProgress(true));
      video.addEventListener('progress', () => syncProgress(false));
    }

    // Off-screen pause for GPU/battery savings (Gate 18)
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncPlayState();
      },
      { threshold: 0.25 }
    );
    io.observe(stage);

    syncButtons();
    syncProgress(true);
    if (hasProgressUI && !video.paused && !video.ended) {
      startProgressRaf();
    }
  });

  // Hero stage mode switcher: Intro Film <-> Live Edit <-> Static Editor Capture
  const heroStageTabs = document.querySelectorAll<HTMLButtonElement>('[data-hero-mode]');
  const heroPanels = document.querySelectorAll<HTMLElement>('[data-hero-panel]');
  heroStageTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.heroMode;
      heroStageTabs.forEach((t) => {
        const active = t === btn;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.setAttribute('tabindex', active ? '0' : '-1');
      });
      heroPanels.forEach((panel) => {
        const match = panel.dataset.heroPanel === mode;
        panel.hidden = !match;
        const vid = panel.querySelector<HTMLVideoElement>('video');
        if (vid) {
          if (match && !prefersReduced()) vid.play().catch(() => {});
          else vid.pause();
        }
        if (match && !prefersReduced()) {
          gsap.fromTo(panel, { opacity: 0.35 }, { opacity: 1, duration: 0.24, ease: 'power2.out' });
        }
      });
      hopMascot('#hero-mascot');
    });
  });

  // Watch-the-code synchronized interactive chapter workbench (60fps scrubber + HUD + live diff + proof rail)
  const chapterVideo = document.querySelector<HTMLVideoElement>('#watch-code-video');
  const chapterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-chapter-start]'));
  if (chapterVideo && chapterButtons.length) {
    const hudEl = document.querySelector<HTMLElement>('[data-watch-hud]');
    const stepEl = document.querySelector<HTMLElement>('[data-watch-step]');
    const fileEl = document.querySelector<HTMLElement>('[data-watch-file]');
    const clockEl = document.querySelector<HTMLElement>('[data-watch-clock]');
    const deliveringEl = document.querySelector<HTMLElement>('[data-watch-delivering]');
    const badgeEl = document.querySelector<HTMLElement>('[data-watch-badge]');
    const headlineEl = document.querySelector<HTMLElement>('[data-watch-headline]');
    const nextBtn = document.querySelector<HTMLButtonElement>('[data-watch-next]');
    const viewportEl = document.querySelector<HTMLElement>('[data-watch-viewport]');
    const scrubSegs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-scrub-idx]'));
    const proofCells = Array.from(document.querySelectorAll<HTMLElement>('[data-proof-cell]'));

    const chapters = chapterButtons.map((btn, idx) => {
      const row = btn.closest<HTMLElement>('[data-chapter-row]');
      return {
        idx,
        btn,
        row,
        start: Number(btn.dataset.chapterStart || '0'),
        end: Number(btn.dataset.chapterEnd || '24.5'),
        bar: (row || btn).querySelector<HTMLElement>('.chapter-btn__bar'),
        scrubSeg: scrubSegs[idx] ?? null,
        scrubFill: scrubSegs[idx]?.querySelector<HTMLElement>('[data-scrub-fill]') ?? null,
        tone: row?.dataset.chapterTone || 'write',
        proofId: row?.dataset.chapterProof || '',
        stepLabel: row?.dataset.chapterStep || '',
        file: row?.dataset.chapterFile || 'App.tsx',
        badge: row?.dataset.chapterBadge || '',
        headline: row?.dataset.chapterHeadline || '',
        pct: -1, // last progress written to the bars
      };
    });

    let currentActiveIdx = 0;
    let renderedIdx = -1;

    const setActiveChapter = (activeIndex: number, animateDiff = false) => {
      const changed = activeIndex !== currentActiveIdx;
      currentActiveIdx = activeIndex;
      const active = chapters[activeIndex];
      if (!active) return;
      // The progress loop calls this every frame; rewriting unchanged text/attributes re-laid the page each frame.
      if (activeIndex === renderedIdx && !animateDiff) return;
      renderedIdx = activeIndex;

      chapters.forEach((ch, idx) => {
        const val = idx === activeIndex ? 'true' : 'false';
        ch.btn.setAttribute('aria-current', val);
        ch.row?.setAttribute('aria-current', val);
        ch.scrubSeg?.setAttribute('aria-current', val);
      });

      if (hudEl) hudEl.setAttribute('data-tone', active.tone);
      if (deliveringEl) deliveringEl.setAttribute('data-tone', active.tone);
      if (stepEl && active.stepLabel) stepEl.textContent = active.stepLabel;
      if (fileEl && active.file) fileEl.textContent = active.file;
      if (badgeEl && active.badge) badgeEl.textContent = active.badge;
      if (headlineEl && active.headline) headlineEl.textContent = active.headline;

      proofCells.forEach((cell) => {
        cell.setAttribute('data-active', cell.dataset.proofCell === active.proofId ? 'true' : 'false');
      });

      if ((changed || animateDiff) && !prefersReduced()) {
        const chapterBubbles = ['one-click', 'snap', 'saved', 'refused'];
        setMascotBubble('edits-mascot', chapterBubbles[activeIndex] || 'one-click', true);
        const diffLines = active.row?.querySelectorAll<HTMLElement>('.chapter-diff__line');
        if (diffLines?.length) {
          gsap.fromTo(
            diffLines,
            { x: -6, opacity: 0.3 },
            { x: 0, opacity: 1, duration: 0.24, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' }
          );
        }
      }
    };

    const syncTimeline = (forceDiffAnim = false) => {
      const duration = Number.isFinite(chapterVideo.duration) && chapterVideo.duration > 0 ? chapterVideo.duration : 24.5;
      const t = chapterVideo.currentTime || 0;
      const clock = `${formatVideoClock(t)} / ${formatVideoClock(duration)}`;
      if (clockEl && clockEl.textContent !== clock) {
        clockEl.textContent = clock;
      }

      let activeIdx = 0;
      chapters.forEach((ch, idx) => {
        if (t >= ch.start) activeIdx = idx;
        const span = Math.max(0.1, ch.end - ch.start);
        const pct = t < ch.start ? 0 : t >= ch.end ? 1 : (t - ch.start) / span;
        if (pct === ch.pct) return;
        ch.pct = pct;
        if (ch.bar) {
          ch.bar.style.transform = `scaleX(${pct})`;
        }
        if (ch.scrubFill) {
          ch.scrubFill.style.transform = `scaleX(${pct})`;
        }
      });

      setActiveChapter(activeIdx, forceDiffAnim);
    };

    const jumpToChapter = (idx: number) => {
      const ch = chapters[idx];
      if (!ch) return;
      chapterVideo.currentTime = ch.start + 0.06;
      chapterVideo.play().catch(() => {});
      syncTimeline(true);
      hopMascot('#edits-mascot');
    };

    chapters.forEach((ch, idx) => {
      ch.btn.addEventListener('click', () => jumpToChapter(idx));
      ch.row?.addEventListener('click', (e) => {
        if (e.target !== ch.btn && !ch.btn.contains(e.target as Node)) jumpToChapter(idx);
      });
      ch.scrubSeg?.addEventListener('click', () => jumpToChapter(idx));
    });

    nextBtn?.addEventListener('click', () => {
      jumpToChapter((currentActiveIdx + 1) % chapters.length);
    });

    viewportEl?.addEventListener('click', () => {
      const toggle = viewportEl.closest<HTMLElement>('[data-video-stage]')?.querySelector<HTMLButtonElement>('[data-video-toggle]');
      toggle?.click();
    });

    // Smooth 60fps progress loop ONLY while playing (stops automatically on pause/off-screen)
    let rafId = 0;
    const tick = () => {
      syncTimeline();
      if (!chapterVideo.paused && !chapterVideo.ended) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startRaf = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };
    const stopRaf = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      syncTimeline();
    };

    chapterVideo.addEventListener('play', startRaf);
    chapterVideo.addEventListener('pause', stopRaf);
    chapterVideo.addEventListener('ended', stopRaf);
    chapterVideo.addEventListener('seeked', () => syncTimeline());
    chapterVideo.addEventListener('loadedmetadata', () => syncTimeline());

    syncTimeline();
    if (!chapterVideo.paused) startRaf();
  }
}

/* --------------------------------------------------------------------------
 * 5. Instant-copy engine, Hero diff swatches, Tab switchers, Cinema modal
 * -------------------------------------------------------------------------- */
async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}

  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function initInteractions(lenis: Lenis | null = null) {
  const toastEl = document.getElementById('copy-toast');
  let toastTimer: number | undefined;

  const showCopyToast = (label?: string | null) => {
    if (!toastEl) return;
    toastEl.textContent = label ? `Copied ${label}` : 'Copied to clipboard';
    toastEl.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 1800);
  };

  const timers = new WeakMap<HTMLElement, number>();
  const markCopied = (el: HTMLElement) => {
    const stateEl = el.querySelector<HTMLElement>('[data-copy-state]');
    const target = stateEl ?? (el.matches('.btn, .code-panel__copy') ? el : null);
    const isIconOnly = Boolean(
      target && (target.hasAttribute('data-copy-icon') || target.querySelector('[data-copy-icon]'))
    );
    if (target && !isIconOnly) {
      if (!target.dataset.originalLabel) {
        target.dataset.originalLabel = target.textContent || '';
      }
      target.textContent = 'Copied';
    }
    el.classList.add('is-copied');

    const prev = timers.get(el);
    if (prev) window.clearTimeout(prev);
    const id = window.setTimeout(() => {
      el.classList.remove('is-copied');
      if (target && !isIconOnly && target.dataset.originalLabel !== undefined) {
        target.textContent = target.dataset.originalLabel;
      }
    }, 1600);
    timers.set(el, id);
  };

  // Instant-copy buttons, command chips, and inline commands
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      if (!text) return;
      const ok = await copyToClipboard(text);
      if (!ok) return;
      markCopied(btn);
      const container = btn.closest<HTMLElement>('.code-panel, .diff-pane');
      if (container) markCopied(container);
      showCopyToast(btn.getAttribute('data-copy-label'));
      hopMascot();
    });
  });

  // Click-anywhere instant copy on code and prompt blocks (preserves drag-scroll & text selection)
  document.querySelectorAll<HTMLElement>('[data-copy-code]').forEach((block) => {
    let startX = 0;
    let startY = 0;
    let dragged = false;

    block.addEventListener(
      'pointerdown',
      (event) => {
        startX = event.clientX;
        startY = event.clientY;
        dragged = false;
      },
      { passive: true }
    );

    block.addEventListener(
      'pointermove',
      (event) => {
        if (Math.abs(event.clientX - startX) > 8 || Math.abs(event.clientY - startY) > 8) {
          dragged = true;
        }
      },
      { passive: true }
    );

    block.addEventListener('click', async () => {
      if (dragged) {
        dragged = false;
        return;
      }
      const selected = window.getSelection()?.toString().trim();
      if (selected) return;
      const text = block.getAttribute('data-copy-code') || block.textContent || '';
      if (!text) return;
      const ok = await copyToClipboard(text);
      if (!ok) return;
      const container = block.closest<HTMLElement>('.code-panel, .diff-pane');
      if (container) {
        markCopied(container);
        const copyBtn = container.querySelector<HTMLButtonElement>('.code-panel__copy');
        if (copyBtn) markCopied(copyBtn);
      }
      showCopyToast(block.getAttribute('data-copy-label'));
      hopMascot();
    });
  });

  // Hero Tailwind diff token toggle (syncs live diff + pixel snap preview + atomic rename cloud bubble + copyable JSX snippet)
  const diffTokenEl = document.getElementById('hero-diff-token');
  const heroDiffCode = document.getElementById('hero-diff-code');
  const heroDiffCopyBtn = document.getElementById('hero-diff-copy');
  const heroSnapPreview = document.getElementById('hero-live-preview-text');
  const heroSnapMs = document.getElementById('hero-snap-ms');
  const heroAtomicBubble = document.getElementById('hero-atomic-bubble');
  const buildHeroJsx = (token: string) =>
    `<section className="mx-auto max-w-3xl">\n  <h1 className="\n    mt-6 text-6xl font-semibold\n    ${token}\n  ">\n    Notes your whole team can find.\n  </h1>\n</section>`;

  document.querySelectorAll<HTMLButtonElement>('[data-diff-token]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const token = btn.getAttribute('data-diff-token');
      const previewColor = btn.getAttribute('data-preview-color');
      if (!token || !diffTokenEl) return;
      diffTokenEl.textContent = `+   ${token}`;
      if (previewColor) {
        diffTokenEl.style.setProperty('--diff-add-color', previewColor);
        if (heroSnapPreview) {
          heroSnapPreview.style.color = previewColor;
          heroSnapPreview.style.borderColor = previewColor;
        }
      }
      if (heroSnapMs) {
        const ms = 9 + Math.floor(Math.random() * 5);
        heroSnapMs.textContent = `✦ SNAP:4PX · ${ms}ms`;
      }
      const nextSnippet = buildHeroJsx(token);
      heroDiffCode?.setAttribute('data-copy-code', nextSnippet);
      heroDiffCopyBtn?.setAttribute('data-copy', nextSnippet);
      document.querySelectorAll<HTMLButtonElement>('[data-diff-token]').forEach((b) => {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      if (!prefersReduced()) {
        gsap.fromTo(
          diffTokenEl,
          { x: -6, opacity: 0.4 },
          { x: 0, opacity: 1, duration: 0.2, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
        if (heroAtomicBubble) {
          gsap.fromTo(
            heroAtomicBubble,
            { x: 7, scale: 0.93 },
            { x: 0, scale: 1, duration: 0.24, ease: 'back.out(2.2)', clearProps: 'transform' }
          );
        }
      }
      hopMascot('#hero-mascot');
    });
  });

  // Interactive 4-step workspace walkthrough (clicks, keyboard arrows, Prev/Next + Step 4 bridge to #architecture)
  document.querySelectorAll<HTMLElement>('[data-story-walkthrough]').forEach((root) => {
    const beats = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-story-step]'));
    const segs = Array.from(root.querySelectorAll<HTMLElement>('[data-story-seg]'));
    const counter = root.querySelector<HTMLElement>('[data-story-counter]');
    const prevBtn = root.querySelector<HTMLButtonElement>('[data-story-prev]');
    const nextBtn = root.querySelector<HTMLButtonElement>('[data-story-next]');
    if (!beats.length) return;

    let activeIndex = 0;

    const activateBeat = (index: number, focusBeat = false) => {
      activeIndex = Math.max(0, Math.min(beats.length - 1, index));
      const beatBubbles = ['live', 'snap', 'cool', 'saved'];
      setMascotBubble('workspace-mascot', beatBubbles[activeIndex] || 'live', true);
      beats.forEach((beat, i) => {
        const selected = i === activeIndex;
        beat.classList.toggle('is-active', selected);
        beat.setAttribute('aria-selected', selected ? 'true' : 'false');
        beat.setAttribute('tabindex', selected ? '0' : '-1');
        const panelId = beat.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) {
          panel.hidden = !selected;
          if (selected && !prefersReduced()) {
            gsap.fromTo(
              panel,
              { opacity: 0.3, y: 8 },
              { opacity: 1, y: 0, duration: 0.28, ease: 'power3.out', clearProps: 'transform,opacity' }
            );
          }
        }
      });

      segs.forEach((seg, i) => {
        seg.classList.toggle('is-active', i <= activeIndex);
      });

      if (counter) {
        counter.textContent = `STEP 0${activeIndex + 1} / 0${beats.length}`;
      }
      if (prevBtn) {
        prevBtn.disabled = activeIndex === 0;
      }
      if (nextBtn) {
        const label = beats[activeIndex].getAttribute('data-next-label') || 'Next step →';
        nextBtn.textContent = label;
      }
      if (focusBeat) {
        beats[activeIndex].focus();
      }
    };

    beats.forEach((beat, idx) => {
      beat.addEventListener('click', () => activateBeat(idx));
      beat.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
          event.preventDefault();
          activateBeat((idx + 1) % beats.length, true);
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
          event.preventDefault();
          activateBeat((idx - 1 + beats.length) % beats.length, true);
        }
      });
    });

    prevBtn?.addEventListener('click', () => {
      if (activeIndex > 0) activateBeat(activeIndex - 1);
    });

    nextBtn?.addEventListener('click', () => {
      if (activeIndex < beats.length - 1) {
        activateBeat(activeIndex + 1);
      } else {
        const nextSection = document.getElementById('architecture');
        if (nextSection) {
          if (lenis) {
            lenis.scrollTo(nextSection, { offset: -72 });
          } else {
            nextSection.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' });
          }
        }
      }
    });
  });

  // Accessible tab switchers (frameworks + architecture pipeline)
  document.querySelectorAll<HTMLElement>('[data-switch]').forEach((group) => {
    const tabs = Array.from(group.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const isPackageManager = group.dataset.switch === 'docs-pm';
    const isFramework = group.dataset.switch === 'docs-frameworks';
    const packageManagerKey = 'glide-web:pm';
    const activate = (nextTab: HTMLButtonElement, userInitiated = true) => {
      tabs.forEach((tab) => {
        const selected = tab === nextTab;
        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
        tab.setAttribute('tabindex', selected ? '0' : '-1');
        const panelId = tab.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) {
          panel.hidden = !selected;
          if (selected && userInitiated && !prefersReduced()) {
            gsap.fromTo(
              panel,
              { y: 6, opacity: 0.25 },
              { y: 0, opacity: 1, duration: 0.22, ease: 'power2.out', clearProps: 'transform,opacity' }
            );
          }
        }
      });
      const value = nextTab.dataset.tabValue;
      if (!userInitiated || !value) return;

      if (isPackageManager) {
        try {
          window.localStorage.setItem(packageManagerKey, value);
        } catch {
          // The tabs still work when storage is unavailable.
        }
      } else if (isFramework) {
        const url = new URL(window.location.href);
        url.searchParams.set('fw', value);
        window.history.replaceState(window.history.state, '', url);
      }
    };

    let initialValue: string | null = null;
    if (isPackageManager) {
      try {
        initialValue = window.localStorage.getItem(packageManagerKey);
      } catch {
        // Keep the default when storage is unavailable.
      }
    } else if (isFramework) {
      initialValue = new URLSearchParams(window.location.search).get('fw');
    }
    const initialTab = tabs.find((tab) => tab.dataset.tabValue === initialValue);
    if (initialTab) activate(initialTab, false);

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', (event) => {
        if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        let nextIndex = index;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = tabs.length - 1;
        tabs[nextIndex].focus();
        activate(tabs[nextIndex]);
      });
    });
  });

  // Cinema modal for full 2:22 narrated walkthrough
  const dialog = document.querySelector<HTMLDialogElement>('#demo-dialog');
  const frameHost = dialog?.querySelector<HTMLElement>('[data-demo-frame]');
  const openBtn = document.querySelector<HTMLButtonElement>('[data-open-demo]');
  const closeBtn = dialog?.querySelector<HTMLButtonElement>('[data-close-demo]');

  const closeDialog = () => {
    if (!dialog) return;
    dialog.close();
    if (frameHost) frameHost.innerHTML = '';
  };

  openBtn?.addEventListener('click', () => {
    if (!dialog || !frameHost) return;
    frameHost.innerHTML =
      '<iframe src="https://www.youtube-nocookie.com/embed/itpLGY9rQKU?autoplay=1&rel=0" title="Glide 2 minute 22 second demo walkthrough" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    dialog.showModal();
    if (!prefersReduced()) {
      gsap.fromTo(dialog, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.26, ease: 'power3.out' });
    }
  });

  closeBtn?.addEventListener('click', closeDialog);
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });
  dialog?.addEventListener('cancel', () => {
    if (frameHost) frameHost.innerHTML = '';
  });
}

/* --------------------------------------------------------------------------
 * 6. Docs sidebar scrollspy & instant section filter (/ shortcut)
 * -------------------------------------------------------------------------- */
function initDocsNavigation() {
  const nav = document.getElementById('docs-nav');
  if (!nav) return;

  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('[data-doc-link]'));
  const sections = links
    .map((link) => {
      const id = link.dataset.docLink || '';
      const el = document.getElementById(id);
      return el ? { id, link, el } : null;
    })
    .filter((item): item is { id: string; link: HTMLAnchorElement; el: HTMLElement } => Boolean(item));

  const setActive = (activeId: string) => {
    links.forEach((link) => {
      if (link.dataset.docLink === activeId) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  if (sections.length) {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-84px 0px -65% 0px', threshold: 0 }
    );
    sections.forEach(({ el }) => io.observe(el));
  }

  const filterInput = document.getElementById('docs-filter') as HTMLInputElement | null;
  const noResults = document.getElementById('docs-no-results');
  const groups = Array.from(nav.querySelectorAll<HTMLElement>('[data-nav-group]'));

  if (filterInput) {
    const applyFilter = () => {
      const query = filterInput.value.trim().toLowerCase();
      let visibleCount = 0;
      nav.classList.toggle('is-filtering', Boolean(query));

      groups.forEach((group) => {
        let groupHasMatch = false;
        const groupLabel = (group.querySelector('.docs-nav__heading')?.textContent || '').toLowerCase();
        group.querySelectorAll<HTMLElement>('li').forEach((li) => {
          const link = li.querySelector<HTMLAnchorElement>('[data-doc-link]');
          const id = link?.dataset.docLink || '';
          // Topics on other pages are not in this DOM, so they match on label and group only.
          const sectionText = document.getElementById(id)?.textContent?.toLowerCase() || '';
          const label = (link?.textContent || '').toLowerCase();
          const match = !query || label.includes(query) || groupLabel.includes(query) || sectionText.includes(query);
          li.hidden = !match;
          if (match) {
            groupHasMatch = true;
            visibleCount++;
          }
        });
        group.hidden = !groupHasMatch;
      });

      noResults?.classList.toggle('is-visible', visibleCount === 0);
    };

    filterInput.addEventListener('input', applyFilter);

    // Press `/` anywhere outside inputs to focus docs filter; Enter jumps to first match
    document.addEventListener('keydown', (event) => {
      if (
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        event.preventDefault();
        filterInput.focus();
      }
    });

    filterInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        const firstVisible = links.find((l) => !l.closest('li')?.hidden);
        if (firstVisible) {
          firstVisible.click();
          filterInput.blur();
        }
      } else if (event.key === 'Escape') {
        filterInput.value = '';
        applyFilter();
        filterInput.blur();
      }
    });
  }
}

/* --------------------------------------------------------------------------
 * 7. Live GitHub stars feed, header scroll elevation & /contact mailto builder
 * -------------------------------------------------------------------------- */
function initHeaderAndStars() {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (header) {
    const syncHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  const starEls = Array.from(document.querySelectorAll<HTMLElement>('[data-gh-stars]'));
  if (!starEls.length) return;

  const formatStars = (n: number) =>
    n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(n);

  const renderStars = (count: number) => {
    const formatted = formatStars(count);
    starEls.forEach((el) => {
      el.textContent = formatted;
      const anchor = el.closest<HTMLAnchorElement>('.gh-star-btn');
      if (anchor) {
        anchor.setAttribute('aria-label', `Star SrivarsanK/Glide on GitHub (${count} stars)`);
      }
    });
  };

  const CACHE_KEY = 'glide_gh_stars_v2';
  const CACHE_TTL_MS = 60 * 1000;
  let lastFetched = 0;

  const readCache = () => {
    try {
      const cachedRaw = sessionStorage.getItem(CACHE_KEY);
      if (!cachedRaw) return null;
      const parsed = JSON.parse(cachedRaw) as { count: number; ts: number };
      if (typeof parsed.count === 'number' && parsed.count > 0) return parsed;
    } catch {}
    return null;
  };

  const writeCache = (count: number) => {
    lastFetched = Date.now();
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ count, ts: lastFetched }));
    } catch {}
  };

  const fetchLiveCount = async (): Promise<number | null> => {
    // 1. Primary: same-origin Vercel edge-cached serverless endpoint (multi-source, immune to GitHub IP rate limits)
    try {
      const r = await fetch('/api/stars', { headers: { Accept: 'application/json' } });
      if (r.ok) {
        const data = (await r.json()) as { stars?: unknown };
        if (typeof data?.stars === 'number' && data.stars > 0) return data.stars;
      }
    } catch {}

    // 2. Fallback: ungh.cc cached GitHub proxy
    try {
      const r = await fetch('https://ungh.cc/repos/SrivarsanK/Glide', {
        headers: { Accept: 'application/json' },
      });
      if (r.ok) {
        const data = (await r.json()) as { repo?: { stars?: unknown } };
        if (typeof data?.repo?.stars === 'number' && data.repo.stars > 0) return data.repo.stars;
      }
    } catch {}

    // 3. Fallback: direct GitHub REST API
    try {
      const r = await fetch('https://api.github.com/repos/SrivarsanK/Glide', {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (r.ok) {
        const data = (await r.json()) as { stargazers_count?: unknown };
        if (typeof data?.stargazers_count === 'number' && data.stargazers_count > 0) {
          return data.stargazers_count;
        }
      }
    } catch {}

    return null;
  };

  const refreshStars = async (force = false) => {
    const cached = readCache();
    if (!force && cached && Date.now() - cached.ts < CACHE_TTL_MS) {
      lastFetched = cached.ts;
      renderStars(cached.count);
      return;
    }
    const count = await fetchLiveCount();
    if (count !== null) {
      renderStars(count);
      writeCache(count);
    }
  };

  void refreshStars(false);

  // Re-check live stars when visitor returns to the tab after cache TTL expires
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && Date.now() - lastFetched >= CACHE_TTL_MS) {
      void refreshStars(true);
    }
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form') as HTMLFormElement | null;
  if (!form) return;

  const nameEl = document.getElementById('contact-name') as HTMLInputElement | null;
  const emailEl = document.getElementById('contact-email') as HTMLInputElement | null;
  const kindEl = document.getElementById('contact-kind') as HTMLSelectElement | null;
  const areaEl = document.getElementById('contact-area') as HTMLSelectElement | null;
  const subjectEl = document.getElementById('contact-subject') as HTMLInputElement | null;
  const bodyEl = document.getElementById('contact-body') as HTMLTextAreaElement | null;
  const toastEl = document.getElementById('copy-toast');

  const presets: Record<string, { kind: string; area: string; subject: string; placeholder: string }> = {
    contribution: {
      kind: 'Contribution request',
      area: 'AST writer & Tailwind tokens',
      subject: '[Glide Contribution] ',
      placeholder:
        'Describe the PR, issue, or area you want to contribute to, plus your GitHub handle or proposed approach.',
    },
    adapter: {
      kind: 'New framework adapter',
      area: 'Framework adapters (React/Vue/Svelte/Astro)',
      subject: '[Glide Adapter] ',
      placeholder:
        'Which framework or syntax would you like to support or improve? Share example markup and parser notes.',
    },
    bug: {
      kind: 'Bug report',
      area: 'AST writer & Tailwind tokens',
      subject: '[Glide Bug] ',
      placeholder:
        'Share steps to reproduce, framework + Vite version, and any refusal code (e.g. STALE_DIGEST, UNSUPPORTED_OPERATION).',
    },
    sprint: {
      kind: 'Setup & UI polish sprint (creator)',
      area: 'Glide setup & UI polish sprint',
      subject: '[Glide Sprint] ',
      placeholder:
        'Share your stack (Vite/Next.js, React/Vue/Svelte/Astro), what you want set up or polished, timeline, and repo or live URL.',
    },
    general: {
      kind: 'General inquiry',
      area: 'Not applicable',
      subject: '[Glide] ',
      placeholder: 'Write your message for Srivarsan Kannan...',
    },
  };

  const presetButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-contact-preset]'));
  const applyPreset = (key: string, hop = true) => {
    const preset = presets[key];
    if (!preset) return;
    presetButtons.forEach((b) =>
      b.setAttribute('aria-pressed', b.dataset.contactPreset === key ? 'true' : 'false')
    );
    if (kindEl) kindEl.value = preset.kind;
    if (areaEl) areaEl.value = preset.area;
    if (subjectEl) {
      const cur = subjectEl.value.trim();
      if (!cur || cur.startsWith('[Glide')) {
        subjectEl.value = preset.subject;
      }
    }
    if (bodyEl) bodyEl.placeholder = preset.placeholder;
    if (hop) hopMascot('#contact-mascot');
  };

  presetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyPreset(btn.dataset.contactPreset || 'contribution', true);
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-select-contact-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.selectContactPreset || 'sprint';
      applyPreset(key, true);
      nameEl?.focus();
    });
  });

  const resolvePresetFromUrl = () => {
    const hashKey = window.location.hash.replace(/^#/, '').trim().toLowerCase();
    if (hashKey && presets[hashKey]) return hashKey;
    const queryKey = new URLSearchParams(window.location.search).get('topic')?.trim().toLowerCase();
    if (queryKey && presets[queryKey]) return queryKey;
    return null;
  };

  const initialTopic = resolvePresetFromUrl();
  if (initialTopic) {
    applyPreset(initialTopic, false);
  }

  window.addEventListener('hashchange', () => {
    const hashKey = window.location.hash.replace(/^#/, '').trim().toLowerCase();
    if (hashKey && presets[hashKey]) {
      applyPreset(hashKey, true);
    }
  });

  const notify = (msg: string) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    window.setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
  };

  const submitBtn = document.getElementById('contact-submit-btn') as HTMLButtonElement | null;
  const statusEl = document.getElementById('contact-status') as HTMLElement | null;
  const websiteEl = document.getElementById('contact-website') as HTMLInputElement | null;

  const setStatus = (state: 'sending' | 'success' | 'error' | null, message = '') => {
    if (!statusEl) return;
    if (!state) {
      statusEl.hidden = true;
      statusEl.removeAttribute('data-state');
      statusEl.textContent = '';
      return;
    }
    statusEl.hidden = false;
    statusEl.setAttribute('data-state', state);
    statusEl.textContent = message;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const payload = {
      name: (nameEl?.value || '').trim(),
      email: (emailEl?.value || '').trim(),
      kind: (kindEl?.value || 'Contribution request').trim(),
      area: (areaEl?.value || '').trim(),
      subject: (subjectEl?.value || '').trim(),
      body: (bodyEl?.value || '').trim(),
      website: (websiteEl?.value || '').trim(),
    };

    const originalLabel = submitBtn?.textContent?.trim() || 'Send message';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    setStatus('sending', 'Sending message via SMTP to hello@glidesrc.com...');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        dryRun?: boolean;
        error?: string;
        code?: string;
      };

      if (!res.ok || !data.ok) {
        const msg =
          data.error ||
          'Failed to send email. Please try again or email hello@glidesrc.com directly.';
        setStatus('error', msg);
        notify('Could not send message');
        return;
      }

      const successMsg = data.dryRun
        ? 'Dry-run verified: formatted email template ready for hello@glidesrc.com.'
        : 'Message delivered to hello@glidesrc.com. Thanks for reaching out.';
      setStatus('success', successMsg);
      notify('Message sent to hello@glidesrc.com');
      hopMascot('#contact-mascot');
      if (bodyEl) bodyEl.value = '';
    } catch {
      setStatus(
        'error',
        'Network error while sending message. Please retry or email hello@glidesrc.com directly.'
      );
      notify('Network error sending message');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    }
  });
}

function initDiffSignup() {
  const forms = Array.from(document.querySelectorAll<HTMLFormElement>('form[data-diff-signup]'));
  if (!forms.length) return;

  const toastEl = document.getElementById('copy-toast');
  const notify = (msg: string) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    window.setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
  };

  forms.forEach((form) => {
    const emailEl = form.querySelector<HTMLInputElement>('input[name="email"]');
    const websiteEl = form.querySelector<HTMLInputElement>('input[name="website"]');
    const submitBtn = form.querySelector<HTMLButtonElement>('[data-diff-submit]');
    const statusEl = form.querySelector<HTMLElement>('[data-diff-status]');

    const setStatus = (state: 'sending' | 'success' | 'error' | null, message = '') => {
      if (!statusEl) return;
      if (!state) {
        statusEl.hidden = true;
        statusEl.removeAttribute('data-state');
        statusEl.textContent = '';
        return;
      }
      statusEl.hidden = false;
      statusEl.setAttribute('data-state', state);
      statusEl.textContent = message;
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const email = (emailEl?.value || '').trim();
      const website = (websiteEl?.value || '').trim();
      const source = form.dataset.diffSource || 'glidesrc.com';
      const originalLabel = submitBtn?.textContent?.trim() || 'Subscribe';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Subscribing...';
      }
      setStatus('sending', 'Adding your email to Monthly Glide diff...');

      try {
        const res = await fetch('/api/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, website, source }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          dryRun?: boolean;
          error?: string;
        };

        if (!res.ok || !data.ok) {
          setStatus('error', data.error || 'Could not subscribe right now. Please try again.');
          notify('Could not save signup');
          return;
        }

        const successMsg = data.dryRun
          ? 'Dry-run verified: Monthly Glide diff signup ready.'
          : 'You are on the Monthly Glide diff list. Zero spam.';
        setStatus('success', successMsg);
        notify('Subscribed to Monthly Glide diff');
        hopMascot('#close-mascot');
        if (emailEl) emailEl.value = '';
      } catch {
        setStatus('error', 'Network error while subscribing. Please try again.');
        notify('Network error while subscribing');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });
  });
}

/* --------------------------------------------------------------------------
 * 8. Realistic atmospheric cloud parallax (GSAP ScrollTrigger + damped pointer wind)
 *    Guided by impeccable/animate & interface-kit/animation-playbook:
 *    - Transform-only GPU compositor layers
 *    - Depth-scaled scroll inertia (scrub: 1.35)
 *    - Pointer-gated damped mouse wind shear (quickTo power3.out)
 *    - Full prefers-reduced-motion respect
 * -------------------------------------------------------------------------- */
function initAtmosphericClouds() {
  if (prefersReduced() || isLiteDevice()) return;

  type WindItem = {
    depth: number;
    dir: number;
    setX: gsap.QuickToFunc;
    setY: gsap.QuickToFunc;
  };
  const skyWindMap = new Map<HTMLElement, WindItem[]>();
  const activeSkies = new Set<HTMLElement>();

  // 1. Depth-scaled scroll parallax for clouds, stars & 4-pt pixel sparkles across EVERY sky section
  //    (each sky is built as it nears the viewport; see setupWhenNear)
  const skies = new Map<Element, () => void>();
  document.querySelectorAll<HTMLElement>('.sky-decor').forEach((sky) => {
    const parent = sky.parentElement;
    if (parent) skies.set(sky, () => buildSky(sky, parent));
  });
  setupWhenNear(skies);

  function buildSky(sky: HTMLElement, parent: HTMLElement) {
    const isTopBand = parent.matches('.hero-sky-band, .faq-hero, .docs-hero, .contact-hero, .story-hook, .error-band');
    const triggerOpts = isTopBand
      ? { trigger: parent, start: 'top top', end: 'bottom top' }
      : { trigger: parent, start: 'top bottom', end: 'bottom top' };

    const windItems: WindItem[] = [];
    const dir = sky.classList.contains('sky-decor--mirror') ? -1 : 1;

    sky.querySelectorAll<HTMLElement>('.sky-cloud-parallax[data-cloud-depth]').forEach((layer) => {
      const depth = Number(layer.getAttribute('data-cloud-depth') || '0.5');
      const travelY = Math.round(depth * 52);
      const fromY = isTopBand ? 0 : -travelY * 0.45;
      gsap.fromTo(
        layer,
        { y: fromY },
        {
          y: travelY,
          ease: 'none',
          scrollTrigger: {
            ...triggerOpts,
            scrub: 1.35,
          },
        }
      );

      const windEl = layer.querySelector<HTMLElement>('.sky-cloud-wind');
      if (windEl) {
        windItems.push({
          depth,
          dir,
          setX: gsap.quickTo(windEl, 'x', { duration: 1.6, ease: 'power3.out' }),
          setY: gsap.quickTo(windEl, 'y', { duration: 1.6, ease: 'power3.out' }),
        });
      }
    });

    if (windItems.length) {
      skyWindMap.set(sky, windItems);
    }

    const farStars = sky.querySelectorAll<HTMLElement>('.px-star:not(.px-star--lg):not(.px-star--cyan):not(.px-star--pink)');
    const accentStars = sky.querySelectorAll<HTMLElement>('.px-star--lg, .px-star--cyan, .px-star--pink');
    const sparkles = sky.querySelectorAll<HTMLElement>('.px-sparkle');

    if (farStars.length) {
      gsap.fromTo(
        farStars,
        { y: isTopBand ? 0 : -16 },
        { y: 20, ease: 'none', scrollTrigger: { ...triggerOpts, scrub: 1.35 } }
      );
    }
    if (accentStars.length) {
      gsap.fromTo(
        accentStars,
        { y: isTopBand ? 0 : -24 },
        { y: 30, ease: 'none', scrollTrigger: { ...triggerOpts, scrub: 1.25 } }
      );
    }
    if (sparkles.length) {
      gsap.fromTo(
        sparkles,
        { y: isTopBand ? 0 : -32 },
        { y: 40, ease: 'none', scrollTrigger: { ...triggerOpts, scrub: 1.15 } }
      );
    }
  }

  // 2. Subtle damped mouse wind-shear across visible sky sections (fine-pointer desktops only)
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!finePointer || !skies.size) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const sky = entry.target as HTMLElement;
          if (entry.isIntersecting) activeSkies.add(sky);
          else activeSkies.delete(sky);
        }
      },
      { rootMargin: '80px 0px' }
    );
    skies.forEach((_, sky) => observer.observe(sky));
  } else {
    skies.forEach((_, sky) => activeSkies.add(sky as HTMLElement));
  }

  window.addEventListener(
    'pointermove',
    (event) => {
      if (!activeSkies.size) return;
      const nx = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const ny = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      activeSkies.forEach((sky) => {
        const rig = skyWindMap.get(sky);
        if (!rig) return;
        for (const item of rig) {
          item.setX(-nx * 18 * item.depth * item.dir);
          item.setY(-ny * 8 * item.depth);
        }
      });
    },
    { passive: true }
  );
}

/* --------------------------------------------------------------------------
 * 9. Multi-plane GPU scroll parallax for every section across /, /docs, /contact
 *    - Transform-only (y / x / subtle scale), zero layout properties animated
 *    - Sticky columns (.faq-aside, .docs-sidebar) remain untouched so sticky stays crisp
 *    - Scaled depth on desktop (>= 64rem) vs gentler depth on mobile (< 64rem)
 *    - Automatically disabled under prefers-reduced-motion: reduce
 * -------------------------------------------------------------------------- */
function initSectionParallax() {
  if (isLiteDevice()) return;
  const mm = gsap.matchMedia();

  const attachParallax = (scale: number, ctx: gsap.Context) => {
    // Tweens are grouped by trigger and built when that section nears the viewport (setupWhenNear).
    const jobs = new Map<Element, (() => void)[]>();
    const scrubRange = (
      trigger: Element | null,
      target: gsap.TweenTarget,
      fromVars: gsap.TweenVars,
      toVars: gsap.TweenVars,
      opts: { start?: string; end?: string; scrub?: number } = {}
    ) => {
      if (!trigger) return;
      const targets = gsap.utils.toArray(target);
      if (!targets.length) return;
      const build = () =>
        gsap.fromTo(targets, fromVars, {
          ...toVars,
          ease: 'none',
          scrollTrigger: {
            trigger,
            start: opts.start ?? 'top bottom',
            end: opts.end ?? 'bottom top',
            scrub: opts.scrub ?? 1.15,
          },
        });
      const list = jobs.get(trigger);
      if (list) list.push(build);
      else jobs.set(trigger, [build]);
    };

    // 1. Hero band: Bayer dither, starfield, masthead & differential video/diff panes
    const heroBand = document.querySelector('.hero-sky-band');
    if (heroBand) {
      scrubRange(heroBand, '.hero-sky-band .sky-dither', { y: 0 }, { y: 54 * scale }, { start: 'top top', end: 'bottom top', scrub: 1.25 });
      scrubRange(heroBand, '.hero .mast-head', { y: 0 }, { y: -24 * scale }, { start: 'top top', end: 'bottom top', scrub: 1.05 });
      scrubRange(heroBand, '.hero-workbench > .stage-shell', { y: 0 }, { y: -14 * scale }, { start: 'top top', end: 'bottom top', scrub: 1.1 });
      scrubRange(heroBand, '.hero-workbench > .diff-pane', { y: 0 }, { y: -38 * scale }, { start: 'top top', end: 'bottom top', scrub: 1.15 });
    }

    // Stepped pixel cloud horizon transitions (3-layer side-scrolling mountain ridge parallax)
    document.querySelectorAll<HTMLElement>('.cloud-horizon').forEach((horizon) => {
      const paths = horizon.querySelectorAll<SVGPathElement>('svg path');
      if (paths[0]) {
        scrubRange(horizon, paths[0], { x: -28 * scale }, { x: 28 * scale }, { scrub: 1.1 });
      }
      if (paths[1]) {
        scrubRange(horizon, paths[1], { x: 36 * scale }, { x: -36 * scale }, { scrub: 1.2 });
      }
    });

    // 2. Section: #safe-edits (Daylight ash band — unified rigid workbench parallax so video & chapter rail stay locked level)
    const safeEdits = document.getElementById('safe-edits');
    if (safeEdits) {
      scrubRange(safeEdits, '#safe-edits .watch-header', { y: 18 * scale }, { y: -14 * scale });
      scrubRange(safeEdits, '#safe-edits .watch-workbench', { y: 26 * scale }, { y: -22 * scale });
      scrubRange(safeEdits, '#safe-edits .watch-proof-strip', { y: 32 * scale }, { y: -22 * scale });
    }

    // 3. Section: #workspace (4-beat interactive story: left rail vs right spotlight stage)
    const workspace = document.getElementById('workspace');
    if (workspace) {
      scrubRange(workspace, '#workspace .section-heading', { y: 18 * scale }, { y: -14 * scale });
      scrubRange(workspace, '#workspace .story-rail', { y: 20 * scale }, { y: -18 * scale });
      scrubRange(workspace, '#workspace .story-stage', { y: 42 * scale, scale: 0.99 }, { y: -34 * scale, scale: 1 }, { scrub: 1.2 });
    }

    // 4. Section: #architecture (Unified rigid console parallax — never shears internal gate borders)
    const arch = document.getElementById('architecture');
    if (arch) {
      scrubRange(arch, '#architecture .section-heading', { y: 16 * scale }, { y: -12 * scale });
      scrubRange(arch, '#architecture .safety-console', { y: 30 * scale }, { y: -24 * scale }, { scrub: 1.15 });
    }

    // 5. Section: #agents (MCP & Skills two-column differential plane)
    const agents = document.getElementById('agents');
    if (agents) {
      scrubRange(agents, '#agents .split-agents > :first-child', { y: 20 * scale }, { y: -18 * scale });
      scrubRange(agents, '#agents .agent-workbench', { y: 48 * scale }, { y: -40 * scale });
    }

    // 6. Section: #install (Conversion climax — attach Glide to Vite or Next.js)
    const install = document.getElementById('install');
    if (install) {
      scrubRange(install, '#install .section-heading', { y: 18 * scale }, { y: -14 * scale });
      scrubRange(install, '#install .tablist', { y: 28 * scale }, { y: -20 * scale });
      scrubRange(install, '#install .install-grid > :first-child', { y: 22 * scale }, { y: -20 * scale });
      scrubRange(install, '#install .install-grid > :last-child', { y: 46 * scale }, { y: -38 * scale });
    }

    // 7. Section: #next & #faq (Keep sticky .faq-aside anchored while .faq-list glides smoothly past)
    const nextSec = document.getElementById('next');
    if (nextSec) {
      scrubRange(nextSec, '#next .section-heading', { y: 16 * scale }, { y: -12 * scale });
      scrubRange(nextSec, '#next .next-grid', { y: 28 * scale }, { y: -20 * scale });
    }

    const faq = document.getElementById('faq');
    if (faq) {
      scrubRange(faq, '#faq .faq-list', { y: 34 * scale }, { y: -26 * scale });
    }

    // 8. Section: .band-close (Closing CTA night sky & staggered brand/actions lift)
    const closeBand = document.querySelector('.band-close');
    if (closeBand) {
      scrubRange(closeBand, '.band-close .close-brand', { y: 28 * scale }, { y: -16 * scale });
      scrubRange(closeBand, '.band-close .close-actions', { y: 46 * scale }, { y: -24 * scale });
      scrubRange(closeBand, '.band-close .close-hooks', { y: 24 * scale }, { y: -10 * scale });
    }

    // 9. /docs page sections (preserve sticky .docs-sidebar; parallax hero, sections & cards)
    const docsHero = document.querySelector('.docs-hero');
    if (docsHero) {
      scrubRange(docsHero, '.docs-hero__title, .docs-hero__lede', { y: 0 }, { y: -18 * scale }, { start: 'top top', end: 'bottom top' });
    }
    document.querySelectorAll<HTMLElement>('.docs-section').forEach((sec) => {
      const heading = sec.querySelector('.docs-section__title');
      if (heading) scrubRange(sec, heading, { y: 14 * scale }, { y: -12 * scale });
      const cards = sec.querySelectorAll<HTMLElement>('.docs-card, .docs-flow-step');
      cards.forEach((card, idx) => {
        const odd = idx % 2 === 0;
        scrubRange(sec, card, { y: (odd ? 14 : 28) * scale }, { y: (odd ? -12 : -22) * scale });
      });
    });

    // 10. /contact page hero & symmetric grid parallax (keeps left form and right cards locked level)
    const contactHero = document.querySelector('.contact-hero');
    if (contactHero) {
      scrubRange(contactHero, '.contact-hero__title, .contact-hero__lede', { y: 0 }, { y: -18 * scale }, { start: 'top top', end: 'bottom top' });
    }
    const contactGrid = document.querySelector('.contact-grid');
    if (contactGrid) {
      scrubRange(contactGrid, '.contact-grid', { y: 20 * scale }, { y: -16 * scale });
    }

    // 11. /about page multi-plane parallax (preserves sticky .story-origin__intro on origin timeline)
    const storyHook = document.querySelector('.story-hook');
    if (storyHook) {
      scrubRange(storyHook, '.story-hook__copy', { y: 0 }, { y: -20 * scale }, { start: 'top top', end: 'bottom top' });
      scrubRange(storyHook, '.story-hook .refresh-demo', { y: 0 }, { y: -36 * scale }, { start: 'top top', end: 'bottom top' });
    }
    const storyEli5 = document.querySelector('.story-eli5');
    if (storyEli5) {
      scrubRange(storyEli5, '.story-eli5 .story-narrow', { y: 16 * scale }, { y: -14 * scale });
      scrubRange(storyEli5, '.story-eli5 .eli5-diagram', { y: 28 * scale }, { y: -22 * scale });
      scrubRange(storyEli5, '.story-eli5 .eli5-steps', { y: 22 * scale }, { y: -16 * scale });
    }
    const storyIdea = document.querySelector('.story-idea');
    if (storyIdea) {
      scrubRange(storyIdea, '.story-idea .story-narrow', { y: 16 * scale }, { y: -14 * scale });
      scrubRange(storyIdea, '.story-idea .idea-list', { y: 30 * scale }, { y: -22 * scale });
    }
    const storyMaker = document.querySelector('.story-maker');
    if (storyMaker) {
      scrubRange(storyMaker, '.story-maker__card', { y: 34 * scale }, { y: -26 * scale });
      scrubRange(storyMaker, '.story-maker__copy', { y: 18 * scale }, { y: -14 * scale });
    }

    // 12. /faq page hero & group parallax (preserves sticky .faq-group__title anchors)
    const faqHero = document.querySelector('.faq-hero');
    if (faqHero) {
      scrubRange(faqHero, '.faq-hero__title, .faq-hero__lede', { y: 0 }, { y: -16 * scale }, { start: 'top top', end: 'bottom top' });
      scrubRange(faqHero, '.faq-hero .faq-search', { y: 0 }, { y: -26 * scale }, { start: 'top top', end: 'bottom top' });
    }
    document.querySelectorAll<HTMLElement>('#faq-groups .faq-group').forEach((group) => {
      const list = group.querySelector('.faq-list');
      if (list) scrubRange(group, list, { y: 18 * scale }, { y: -12 * scale });
    });

    // ctx.add records tweens built later in this matchMedia context, so a breakpoint change still reverts them.
    const builds = new Map<Element, () => void>();
    jobs.forEach((list, trigger) => builds.set(trigger, () => ctx.add(() => list.forEach((build) => build()))));
    return setupWhenNear(builds);
  };

  mm.add('(prefers-reduced-motion: no-preference) and (min-width: 64rem)', (ctx) => attachParallax(1, ctx));

  mm.add('(prefers-reduced-motion: no-preference) and (max-width: 63.9375rem)', (ctx) => attachParallax(0.45, ctx));

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

/* --------------------------------------------------------------------------
 * 10. Interactive AST Write-Guard Simulator (#architecture)
 *     - Live cancellable GSAP timeline per scenario (no border shear, no race conditions)
 *     - Plays once on scroll-in, replays on button click or scenario switch
 *     - Snaps immediately under prefers-reduced-motion: reduce
 * -------------------------------------------------------------------------- */
function initSafetySimulator() {
  const root = document.querySelector<HTMLElement>('[data-safety-sim]');
  if (!root) return;

  const dataScript = root.querySelector<HTMLScriptElement>('[data-safety-data]');
  if (!dataScript?.textContent) return;

  type Gate = { step: string; label: string; spec: string; result: 'pass' | 'refuse' | 'skip'; detail: string };
  type OutputLine = { kind: 'ctx' | 'del' | 'add' | 'note' | 'err'; text: string };
  type Scenario = {
    id: string;
    label: string;
    outcome: 'commit' | 'refuse';
    action: string;
    file: string;
    verdictCode: string;
    verdictMeta: string;
    sourceLines: { text: string; highlight?: 'safe' | 'warn' }[];
    gates: Gate[];
    outputLines: OutputLine[];
  };

  let scenarios: Scenario[] = [];
  try {
    scenarios = JSON.parse(dataScript.textContent) as Scenario[];
  } catch {
    return;
  }
  if (!scenarios.length) return;

  const pills = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-safety-scenario]'));
  const replayBtn = root.querySelector<HTMLButtonElement>('[data-safety-replay]');
  const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-gate-node]'));
  const wires = Array.from(root.querySelectorAll<HTMLElement>('[data-gate-wire]'));
  const fileEl = root.querySelector<HTMLElement>('[data-sim-file]');
  const actionEl = root.querySelector<HTMLElement>('[data-sim-action]');
  const sourceEl = root.querySelector<HTMLElement>('[data-sim-source]');
  const verdictPane = root.querySelector<HTMLElement>('[data-sim-verdict-pane]');
  const verdictEl = root.querySelector<HTMLElement>('[data-sim-verdict]');
  const metaEl = root.querySelector<HTMLElement>('[data-sim-meta]');
  const outputEl = root.querySelector<HTMLElement>('[data-sim-output]');

  let activeId = scenarios[0].id;
  let activeTl: gsap.core.Timeline | null = null;

  const badgeText = (state: string) => {
    if (state === 'checking') return 'CHECK';
    if (state === 'pass') return 'PASS';
    if (state === 'refuse') return 'REFUSED';
    if (state === 'skip') return 'HALTED';
    return 'WAIT';
  };

  const renderLines = (
    host: HTMLElement | null,
    lines: { text: string; cls?: string }[]
  ) => {
    if (!host) return;
    const code = document.createElement('code');
    for (const item of lines) {
      const span = document.createElement('span');
      span.className = item.cls ? `safety-code__line ${item.cls}` : 'safety-code__line';
      span.textContent = item.text;
      code.appendChild(span);
    }
    host.replaceChildren(code);
  };

  const applyStaticContent = (sc: Scenario) => {
    if (fileEl) fileEl.textContent = sc.file;
    if (actionEl) actionEl.textContent = sc.action;
    renderLines(
      sourceEl,
      sc.sourceLines.map((l) => ({
        text: l.text,
        cls: l.highlight ? `safety-code__line--${l.highlight}` : undefined,
      }))
    );
    nodes.forEach((node, idx) => {
      const g = sc.gates[idx];
      if (!g) return;
      const lbl = node.querySelector<HTMLElement>('[data-gate-label]');
      const spec = node.querySelector<HTMLElement>('[data-gate-spec]');
      const det = node.querySelector<HTMLElement>('[data-gate-detail]');
      if (lbl) lbl.textContent = g.label;
      if (spec) spec.textContent = g.spec;
      if (det) det.textContent = g.detail;
    });
  };

  const setNodeState = (idx: number, state: 'idle' | 'checking' | 'pass' | 'refuse' | 'skip') => {
    const node = nodes[idx];
    if (!node) return;
    node.setAttribute('data-state', state);
    const badge = node.querySelector<HTMLElement>('[data-gate-badge]');
    if (badge) badge.textContent = badgeText(state);
  };

  const applyFinalVerdict = (sc: Scenario) => {
    verdictPane?.setAttribute('data-outcome', sc.outcome);
    if (verdictEl) verdictEl.textContent = sc.verdictCode;
    if (metaEl) metaEl.textContent = sc.verdictMeta;
    renderLines(
      outputEl,
      sc.outputLines.map((l) => ({ text: l.text, cls: `safety-code__line--${l.kind}` }))
    );
  };

  const runScenario = (id: string, animate = true) => {
    const sc = scenarios.find((s) => s.id === id) ?? scenarios[0];
    activeId = sc.id;

    if (activeTl) {
      activeTl.kill();
      activeTl = null;
    }

    pills.forEach((p) => {
      const selected = p.dataset.safetyScenario === sc.id;
      p.classList.toggle('is-active', selected);
      p.setAttribute('aria-selected', selected ? 'true' : 'false');
      p.setAttribute('tabindex', selected ? '0' : '-1');
    });

    applyStaticContent(sc);
    applyFinalVerdict(sc);
    setMascotBubble('guard-mascot', sc.outcome === 'pass' ? 'zero-reformats' : 'refused', animate);

    // Reset wire fills & pulses cleanly
    wires.forEach((w) => {
      const fill = w.querySelector<HTMLElement>('.safety-wire__fill');
      const pulse = w.querySelector<HTMLElement>('.safety-wire__pulse');
      w.setAttribute('data-state', 'idle');
      if (fill) gsap.set(fill, { scaleX: 0 });
      if (pulse) gsap.set(pulse, { opacity: 0, xPercent: 0, left: '0%' });
    });

    if (!animate || prefersReduced()) {
      sc.gates.forEach((g, idx) => {
        setNodeState(idx, g.result);
        const w = wires[idx];
        if (w) {
          w.setAttribute('data-state', g.result);
          const fill = w.querySelector<HTMLElement>('.safety-wire__fill');
          if (fill) gsap.set(fill, { scaleX: g.result === 'pass' ? 1 : 0 });
        }
      });
      if (verdictPane) gsap.set(verdictPane, { opacity: 1, y: 0 });
      return;
    }

    nodes.forEach((_, idx) => setNodeState(idx, 'idle'));
    if (verdictPane) gsap.set(verdictPane, { opacity: 0.35 });

    const tl = gsap.timeline();
    activeTl = tl;

    let halted = false;
    sc.gates.forEach((g, idx) => {
      if (halted) return;

      tl.call(() => setNodeState(idx, 'checking'));
      tl.to({}, { duration: 0.17 });

      if (g.result === 'pass') {
        tl.call(() => setNodeState(idx, 'pass'));
        const w = wires[idx];
        if (w) {
          const fill = w.querySelector<HTMLElement>('.safety-wire__fill');
          const pulse = w.querySelector<HTMLElement>('.safety-wire__pulse');
          tl.call(() => w.setAttribute('data-state', 'pass'));
          if (fill) {
            tl.to(fill, { scaleX: 1, duration: 0.2, ease: 'power2.out' }, '<');
          }
          if (pulse) {
            tl.fromTo(
              pulse,
              { opacity: 1, left: '0%' },
              { left: '100%', opacity: 0, duration: 0.22, ease: 'power2.inOut' },
              '<'
            );
          }
        }
      } else if (g.result === 'refuse') {
        halted = true;
        tl.call(() => {
          setNodeState(idx, 'refuse');
          for (let k = idx + 1; k < sc.gates.length; k++) {
            setNodeState(k, 'skip');
          }
        });
        if (nodes[idx]) {
          tl.fromTo(
            nodes[idx],
            { x: -4 },
            { x: 0, duration: 0.24, ease: 'elastic.out(1.2, 0.35)', clearProps: 'transform' }
          );
        }
      }
    });

    if (verdictPane) {
      tl.to(verdictPane, { opacity: 1, duration: 0.24, ease: 'power2.out' });
    }
  };

  pills.forEach((pill, index) => {
    pill.addEventListener('click', () => {
      const id = pill.dataset.safetyScenario;
      if (id) runScenario(id, true);
    });
    pill.addEventListener('keydown', (event) => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % pills.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + pills.length) % pills.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = pills.length - 1;
      pills[next].focus();
      const id = pills[next].dataset.safetyScenario;
      if (id) runScenario(id, true);
    });
  });

  replayBtn?.addEventListener('click', () => runScenario(activeId, true));

  // Auto-play live packet trace once when section scrolls into view
  if (!prefersReduced()) {
    ScrollTrigger.create({
      trigger: root,
      start: 'top 78%',
      once: true,
      onEnter: () => runScenario(activeId, true),
    });
  } else {
    runScenario(activeId, false);
  }
}

/* --------------------------------------------------------------------------
 * Pointer craft: dithered velocity trail, Glide selection box, press sparks
 * -------------------------------------------------------------------------- */
const hasFinePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const SELECTABLE_CARDS = [
  '.story-beat', '.watch-proof-cell', '.chapter-row', '.stage-shell',
  '.safety-node', '.safety-pane', '.faq-item',
  '.cmd-copy-row', '.cmd-chip', '.code-panel', '.diff-pane',
  '.docs-card', '.docs-step', '.docs-flow-step', '.docs-shortcut-card', '.info-card', '.social-card',
  '.next-card', '.docs-topic', '.docs-pager__link', '.story-card', '.story-chapter', '.hook-card',
].join(', ');

// 8-bit pixel trail: each lit cell takes the colour of the page beneath it, posterized and low-toned.
function initCursorTrail() {
  if (prefersReduced() || !hasFinePointer() || isLiteDevice()) return;
  const layer = document.createElement('div');
  layer.className = 'pixel-trail';
  layer.setAttribute('aria-hidden', 'true');
  document.body.append(layer);
  mountPixelTrail(layer, { cellSize: 14, trailSize: 0.028, maxAge: 380, interpolate: 5, clickBurst: true });
}

// Hovering a card "selects" it the way Glide's editor does; one shared box glides between cards.
function initCardSelection() {
  if (!hasFinePointer() || !document.querySelector(SELECTABLE_CARDS)) return;

  const box = document.createElement('div');
  box.className = 'glide-select';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = '<span class="glide-select__tag"></span><span class="glide-select__dim"></span><i></i><i></i><i></i><i></i>';
  document.body.append(box);
  const tagEl = box.querySelector<HTMLElement>('.glide-select__tag')!;
  const dimEl = box.querySelector<HTMLElement>('.glide-select__dim')!;

  const PAD = 6;
  const ease = prefersReduced() ? 1 : 0.3;
  let target: HTMLElement | null = null;
  let settled = true;
  let cur = { x: 0, y: 0, w: 0, h: 0 };
  let raf = 0;
  let hideTimer = 0;
  let dimText = '';
  let drawn = ''; // last written box geometry: a hovered card is re-measured every frame but rarely moves

  const goalFor = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return { x: r.left - PAD, y: r.top - PAD, w: r.width + PAD * 2, h: r.height + PAD * 2 };
  };

  // Re-measured every frame: cards ride scroll parallax and accordions resize.
  const tick = () => {
    if (!target) {
      raf = 0;
      return;
    }
    const goal = goalFor(target);
    if (settled) {
      cur = goal;
    } else {
      cur = {
        x: cur.x + (goal.x - cur.x) * ease,
        y: cur.y + (goal.y - cur.y) * ease,
        w: cur.w + (goal.w - cur.w) * ease,
        h: cur.h + (goal.h - cur.h) * ease,
      };
      settled = Math.max(Math.abs(goal.x - cur.x), Math.abs(goal.y - cur.y), Math.abs(goal.w - cur.w), Math.abs(goal.h - cur.h)) < 0.5;
    }
    const geometry = `${Math.round(cur.x)},${Math.round(cur.y)},${Math.round(cur.w)},${Math.round(cur.h)}`;
    if (geometry !== drawn) {
      drawn = geometry;
      box.style.transform = `translate(${Math.round(cur.x)}px, ${Math.round(cur.y)}px)`;
      box.style.width = `${Math.round(cur.w)}px`;
      box.style.height = `${Math.round(cur.h)}px`;
    }
    const nextDim = `${Math.round(goal.w - PAD * 2)} × ${Math.round(goal.h - PAD * 2)}`;
    if (nextDim !== dimText) dimEl.textContent = dimText = nextDim;
    raf = requestAnimationFrame(tick);
  };

  const select = (el: HTMLElement) => {
    window.clearTimeout(hideTimer);
    if (target === el) return;
    if (!target) {
      cur = goalFor(el); // appear in place instead of sliding in from the last card
      settled = true;
    } else {
      settled = false;
    }
    target = el;
    tagEl.textContent = `${el.tagName.toLowerCase()}.${el.classList[0]}`;
    box.classList.add('is-on');
    if (!raf) raf = requestAnimationFrame(tick);
  };

  const release = () => {
    window.clearTimeout(hideTimer);
    if (!target) return;
    // Short grace period so moving across a gap glides to the next card instead of blinking.
    hideTimer = window.setTimeout(() => {
      target = null;
      box.classList.remove('is-on');
    }, 140);
  };

  // Delegated: the innermost card under the pointer wins, so nested cards (a code panel inside a
  // docs step) hand the selection back and forth, and re-rendered cards keep working.
  document.addEventListener(
    'pointerover',
    (event) => {
      if (event.pointerType !== 'mouse') return;
      const card = (event.target as Element | null)?.closest<HTMLElement>(SELECTABLE_CARDS);
      if (card) select(card);
      else release();
    },
    { passive: true }
  );
  document.documentElement.addEventListener('pointerleave', release);
}

// Every running CSS animation restyles the page each frame, off-screen ones included: at rest the home
// page's ~150 loops kept ~45% of a CPU core busy. Pause a section's loops while it is out of view
// (.anim-offscreen in page.css). The header's loops stay live; it never leaves the screen.
function initAnimationGate() {
  if (!document.getAnimations || typeof CSSAnimation === 'undefined' || !('IntersectionObserver' in window)) return;
  const roots = new Set<Element>();
  for (const anim of document.getAnimations()) {
    if (!(anim instanceof CSSAnimation) || anim.effect?.getComputedTiming().iterations !== Infinity) continue;
    // A sky gates its own stars and clouds; top-band skies sit outside any <section>.
    const root = (anim.effect as KeyframeEffect).target?.closest('.sky-decor, section, footer, [data-anim-root]');
    if (root) roots.add(root);
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.target.classList.toggle('anim-offscreen', !entry.isIntersecting)),
    { rootMargin: '25% 0px' }
  );
  roots.forEach((root) => io.observe(root));
}

// Boot once DOM is ready
initAnimationGate();
const lenisInstance = initSmoothScroll();
initScrollChoreography();
initAtmosphericClouds();
initSectionParallax();
initSafetySimulator();
initVideoPlayers();
initInteractions(lenisInstance);
initSectionTrail(lenisInstance);
initSectionMascots();
initDocsNavigation();
initHeaderAndStars();
initContactForm();
initDiffSignup();
initCursorTrail();
initCardSelection();
