/* ==========================================================================
   SNIPE — 3 End-to-End Agentic Scenarios (Utah / Park City Grounded)
   Every price, fee, spread, and logistics quote reconciles to the dollar.
   ========================================================================== */

window.SNIPE_SCENARIOS = [
  {
    id: 'personal-buy',
    modeLabel: 'TARGET HUNT',
    modeClass: '',
    query: 'Find a La Marzocco Linea Micra within 50 mi of Park City — max $2,400 all-in.',
    guardrailSub: 'Budget cap $2,400 all-in · Pauses for 1-tap approval before Venmo + Uber Courier',
    execTitle: 'SELLER NEGOTIATION · KSL',
    planChips: [
      { k: 'QUERIES', v: '"linea micra" · "la marzoco" · "rotary espresso"' },
      { k: 'ZONES', v: 'PC 0% · SLC -8% · Far -18%' },
      { k: 'GROUND', v: 'eBay 30d solds + serial OCR' }
    ],
    sources: [
      { id: 'ksl', name: 'KSL Classifieds', tag: 'SLC + PC', scanned: 184, hit: '1 match · $2,450' },
      { id: 'fb', name: 'FB Marketplace', tag: '60 mi', scanned: 146, hit: '2 dupes filtered' },
      { id: 'cl', name: 'Craigslist SLC', tag: 'for sale', scanned: 68, hit: '0 under cap' },
      { id: 'cws', name: 'CWS Auctions', tag: 'Utah lots', scanned: 14, hit: 'No active lots' }
    ],
    totalIndexed: '412 indexed',
    totalRejected: '409 filtered',
    candidates: [
      {
        venue: 'FB MARKETPLACE · LEHI · 48 MI',
        title: 'La Marzocco Linea Micra Brand New Sealed',
        meta: 'Stock photo match · New 2026 profile',
        price: '$1,850',
        badge: 'SCAM DROP',
        status: 'rejected'
      },
      {
        venue: 'KSL CLASSIFIEDS · DRAPER · 34 MI',
        title: 'La Marzocco Linea Mini Commercial Red',
        meta: 'Exceeds $2,400 all-in cap',
        price: '$4,300',
        badge: 'OVER CAP',
        status: 'rejected'
      },
      {
        venue: 'KSL CLASSIFIEDS · SUGAR HOUSE · 28 MI',
        title: 'La Marzocco home espresso — moving sale',
        meta: 'Posted 11m ago · Local seller Mark H.',
        price: '$2,450',
        badge: 'TARGET LOCK',
        status: 'winner'
      }
    ],
    vision: {
      hudTl: 'KSL IMG 3/5 · 4032×3024',
      hudBrOk: '0 SCAM MATCHES · AUTHENTIC',
      artSvg: `
        <svg viewBox="0 0 280 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="46" y="18" width="188" height="104" rx="10" fill="#1b201e" stroke="#44524b" stroke-width="1.6"/>
          <rect x="56" y="26" width="168" height="32" rx="4" fill="#232a27" stroke="#36423c" stroke-width="1.2"/>
          <rect x="64" y="34" width="38" height="16" rx="2.5" fill="#121614" stroke="#53685d" stroke-width="1"/>
          <circle cx="140" cy="42" r="9" fill="#131816" stroke="#82b89e" stroke-width="1.3"/>
          <path d="M140 36v6l4 2" stroke="#82b89e" stroke-width="1.2" stroke-linecap="round"/>
          <rect x="180" y="36" width="32" height="11" rx="2" fill="#2a3530" stroke="#53685d" stroke-width="1"/>
          <rect x="92" y="58" width="96" height="38" fill="#131615" stroke="#2d3632" stroke-width="1.1"/>
          <rect x="122" y="62" width="36" height="18" rx="3" fill="#2b332f" stroke="#64786e" stroke-width="1.2"/>
          <path d="M140 80v9M133 89h14" stroke="#82b89e" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M76 64v22l-8 8" stroke="#82b89e" stroke-width="2" stroke-linecap="round"/>
          <path d="M204 64v22l8 8" stroke="#64786e" stroke-width="1.8" stroke-linecap="round"/>
          <rect x="54" y="96" width="172" height="20" rx="3" fill="#27302c" stroke="#5a6e64" stroke-width="1.2"/>
          <line x1="68" y1="103" x2="212" y2="103" stroke="#45554d" stroke-width="1.2" stroke-dasharray="4 4"/>
          <line x1="68" y1="109" x2="212" y2="109" stroke="#45554d" stroke-width="1.2" stroke-dasharray="4 4"/>
        </svg>
      `,
      boxes: [
        { left: '41%', top: '42%', width: '18%', height: '24%', label: 'MICRA GROUP' },
        { left: '22%', top: '23%', width: '17%', height: '16%', label: '312 SHOTS', tagPos: 'bottom' },
        { left: '21%', top: '66%', width: '58%', height: '17%', label: 'ROTARY + SS TRAY' }
      ],
      findings: [
        { id: '01', html: '<strong>Linea Micra Gen 2</strong> confirmed via grouphead &amp; rotary gauge' },
        { id: '02', html: '<strong>312 shots</strong> logged · steam wand &amp; drip tray clean' },
        { id: '03', html: 'Reverse image check: <strong>0 stock/repost hits</strong>' }
      ]
    },
    grounding: {
      median: '$3,320 median',
      askPct: 58,
      dealInitialPct: 44,
      dealFinalPct: 48,
      compPct: 86,
      rangeLeft: 76,
      rangeWidth: 18,
      askLabel: 'Ask $2,450',
      dealInitialLabel: 'Offer $2,150',
      dealFinalLabel: 'Locked $2,200',
      compLabel: 'Comps $3,320',
      comps: [
        { title: 'La Marzocco Linea Micra Stainless (eBay)', date: '4d ago', price: '$3,350' },
        { title: 'Linea Micra White Home Espresso (eBay)', date: '9d ago', price: '$3,190' },
        { title: 'La Marzocco Micra w/ Bottomless PF (eBay)', date: '14d ago', price: '$3,420' }
      ],
      initialAllIn: '$2,488',
      finalAllIn: '$2,238',
      spreadLabel: 'UNDER EBAY COMPS',
      initialSpread: '$832',
      finalSpread: '$1,082'
    },
    threadType: 'chat',
    messages: [
      {
        who: 'agent',
        sender: 'SNIPE · KSL MSG',
        time: '2:14 PM',
        text: 'Hey Mark — interested in the Linea Micra in Sugar House. Mind snapping the serial plate under the tray and confirming it heats cleanly?'
      },
      {
        who: 'seller',
        sender: 'MARK H. · SELLER',
        time: '2:16 PM',
        text: 'Sure thing — bought 9 months ago, zero issues, moving to Denver Friday. Here is the plate.',
        proof: 'Serial LM-240918 verified ✓'
      },
      {
        who: 'agent',
        sender: 'SNIPE · KSL MSG',
        time: '2:17 PM',
        text: 'Super clean, thanks. I can do $2,150 instant Venmo today and send a courier to your door so you skip packing.'
      },
      {
        who: 'seller',
        sender: 'MARK H. · SELLER',
        time: '2:18 PM',
        text: 'Lowest I would go is $2,250 — had two other people ask today.'
      },
      {
        who: 'agent',
        sender: 'SNIPE · KSL MSG',
        time: '2:19 PM',
        text: 'Meet at $2,200? Funds hit instantly at pickup and my courier is 18 min out.'
      },
      {
        who: 'seller',
        sender: 'MARK H. · SELLER',
        time: '2:20 PM',
        text: 'Deal at $2,200. Ready whenever they get here.'
      }
    ],
    checkpoint: {
      saving: '$1,082 under comps',
      summary: 'Linea Micra locked with Mark H. in Sugar House',
      breakdown: '$2,200 Venmo + $38 Uber Courier = $2,238 all-in (cap $2,400)',
      buttonText: 'Approve & Dispatch · $2,238'
    },
    dispatch: {
      badge: 'UBER COURIER · SUGAR HOUSE → PC',
      origin: 'Sugar House',
      etaLive: 'ETA 31 min',
      steps: [
        'Uber Courier assigned · Marcus T. (4.98★) · 6 min to pickup',
        'Pickup photo verified · 99.4% match · Serial LM-240918',
        'PIN 8492 confirmed · Instant Venmo $2,200.00 released',
        'En route via I-80 E → Park City · ETA 31 min'
      ]
    },
    elapsed: '06m 12s',
    finalOutcome: 'SAVED $1,082'
  },

  /* ========================================================================
     PRESET 2 · ALPHA RADAR (PROACTIVE FLIP — ZERO USER QUERY)
     ======================================================================== */
  {
    id: 'alpha-radar',
    modeLabel: 'ALPHA RADAR · ALWAYS-ON',
    modeClass: 'is-radar',
    query: 'Proactive hit: mislabeled "Sony camera + zoom lens" in Sandy, UT (4m ago).',
    guardrailSub: 'Min flip spread +$600 net · Pauses for 1-tap approval before Zelle + Uber Courier',
    execTitle: 'SELLER NEGOTIATION · FB',
    planChips: [
      { k: 'TRIGGER', v: 'Underpriced title mismatch' },
      { k: 'OCR', v: 'Body badge + lens barrel II' },
      { k: 'MATH', v: 'eBay net (-13% fees) − courier' }
    ],
    sources: [
      { id: 'fb', name: 'FB Marketplace', tag: 'Always-on', scanned: 218, hit: 'ALPHA HIT · $2,650' },
      { id: 'ksl', name: 'KSL Classifieds', tag: 'Comps', scanned: 112, hit: '0 duplicates' },
      { id: 'cl', name: 'Craigslist SLC', tag: 'Comps', scanned: 42, hit: 'Clean history' },
      { id: 'ebay', name: 'eBay Sold Index', tag: 'Live API', scanned: 34, hit: '$3,298 net value' }
    ],
    totalIndexed: '406 indexed',
    totalRejected: '405 noise',
    candidates: [
      {
        venue: 'KSL CLASSIFIEDS · OREM · 42 MI',
        title: 'Sony A7 III Body Only + Kit 28-70',
        meta: 'Fairly priced · +$65 spread (below floor)',
        price: '$1,180',
        badge: 'LOW ALPHA',
        status: 'rejected'
      },
      {
        venue: 'FB MARKETPLACE · MIDVALE · 31 MI',
        title: 'Sony 24-70mm GM Mark I (Scratched)',
        meta: 'Vision flagged front element scuff',
        price: '$1,050',
        badge: 'WEAR RISK',
        status: 'rejected'
      },
      {
        venue: 'FB MARKETPLACE · SANDY · 33 MI',
        title: 'Sony camera + zoom lens barely used',
        meta: '4m ago · Seller Jenna K. (2016 · 4.9★)',
        price: '$2,650',
        badge: '+$780 ALPHA',
        status: 'winner'
      }
    ],
    vision: {
      hudTl: 'FB IMG 2/4 · CROP 2.4×',
      hudBrOk: 'GM II UNLISTED UPGRADE DETECTED',
      artSvg: `
        <svg viewBox="0 0 280 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="44" y="34" width="114" height="78" rx="10" fill="#1b201e" stroke="#47564f" stroke-width="1.6"/>
          <path d="M72 34L84 20H120L132 34" fill="#212724" stroke="#47564f" stroke-width="1.5"/>
          <rect x="52" y="42" width="22" height="62" rx="5" fill="#252c29" stroke="#39443e" stroke-width="1.1"/>
          <circle cx="106" cy="74" r="28" fill="#121614" stroke="#64786e" stroke-width="1.5"/>
          <circle cx="106" cy="74" r="19" fill="#19231f" stroke="#82b89e" stroke-width="1.3"/>
          <circle cx="106" cy="74" r="8" fill="#0f1110" stroke="#34d399" stroke-width="1.2"/>
          <text x="135" y="51" fill="#f87171" font-family="monospace" font-size="11" font-weight="700">α7RV</text>
          <rect x="158" y="44" width="76" height="58" rx="6" fill="#1d2320" stroke="#53685d" stroke-width="1.5"/>
          <line x1="178" y1="45" x2="178" y2="101" stroke="#39463f" stroke-width="1.3"/>
          <line x1="208" y1="45" x2="208" y2="101" stroke="#39463f" stroke-width="1.3"/>
          <rect x="184" y="56" width="16" height="10" rx="2" fill="#f59e0b" opacity="0.9"/>
          <text x="187" y="64" fill="#0f1110" font-family="monospace" font-size="8" font-weight="700">GM</text>
          <text x="213" y="77" fill="#82b89e" font-family="monospace" font-size="9" font-weight="700">II</text>
          <rect x="234" y="40" width="10" height="66" rx="3" fill="#27302c" stroke="#64786e" stroke-width="1.2"/>
        </svg>
      `,
      boxes: [
        { left: '46%', top: '26%', width: '16%', height: '16%', label: 'α7R V 61MP' },
        { left: '63%', top: '34%', width: '21%', height: '32%', label: '24-70 GM II' },
        { left: '30%', top: '37%', width: '16%', height: '32%', label: 'CLEAN GLASS' }
      ],
      findings: [
        { id: '01', html: 'Body badge OCR: <strong>Sony α7R V</strong> (seller listed "Sony camera")' },
        { id: '02', html: 'Aperture ring + II mark: <strong>FE 24-70mm f/2.8 GM II</strong>' },
        { id: '03', html: 'Glass clean · <strong>1,740 shutter clicks</strong> verified via EXIF' }
      ]
    },
    grounding: {
      median: '$3,298 net eBay',
      askPct: 60,
      dealInitialPct: 48,
      dealFinalPct: 52,
      compPct: 86,
      rangeLeft: 75,
      rangeWidth: 19,
      askLabel: 'Ask $2,650',
      dealInitialLabel: 'Offer $2,400',
      dealFinalLabel: 'Locked $2,480',
      compLabel: 'Net $3,298',
      comps: [
        { title: 'Sony α7R V Body <3k Shutter (eBay Sold)', date: '2d ago', price: '$2,420' },
        { title: 'Sony FE 24-70mm f/2.8 GM II (eBay Sold)', date: '5d ago', price: '$1,370' },
        { title: 'Combined Gross $3,790 → Net (-13% fees)', date: 'Model', price: '$3,298' }
      ],
      initialAllIn: '$2,688',
      finalAllIn: '$2,518',
      spreadLabel: 'NET FLIP PROFIT',
      initialSpread: '+$610',
      finalSpread: '+$780'
    },
    threadType: 'chat',
    messages: [
      {
        who: 'agent',
        sender: 'SNIPE · FB MSG',
        time: '11:04 AM',
        text: 'Hi Jenna — is your Sony kit still available? Could you send a quick close-up of the lens barrel and bottom serial?'
      },
      {
        who: 'seller',
        sender: 'JENNA K. · SELLER',
        time: '11:07 AM',
        text: 'Yes! Bought it for one Italy trip, under 1,800 photos taken. Here are both shots.',
        proof: 'α7RV + GM II serials verified ✓'
      },
      {
        who: 'agent',
        sender: 'SNIPE · FB MSG',
        time: '11:08 AM',
        text: 'Looks spotless. I can pay $2,400 via instant Zelle today and send an Uber Courier to pick up at your door.'
      },
      {
        who: 'seller',
        sender: 'JENNA K. · SELLER',
        time: '11:10 AM',
        text: 'Could you come up to $2,480? Paid way more than that last fall.'
      },
      {
        who: 'agent',
        sender: 'SNIPE · FB MSG',
        time: '11:11 AM',
        text: 'Done at $2,480. I will hold the courier until you confirm a pickup window.'
      },
      {
        who: 'seller',
        sender: 'JENNA K. · SELLER',
        time: '11:12 AM',
        text: 'Works for me — I am home until 4 PM.'
      }
    ],
    checkpoint: {
      saving: '+$780 net flip',
      summary: 'Alpha hit locked · α7R V + 24-70 GM II in Sandy',
      breakdown: '$2,480 Zelle + $38 Courier = $2,518 all-in vs $3,298 net eBay',
      buttonText: 'Approve & Dispatch · $2,518'
    },
    dispatch: {
      badge: 'UBER COURIER · SANDY → PC',
      origin: 'Sandy, UT',
      etaLive: 'ETA 34 min',
      steps: [
        'Uber Courier assigned · Elena R. (4.99★) · 4 min to Sandy',
        'Pickup photo verified · GM II lens ring & serials 99.1% match',
        'PIN 3914 confirmed · Zelle $2,480.00 released · eBay draft queued',
        'En route via I-215 → I-80 E → Park City · ETA 34 min'
      ]
    },
    elapsed: '08m 04s',
    finalOutcome: 'NET +$780 (+31%)'
  },

  /* ========================================================================
     PRESET 3 · AUCTION SNIPE (CWS AUCTIONS SURPLUS LOT)
     ======================================================================== */
  {
    id: 'auction-snipe',
    modeLabel: 'AUCTION SNIPE · CWS',
    modeClass: 'is-auction',
    query: 'Watch CWS Auctions & GovDeals within 60 mi — pro gear ≥35% under eBay.',
    guardrailSub: 'Hard hammer cap $2,740 (15% BP + 7.25% tax + $55 haul baked in)',
    execTitle: 'CWS DESK & LIVE BID TAPE',
    planChips: [
      { k: 'VENUES', v: 'CWS Auctions · GovDeals · Estate' },
      { k: 'FEES', v: '15% BP + 7.25% tax + $55 XL' },
      { k: 'SNIPE', v: 'Auto-bid at T-00:00:02' }
    ],
    sources: [
      { id: 'cws', name: 'CWS Auctions', tag: 'SLC Depot', scanned: 94, hit: 'LOT #4182 · $2,100' },
      { id: 'gov', name: 'GovDeals UT', tag: 'Surplus', scanned: 62, hit: '0 ≥35% spread' },
      { id: 'est', name: 'Local Estates', tag: 'Wasatch', scanned: 36, hit: '1 audio lot queued' },
      { id: 'ebay', name: 'eBay Sold Index', tag: 'Comps', scanned: 41, hit: '$4,480 median' }
    ],
    totalIndexed: '233 lots',
    totalRejected: '232 skipped',
    candidates: [
      {
        venue: 'GOVDEALS · OGDEN · 51 MI',
        title: 'Lot #209 · Pallet of 12 Dell OptiPlex 7080',
        meta: 'No drives / bulk freight kills margin',
        price: '$1,420',
        badge: 'LOW MARGIN',
        status: 'rejected'
      },
      {
        venue: 'CWS AUCTIONS · SLC DEPOT · 30 MI',
        title: 'Lot #4109 · iMac 27" 2019 (Cracked Glass)',
        meta: 'Vision detected corner display fracture',
        price: '$410',
        badge: 'DAMAGE',
        status: 'rejected'
      },
      {
        venue: 'CWS AUCTIONS · SLC DEPOT · 30 MI',
        title: 'Lot #4182 · Desktop Workstation + Monitor',
        meta: 'Closing in 00:00:09 · 6x TB4 = M2 Ultra',
        price: '$2,100',
        badge: 'SNIPE ARMED',
        status: 'winner'
      }
    ],
    vision: {
      hudTl: 'CWS LOT #4182 · REAR PORT CROP',
      hudBrOk: 'M2 ULTRA 128GB CONFIRMED VIA PORTS',
      artSvg: `
        <svg viewBox="0 0 280 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="34" y="20" width="128" height="82" rx="6" fill="#171b19" stroke="#53685d" stroke-width="1.6"/>
          <rect x="42" y="28" width="112" height="66" rx="3" fill="#101312" stroke="#2d3832" stroke-width="1"/>
          <path d="M84 102L78 118H118L112 102" fill="#242b28" stroke="#47564f" stroke-width="1.3"/>
          <rect x="176" y="54" width="72" height="58" rx="9" fill="#212724" stroke="#64786e" stroke-width="1.6"/>
          <line x1="184" y1="68" x2="240" y2="68" stroke="#39463f" stroke-width="1" stroke-dasharray="2 3"/>
          <line x1="184" y1="74" x2="240" y2="74" stroke="#39463f" stroke-width="1" stroke-dasharray="2 3"/>
          <rect x="184" y="88" width="14" height="5" rx="2" fill="#34d399"/>
          <rect x="202" y="88" width="14" height="5" rx="2" fill="#34d399"/>
          <rect x="220" y="88" width="18" height="5" rx="2" fill="#82b89e"/>
          <text x="64" y="64" fill="#82b89e" font-family="monospace" font-size="10" font-weight="600">5K STUDIO</text>
          <text x="185" y="105" fill="#82b89e" font-family="monospace" font-size="8.5" font-weight="600">M2 ULTRA</text>
        </svg>
      `,
      boxes: [
        { left: '61%', top: '38%', width: '28%', height: '42%', label: 'M2 ULTRA 128GB' },
        { left: '64%', top: '61%', width: '21%', height: '10%', label: '6× TB4 ARRAY' },
        { left: '12%', top: '18%', width: '46%', height: '56%', label: '5K NANO DISPLAY', tagPos: 'bottom' }
      ],
      findings: [
        { id: '01', html: 'Port array confirms <strong>Mac Studio M2 Ultra</strong> (24c / 128GB / 2TB)' },
        { id: '02', html: 'Paired <strong>27" 5K Studio Display</strong> · Nano-texture intact' },
        { id: '03', html: 'CWS depot confirmed <strong>Activation Lock OFF</strong>' }
      ]
    },
    grounding: {
      median: '$4,480 median',
      askPct: 48,
      dealInitialPct: 58,
      dealFinalPct: 60,
      compPct: 88,
      rangeLeft: 78,
      rangeWidth: 16,
      askLabel: 'Bid $2,100',
      dealInitialLabel: 'Cap $2,740',
      dealFinalLabel: 'Won $2,610',
      compLabel: 'Comps $4,480',
      comps: [
        { title: 'Mac Studio M2 Ultra 128GB / 2TB (eBay)', date: '3d ago', price: '$3,420' },
        { title: 'Apple Studio Display 5K Nano (eBay)', date: '6d ago', price: '$1,060' },
        { title: 'Fees: 15% BP + 7.25% Tax + $55 XL Haul', date: 'CWS', price: '+$664' }
      ],
      initialAllIn: '$2,690',
      finalAllIn: '$3,274',
      spreadLabel: 'BELOW MARKET',
      initialSpread: '$1,790',
      finalSpread: '$1,206'
    },
    threadType: 'auction',
    messages: [
      {
        who: 'agent',
        sender: 'SNIPE · CWS DEPOT Q&A',
        time: '1:52 PM',
        text: 'Confirming Lot #4182 powers to Setup Assistant with Activation Lock OFF and allows third-party courier pickup with gate pass?'
      },
      {
        who: 'seller',
        sender: 'CWS CLERK · SLC DOCK 4',
        time: '1:55 PM',
        text: 'Confirmed Activation Lock OFF, power cords included. Courier pickup 9a–3p with signed digital release.',
        proof: 'Activation Lock OFF verified ✓'
      }
    ],
    bids: [
      { clock: '00:00:07', who: 'Bidder #409 · Proxy increment', amt: '$2,450', style: '' },
      { clock: '00:00:04', who: 'Bidder #118 · Manual raise', amt: '$2,550', style: '' },
      { clock: '00:00:02', who: 'SNIPE AUTO-BID (under $2,740 cap)', amt: '$2,610', style: 'is-snipe' },
      { clock: '00:00:00', who: 'LOT #4182 WON · $3,274 ALL-IN', amt: '$1,206 OFF', style: 'is-won' }
    ],
    checkpoint: {
      saving: '$1,206 below market',
      summary: 'Won CWS Lot #4182 · Mac Studio M2 Ultra + 5K Display',
      breakdown: '$2,610 hammer + $609 BP/tax + $55 Courier XL = $3,274 all-in',
      buttonText: 'Pay CWS Invoice & Dispatch XL · $3,274'
    },
    dispatch: {
      badge: 'UBER COURIER XL · SLC DEPOT → PC',
      origin: 'SLC Depot',
      etaLive: 'ETA 37 min',
      steps: [
        'CWS invoice #4182 settled · Digital gate pass sent to courier',
        'Uber Courier XL · Devon K. checked in at SLC Dock 4',
        'Dock photo verified · Mac Studio + Display serials matched · PIN 7041',
        'En route via I-80 E → Park City · ETA 37 min'
      ]
    },
    elapsed: '04m 45s',
    finalOutcome: 'WON · $1,206 OFF'
  }
];
