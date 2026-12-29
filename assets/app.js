/* =============================================================
 * ModelHike — site behaviors v3
 *
 * Progressive enhancement contract:
 *   - All meaningful content is in HTML (final states render w/o JS).
 *   - JS adds motion and wires controls. If it never runs, the page
 *     is complete.
 *   - Vanilla JS. Zero deps. Honors prefers-reduced-motion:
 *     no pinning, no motion, final states shown.
 * ============================================================= */

(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animated = document.documentElement.classList.contains('js-anim');
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const seg = (p, a, b) => clamp01((p - a) / (b - a));
  const ease = (t) => 1 - Math.pow(1 - t, 3);

  const TIMING = {
    hero: { proseChar: 26, modelLine: 240, file: 160, hold: 1400 },
    avalanche: { chip: 1400, counter: 1600, beat: 900 },
    type: 30,
  };

  /* ---------- year ---------- */
  $$('#year').forEach(el => { el.textContent = new Date().getFullYear(); });

  /* ---------- mobile nav ---------- */
  const nav = $('.nav');
  const navToggle = $('#nav-toggle');
  if (nav && navToggle) {
    const setNav = (open) => {
      nav.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
    };
    navToggle.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
    $$('.nav__links a', nav).forEach(a => a.addEventListener('click', () => setNav(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setNav(false);
        navToggle.focus();
      }
    });
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('is-open') && !nav.contains(e.target)) setNav(false);
    });
    /* if the viewport grows back to desktop, drop the open menu state */
    try {
      matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches) setNav(false); });
    } catch (e) { /* older Safari */ }
  }

  /* ---------- word wrapping for heading reveals + scrub ---------- */
  const wrapWords = (el) => {
    let i = 0;
    const walk = (node) => {
      Array.from(node.childNodes).forEach(child => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const s = document.createElement('span');
            s.className = 'w';
            s.style.setProperty('--i', i++);
            s.textContent = part;
            frag.appendChild(s);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== 'BR') {
          walk(child);
        }
      });
    };
    walk(el);
    return i;
  };
  if (animated) $$('[data-words]').forEach(el => wrapWords(el));
  $$('[data-scrub]').forEach(el => { if (animated) wrapWords(el); });

  /* ---------- reveal on scroll ---------- */
  const revealEls = $$('[data-reveal], [data-words]');
  const revealImmediately = (el) => {
    el.style.transitionDelay = '0ms';
    el.classList.add('is-in');
  };
  const revealHashTarget = () => {
    let target = null;
    try {
      target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    } catch { /* Ignore malformed fragment escapes. */ }
    if (!target) return;
    revealEls.forEach(el => {
      if (el === target || el.contains(target)) revealImmediately(el);
    });
  };
  revealEls.forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) revealImmediately(el);
  });
  revealHashTarget();
  addEventListener('hashchange', revealHashTarget);

  if (animated && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const parent = entry.target.parentElement;
        const siblings = parent
          ? Array.from(parent.children).filter(c => c.matches('[data-reveal], [data-words]'))
          : [];
        const index = Math.max(0, Math.min(siblings.indexOf(entry.target), 6));
        entry.target.style.transitionDelay = `${index * 60}ms`;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => {
      if (!el.classList.contains('is-in')) io.observe(el);
    });
  } else {
    revealEls.forEach(el => el.classList.add('is-in'));
  }

  /* ---------- story rail + progress bar removed ---------- */

  /* ---------- cursor-follow glow ---------- */
  const glowEls = $$('.spot, .codeframe, .qa, .card-glow, .rule-card');
  if (glowEls.length) {
    addEventListener('pointermove', (e) => {
      glowEls.forEach(el => {
        const r = el.getBoundingClientRect();
        if (e.clientX < r.left - 80 || e.clientX > r.right + 80 ||
            e.clientY < r.top - 80 || e.clientY > r.bottom + 80) return;
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    }, { passive: true });
  }

  /* ---------- copy buttons ---------- */
  $$('.copy').forEach(btn => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy || '';
      try { await navigator.clipboard.writeText(text); }
      catch {
        const ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch { /* old browsers */ }
        ta.remove();
      }
      btn.classList.add('is-copied');
      btn.textContent = 'Copied';
      setTimeout(() => { btn.classList.remove('is-copied'); btn.textContent = 'Copy'; }, 1600);
    });
  });

  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

  /* =============================================================
   * Hero isometric scene — subtle file-chip entrance + cursor parallax.
   * Keep scene content visible while optional motion enhances it.
   * ============================================================= */
  const hiso = $('#hiso');
  if (hiso && animated) {
    requestAnimationFrame(() => requestAnimationFrame(() => hiso.classList.add('is-live')));
    const scene = hiso.closest('.hero');
    let hisoHover = false;
    $$('.hiso__item', hiso).forEach(it => {
      it.addEventListener('pointerenter', () => { hisoHover = true; });
      it.addEventListener('pointerleave', () => { hisoHover = false; });
      it.addEventListener('focusin', () => { hisoHover = true; });
      it.addEventListener('focusout', () => { hisoHover = false; });
    });
    scene.addEventListener('pointermove', (e) => {
      if (hisoHover) return;
      const r = scene.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      hiso.style.setProperty('--hpy', `${x * 7}deg`);
      hiso.style.setProperty('--hpx', `${y * -5}deg`);
    });
    scene.addEventListener('pointerleave', () => {
      hiso.style.setProperty('--hpy', '0deg');
      hiso.style.setProperty('--hpx', '0deg');
    });
  }
  /* =============================================================
   * #hidden — pinned scatter → fuse scroll sequence (≥900px, motion)
   * ============================================================= */
  const hviz = $('#hviz');
  if (hviz && animated) {
    const mq = matchMedia('(min-width: 900px)');
    const section = hviz.closest('section');
    const stage = $('#hviz-stage');
    const cards = $$('.tcard', stage);
    const svg = $('#hviz-svg');
    const beatLine = $('#hbeat-line');
    const BEATS = [
      'When can a subscription be cancelled? Ask five files.',
      'The route guard controls who may cancel.',
      'The service checks the subscription state.',
      'The schema records when cancellation occurred.',
      'A test keeps access open until period end.',
      'Billing config decides whether mid-cycle cancellation is allowed.',
      'And AI makes it worse. Code got cheaper. Your attention didn’t.',
    ];
    let beatIdx = 6;
    let beatTimer = 0;
    const setBeat = (i) => {
      if (!beatLine || i === beatIdx) return;
      beatIdx = i;
      beatLine.classList.add('is-out');
      clearTimeout(beatTimer);
      beatTimer = setTimeout(() => {
        beatLine.textContent = BEATS[i];
        beatLine.classList.remove('is-out');
      }, 200);
    };

    const qcard = $('#hviz-q');
    const frags = $$('#hviz-frags li');
    let geo = null;
    const measure = () => {
      const sr = stage.getBoundingClientRect();
      const qr = qcard.getBoundingClientRect();
      const qx = qr.left - sr.left + qr.width / 2;
      const qy = qr.top - sr.top + qr.height;
      geo = cards.map(c => {
        const r = c.getBoundingClientRect();
        return {
          el: c,
          tx: r.left - sr.left + r.width / 2,
          ty: r.top - sr.top,
          qx, qy,
        };
      });
      svg.setAttribute('viewBox', `0 0 ${sr.width} ${sr.height}`);
      svg.innerHTML = geo.map(g =>
        `<line x1="${g.qx}" y1="${g.qy}" x2="${g.tx}" y2="${g.ty}" pathLength="1"/>`).join('');
    };
    const lines = () => Array.from(svg.querySelectorAll('line'));

    /* 5 visits evenly across 0→0.9 progress */
    const drive = () => {
      if (!mq.matches) return;
      if (!geo) measure();
      const sec = section.getBoundingClientRect();
      const total = sec.height - innerHeight;
      const p = clamp01(-sec.top / Math.max(total, 1));
      const ls = lines();
      geo.forEach((g, i) => {
        const vp = seg(p, 0.05 + i * 0.165, 0.05 + i * 0.165 + 0.12);
        if (ls[i]) {
          // draw a solid segment while tracing, then settle into dashes
          if (vp >= 1) { ls[i].style.strokeDasharray = '4 5'; ls[i].style.strokeDashoffset = '0'; }
          else { ls[i].style.strokeDasharray = `${vp} 1`; ls[i].style.strokeDashoffset = '0'; }
        }
        const lit = vp > 0.55;
        g.el.classList.toggle('is-visited', lit);
        if (frags[i]) frags[i].classList.toggle('is-in', lit);
      });
      qcard.classList.toggle('is-stamped', p > 0.9);
      // Slide the copy between scroll milestones.
      setBeat(p < 0.12 ? 0 : p < 0.28 ? 1 : p < 0.45 ? 2 :
        p < 0.61 ? 3 : p < 0.78 ? 4 : p < 0.9 ? 5 : 6);
    };
    /* enter/leave pinned mode when the 900px boundary is crossed (e.g. tablet rotate) */
    const applyMode = () => {
      if (mq.matches) {
        section.classList.add('is-pin');
        geo = null;
        drive();
      } else {
        section.classList.remove('is-pin');
        svg.innerHTML = '';
        geo = null;
        cards.forEach(c => c.classList.remove('is-visited'));
        frags.forEach(f => f.classList.remove('is-in'));
        if (qcard) qcard.classList.remove('is-stamped');
        beatIdx = 6;
        if (beatLine) {
          clearTimeout(beatTimer);
          beatLine.textContent = BEATS[6];
          beatLine.classList.remove('is-out');
        }
      }
    };

    let raf = 0;
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; drive(); }); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', () => { geo = null; onScroll(); });
    if (mq.addEventListener) mq.addEventListener('change', applyMode);
    applyMode();
  }

  /* ---------- #source-model — file chips absorb into WHAT layer ---------- */
  const triadScene = $('#triad-scene');
  const tlayerWhat = $('#tlayer-what');
  if (triadScene && animated && 'IntersectionObserver' in window) {
    const tio = new IntersectionObserver((es) => {
      es.forEach(e => {
        if (!e.isIntersecting) return;
        tio.disconnect();
        triadScene.classList.add('is-live');
        setTimeout(() => {
          if (tlayerWhat) { tlayerWhat.classList.add('is-boost'); setTimeout(() => tlayerWhat.classList.remove('is-boost'), 1100); }
        }, 1350);
      });
    }, { threshold: 0.4 });
    tio.observe(triadScene);
  }

  /* =============================================================
   * #vs-spec — segmented toggle + hash loop
   * ============================================================= */
  const hashA = $('#hash-a');
  if (hashA && animated) {
    const hex = () => Math.floor(Math.random() * 0xffff).toString(16).padStart(4, '0');
    setInterval(() => { hashA.textContent = `${hex()}…${hex().slice(0, 2)}`; }, 1500);
  }

  /* =============================================================
   * #blueprints — routing visual: model → active world
   * ============================================================= */
  const route = $('#route');
  const bpSeg = $('#bp-seg');
  if (route && bpSeg) {
    const beams = { a: $('#beam-a'), b: $('#beam-b') };
    const worlds = { a: $('#world-a'), b: $('#world-b') };
    const modelCard = $('#route-model');
    const tag = $('#bp-tag');
    const btns = $$('[data-bp]', bpSeg);
    let autoTimer = 0;
    let userLocked = false;

    const TAGS = {
      a: '#blueprint(api-nestjs-monorepo)',
      b: '#blueprint(api-springboot-monorepo)',
    };

    const dots = { a: $('#dot-a'), b: $('#dot-b') };

    const drawBeam = (side) => {
      const beam = beams[side];
      const world = worlds[side];
      const dot = dots[side];
      if (!beam || !world || !modelCard) return;
      const wrap = route.getBoundingClientRect();
      const m = modelCard.getBoundingClientRect();
      const w = world.getBoundingClientRect();
      const tagRect = tag ? tag.getBoundingClientRect() : m;
      // from model card's side edge at the #blueprint line, to the world's near edge — gutter only
      const x1 = (side === 'a' ? m.left : m.right) - wrap.left;
      const y1 = tagRect.top + tagRect.height / 2 - wrap.top;
      const x2 = (side === 'a' ? w.right : w.left) - wrap.left;
      const y2 = w.top - wrap.top + w.height * 0.32;
      const dx = x2 - x1;
      beam.setAttribute('d', `M ${x1} ${y1} C ${x1 + dx * 0.45} ${y1}, ${x2 - dx * 0.45} ${y2}, ${x2} ${y2}`);
      if (dot) { dot.setAttribute('cx', x2); dot.setAttribute('cy', y2); }
      beam.classList.remove('is-flow');
      if (animated) {
        const len = beam.getTotalLength();
        beam.style.strokeDasharray = `${len}`;
        beam.style.strokeDashoffset = `${len}`;
        beam.style.transition = 'none';
        beam.classList.add('is-active');
        requestAnimationFrame(() => {
          beam.style.transition = 'stroke-dashoffset 550ms var(--ease-out)';
          beam.style.strokeDashoffset = '0';
        });
        beam.addEventListener('transitionend', () => {
          beam.style.strokeDasharray = '';
          beam.style.strokeDashoffset = '';
          beam.style.transition = '';
          beam.classList.add('is-flow');
          if (dot) dot.classList.add('is-active');
        }, { once: true });
      } else {
        beam.classList.add('is-active', 'is-flow');
        if (dot) dot.classList.add('is-active');
      }
    };

    /* size the sliding pill to the pressed button's real box */
    const sizePill = () => {
      const on = btns.find(b => b.getAttribute('aria-pressed') === 'true');
      if (!on) return;
      bpSeg.style.setProperty('--pill-x', `${on.offsetLeft}px`);
      bpSeg.style.setProperty('--pill-w', `${on.offsetWidth}px`);
    };

    const setSide = (side, byUser = false) => {
      route.dataset.side = side;
      bpSeg.dataset.mode = side;
      btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.bp === side)));
      Object.entries(worlds).forEach(([k, w]) => w.classList.toggle('is-active', k === side));
      Object.entries(beams).forEach(([k, b]) => { if (k !== side && b) { b.classList.remove('is-active', 'is-flow'); if (dots[k]) dots[k].classList.remove('is-active'); } });
      sizePill();
      if (tag) {
        tag.textContent = TAGS[side];
        tag.classList.add('is-swap');
        setTimeout(() => tag.classList.remove('is-swap'), 350);
      }
      drawBeam(side);
      if (byUser) { userLocked = true; clearInterval(autoTimer); }
    };

    btns.forEach(b => b.addEventListener('click', () => setSide(b.dataset.bp, true)));

    const startAuto = () => {
      if (userLocked || !animated) return;
      autoTimer = setInterval(() => setSide(route.dataset.side === 'a' ? 'b' : 'a'), 4500);
    };
    const initBeam = () => drawBeam(route.dataset.side);
    if ('IntersectionObserver' in window) {
      const rio = new IntersectionObserver((es) => {
        es.forEach(e => { if (e.isIntersecting) { initBeam(); startAuto(); rio.disconnect(); } });
      }, { threshold: 0.35 });
      rio.observe(route);
    } else { initBeam(); startAuto(); }
    sizePill();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sizePill);
    addEventListener('resize', () => {
      sizePill();
      const side = route.dataset.side;
      const beam = beams[side];
      if (beam && beam.classList.contains('is-active')) drawBeam(side);
    });
  }

  /* =============================================================
   * #proof — code avalanche
   * ============================================================= */
  const aval = $('#aval');
  if (aval) {
    const tilesEl = $('#aval-tiles');
    const filesEl = $('#aval-files');
    const linesEl = $('#aval-lines');
    const javaEl = $('#aval-java');
    const statusEl = $('#aval-status');
    let tiles = $$('.tile', tilesEl);
    let playing = false;

    const STATUS = {
      model: 'The model — 38 lines · Flight, Station, their relationship, their APIs.',
      compiling: 'Compiling through blueprint templates…',
      avalanche: 'Recorded output · 38 text files · 1,458 lines · api-springboot-monorepo',
      collapse: 'Recorded output · 38 text files · 1,458 lines.',
    };
    const setStatus = (k) => { if (statusEl) statusEl.textContent = STATUS[k]; };
    const applyState = (s) => { aval.dataset.state = s; setStatus(s); };
    setStatus('collapse');

    /* enrich tiles from the manifest (line counts, java badges) */
    fetch('assets/demo/airport-manifest.json').then(r => r.ok ? r.json() : null).then(m => {
      if (!m) return;
      tilesEl.innerHTML = '';
      const all = m.groups.flatMap(g => g.files);
      all.forEach((f, i) => {
        const t = document.createElement('span');
        t.className = 'tile';
        t.style.setProperty('--d', `${i * (TIMING.avalanche.chip / all.length)}ms`);
        const nm = document.createElement('span');
        nm.className = 't-name';
        nm.textContent = f.path.split('/').pop();
        t.title = f.path;
        t.appendChild(nm);
        const lc = document.createElement('span');
        lc.className = 't-lines';
        lc.textContent = `${f.lines}`;
        t.appendChild(lc);
        if (f.path.endsWith('.java')) {
          const b = document.createElement('span');
          b.className = 't-badge';
          b.title = 'Java';
          t.appendChild(b);
        }
        if (f.path.startsWith(m.changeDemo.impactDir)) t.dataset.hot = '1';
        tilesEl.appendChild(t);
      });
      tiles = $$('.tile', tilesEl);
    }).catch(() => { /* static tiles already in markup */ });

    /* position callouts at their target model lines */
    const annotwrap = aval.querySelector('.annot-gutter')?.parentElement || aval;
    const modelPre = document.getElementById('ln-bp')?.closest('pre');
    const positionAnnots = () => {
      if (!annotwrap || !modelPre) return;
      const wrapTop = annotwrap.getBoundingClientRect().top;
      const preR = modelPre.getBoundingClientRect();
      $$('.annot', annotwrap).forEach(a => {
        const ln = document.getElementById(a.dataset.ln);
        if (!ln) return;
        const t = ln.getBoundingClientRect();
        a.style.top = `${t.top - wrapTop + t.height / 2 - 11}px`;
        a.classList.toggle('is-off', t.bottom < preR.top + 8 || t.top > preR.bottom - 8);
      });
    };
    positionAnnots();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(positionAnnots);
    addEventListener('resize', positionAnnots);
    modelPre?.addEventListener('scroll', positionAnnots, { passive: true });

    const animateCounters = (dur) => {
      const t0 = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / dur);
        const e = 1 - Math.pow(1 - t, 3);
        filesEl.textContent = String(Math.round(38 * e));
        linesEl.textContent = Math.round(1458 * e).toLocaleString('en-US');
        javaEl.textContent = String(Math.round(21 * e));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    async function runSequence() {
      if (playing) return;
      playing = true;
      if (!animated) { applyState('collapse'); playing = false; return; }
      filesEl.textContent = '0';
      linesEl.textContent = '0';
      javaEl.textContent = '0';
      tiles.forEach(t => t.classList.remove('is-hot'));
      applyState('model');
      await wait(TIMING.avalanche.beat);
      applyState('compiling');
      await wait(TIMING.avalanche.beat);
      applyState('avalanche');
      animateCounters(TIMING.avalanche.counter);
      await wait(TIMING.avalanche.counter + 400);
      applyState('collapse');
      playing = false;
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => {
        es.forEach(e => { if (e.isIntersecting) { if (animated) runSequence(); io.unobserve(e.target); } });
      }, { threshold: 0.2 });
      io.observe(aval);
    } else if (animated) runSequence();

    $('#aval-replay')?.addEventListener('click', () => { if (animated) runSequence(); });
  }

  /* =============================================================
   * #model-native — lifecycle timeline (≥900px, motion)
   * ============================================================= */
  const mntl = $('#mntl');
  if (mntl && animated) {
    const mq = matchMedia('(min-width: 900px)');
    const section = mntl.closest('section');
    const model = $('#mn-model');
    const mnTag = $('#mn-tag');
    const regen = $('#mn-regen');
    let retargeted = true;
    const driveMn = () => {
      if (!mq.matches) return;
      const sec = section.getBoundingClientRect();
      const p = clamp01(-sec.top / Math.max(sec.height - innerHeight, 1));
      // model card rides milestone 1 → 4 across the pin
      const xp = clamp01((p - 0.03) / 0.9);
      const mx = 12 + xp * 76;                    // milestone units
      const maxL = 96 - (model.offsetWidth / 2) / mntl.offsetWidth * 100;
      model.style.left = Math.min(4 + mx * 0.92, maxL).toFixed(2) + '%';
      const fill = $('#mn-fill');
      if (fill) fill.style.width = mx + '%';
      $$('.mntl__ms', mntl).forEach((el, i) => {
        el.classList.toggle('is-lit', mx >= [12, 40, 63, 88][i] - 1);
      });
      mntl.classList.toggle('is-discard', p > 0.2);
      mntl.classList.toggle('is-gen', p > 0.42);
      mntl.classList.toggle('is-change', p > 0.66);
      const ret = p > 0.9;
      mntl.classList.toggle('is-retarget', ret);
      if (regen) regen.textContent = p > 0.66 ? 'regenerated' : 'generated';
      if (ret !== retargeted) {
        retargeted = ret;
        mnTag.textContent = ret ? '#blueprint(api-springboot-monorepo)' : '#blueprint(api-nestjs-monorepo)';
        mnTag.classList.remove('is-swap');
        void mnTag.offsetWidth;
        mnTag.classList.add('is-swap');
      }
    };
    /* enter/leave pinned mode across the 900px boundary */
    const applyMnMode = () => {
      if (mq.matches) {
        section.classList.add('is-mnpin');
        driveMn();
      } else {
        section.classList.remove('is-mnpin');
        if (model) model.style.left = '';
        const fill = $('#mn-fill');
        if (fill) fill.style.width = '';
        $$('.mntl__ms', mntl).forEach(el => el.classList.remove('is-lit'));
        mntl.classList.remove('is-discard', 'is-gen', 'is-change', 'is-retarget');
        if (regen) regen.textContent = 'generated';
        if (mnTag) { mnTag.textContent = '#blueprint(api-springboot-monorepo)'; mnTag.classList.remove('is-swap'); }
        retargeted = true;
      }
    };
    let rafMn = 0;
    const onScrollMn = () => {
      if (rafMn) return;
      rafMn = requestAnimationFrame(() => { rafMn = 0; driveMn(); });
    };
    addEventListener('scroll', onScrollMn, { passive: true });
    addEventListener('resize', onScrollMn);
    if (mq.addEventListener) mq.addEventListener('change', applyMnMode);
    applyMnMode();
  }

  /* ---------- #model-native — scroll-scrubbed manifesto words ---------- */
  const scrubEls = $$('[data-scrub]');
  if (scrubEls.length && animated) {
    const words = scrubEls.map(el => ({ el, ws: $$('.w', el) }));
    const onScrub = () => {
      const vh = innerHeight;
      words.forEach(({ el, ws }) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        // progress: 0 when element enters bottom, 1 when its middle hits 45% vh
        const p = clamp01((vh * 0.9 - r.top) / (vh * 0.5));
        const lit = Math.floor(p * ws.length);
        ws.forEach((w, i) => { w.style.opacity = i <= lit ? '1' : '0.2'; });
      });
    };
    addEventListener('scroll', onScrub, { passive: true });
    onScrub();
  }

  /* ---------- #start command bar — typed once in view ---------- */
  const cmdbar = $('#cmdbar-text');
  if (cmdbar && animated && 'IntersectionObserver' in window) {
    const full = cmdbar.textContent;
    const cio = new IntersectionObserver((es) => {
      es.forEach(async (e) => {
        if (!e.isIntersecting) return;
        cio.disconnect();
        cmdbar.innerHTML = '<span class="t-cursor">▍</span>';
        for (let i = 0; i <= full.length; i++) {
          cmdbar.innerHTML = `${esc(full.slice(0, i))}<span class="t-cursor">▍</span>`;
          await wait(26);
        }
      });
    }, { threshold: 0.5 });
    cio.observe(cmdbar);
  }

  /* ---------- tab groups (CLI panel, change-story stepper) ---------- */
  $$('[role="tablist"]').forEach(list => {
    const tabs = $$('[role="tab"]', list);
    tabs.forEach(tab => tab.addEventListener('click', () => selectTab(list, tab)));
    list.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const idx = tabs.indexOf(document.activeElement);
      if (idx < 0) return;
      e.preventDefault();
      const next = tabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      next.focus();
      selectTab(list, next);
    });
  });
  function selectTab(list, tab) {
    const scope = list.closest('[data-player], .cli-panel')?.parentElement ?? list.parentElement;
    $$('[role="tab"]', list).forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.setAttribute('aria-current', String(on));
      t.tabIndex = on ? 0 : -1;
      const panelId = t.getAttribute('aria-controls') || t.dataset.panel;
      let panel = panelId ? document.getElementById(panelId) : null;
      if (!panel && t.dataset.step) panel = scope.querySelector(`.stepper__panel[data-panel="${t.dataset.step}"]`);
      if (panel) { panel.hidden = !on; panel.classList.toggle('is-active', on); }
    });
  }

  /* ---------- FAQ expand/collapse all ---------- */
  const faqList = $('#faq-list');
  const faqToggle = $('#faq-toggle');
  if (faqList && faqToggle) {
    faqToggle.addEventListener('click', () => {
      const items = Array.from(faqList.querySelectorAll('details'));
      const open = !items.every(d => d.open);
      items.forEach(d => { d.open = open; });
      faqToggle.textContent = open ? 'Collapse all' : 'Expand all';
    });
  }
})();
