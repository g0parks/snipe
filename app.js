/* ==========================================================================
   SNIPE — Ambient GSAP-Choreographed Live Demo Engine
   Auto-loops seamlessly through all 3 scenarios, supports instant preset
   switching, real 1-tap approval clicks, pause/resume, and reduced-motion.
   ========================================================================== */

(function () {
  'use strict';

  var scenarios = window.SNIPE_SCENARIOS || [];
  if (!scenarios.length) return;

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* DOM refs */
  var presetButtons = Array.prototype.slice.call(document.querySelectorAll('.preset-pill'));
  var pipeSteps = Array.prototype.slice.call(document.querySelectorAll('.pipe-step'));
  var pauseBtn = document.getElementById('pauseBtn');
  var pauseLabel = document.getElementById('pauseLabel');
  var iconPause = pauseBtn.querySelector('.icon-pause');
  var iconPlay = pauseBtn.querySelector('.icon-play');

  var intentPanel = document.getElementById('intentPanel');
  var sweepPanel = document.getElementById('sweepPanel');
  var intelPanel = document.getElementById('intelPanel');
  var execPanel = document.getElementById('execPanel');

  var modeBadge = document.getElementById('modeBadge');
  var queryText = document.getElementById('queryText');
  var queryCaret = document.getElementById('queryCaret');
  var planChips = document.getElementById('planChips');

  var sweepCount = document.getElementById('sweepCount');
  var sourceList = document.getElementById('sourceList');
  var funnelStats = document.getElementById('funnelStats');
  var candidateFeed = document.getElementById('candidateFeed');

  var visionStatus = document.getElementById('visionStatus');
  var visionCanvas = document.getElementById('visionCanvas');
  var visionArt = document.getElementById('visionArt');
  var scanBeam = document.getElementById('scanBeam');
  var visionBoxes = document.getElementById('visionBoxes');
  var visionHudTl = document.getElementById('visionHudTl');
  var visionHudBr = document.getElementById('visionHudBr');
  var visionFindings = document.getElementById('visionFindings');

  var compMedian = document.getElementById('compMedian');
  var meterRange = document.getElementById('meterRange');
  var markerAsk = document.getElementById('markerAsk');
  var markerDeal = document.getElementById('markerDeal');
  var markerComp = document.getElementById('markerComp');
  var markerAskLabel = document.getElementById('markerAskLabel');
  var markerDealLabel = document.getElementById('markerDealLabel');
  var markerCompLabel = document.getElementById('markerCompLabel');
  var compRows = document.getElementById('compRows');
  var allInVal = document.getElementById('allInVal');
  var spreadLabel = document.getElementById('spreadLabel');
  var spreadVal = document.getElementById('spreadVal');

  var execTitle = document.getElementById('execTitle');
  var execMeta = document.getElementById('execMeta');
  var threadList = document.getElementById('threadList');
  var typingIndicator = document.getElementById('typingIndicator');
  var typingWho = document.getElementById('typingWho');

  var deckStandby = document.getElementById('deckStandby');
  var guardrailSub = document.getElementById('guardrailSub');
  var deckApprove = document.getElementById('deckApprove');
  var approveSaving = document.getElementById('approveSaving');
  var approveSummary = document.getElementById('approveSummary');
  var approveBreakdown = document.getElementById('approveBreakdown');
  var approveBtn = document.getElementById('approveBtn');
  var approveBtnText = document.getElementById('approveBtnText');
  var tapRipple = document.getElementById('tapRipple');
  var syntheticCursor = document.getElementById('syntheticCursor');

  var deckDispatch = document.getElementById('deckDispatch');
  var dispatchBadge = document.getElementById('dispatchBadge');
  var dispatchEta = document.getElementById('dispatchEta');
  var dispatchSteps = document.getElementById('dispatchSteps');
  var routeOrigin = document.getElementById('routeOrigin');
  var routePath = document.getElementById('routePath');
  var routeDot = document.getElementById('routeDot');

  var statusFooter = document.getElementById('statusFooter');
  var statusText = document.getElementById('statusText');
  var statusElapsed = document.getElementById('statusElapsed');
  var statusOutcome = document.getElementById('statusOutcome');

  /* Runtime state */
  var currentIndex = 0;
  var runId = 0;
  var isPaused = false;
  var pauseResolvers = [];
  var approveEarlyResolver = null;
  var progressTween = null;

  /* Pause-aware wait */
  function wait(ms, rid) {
    return new Promise(function (resolve) {
      var remaining = ms;
      var last = performance.now();

      function tick(now) {
        if (rid !== runId) {
          resolve(false);
          return;
        }
        if (isPaused) {
          pauseResolvers.push(function () {
            last = performance.now();
            requestAnimationFrame(tick);
          });
          return;
        }
        remaining -= (now - last);
        last = now;
        if (remaining <= 0) {
          resolve(true);
          return;
        }
        requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    });
  }

  function setPaused(next) {
    isPaused = next;
    pauseLabel.textContent = isPaused ? 'Play' : 'Pause';
    pauseBtn.setAttribute('aria-label', isPaused ? 'Resume demo' : 'Pause demo');
    iconPause.hidden = isPaused;
    iconPlay.hidden = !isPaused;
    if (progressTween) {
      if (isPaused) progressTween.pause();
      else progressTween.resume();
    }
    if (!isPaused) {
      var list = pauseResolvers.splice(0, pauseResolvers.length);
      list.forEach(function (fn) { fn(); });
    }
  }

  pauseBtn.addEventListener('click', function () {
    setPaused(!isPaused);
  });

  /* Helpers */
  function setStep(activeIdx) {
    pipeSteps.forEach(function (el, idx) {
      el.classList.remove('is-active', 'is-done');
      if (idx < activeIdx) el.classList.add('is-done');
      else if (idx === activeIdx) el.classList.add('is-active');
    });
  }

  function highlightPanel(target) {
    [intentPanel, sweepPanel, intelPanel, execPanel].forEach(function (p) {
      p.classList.toggle('is-highlighted', p === target);
    });
  }

  function setDeck(mode) {
    deckStandby.classList.toggle('is-active', mode === 'standby');
    deckApprove.classList.toggle('is-active', mode === 'approve');
    deckDispatch.classList.toggle('is-active', mode === 'dispatch');
  }

  function setStatus(busy, text, outcome) {
    statusFooter.classList.toggle('is-busy', busy);
    statusFooter.classList.toggle('is-done', !busy);
    statusText.textContent = text;
    if (outcome) statusOutcome.textContent = outcome;
  }

  function flashValue(el) {
    el.classList.remove('val-flash');
    void el.offsetWidth;
    el.classList.add('val-flash');
  }

  function animateIn(el, props) {
    if (window.gsap && !prefersReduced) {
      gsap.to(el, Object.assign({ opacity: 1, x: 0, y: 0, scale: 1, duration: 0.36, ease: 'power2.out' }, props || {}));
    } else {
      el.style.opacity = '1';
      el.style.transform = 'none';
    }
  }

  function setActivePresetUI(idx) {
    presetButtons.forEach(function (btn, i) {
      var active = i === idx;
      btn.classList.toggle('is-active', active);
      var bar = btn.querySelector('.preset-progress');
      if (bar) bar.style.width = '0%';
    });
  }

  function startPresetProgress(idx, totalSec) {
    if (progressTween) {
      progressTween.kill();
      progressTween = null;
    }
    var bar = presetButtons[idx] && presetButtons[idx].querySelector('.preset-progress');
    if (!bar || prefersReduced) return;
    if (window.gsap) {
      progressTween = gsap.fromTo(bar, { width: '0%' }, { width: '100%', duration: totalSec, ease: 'none' });
      if (isPaused) progressTween.pause();
    }
  }

  /* Reset stage for a scenario */
  function resetStage(s) {
    approveEarlyResolver = null;
    setStep(0);
    highlightPanel(intentPanel);
    setDeck('standby');

    modeBadge.textContent = s.modeLabel;
    modeBadge.className = 'mode-badge' + (s.modeClass ? ' ' + s.modeClass : '');
    queryText.textContent = '';
    queryCaret.classList.remove('is-typing');
    planChips.innerHTML = '';

    sweepCount.textContent = '0 indexed';
    funnelStats.textContent = 'Scanning...';
    sourceList.innerHTML = s.sources.map(function (src) {
      return (
        '<div class="source-row" data-src="' + src.id + '">' +
          '<div class="source-name">' + src.name + ' <span class="source-tag">' + src.tag + '</span></div>' +
          '<div class="source-status tabular">Queued</div>' +
          '<div class="source-bar"><div class="source-bar-fill"></div></div>' +
        '</div>'
      );
    }).join('');
    candidateFeed.innerHTML = '';

    visionStatus.textContent = 'Standby';
    visionCanvas.classList.remove('is-loaded');
    visionArt.innerHTML = s.vision.artSvg;
    visionBoxes.innerHTML = '';
    visionHudTl.textContent = s.vision.hudTl;
    visionHudBr.textContent = 'FORENSICS · STANDBY';
    visionHudBr.classList.remove('is-ok');
    visionFindings.innerHTML = '';
    if (window.gsap) gsap.set(scanBeam, { opacity: 0, y: 0 });

    compMedian.textContent = '—';
    meterRange.style.width = '0%';
    markerAsk.style.opacity = '0';
    markerDeal.style.opacity = '0';
    markerComp.style.opacity = '0';
    compRows.innerHTML = '';
    allInVal.textContent = '—';
    spreadLabel.textContent = s.grounding.spreadLabel;
    spreadVal.textContent = '—';

    execTitle.textContent = s.execTitle;
    execMeta.textContent = 'Standby';
    threadList.innerHTML = '';
    typingIndicator.hidden = true;

    guardrailSub.textContent = s.guardrailSub;
    approveSaving.textContent = s.checkpoint.saving;
    approveSummary.textContent = s.checkpoint.summary;
    approveBreakdown.textContent = s.checkpoint.breakdown;
    approveBtnText.textContent = s.checkpoint.buttonText;
    approveBtn.classList.remove('is-pressed');
    if (window.gsap) {
      gsap.set(syntheticCursor, { opacity: 0, x: 24, y: 18 });
      gsap.set(tapRipple, { opacity: 0, scale: 0 });
    }

    dispatchBadge.textContent = s.dispatch.badge;
    dispatchEta.textContent = 'Dispatching...';
    routeOrigin.textContent = s.dispatch.origin;
    dispatchSteps.innerHTML = s.dispatch.steps.map(function (step, i) {
      return (
        '<div class="d-step" data-dstep="' + i + '">' +
          '<span class="d-step-icon" aria-hidden="true">' + (i + 1) + '</span>' +
          '<span>' + step + '</span>' +
        '</div>'
      );
    }).join('');
    routePath.style.strokeDashoffset = '240';
    routeDot.style.opacity = '0';
    routeDot.style.left = '2%';
    routeDot.style.top = '68%';

    statusElapsed.textContent = 'ELAPSED 00:00';
    setStatus(true, 'Initializing ' + s.modeLabel.toLowerCase() + '...', 'STARTING');
  }

  /* Render static completed snapshot when prefers-reduced-motion is active */
  function renderStaticFinal(s) {
    resetStage(s);
    setStep(6);
    queryText.textContent = s.query;
    planChips.innerHTML = s.planChips.map(function (c) {
      return '<span class="plan-chip" style="opacity:1;transform:none"><strong>' + c.k + '</strong> ' + c.v + '</span>';
    }).join('');
    sweepCount.textContent = s.totalIndexed;
    funnelStats.textContent = s.totalRejected;
    s.sources.forEach(function (src) {
      var row = sourceList.querySelector('[data-src="' + src.id + '"]');
      if (!row) return;
      row.classList.add(src.hit.indexOf('match') >= 0 || src.hit.indexOf('ALPHA') >= 0 || src.hit.indexOf('LOT') >= 0 ? 'is-hit' : '');
      row.querySelector('.source-status').textContent = src.hit;
      row.querySelector('.source-bar-fill').style.width = '100%';
    });
    s.candidates.forEach(appendCandidateStatic);
    visionCanvas.classList.add('is-loaded');
    visionStatus.textContent = 'Verified';
    visionHudBr.textContent = s.vision.hudBrOk;
    visionHudBr.classList.add('is-ok');
    s.vision.boxes.forEach(function (b) {
      var div = createVisionBox(b);
      div.style.opacity = '1';
      div.style.transform = 'none';
      visionBoxes.appendChild(div);
    });
    s.vision.findings.forEach(function (f) {
      var el = createFinding(f);
      el.style.opacity = '1';
      el.style.transform = 'none';
      visionFindings.appendChild(el);
    });
    populateGrounding(s.grounding, true);
    s.messages.forEach(function (m) {
      var el = createMessage(m);
      el.style.opacity = '1';
      el.style.transform = 'none';
      threadList.appendChild(el);
    });
    if (s.bids) {
      s.bids.forEach(function (b) {
        var el = createBidRow(b);
        el.style.opacity = '1';
        el.style.transform = 'none';
        threadList.appendChild(el);
      });
    }
    execMeta.textContent = 'Closed';
    setDeck('dispatch');
    dispatchEta.textContent = s.dispatch.etaLive;
    Array.prototype.forEach.call(dispatchSteps.children, function (row) {
      row.classList.add('is-done');
      row.querySelector('.d-step-icon').textContent = '✓';
    });
    routePath.style.strokeDashoffset = '0';
    routeDot.style.opacity = '1';
    routeDot.style.left = '96%';
    routeDot.style.top = '46%';
    statusElapsed.textContent = 'ELAPSED ' + s.elapsed;
    setStatus(false, s.dispatch.steps[s.dispatch.steps.length - 1], s.finalOutcome);
  }

  function createCandidate(c) {
    var div = document.createElement('div');
    div.className = 'cand-card ' + (c.status === 'winner' ? 'is-winner' : 'is-rejected');
    div.innerHTML =
      '<div class="cand-top">' +
        '<span class="cand-venue">' + c.venue + '</span>' +
        '<span class="cand-badge ' + (c.status === 'winner' ? 'is-lock' : 'is-drop') + '">' + c.badge + '</span>' +
      '</div>' +
      '<div class="cand-title">' + c.title + '</div>' +
      '<div class="cand-meta"><span>' + c.meta + '</span><span class="cand-price tabular">' + c.price + '</span></div>';
    return div;
  }

  function appendCandidateStatic(c) {
    var el = createCandidate(c);
    el.style.opacity = c.status === 'winner' ? '1' : '0.52';
    el.style.transform = 'none';
    candidateFeed.appendChild(el);
  }

  function createVisionBox(b) {
    var box = document.createElement('div');
    box.className = 'v-box' + (b.tagPos === 'bottom' ? ' is-tag-bottom' : '');
    box.style.left = b.left;
    box.style.top = b.top;
    box.style.width = b.width;
    box.style.height = b.height;
    box.innerHTML = '<span class="v-box-tag">' + b.label + '</span>';
    return box;
  }

  function createFinding(f) {
    var row = document.createElement('div');
    row.className = 'v-finding';
    row.innerHTML = '<span class="v-finding-id">[' + f.id + ']</span><span>' + f.html + '</span>';
    return row;
  }

  function createMessage(m) {
    var div = document.createElement('div');
    div.className = 'msg ' + (m.who === 'agent' ? 'is-agent' : 'is-seller');
    div.innerHTML =
      '<div class="msg-head"><span>' + m.sender + '</span><span>' + m.time + '</span></div>' +
      '<div>' + m.text + '</div>' +
      (m.proof ? '<div class="msg-proof">' + m.proof + '</div>' : '');
    return div;
  }

  function createBidRow(b) {
    var div = document.createElement('div');
    div.className = 'bid-row ' + (b.style || '');
    div.innerHTML =
      '<span class="bid-clock tabular">' + b.clock + '</span>' +
      '<span>' + b.who + '</span>' +
      '<span class="bid-amt tabular">' + b.amt + '</span>';
    return div;
  }

  function populateGrounding(g, isFinal) {
    compMedian.textContent = g.median;
    meterRange.style.left = g.rangeLeft + '%';
    meterRange.style.width = g.rangeWidth + '%';

    markerAsk.style.left = g.askPct + '%';
    markerAskLabel.textContent = g.askLabel;
    markerAsk.style.opacity = '1';

    markerComp.style.left = g.compPct + '%';
    markerCompLabel.textContent = g.compLabel;
    markerComp.style.opacity = '1';

    markerDeal.style.left = (isFinal ? g.dealFinalPct : g.dealInitialPct) + '%';
    markerDealLabel.textContent = isFinal ? g.dealFinalLabel : g.dealInitialLabel;
    markerDeal.style.opacity = '1';

    compRows.innerHTML = '';
    g.comps.forEach(function (c) {
      var row = document.createElement('div');
      row.className = 'comp-row';
      if (isFinal) {
        row.style.opacity = '1';
        row.style.transform = 'none';
      }
      row.innerHTML =
        '<span class="comp-title">' + c.title + '</span>' +
        '<span class="comp-date">' + c.date + '</span>' +
        '<span class="comp-price tabular">' + c.price + '</span>';
      compRows.appendChild(row);
    });

    allInVal.textContent = isFinal ? g.finalAllIn : g.initialAllIn;
    spreadVal.textContent = isFinal ? g.finalSpread : g.initialSpread;
  }

  /* Main Choreographed Run */
  async function runScenario(idx) {
    var rid = ++runId;
    currentIndex = idx;
    var s = scenarios[idx];
    setActivePresetUI(idx);

    if (prefersReduced) {
      renderStaticFinal(s);
      return;
    }

    resetStage(s);
    startPresetProgress(idx, 24.5);

    /* --------------------------------------------------------------------
       STAGE 01 & 02 · QUERY / TRIGGER & SEARCH DESIGN
       -------------------------------------------------------------------- */
    setStep(0);
    highlightPanel(intentPanel);
    setStatus(true, 'Parsing intent & generating multi-venue search plan...', 'PLANNING');
    queryCaret.classList.add('is-typing');

    var chars = s.query.split('');
    var chunkSize = 3;
    for (var c = 0; c < chars.length; c += chunkSize) {
      queryText.textContent += chars.slice(c, c + chunkSize).join('');
      if (!(await wait(24, rid))) return;
    }
    queryCaret.classList.remove('is-typing');

    setStep(1);
    statusElapsed.textContent = 'ELAPSED 00:08';
    for (var p = 0; p < s.planChips.length; p++) {
      var chip = document.createElement('span');
      chip.className = 'plan-chip';
      chip.innerHTML = '<strong>' + s.planChips[p].k + '</strong> ' + s.planChips[p].v;
      planChips.appendChild(chip);
      animateIn(chip, { duration: 0.3 });
      if (!(await wait(230, rid))) return;
    }
    if (!(await wait(380, rid))) return;

    /* --------------------------------------------------------------------
       STAGE 03 · PARALLEL SOURCE SWEEP & FUNNEL
       -------------------------------------------------------------------- */
    setStep(2);
    highlightPanel(sweepPanel);
    setStatus(true, 'Sweeping KSL, FB Marketplace, Craigslist & CWS Auctions in parallel...', 'SWEEPING');
    statusElapsed.textContent = 'ELAPSED 00:42';

    var runningCount = 0;
    s.sources.forEach(function (src, i) {
      var row = sourceList.querySelector('[data-src="' + src.id + '"]');
      if (!row) return;
      row.classList.add('is-scanning');
      row.querySelector('.source-status').textContent = 'Scanning...';
      row.querySelector('.source-bar-fill').style.width = (42 + i * 11) + '%';
    });

    if (!(await wait(620, rid))) return;

    for (var si = 0; si < s.sources.length; si++) {
      var src = s.sources[si];
      var row = sourceList.querySelector('[data-src="' + src.id + '"]');
      if (!row) continue;
      runningCount += src.scanned;
      sweepCount.textContent = runningCount + ' indexed';
      row.classList.remove('is-scanning');
      var isWinnerSrc = src.hit.indexOf('match') >= 0 || src.hit.indexOf('ALPHA') >= 0 || src.hit.indexOf('LOT') >= 0;
      if (isWinnerSrc) row.classList.add('is-hit');
      row.querySelector('.source-status').textContent = src.hit;
      row.querySelector('.source-bar-fill').style.width = '100%';
      if (!(await wait(260, rid))) return;
    }

    sweepCount.textContent = s.totalIndexed;
    funnelStats.textContent = s.totalRejected;

    for (var ci = 0; ci < s.candidates.length; ci++) {
      var candEl = createCandidate(s.candidates[ci]);
      candidateFeed.appendChild(candEl);
      animateIn(candEl, { opacity: s.candidates[ci].status === 'winner' ? 1 : 0.52, duration: 0.34 });
      if (!(await wait(320, rid))) return;
    }
    if (!(await wait(450, rid))) return;

    /* --------------------------------------------------------------------
       STAGE 04 · VISION FORENSICS & EBAY SOLD GROUNDING
       -------------------------------------------------------------------- */
    setStep(3);
    highlightPanel(intelPanel);
    visionStatus.textContent = 'Inspecting photos...';
    visionCanvas.classList.add('is-loaded');
    setStatus(true, 'Running vision forensics & grounding against 30-day eBay solds...', 'GROUNDING');
    statusElapsed.textContent = 'ELAPSED 01:26';

    if (window.gsap) {
      gsap.fromTo(scanBeam, { opacity: 0.95, y: 0 }, { y: 158, duration: 1.05, ease: 'power1.inOut', onComplete: function () {
        gsap.to(scanBeam, { opacity: 0, duration: 0.25 });
      }});
    }

    if (!(await wait(320, rid))) return;

    for (var bi = 0; bi < s.vision.boxes.length; bi++) {
      var boxEl = createVisionBox(s.vision.boxes[bi]);
      visionBoxes.appendChild(boxEl);
      animateIn(boxEl, { duration: 0.28 });

      var findEl = createFinding(s.vision.findings[bi]);
      visionFindings.appendChild(findEl);
      animateIn(findEl, { duration: 0.3 });
      if (!(await wait(340, rid))) return;
    }

    visionStatus.textContent = 'Verified';
    visionHudBr.textContent = s.vision.hudBrOk;
    visionHudBr.classList.add('is-ok');

    populateGrounding(s.grounding, false);
    var compNodes = Array.prototype.slice.call(compRows.children);
    for (var cri = 0; cri < compNodes.length; cri++) {
      animateIn(compNodes[cri], { duration: 0.28 });
      if (!(await wait(190, rid))) return;
    }
    flashValue(spreadVal);
    if (!(await wait(520, rid))) return;

    /* --------------------------------------------------------------------
       STAGE 05 · LIVE MULTI-TURN NEGOTIATION / AUCTION SNIPE
       -------------------------------------------------------------------- */
    setStep(4);
    highlightPanel(execPanel);
    execMeta.textContent = s.threadType === 'auction' ? 'Live lot' : 'Negotiating';
    setStatus(true, s.threadType === 'auction' ? 'Confirming CWS dock release & arming T-2s sniper bid...' : 'Outreach live — requesting serial proof & anchoring on eBay comps...', 'NEGOTIATING');
    statusElapsed.textContent = 'ELAPSED 03:18';

    for (var mi = 0; mi < s.messages.length; mi++) {
      var m = s.messages[mi];
      typingWho.textContent = m.who === 'agent' ? 'SNIPE drafting...' : (m.sender.split('·')[0].trim() + ' typing...');
      typingIndicator.hidden = false;
      if (!(await wait(560, rid))) return;
      typingIndicator.hidden = true;

      var msgEl = createMessage(m);
      threadList.appendChild(msgEl);
      animateIn(msgEl, { duration: 0.32 });
      threadList.scrollTop = threadList.scrollHeight;
      if (!(await wait(640, rid))) return;
    }

    if (s.bids && s.bids.length) {
      execMeta.textContent = 'Closing · 00:00:08';
      for (var k = 0; k < s.bids.length; k++) {
        var bEl = createBidRow(s.bids[k]);
        threadList.appendChild(bEl);
        animateIn(bEl, { duration: 0.26 });
        threadList.scrollTop = threadList.scrollHeight;
        execMeta.textContent = k === s.bids.length - 1 ? 'LOT WON' : 'Closing · ' + s.bids[k].clock;
        if (!(await wait(660, rid))) return;
      }
    }

    /* Update Grounding Strip with final negotiated / won math */
    markerDeal.style.left = s.grounding.dealFinalPct + '%';
    markerDealLabel.textContent = s.grounding.dealFinalLabel;
    allInVal.textContent = s.grounding.finalAllIn;
    spreadVal.textContent = s.grounding.finalSpread;
    flashValue(allInVal);
    flashValue(spreadVal);
    execMeta.textContent = 'Terms locked';

    /* --------------------------------------------------------------------
       HUMAN CHECKPOINT · 1-TAP APPROVAL (interactive or auto-tapped)
       -------------------------------------------------------------------- */
    setDeck('approve');
    if (window.gsap) {
      gsap.fromTo(deckApprove, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });
    }
    setStatus(true, s.checkpoint.summary + ' · Ready for 1-tap approval', 'APPROVE TO CLOSE');
    statusElapsed.textContent = 'ELAPSED ' + s.elapsed;

    var clickedManually = await new Promise(function (resolve) {
      var settled = false;
      approveEarlyResolver = function () {
        if (settled) return;
        settled = true;
        resolve(true);
      };
      wait(1750, rid).then(function (ok) {
        if (settled) return;
        settled = true;
        resolve(ok ? false : null);
      });
    });
    approveEarlyResolver = null;
    if (clickedManually === null || rid !== runId) return;

    /* Animate synthetic cursor tap if visitor didn't click first */
    if (!clickedManually && window.gsap) {
      gsap.to(syntheticCursor, { opacity: 1, x: -6, y: -14, duration: 0.45, ease: 'power2.out' });
      if (!(await wait(480, rid))) return;
      approveBtn.classList.add('is-pressed');
      gsap.fromTo(tapRipple, { opacity: 0.7, scale: 0.2 }, { opacity: 0, scale: 6, duration: 0.45, ease: 'power2.out' });
      if (!(await wait(240, rid))) return;
      approveBtn.classList.remove('is-pressed');
      gsap.to(syntheticCursor, { opacity: 0, duration: 0.25 });
      if (!(await wait(160, rid))) return;
    } else {
      approveBtn.classList.add('is-pressed');
      if (!(await wait(180, rid))) return;
      approveBtn.classList.remove('is-pressed');
    }

    /* --------------------------------------------------------------------
       STAGE 06 · VERIFIED HANDOFF & UBER COURIER DISPATCH
       -------------------------------------------------------------------- */
    setStep(5);
    setDeck('dispatch');
    if (window.gsap) {
      gsap.fromTo(deckDispatch, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });
    }
    setStatus(true, 'Dispatching Uber Courier & arming photo/PIN escrow release...', 'DISPATCHING');

    var dSteps = Array.prototype.slice.call(dispatchSteps.children);
    for (var di = 0; di < dSteps.length; di++) {
      dSteps[di].classList.add('is-active');
      if (di === 0) {
        dispatchEta.textContent = 'Courier en route';
        routeDot.style.opacity = '1';
      }
      if (di === 2) {
        dispatchEta.textContent = 'Funds released';
      }
      if (di === 3) {
        dispatchEta.textContent = s.dispatch.etaLive;
        if (window.gsap) {
          gsap.to(routePath, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' });
          gsap.to(routeDot, { left: '94%', top: '46%', duration: 1.4, ease: 'power2.inOut' });
        } else {
          routePath.style.strokeDashoffset = '0';
          routeDot.style.left = '94%';
        }
      }
      if (!(await wait(680, rid))) return;
      dSteps[di].classList.remove('is-active');
      dSteps[di].classList.add('is-done');
      dSteps[di].querySelector('.d-step-icon').textContent = '✓';
    }

    setStep(6);
    execMeta.textContent = 'En route';
    setStatus(false, s.dispatch.steps[s.dispatch.steps.length - 1], s.finalOutcome);

    /* Hold completed frame cleanly before looping to next preset */
    if (!(await wait(3400, rid))) return;
    runScenario((idx + 1) % scenarios.length);
  }

  /* Interactions: preset pills & manual 1-tap approval */
  presetButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var idx = Number(btn.getAttribute('data-preset')) || 0;
      if (isPaused) setPaused(false);
      runScenario(idx);
    });
  });

  approveBtn.addEventListener('click', function () {
    if (approveEarlyResolver) approveEarlyResolver();
  });

  window.addEventListener('resize', function () {
    threadList.scrollTop = threadList.scrollHeight;
  });

  /* Kick off immediately */
  window.addEventListener('load', function () {
    runScenario(0);
  });
})();
