/* ==========================================================================
   SNIPE — Parker's Real Interests, Raw Firehose & 6 Signature Curio Finds
   ========================================================================== */

window.SNIPE_FIREHOSE = [
  { text: 'KSL · 2016 Honda Accord floor mats · $35', hit: false },
  { text: 'FB · Box of old ham radio / electronics · $180', hit: true, curioId: 'sdr' },
  { text: 'CL · Oak dining table 6 chairs · $240', hit: false },
  { text: 'GovDeals · Utah County Haas Mini Mill CNC · $4,200', hit: true, curioId: 'cnc' },
  { text: 'KSL · Kids soccer cleats size 4 · $15', hit: false },
  { text: 'FB · Audi A4 Thule AeroBlade + roof box · $210', hit: true, curioId: 'audi' },
  { text: 'FB · Patio chairs set of 4 · $90', hit: false },
  { text: 'KSL · Moment Deathwish 112 w/ Pivot 15 · $420', hit: true, curioId: 'skis' },
  { text: 'CL · Used fridge works great · $150', hit: false },
  { text: 'KSL · Mac Studio M2 Max 64GB / 1TB · $1,450', hit: true, curioId: 'mac' },
  { text: 'CWS · 2011 Ford Econoline van lot · $3,900', hit: false },
  { text: 'CWS · Lot #412 · 2022 Ski-Doo Summit 850 · $6,400', hit: true, curioId: 'sled' },
  { text: 'FB · IKEA Kallax shelf white · $45', hit: false }
];

