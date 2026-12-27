/* ==========================================================================
   SNIPE — Aerie-Style Clean Product Walkthrough (M-Series Macs)
   Smooth ambient loop: Ask -> Search -> Compare -> Negotiate -> Courier
   ========================================================================== */

(function () {
  'use strict';

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Controls */
  var pauseBtn = document.getElementById('pauseBtn');
  var pauseLabel = document.getElementById('pauseLabel');
  var icPause = pauseBtn.querySelector('.ic-pause');
  var icPlay = pauseBtn.querySelector('.ic-play');
  var replayBtn = document.getElementById('replayBtn');
  var stepPills = Array.prototype.slice.call(document.querySelectorAll('.step-pill'));

  /* Left Phone Thread */
  var phoneSub = document.getElementById('phoneSub');
  var phonePill = document.getElementById('phonePill');
  var phoneThread = document.getElementById('phoneThread');
  var phoneTyping = document.getElementById('phoneTyping');
  var composerText = document.getElementById('composerText');
  var composerCaret = document.getElementById('composerCaret');
  var composerSend = document.getElementById('composerSend');

  /* Right Stage Scenes */
  var scenes = [
    document.getElementById('scene-0'),
    document.getElementById('scene-1'),
    document.getElementById('scene-2'),
    document.getElementById('scene-3')
  ];
  var statusFooter = document.getElementById('statusFooter');
  var statusMsg = document.getElementById('statusMsg');
  var statusRight = document.getElementById('statusRight');

  var runId = 0;
  var isPaused = false;
  var pauseResolvers = [];
  var approveResolver = null;

  function wait(ms, rid) {
    return new Promise(function (resolve) {
      var left = ms;
      var last = performance.now();
      function tick(now) {
        if (rid !== runId) { resolve(false); return; }
        if (isPaused) {
          pauseResolvers.push(function () {
            last = performance.now();
            requestAnimationFrame(tick);
          });
          return;
        }
        left -= (now - last);
        last = now;
        if (left <= 0) { resolve(true); return; }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  function setPaused(next) {
    isPaused = next;
    pauseLabel.textContent = isPaused ? 'Play' : 'Pause';
    pauseBtn.setAttribute('aria-label', isPaused ? 'Resume demo' : 'Pause demo');
    icPause.hidden = isPaused;
    icPlay.hidden = !isPaused;
    if (!isPaused) {
      pauseResolvers.splice(0, pauseResolvers.length).forEach(function (fn) { fn(); });
    }
  }

  pauseBtn.addEventListener('click', function () {
    setPaused(!isPaused);
  });

  function showScene(idx) {
    scenes.forEach(function (el, i) {
      var active = i === idx;
      el.classList.toggle('is-active', active);
      if (active && window.gsap && !prefersReduced) {
        gsap.fromTo(el, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.34, ease: 'power2.out' });
      }
    });
    stepPills.forEach(function (pill, i) {
      pill.classList.toggle('is-active', i === idx);
      pill.classList.toggle('is-done', i < idx);
      pill.setAttribute('aria-selected', i === idx ? 'true' : 'false');
    });
  }

  function setFooter(busy, text, right) {
    statusFooter.classList.toggle('is-busy', busy);
    statusMsg.textContent = text;
    if (right) statusRight.textContent = right;
  }

  function animIn(el, opts) {
    if (!el) return;
    if (window.gsap && !prefersReduced) {
      gsap.to(el, Object.assign({ opacity: 1, y: 0, x: 0, duration: 0.34, ease: 'power2.out' }, opts || {}));
    } else {
      el.style.opacity = '1';
      el.style.transform = 'none';
    }
  }

  function addPhoneBubble(who, html) {
    var div = document.createElement('div');
    div.className = 'p-msg ' + (who === 'user' ? 'is-user' : 'is-snipe');
    div.innerHTML = html;
    phoneThread.appendChild(div);
    animIn(div, { duration: 0.3 });
    phoneThread.scrollTop = phoneThread.scrollHeight;
    return div;
  }

  async function showSnipeTyping(ms, rid) {
    phoneTyping.hidden = false;
    phoneThread.scrollTop = phoneThread.scrollHeight;
    var ok = await wait(ms, rid);
    phoneTyping.hidden = true;
    return ok;
  }

  function resetAll() {
    approveResolver = null;
    phoneThread.innerHTML = '<div class="thread-day">Today · 2:10 PM</div>';
    phoneTyping.hidden = true;
    phonePill.textContent = 'Ready';
    phoneSub.textContent = 'Park City · Always-on buyer';
    composerText.textContent = 'Message SNIPE...';
    composerText.className = 'composer-placeholder';
    composerCaret.hidden = true;
    composerSend.classList.remove('is-ready');

    /* Reset Scene 0 */
    document.querySelectorAll('#searchQueryPills .q-pill').forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(4px)';
    });
    document.querySelectorAll('#venueGrid .venue-tile').forEach(function (tile) {
      tile.classList.remove('is-scanning', 'is-hit');
      tile.querySelector('[data-vbadge]').textContent = 'Queued';
      tile.querySelector('[data-vfill]').style.width = '0%';
    });
    ['res-1', 'res-2', 'res-3'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { el.style.opacity = '0'; el.style.transform = 'translateY(6px)'; }
    });

    /* Reset Scene 1 */
    ['vp-1', 'vp-2'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { el.style.opacity = '0'; el.style.transform = 'translateY(4px)'; }
    });
    document.querySelectorAll('#scene-1 .bar-fill').forEach(function (bar) {
      bar.style.width = '0%';
    });
    document.querySelectorAll('#compsStrip .comp-chip').forEach(function (c) {
      c.style.opacity = '0';
      c.style.transform = 'translateY(4px)';
    });

    /* Reset Scene 2 */
    ['sm-1', 'sm-2', 'sm-3', 'sm-4', 'sm-5', 'sm-6'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { el.style.opacity = '0'; el.style.transform = 'translateY(7px)'; }
    });

    /* Reset Scene 3 */
    document.getElementById('courierEta').textContent = 'Assigning...';
    var routeFg = document.getElementById('routeFg');
    var routePin = document.getElementById('routePin');
    routeFg.style.strokeDashoffset = '280';
    routePin.style.opacity = '0';
    routePin.style.left = '2%';
    routePin.style.top = '74%';
    ['ms-1', 'ms-2', 'ms-3'].forEach(function (id, i) {
      var row = document.getElementById(id);
      if (!row) return;
      row.classList.remove('is-active', 'is-done');
      row.querySelector('.m-check').textContent = String(i + 1);
    });
    var banner = document.getElementById('outcomeBanner');
    banner.style.opacity = '0';
    banner.style.transform = 'translateY(6px)';

    showScene(0);
    setFooter(true, 'Waiting for your request...', 'Step 1 of 4');
  }

  /* Reduced-motion static summary */
  function renderStatic() {
    resetAll();
    addPhoneBubble('user', 'Find me a good deal on an M-series MacBook Pro or Mac Studio (32GB+ RAM) near Park City.');
    addPhoneBubble('snipe', 'On it — searching KSL, FB Marketplace, Craigslist, and CWS Auctions.');
    addPhoneBubble('snipe', 'Found a <strong>Mac Studio M2 Max (64GB / 1TB)</strong> on KSL for $1,450 ($690 under eBay solds). Messaging the seller now.');
    addPhoneBubble('snipe', 'Locked it at <strong>$1,280</strong> + $34 Uber Courier. Marcus picked it up, verified the serial, and is 28 min away.');
    phonePill.textContent = 'En route';
    showScene(3);
    stepPills.forEach(function (p) { p.classList.add('is-done'); p.classList.remove('is-active'); });
    stepPills[3].classList.add('is-active');
    document.getElementById('courierEta').textContent = 'ETA 28 min';
    document.getElementById('routeFg').style.strokeDashoffset = '0';
    var pin = document.getElementById('routePin');
    pin.style.opacity = '1';
    pin.style.left = '94%';
    pin.style.top = '40%';
    ['ms-1', 'ms-2', 'ms-3'].forEach(function (id) {
      var r = document.getElementById(id);
      r.classList.add('is-done');
      r.querySelector('.m-check').textContent = '✓';
    });
    var banner = document.getElementById('outcomeBanner');
    banner.style.opacity = '1';
    banner.style.transform = 'none';
    setFooter(false, 'Mac Studio M2 Max acquired for $1,314 all-in · Saved $826', 'Completed');
  }

  /* Main Choreographed Walkthrough */
  async function runDemo(startAtScene) {
    var rid = ++runId;
    if (prefersReduced) {
      renderStatic();
      return;
    }

    resetAll();

    var promptStr = 'Find me a good deal on an M-series Mac (32GB+ RAM) near Park City.';

    /* --------------------------------------------------------------------
       STEP 1 · ASK & SEARCH
       -------------------------------------------------------------------- */
    if (!startAtScene) {
      composerText.className = '';
      composerText.textContent = '';
      composerCaret.hidden = false;
      composerSend.classList.add('is-ready');

      for (var i = 0; i < promptStr.length; i += 3) {
        composerText.textContent += promptStr.slice(i, i + 3);
        if (!(await wait(24, rid))) return;
      }
      if (!(await wait(240, rid))) return;

      composerCaret.hidden = true;
      composerText.textContent = 'Message SNIPE...';
      composerText.className = 'composer-placeholder';
      composerSend.classList.remove('is-ready');
      addPhoneBubble('user', promptStr);
      phonePill.textContent = 'Searching';

      if (!(await showSnipeTyping(620, rid))) return;
      addPhoneBubble('snipe', 'On it. Searching KSL, Facebook Marketplace, Craigslist, and CWS Auctions around Park City.');
    } else {
      addPhoneBubble('user', promptStr);
      addPhoneBubble('snipe', 'On it. Searching KSL, Facebook Marketplace, Craigslist, and CWS Auctions around Park City.');
    }

    if (!startAtScene || startAtScene === 0) {
      showScene(0);
      setFooter(true, 'Generating search queries & sweeping 4 local sources...', 'Step 1 of 4');

      var qPills = Array.prototype.slice.call(document.querySelectorAll('#searchQueryPills .q-pill'));
      for (var q = 0; q < qPills.length; q++) {
        animIn(qPills[q], { duration: 0.25 });
        if (!(await wait(140, rid))) return;
      }

      var venues = [
        { id: 'ksl', label: '1 standout · $1,450', hit: true },
        { id: 'fb', label: '2 filtered out', hit: false },
        { id: 'cl', label: '0 under target', hit: false },
        { id: 'cws', label: 'No M-series lots', hit: false }
      ];

      venues.forEach(function (v, idx) {
        var tile = document.querySelector('[data-venue="' + v.id + '"]');
        tile.classList.add('is-scanning');
        tile.querySelector('[data-vbadge]').textContent = 'Scanning...';
        tile.querySelector('[data-vfill]').style.width = (45 + idx * 12) + '%';
      });
      if (!(await wait(650, rid))) return;

      for (var vi = 0; vi < venues.length; vi++) {
        var v = venues[vi];
        var tile = document.querySelector('[data-venue="' + v.id + '"]');
        tile.classList.remove('is-scanning');
        if (v.hit) tile.classList.add('is-hit');
        tile.querySelector('[data-vbadge]').textContent = v.label;
        tile.querySelector('[data-vfill]').style.width = '100%';
        if (!(await wait(240, rid))) return;
      }

      animIn(document.getElementById('res-1'), { opacity: 0.62, duration: 0.3 });
      if (!(await wait(240, rid))) return;
      animIn(document.getElementById('res-2'), { opacity: 0.62, duration: 0.3 });
      if (!(await wait(260, rid))) return;
      animIn(document.getElementById('res-3'), { opacity: 1, duration: 0.36 });
      setFooter(false, 'Standout deal found on KSL: Mac Studio M2 Max (64GB) for $1,450', 'Step 1 of 4');
      if (!(await wait(1150, rid))) return;
    }

    /* --------------------------------------------------------------------
       STEP 2 · COMPARE & VERIFY (EBAY SOLDS)
       -------------------------------------------------------------------- */
    if (!startAtScene || startAtScene <= 1) {
      showScene(1);
      phonePill.textContent = 'Comparing';
      setFooter(true, 'Checking listing photos & comparing against 30-day eBay solds...', 'Step 2 of 4');

      if (!(await wait(260, rid))) return;
      animIn(document.getElementById('vp-1'), { duration: 0.3 });
      if (!(await wait(220, rid))) return;
      animIn(document.getElementById('vp-2'), { duration: 0.3 });

      var bars = Array.prototype.slice.call(document.querySelectorAll('#scene-1 .bar-fill'));
      for (var bi = 0; bi < bars.length; bi++) {
        bars[bi].style.width = bars[bi].getAttribute('data-width');
        if (!(await wait(260, rid))) return;
      }

      var comps = Array.prototype.slice.call(document.querySelectorAll('#compsStrip .comp-chip'));
      for (var ci = 0; ci < comps.length; ci++) {
        animIn(comps[ci], { duration: 0.25 });
        if (!(await wait(160, rid))) return;
      }

      if (!(await showSnipeTyping(550, rid))) return;
      addPhoneBubble('snipe', 'Found a <strong>Mac Studio M2 Max (64GB / 1TB)</strong> in Sugar House for <strong>$1,450</strong> — eBay solds average $2,140. Messaging the seller to verify and negotiate.');
      setFooter(false, 'Verified $690 below eBay sold average · Opening seller negotiation', 'Step 2 of 4');
      if (!(await wait(1250, rid))) return;
    } else {
      addPhoneBubble('snipe', 'Found a <strong>Mac Studio M2 Max (64GB / 1TB)</strong> in Sugar House for <strong>$1,450</strong> — eBay solds average $2,140.');
    }

    /* --------------------------------------------------------------------
       STEP 3 · MESSAGES SENT (NEGOTIATION)
       -------------------------------------------------------------------- */
    if (!startAtScene || startAtScene <= 2) {
      showScene(2);
      phonePill.textContent = 'Negotiating';
      setFooter(true, 'Messaging Devon on KSL · Verifying specs & negotiating price...', 'Step 3 of 4');

      var chat = document.getElementById('sellerChat');
      var msgs = ['sm-1', 'sm-2', 'sm-3', 'sm-4', 'sm-5', 'sm-6'];
      for (var mi = 0; mi < msgs.length; mi++) {
        var el = document.getElementById(msgs[mi]);
        animIn(el, { duration: 0.34 });
        chat.scrollTop = chat.scrollHeight;
        if (!(await wait(mi === 1 ? 1050 : 880, rid))) return;
      }

      setFooter(false, 'Seller accepted $1,280 with instant Venmo & doorstep pickup', 'Step 3 of 4');
      if (!(await wait(650, rid))) return;
    }

    /* --------------------------------------------------------------------
       1-TAP APPROVAL CARD IN PHONE THREAD
       -------------------------------------------------------------------- */
    phonePill.textContent = 'Ready to buy';
    if (!(await showSnipeTyping(480, rid))) return;

    var card = document.createElement('div');
    card.className = 'approve-card';
    card.innerHTML =
      '<div class="approve-card-top">' +
        '<span class="approve-card-label">DEAL LOCKED · READY TO BUY</span>' +
        '<span class="approve-card-save tabular">Save $826</span>' +
      '</div>' +
      '<div class="approve-card-title">Mac Studio M2 Max · 64GB / 1TB</div>' +
      '<div class="approve-card-sub tabular">$1,280 negotiated + $34 Uber Courier = <strong>$1,314 total</strong></div>' +
      '<button type="button" class="approve-cta" id="liveApproveBtn">Approve &amp; Send Courier &rarr;</button>';
    phoneThread.appendChild(card);
    animIn(card, { duration: 0.34 });
    phoneThread.scrollTop = phoneThread.scrollHeight;
    setFooter(true, 'Locked at $1,280 · Tap Approve to pay & dispatch Uber Courier', 'Awaiting 1-tap OK');

    var btn = card.querySelector('#liveApproveBtn');
    btn.addEventListener('click', function () {
      if (approveResolver) approveResolver();
    });

    await new Promise(function (resolve) {
      var done = false;
      approveResolver = function () {
        if (done) return;
        done = true;
        resolve(true);
      };
      wait(2100, rid).then(function (ok) {
        if (done) return;
        done = true;
        resolve(ok);
      });
    });
    approveResolver = null;
    if (rid !== runId) return;

    btn.classList.add('is-tapped');
    if (!(await wait(180, rid))) return;
    btn.classList.remove('is-tapped');
    btn.classList.add('is-done');
    btn.textContent = '✓ Approved · Dispatching courier';
    btn.disabled = true;

    /* --------------------------------------------------------------------
       STEP 4 · UBER COURIER DISPATCH & OUTCOME
       -------------------------------------------------------------------- */
    showScene(3);
    phonePill.textContent = 'En route';
    setFooter(true, 'Dispatching Uber Courier to Sugar House for verified pickup...', 'Step 4 of 4');

    var etaEl = document.getElementById('courierEta');
    var routeFg = document.getElementById('routeFg');
    var routePin = document.getElementById('routePin');
    var msIds = ['ms-1', 'ms-2', 'ms-3'];

    for (var k = 0; k < msIds.length; k++) {
      var row = document.getElementById(msIds[k]);
      row.classList.add('is-active');
      if (k === 0) {
        etaEl.textContent = 'At pickup';
        routePin.style.opacity = '1';
      }
      if (k === 1) {
        etaEl.textContent = 'PIN verified';
      }
      if (k === 2) {
        etaEl.textContent = 'ETA 28 min';
        if (window.gsap) {
          gsap.to(routeFg, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' });
          gsap.to(routePin, { left: '94%', top: '40%', duration: 1.5, ease: 'power2.inOut' });
        }
      }
      if (!(await wait(880, rid))) return;
      row.classList.remove('is-active');
      row.classList.add('is-done');
      row.querySelector('.m-check').textContent = '✓';
    }

    animIn(document.getElementById('outcomeBanner'), { duration: 0.4 });
    addPhoneBubble('snipe', 'Picked up & verified. Marcus (Uber Courier) is on I-80 E — arriving at your door in <strong>28 min</strong>.');
    setFooter(false, 'Acquired Mac Studio M2 Max for $1,314 all-in · Saved $826 below market', 'Done');

    /* Hold completed outcome cleanly before looping */
    if (!(await wait(4400, rid))) return;
    runDemo(0);
  }

  /* Step Pill Clicks & Replay */
  stepPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      var target = Number(pill.getAttribute('data-stage')) || 0;
      if (isPaused) setPaused(false);
      runDemo(target);
    });
  });

  replayBtn.addEventListener('click', function () {
    if (isPaused) setPaused(false);
    runDemo(0);
  });

  window.addEventListener('resize', function () {
    phoneThread.scrollTop = phoneThread.scrollHeight;
  });

  window.addEventListener('load', function () {
    runDemo(0);
  });
})();
