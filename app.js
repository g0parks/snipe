/* ==========================================================================
   SNIPE — Ambient Magic-Show Engine (Mass Collection -> Curio Feed -> Go Get It)
   Auto-plays seamlessly while letting visitors click any curio card on demand.
   ========================================================================== */

(function () {
  'use strict';

  var firehoseData = window.SNIPE_FIREHOSE || [];
  var curios = window.SNIPE_CURIOS || [];
  if (!curios.length) return;

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* DOM refs */
  var pauseBtn = document.getElementById('pauseBtn');
  var pauseLabel = document.getElementById('pauseLabel');
  var icPause = pauseBtn.querySelector('.ic-pause');
  var icPlay = pauseBtn.querySelector('.ic-play');
  var replayBtn = document.getElementById('replayBtn');

  var interestPills = Array.prototype.slice.call(document.querySelectorAll('.interest-pill'));
  var ingestCounter = document.getElementById('ingestCounter');
  var firehoseStream = document.getElementById('firehoseStream');

  var tabFeed = document.getElementById('tabFeed');
  var tabAcquire = document.getElementById('tabAcquire');
  var feedCount = document.getElementById('feedCount');
  var stageHint = document.getElementById('stageHint');
  var viewFeed = document.getElementById('viewFeed');
  var viewAcquire = document.getElementById('viewAcquire');
  var curioGrid = document.getElementById('curioGrid');
  var backToFeed = document.getElementById('backToFeed');

  var acqTag = document.getElementById('acqTag');
  var acqVenue = document.getElementById('acqVenue');
  var acqArt = document.getElementById('acqArt');
  var acqTitle = document.getElementById('acqTitle');
  var acqWhy = document.getElementById('acqWhy');
  var acqBarRef = document.getElementById('acqBarRef');
  var acqBarDeal = document.getElementById('acqBarDeal');
  var acqRefVal = document.getElementById('acqRefVal');
  var acqDealLabel = document.getElementById('acqDealLabel');
  var acqDealVal = document.getElementById('acqDealVal');

  var acqChatTitle = document.getElementById('acqChatTitle');
  var acqChatStatus = document.getElementById('acqChatStatus');
  var acqChat = document.getElementById('acqChat');
  var acqEta = document.getElementById('acqEta');
  var acqApprove = document.getElementById('acqApprove');
  var acqApproveLine = document.getElementById('acqApproveLine');
  var goGetBtn = document.getElementById('goGetBtn');
  var goGetText = document.getElementById('goGetText');
  var rOrigin = document.getElementById('rOrigin');
  var rFg = document.getElementById('rFg');
  var rPin = document.getElementById('rPin');
  var acqSteps = document.getElementById('acqSteps');
  var acqOutcome = document.getElementById('acqOutcome');
  var acqOutcomeText = document.getElementById('acqOutcomeText');
  var acqOutcomeSave = document.getElementById('acqOutcomeSave');

  var statusFooter = document.getElementById('statusFooter');
  var statusMsg = document.getElementById('statusMsg');
  var statusRight = document.getElementById('statusRight');

  /* Runtime state */
  var runId = 0;
  var isPaused = false;
  var pauseResolvers = [];
  var approveResolver = null;
  var spotlightIndex = 0;
  var ingestedTotal = 14210;
  var activeCurioId = curios[0].id;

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

  function setFooter(busy, text, right) {
    statusFooter.classList.toggle('is-busy', busy);
    statusMsg.textContent = text;
    if (right) statusRight.textContent = right;
  }

  function lightInterest(tagKey) {
    interestPills.forEach(function (pill) {
      pill.classList.toggle('is-lit', pill.getAttribute('data-tag') === tagKey);
    });
  }

  function switchView(mode) {
    var isFeed = mode === 'feed';
    viewFeed.classList.toggle('is-active', isFeed);
    viewAcquire.classList.toggle('is-active', !isFeed);
    tabFeed.classList.toggle('is-active', isFeed);
    tabAcquire.classList.toggle('is-active', !isFeed);
    tabFeed.setAttribute('aria-selected', isFeed ? 'true' : 'false');
    tabAcquire.setAttribute('aria-selected', isFeed ? 'false' : 'true');
    stageHint.textContent = isFeed ? 'Click any find to watch SNIPE go get it' : 'Autonomous inspection, outreach & dispatch';
    if (window.gsap && !prefersReduced) {
      var target = isFeed ? viewFeed : viewAcquire;
      gsap.fromTo(target, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
    }
  }

  function animIn(el, opts) {
    if (!el) return;
    if (window.gsap && !prefersReduced) {
      gsap.to(el, Object.assign({ opacity: 1, y: 0, scale: 1, duration: 0.34, ease: 'power2.out' }, opts || {}));
    } else {
      el.style.opacity = '1';
      el.style.transform = 'none';
    }
  }

  function prependFirehose(item) {
    ingestedTotal += item.hit ? 19 : 7;
    ingestCounter.textContent = ingestedTotal.toLocaleString() + ' today';
    var row = document.createElement('div');
    row.className = 'fh-row ' + (item.hit ? 'is-hit' : 'is-noise');
    row.innerHTML =
      '<span class="fh-title">' + item.text + '</span>' +
      '<span class="fh-badge">' + (item.hit ? '→ Feed' : 'Skip') + '</span>';
    firehoseStream.insertBefore(row, firehoseStream.firstChild);
    if (firehoseStream.children.length > 9) {
      firehoseStream.removeChild(firehoseStream.lastChild);
    }
    animIn(row, { opacity: item.hit ? 1 : 0.58, duration: 0.28 });
  }

  function buildCurioCard(c) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'curio-card';
    btn.setAttribute('data-curio', c.id);
    btn.innerHTML =
      '<div class="curio-thumb" aria-hidden="true">' + c.artSvg + '</div>' +
      '<div class="curio-body">' +
        '<div class="curio-top">' +
          '<span class="curio-cat ' + (c.catClass || '') + '">' + c.catLabel + '</span>' +
          '<span class="curio-alpha">' + c.alpha + '</span>' +
        '</div>' +
        '<div class="curio-title">' + c.title + '</div>' +
        '<div class="curio-note">' + c.note + '</div>' +
        '<div class="curio-foot">' +
          '<span class="curio-price tabular">' + c.price + '<s>' + c.compPrice + '</s></span>' +
          '<span class="curio-venue">' + c.venue + '</span>' +
        '</div>' +
      '</div>';
    btn.addEventListener('click', function () {
      if (isPaused) setPaused(false);
      runAcquisition(c.id, true);
    });
    return btn;
  }

  function ensureAllCuriosRendered() {
    if (curioGrid.children.length === curios.length) return;
    curioGrid.innerHTML = '';
    curios.forEach(function (c) {
      var card = buildCurioCard(c);
      card.style.opacity = '1';
      card.style.transform = 'none';
      curioGrid.appendChild(card);
    });
    feedCount.textContent = String(curios.length);
  }

  /* Run Live Acquisition for any chosen curio */
  async function runAcquisition(curioId, userInitiated) {
    var rid = ++runId;
    var c = curios.find(function (x) { return x.id === curioId; }) || curios[0];
    activeCurioId = c.id;
    approveResolver = null;

    ensureAllCuriosRendered();
    lightInterest(c.tagKey);
    switchView('acquire');

    /* Populate Hero & Reset Execution */
    acqTag.textContent = c.catLabel;
    acqVenue.textContent = c.venue;
    acqArt.innerHTML = c.artSvg;
    acqTitle.textContent = c.title;
    acqWhy.textContent = c.why;
    acqRefVal.textContent = c.refVal;
    acqDealLabel.textContent = c.dealLabel;
    acqDealVal.textContent = c.dealVal;
    acqBarRef.style.width = '0%';
    acqBarDeal.style.width = '0%';

    acqChatTitle.textContent = c.chatTitle;
    acqChatStatus.textContent = 'Inspecting...';
    acqChat.innerHTML = '';

    acqEta.textContent = 'Standing by';
    acqApproveLine.textContent = c.approveLine;
    goGetText.textContent = c.goBtn;
    goGetBtn.classList.remove('is-done');
    goGetBtn.disabled = false;
    acqApprove.classList.remove('is-hidden');
    acqApprove.style.opacity = '0';
    acqApprove.style.transform = 'translateY(5px)';

    rOrigin.textContent = c.origin;
    rFg.style.strokeDashoffset = '200';
    rPin.style.opacity = '0';
    rPin.style.left = '3%';
    rPin.style.top = '72%';

    acqSteps.innerHTML = c.steps.map(function (st, i) {
      return '<div class="a-step" data-astep="' + i + '"><span class="a-step-num" aria-hidden="true">' + (i + 1) + '</span><span>' + st + '</span></div>';
    }).join('');
    acqOutcomeText.textContent = c.outcomeText;
    acqOutcomeSave.textContent = c.outcomeSave;
    acqOutcome.style.opacity = '0';
    acqOutcome.style.transform = 'translateY(5px)';

    if (prefersReduced) {
      acqBarRef.style.width = '100%';
      acqBarDeal.style.width = c.dealPct;
      c.messages.forEach(function (m) {
        var el = document.createElement('div');
        el.className = 'c-msg ' + (m.who === 'out' ? 'is-out' : 'is-in');
        el.style.opacity = '1';
        el.style.transform = 'none';
        el.innerHTML = m.text + (m.proof ? '<div class="c-proof">' + m.proof + '</div>' : '');
        acqChat.appendChild(el);
      });
      acqApprove.classList.add('is-hidden');
      rFg.style.strokeDashoffset = '0';
      rPin.style.opacity = '1';
      rPin.style.left = '95%';
      rPin.style.top = '45%';
      Array.prototype.forEach.call(acqSteps.children, function (r) {
        r.classList.add('is-done');
        r.querySelector('.a-step-num').textContent = '✓';
      });
      acqEta.textContent = c.eta;
      acqOutcome.style.opacity = '1';
      acqOutcome.style.transform = 'none';
      setFooter(false, c.outcomeText + ' · ' + c.outcomeSave, 'Done');
      return;
    }

    setFooter(true, 'Visiting listing, inspecting photos & grounding against eBay solds...', 'Verifying');
    if (!(await wait(320, rid))) return;
    acqBarRef.style.width = '100%';
    if (!(await wait(240, rid))) return;
    acqBarDeal.style.width = c.dealPct;
    if (!(await wait(480, rid))) return;

    /* Messages / Auction Tape */
    acqChatStatus.textContent = 'Live';
    setFooter(true, 'Reaching out to verify details and lock price on ' + c.title + '...', 'Negotiating');
    for (var mi = 0; mi < c.messages.length; mi++) {
      var m = c.messages[mi];
      var el = document.createElement('div');
      el.className = 'c-msg ' + (m.who === 'out' ? 'is-out' : 'is-in');
      el.innerHTML = m.text + (m.proof ? '<div class="c-proof">' + m.proof + '</div>' : '');
      acqChat.appendChild(el);
      animIn(el, { duration: 0.3 });
      acqChat.scrollTop = acqChat.scrollHeight;
      if (!(await wait(mi === 1 ? 920 : 780, rid))) return;
    }
    acqChatStatus.textContent = 'Locked';

    /* 1-Tap Go Get It */
    animIn(acqApprove, { duration: 0.32 });
    setFooter(true, 'Terms locked — tap "Go get it" to pay & dispatch pickup', '1-tap OK');

    await new Promise(function (resolve) {
      var settled = false;
      approveResolver = function () {
        if (settled) return;
        settled = true;
        resolve(true);
      };
      wait(1950, rid).then(function (ok) {
        if (settled) return;
        settled = true;
        resolve(ok);
      });
    });
    approveResolver = null;
    if (rid !== runId) return;

    goGetBtn.classList.add('is-done');
    goGetText.textContent = '✓ Approved';
    goGetBtn.disabled = true;
    if (!(await wait(240, rid))) return;
    acqApprove.classList.add('is-hidden');

    /* Courier / Fulfillment */
    setFooter(true, 'Dispatching pickup & verifying handoff to Park City...', 'En route');
    var stepNodes = Array.prototype.slice.call(acqSteps.children);
    for (var si = 0; si < stepNodes.length; si++) {
      stepNodes[si].classList.add('is-active');
      if (si === 0) {
        acqEta.textContent = 'Assigned';
        rPin.style.opacity = '1';
      }
      if (si === 1) acqEta.textContent = 'Verified';
      if (si === 2) {
        acqEta.textContent = c.eta;
        if (window.gsap) {
          gsap.to(rFg, { strokeDashoffset: 0, duration: 1.35, ease: 'power2.inOut' });
          gsap.to(rPin, { left: '95%', top: '45%', duration: 1.35, ease: 'power2.inOut' });
        }
      }
      if (!(await wait(780, rid))) return;
      stepNodes[si].classList.remove('is-active');
      stepNodes[si].classList.add('is-done');
      stepNodes[si].querySelector('.a-step-num').textContent = '✓';
    }

    animIn(acqOutcome, { duration: 0.35 });
    setFooter(false, c.outcomeText + ' · ' + c.outcomeSave, 'Acquired');

    /* Hold completed magic beat, then return to Curio Feed & cycle next find */
    if (!(await wait(userInitiated ? 5200 : 3800, rid))) return;
    spotlightIndex = (curios.indexOf(c) + 1) % curios.length;
    runFeedCycle(false);
  }

  /* Main Magic-Show Feed Cycle */
  async function runFeedCycle(isInitial) {
    var rid = ++runId;
    switchView('feed');

    if (prefersReduced) {
      firehoseStream.innerHTML = '';
      firehoseData.slice(0, 7).forEach(prependFirehose);
      ensureAllCuriosRendered();
      setFooter(false, '6 high-alpha curio finds surfaced for Parker — click any card to inspect', 'Always-on');
      return;
    }

    if (isInitial) {
      firehoseStream.innerHTML = '';
      curioGrid.innerHTML = '';
      feedCount.textContent = '0';
      setFooter(true, 'Mass-collecting every listing off KSL, FB, Craigslist, CWS & GovDeals...', 'Collecting');

      var curioById = {};
      curios.forEach(function (c) { curioById[c.id] = c; });
      var added = 0;

      for (var i = 0; i < firehoseData.length; i++) {
        var row = firehoseData[i];
        prependFirehose(row);
        if (row.hit && curioById[row.curioId]) {
          var c = curioById[row.curioId];
          lightInterest(c.tagKey);
          var card = buildCurioCard(c);
          curioGrid.appendChild(card);
          animIn(card, { duration: 0.38 });
          added++;
          feedCount.textContent = String(added);
          setFooter(true, 'Spotted ' + c.title + ' (' + c.price + ') — matched ' + c.catLabel, added + ' finds');
          if (!(await wait(520, rid))) return;
        } else {
          if (!(await wait(240, rid))) return;
        }
      }
    } else {
      ensureAllCuriosRendered();
      setFooter(true, 'Scanning fresh Utah listings — picking next standout to acquire...', 'Always-on');
      for (var n = 0; n < 3; n++) {
        prependFirehose(firehoseData[(n * 2) % firehoseData.length]);
        if (!(await wait(420, rid))) return;
      }
    }

    /* Let the full 6-card Curio Feed breathe, then spotlight the next find & acquire it */
    var target = curios[spotlightIndex];
    lightInterest(target.tagKey);
    setFooter(false, '6 curio finds live for Parker — opening ' + target.title + '...', 'Click any card');

    var targetCard = curioGrid.querySelector('[data-curio="' + target.id + '"]');
    if (!(await wait(2100, rid))) return;
    if (targetCard) targetCard.classList.add('is-focus');
    if (!(await wait(950, rid))) return;
    if (targetCard) targetCard.classList.remove('is-focus');

    runAcquisition(target.id, false);
  }

  /* Wiring */
  goGetBtn.addEventListener('click', function () {
    if (approveResolver) approveResolver();
  });

  backToFeed.addEventListener('click', function () {
    if (isPaused) setPaused(false);
    runFeedCycle(false);
  });

  tabFeed.addEventListener('click', function () {
    if (isPaused) setPaused(false);
    runFeedCycle(false);
  });

  tabAcquire.addEventListener('click', function () {
    if (isPaused) setPaused(false);
    runAcquisition(activeCurioId, true);
  });

  replayBtn.addEventListener('click', function () {
    if (isPaused) setPaused(false);
    spotlightIndex = 0;
    runFeedCycle(true);
  });

  window.addEventListener('load', function () {
    runFeedCycle(true);
  });
})();