window.SNIPE_CURIOS = [
  {
    id: 'sdr',
    tagKey: 'sdr',
    catLabel: 'SDR · TX/RX',
    catClass: '',
    alpha: '84% off eBay',
    title: 'Ettus USRP B210 + RF Antenna Lot',
    note: 'Buried in "box of old ham radio stuff" — photo OCR spotted a real USRP B210 board + SMA amps.',
    price: '$180',
    compPrice: '$1,150',
    venue: 'KSL · Midvale · 29 mi',
    origin: 'Midvale',
    refVal: '$1,150',
    dealLabel: 'All-In + Courier',
    dealVal: '$194',
    dealPct: '17%',
    why: 'Seller posted a blurry garage photo titled "Box of old ham radio stuff." SNIPE opened the link, spotted the Ettus Research USRP B210 (70 MHz–6 GHz TX/RX), and checked 30-day eBay solds ($1,150 avg).',
    chatTitle: 'MESSAGES SENT · KSL',
    messages: [
      { who: 'out', text: 'Hey Greg — saw the box of radio gear in Midvale. Mind snapping a quick close-up of the green circuit board with the gold SMA jacks?' },
      { who: 'in', text: 'Sure thing, here it is. Was my brother-in-law’s RF project box, looks clean.', proof: '✓ Ettus USRP B210 Rev 6 confirmed' },
      { who: 'out', text: 'Awesome — I can send $160 instant Venmo today and have an Uber Courier pick up the box at your porch.' },
      { who: 'in', text: 'Works for me! I’ll leave it ready inside the front door.' }
    ],
    approveLine: '$160 negotiated + $34 Uber Courier = $194 all-in',
    goBtn: 'Go get it · $194',
    eta: 'ETA 29 min',
    steps: [
      'Uber Courier assigned · Marcus T. (4.98★)',
      'Porch photo verified USRP board + antennas · $160 Venmo sent',
      'En route via I-215 → I-80 E to Park City · ETA 29 min'
    ],
    outcomeText: 'Acquired · Ettus USRP B210 + RF Lot ($194 all-in)',
    outcomeSave: 'Saved $956',
    artSvg: `<svg viewBox="0 0 80 80" width="60" height="60" fill="none"><rect x="12" y="20" width="56" height="40" rx="6" fill="#e8f1ec" stroke="#19382c" stroke-width="1.8"/><rect x="24" y="30" width="20" height="20" rx="3" fill="#19382c"/><circle cx="56" cy="30" r="3" fill="#d99326"/><circle cx="56" cy="40" r="3" fill="#d99326"/><circle cx="56" cy="50" r="3" fill="#d99326"/><path d="M16 14l10 6M40 12v8M64 14l-10 6" stroke="#19382c" stroke-width="1.6" stroke-linecap="round"/></svg>`
  },
  {
    id: 'cnc',
    tagKey: 'wildcard',
    catLabel: 'WILDCARD ALPHA',
    catClass: 'is-wild',
    alpha: 'GovDeals · 70% off',
    title: 'Haas Mini Mill CNC (2018)',
    note: 'School district surplus in Utah County. Low spindle hours, massive flip or shop centerpiece.',
    price: '$4,200',
    compPrice: '$14,500',
    venue: 'GovDeals · Provo · 46 mi',
    origin: 'Provo Depot',
    refVal: '$14,500',
    dealLabel: 'Max Bid + Rigging',
    dealVal: '$5,450',
    dealPct: '38%',
    why: 'High-alpha wildcard spotted on GovDeals Utah County: 2018 Haas Mini Mill with only 410 spindle hours. Even with 10% buyer fee and local forklift transport, it sits ~$9,000 below Machinio comps.',
    chatTitle: 'GOVDEALS CLERK & SNIPE BID',
    messages: [
      { who: 'out', text: 'Confirming Lot #882 Haas Mini Mill powers on under 208V 3-phase and has forklift loading at the Provo shop bay?' },
      { who: 'in', text: 'Confirmed powers up cleanly, 410 spindle hours on controller, district forklift loads onto flatbed.', proof: '✓ 410 spindle hrs verified' },
      { who: 'out', text: 'Armed last-second proxy snipe up to $4,900 hammer ($5,450 all-in with fee + haul).' },
      { who: 'in', text: 'Lot #882 closed — SNIPE won at $4,650 hammer.' }
    ],
    approveLine: '$4,650 hammer + $465 fee + $335 flatbed = $5,450 all-in',
    goBtn: 'Pay invoice & book haul · $5,450',
    eta: 'Pickup Thu 9 AM',
    steps: [
      'GovDeals invoice settled · bill of sale issued',
      'Local flatbed & rigging scheduled with Provo shop bay',
      'Confirmed delivery slot to Park City · Est. +$9,050 equity'
    ],
    outcomeText: 'Won · 2018 Haas Mini Mill CNC ($5,450 all-in)',
    outcomeSave: '$9,050 below market',
    artSvg: `<svg viewBox="0 0 80 80" width="60" height="60" fill="none"><rect x="14" y="14" width="52" height="52" rx="7" fill="#f2f2ee" stroke="#19382c" stroke-width="1.8"/><rect x="22" y="22" width="26" height="24" rx="3" fill="#ffffff" stroke="#8a5a00" stroke-width="1.5"/><path d="M35 24v12M31 36h8" stroke="#19382c" stroke-width="1.8" stroke-linecap="round"/><rect x="52" y="24" width="8" height="16" rx="2" fill="#19382c"/><line x1="22" y1="54" x2="58" y2="54" stroke="#19382c" stroke-width="1.6"/></svg>`
  },
  {
    id: 'audi',
    tagKey: 'audi',
    catLabel: 'AUDI A4',
    catClass: '',
    alpha: 'Fits your A4',
    title: 'Thule AeroBlade + Low-Profile Roof Box',
    note: 'Matches Audi A4 B8/B9 flush rails. Seller traded in their Avant this morning in Draper.',
    price: '$210',
    compPrice: '$780',
    venue: 'FB Marketplace · Draper · 31 mi',
    origin: 'Draper',
    refVal: '$780',
    dealLabel: 'All-In + Courier XL',
    dealVal: '$232',
    dealPct: '30%',
    why: 'Matched your Audi A4 profile automatically. Seller traded in their car and dumped the complete Thule kit + ski box for $210 — exact fit for your rails with both keys included.',
    chatTitle: 'MESSAGES SENT · FB MARKETPLACE',
    messages: [
      { who: 'out', text: 'Hi Chris — saw the Thule box & bars from your A4. Both lock keys and flush-rail feet included?' },
      { who: 'in', text: 'Yep, both keys and the full Audi fit kit. Zero cracks, just clearing the garage.', proof: '✓ A4 flush-rail fit kit verified' },
      { who: 'out', text: 'I can send $190 Venmo today and have an Uber Courier XL grab it from your driveway.' },
      { who: 'in', text: 'Deal at $190. Ready any time after 2.' }
    ],
    approveLine: '$190 negotiated + $42 Uber Courier XL = $232 all-in',
    goBtn: 'Go get it · $232',
    eta: 'ETA 34 min',
    steps: [
      'Uber Courier XL assigned · Devon K. (SUV)',
      'Pickup photo verified box + keys · $190 Venmo released',
      'En route up I-80 E to Park City · ETA 34 min'
    ],
    outcomeText: 'Acquired · Audi A4 Thule Roof Kit ($232 all-in)',
    outcomeSave: 'Saved $548',
    artSvg: `<svg viewBox="0 0 80 80" width="60" height="60" fill="none"><path d="M16 44c12-10 38-10 48 0l2 7H14l2-7z" fill="#e8f1ec" stroke="#19382c" stroke-width="1.8"/><path d="M22 35c10-6 26-6 36 0" stroke="#19382c" stroke-width="2.2" stroke-linecap="round"/><line x1="26" y1="35" x2="26" y2="41" stroke="#19382c" stroke-width="1.8"/><line x1="54" y1="35" x2="54" y2="41" stroke="#19382c" stroke-width="1.8"/><circle cx="25" cy="54" r="5" fill="#19382c"/><circle cx="55" cy="54" r="5" fill="#19382c"/></svg>`
  },
  {
    id: 'skis',
    tagKey: 'ski',
    catLabel: 'MOMENT SKIS',
    catClass: '',
    alpha: '6 mi away',
    title: 'Moment Deathwish 112 (184) + Pivot 15',
    note: 'Mounted once for 305mm BSL, bases untouched. Right down the road in Kimball Junction.',
    price: '$420',
    compPrice: '$890',
    venue: 'KSL · Kimball Jct · 6 mi',
    origin: 'Kimball Jct',
    refVal: '$890',
    dealLabel: 'All-In + Local Drop',
    dealVal: '$396',
    dealPct: '44%',
    why: 'Direct match to your ski list: Moment Deathwish 112s with Look Pivot 15s (worth $300+ alone) posted 6 miles away in Kimball Junction for $420.',
    chatTitle: 'MESSAGES SENT · KSL',
    messages: [
      { who: 'out', text: 'Hey Tyler — interested in the Deathwish 112s in Kimball. Any core shots on the bases, and what BSL are the Pivots mounted for?' },
      { who: 'in', text: 'Zero core shots, skied maybe 6 days. Mounted at recommended for a 305mm boot.', proof: '✓ Clean bases & edges verified' },
      { who: 'out', text: 'Can I send $380 Venmo and have a local courier grab them in 15 min?' },
      { who: 'in', text: 'Sure, $380 works. They’re on the porch rack.' }
    ],
    approveLine: '$380 negotiated + $16 local Uber Courier = $396 all-in',
    goBtn: 'Go get it · $396',
    eta: 'ETA 11 min',
    steps: [
      'Local courier assigned · 4 min to Kimball Junction',
      'Base & binding photo checked · $380 Venmo released',
      'Dropping at your Park City porch · ETA 11 min'
    ],
    outcomeText: 'Acquired · Moment Deathwish 112 + Pivot 15 ($396)',
    outcomeSave: 'Saved $494',
    artSvg: `<svg viewBox="0 0 80 80" width="60" height="60" fill="none"><rect x="27" y="11" width="9" height="58" rx="4.5" fill="#e8f1ec" stroke="#19382c" stroke-width="1.8"/><rect x="44" y="11" width="9" height="58" rx="4.5" fill="#e8f1ec" stroke="#19382c" stroke-width="1.8"/><rect x="26" y="34" width="11" height="12" rx="2" fill="#19382c"/><rect x="43" y="34" width="11" height="12" rx="2" fill="#19382c"/></svg>`
  },
  {
    id: 'mac',
    tagKey: 'homelab',
    catLabel: 'HOMELAB',
    catClass: '',
    alpha: '$690 under eBay',
    title: 'Apple Mac Studio M2 Max · 64GB / 1TB',
    note: 'Clean local compute node for local models & homelab stack. Posted 12m ago in Sugar House.',
    price: '$1,450',
    compPrice: '$2,140',
    venue: 'KSL · Sugar House · 26 mi',
    origin: 'Sugar House',
    refVal: '$2,140',
    dealLabel: 'All-In + Courier',
    dealVal: '$1,314',
    dealPct: '61%',
    why: 'Flagged for your homelab & local-AI compute cluster: 64GB M2 Max Mac Studio at $1,450 vs $2,140 30-day eBay sold average.',
    chatTitle: 'MESSAGES SENT · KSL',
    messages: [
      { who: 'out', text: 'Hey Devon — interested in the Mac Studio. Mind sending a quick photo of About This Mac showing 64GB and confirming Find My is off?' },
      { who: 'in', text: 'Sure thing — spotless, used on a desk for a year. Here it is.', proof: '✓ 64GB M2 Max & Find My OFF' },
      { who: 'out', text: 'I can pay $1,280 instant Venmo today and send an Uber Courier to your door.' },
      { who: 'in', text: 'Deal at $1,280. Ready whenever they arrive.' }
    ],
    approveLine: '$1,280 negotiated + $34 Uber Courier = $1,314 all-in',
    goBtn: 'Go get it · $1,314',
    eta: 'ETA 28 min',
    steps: [
      'Uber Courier assigned · Marcus T. (4.98★)',
      'Serial & casing photo matched · $1,280 Venmo released',
      'En route up I-80 E to Park City · ETA 28 min'
    ],
    outcomeText: 'Acquired · Mac Studio M2 Max 64GB ($1,314 all-in)',
    outcomeSave: 'Saved $826',
    artSvg: `<svg viewBox="0 0 80 80" width="60" height="60" fill="none"><rect x="14" y="22" width="52" height="36" rx="9" fill="#f2f2ee" stroke="#19382c" stroke-width="1.8"/><rect x="22" y="45" width="12" height="3.5" rx="1.7" fill="#19382c"/><rect x="38" y="45" width="7" height="3.5" rx="1.7" fill="#6f7571"/><circle cx="56" cy="46.5" r="2" fill="#10b981"/></svg>`
  },
  {
    id: 'sled',
    tagKey: 'moto',
    catLabel: 'CWS AUCTIONS',
    catClass: 'is-auc',
    alpha: '412 mi · CWS',
    title: '2022 Ski-Doo Summit 850 Expert 154"',
    note: 'Seized lot at SLC Depot. Odometer photo reads 412 miles, clean title, closes tonight at 6 PM.',
    price: '$6,400',
    compPrice: '$10,800',
    venue: 'CWS Auctions · SLC Depot',
    origin: 'SLC Depot',
    refVal: '$10,800',
    dealLabel: 'Winning Bid + Fees',
    dealVal: '$7,890',
    dealPct: '73%',
    why: 'CWS Auctions Lot #412 matched your moto/sled lens: 2022 Summit 850 Expert with only 412 miles on cluster photo, tracking $2,900+ below Wasatch winter market even after 15% buyer premium.',
    chatTitle: 'CWS LOT CHECK & AUTO-SNIPE',
    messages: [
      { who: 'out', text: 'Confirming Lot #412 starts cleanly, includes Utah title release, and allows trailer pickup tomorrow?' },
      { who: 'in', text: 'Starts first pull, 412 miles, clean CWS title release at SLC Dock 2.', proof: '✓ 412 mi & clean title verified' },
      { who: 'out', text: 'Armed T-2s sniper bid (hard ceiling $7,200 hammer / $8,280 all-in).' },
      { who: 'in', text: 'Lot #412 closed — SNIPE won at $6,800 hammer ($7,890 all-in).' }
    ],
    approveLine: '$6,800 hammer + $1,020 BP + $70 trailer haul = $7,890 all-in',
    goBtn: 'Pay CWS & dispatch trailer · $7,890',
    eta: 'ETA 41 min',
    steps: [
      'CWS invoice settled · digital gate pass sent to driver',
      'Trailer driver verified VIN & 412 mi cluster at Dock 2',
      'En route up I-80 E to Park City · ETA 41 min'
    ],
    outcomeText: 'Won · 2022 Ski-Doo Summit 850 ($7,890 all-in)',
    outcomeSave: 'Saved $2,910',
    artSvg: `<svg viewBox="0 0 80 80" width="60" height="60" fill="none"><path d="M16 52h34l12-12-14-10H32l-10 12-6 10z" fill="#eef5ff" stroke="#19382c" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 58h48c5 0 8-3 10-6" stroke="#19382c" stroke-width="2" stroke-linecap="round"/><path d="M46 28l6-6" stroke="#19382c" stroke-width="2" stroke-linecap="round"/></svg>`
  }
];
