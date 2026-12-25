const HOTSPOTS = {
  denim: {
    tag: "01 · Upper Material",
    title: "Washed Monogram Denim",
    desc: "Tactile woven indigo denim adds vintage streetwear wearability and tonal depth that out-photographs flat synthetic panels under daylight and flash.",
    hook: "Marketing Angle: Lead Day 2 material macro carousels with denim weave texture for high Pinterest/Instagram Save rates."
  },
  leather: {
    tag: "02 · Signature Contrast",
    title: "Rich Green Calf Leather",
    desc: "Saturated forest/emerald calfskin anchors the silhouette in unmistakable seasonal luxury—breaking cleanly through feeds fatigued by plain all-white sneakers.",
    hook: "Marketing Angle: Tie the green palette straight into the forest-green rooftop court, botanical drinks, and Bandra/Delhi dusk LEDs."
  },
  flowers: {
    tag: "03 · Hidden-in-Plain-Sight Icon",
    title: "Three Monogram Flowers on the Sole",
    desc: "Three sculpted floral motifs embedded along the thick cream rubber outsole reward the 'if you know, you know' sneakerhead gaze without screaming loud logos.",
    hook: "Marketing Angle: Opening 0.8-second teaser flash in Day 1 Reels & DOOH—sparks instant replay loops and comment curiosity."
  },
  silhouette: {
    tag: "04 · Archival Proportion",
    title: "Vintage Basketball Silhouette",
    desc: "Wide padded collar and '90s hardwood volume engineered specifically for baggy ecru denim, olive shorts, and Pharrell-era relaxed menswear tailoring.",
    hook: "Marketing Angle: Powers '1 Sneaker, 4 Fits' and 'Tailored vs. Street' split-screen lookbook Reels."
  },
  price: {
    tag: "05 · Value Anchor",
    title: "₹1,39,000 Official Boutique Retail",
    desc: "Zero discounting. Positioned clearly against volatile ₹1.80L–₹2.30L+ secondary resale listings—turning boutique access into instant perceived equity.",
    hook: "Marketing Angle: Transparency spec cards + private WhatsApp sizing holds remove replica anxiety and drive boutique footfall."
  }
};

const MAP_BRANDS = {
  lv: "★ LV Trainer SS26 (Monogram Denim & Green Calf): Occupies the high-heritage × high-Gen-Z-buzz white space—combining Maison savoir-faire, 3 outsole flowers, and Pharrell Williams cultural energy at ₹1,39,000 retail.",
  loafers: "Formal Heritage Loafers: High craftsmanship heritage, but lower daily Gen Z streetwear shareability and styling versatility.",
  quiet: "Quiet-Luxury Minimalist Kicks: Refined leather construction, yet muted branding generates low organic scroll-stopping buzz among streetwear collectors.",
  retro: "Classic White Retro Runners: High everyday comfort and nostalgia, but saturated supply limits novelty and collector prestige.",
  hype: "Mass Hype / Limited Athletic Collabs: Strong short-term Gen Z hype, though lower luxury material craft and volatile resale integrity."
};

const SEVEN_PS = [
  { p: "Product", desc: "Vintage basketball shape uniting washed Monogram denim, green calf leather & 3 sculpted Monogram Flowers on the outsole." },
  { p: "Price", desc: "₹1,39,000 official retail anchor. Zero discounts—perceived value reinforced against ₹1.8L–₹2.3L+ secondary markups." },
  { p: "Place", desc: "Selective flagship distribution: Jio World Plaza (MUM), The Chanakya (DEL), UB City (BLR) + private WhatsApp advisors." },
  { p: "Promotion", desc: "Cultural pull over push: 3v3 rooftop night, 35-voice seeding wave, 9:16 Reels/Shorts, LED DOOH & GQ/Homegrown PR." },
  { p: "People", desc: "Sneaker-fluent Client Advisors plus culturally authentic hip-hop DJs, stylists & 35mm street photographers." },
  { p: "Process", desc: "Lookbook RSVP → Personalized WhatsApp UK size check → Private salon fitting → Post-purchase care concierge." },
  { p: "Physical Evidence", desc: "Numbered canvas Court Archive Box, raw concrete + turf-green plinths, 35mm portraits & monogram dust bags." }
];

const AIDA = [
  { width: "100%", stage: "A · Attention", detail: "Reels/Shorts 0.8s 3-flower outsole flash, urban LED DOOH loops & creator crate unboxings.", kpi: "12M+ Views · ≥38% Hold", bg: "rgba(184,219,102,0.16)" },
  { width: "86%", stage: "I · Interest", detail: "Material macro carousels (denim × green calf) & 4-min YouTube Virgil→Pharrell evolution.", kpi: "≥6.5% Engagement", bg: "rgba(26,67,49,0.52)" },
  { width: "72%", stage: "D · Desire", detail: "'1 Sneaker, 4 Fits' lookbook, Mumbai 3v3 rooftop night, Bandra/HKV vox-pops & 35mm shots.", kpi: "45K+ Saves & Shares", bg: "rgba(37,52,73,0.68)" },
  { width: "58%", stage: "A · Action", detail: "₹1,39,000 retail integrity cards, brand search defense & private WhatsApp size holds.", kpi: "1,800+ Inquiries", bg: "rgba(255,255,255,0.1)" }
];

const CBBE = {
  salience: {
    tag: "Tier 1 · Identity (Who are you?)",
    title: "Brand Salience",
    desc: "Instant silhouette & color recall in cluttered Gen Z feeds.",
    points: ["Forest green + indigo denim stands out against white-sneaker fatigue.", "Chunky '90s court profile recognizable even from ankle-down street shots."]
  },
  performance: {
    tag: "Tier 2 · Meaning (What are you?)",
    title: "Performance & Imagery",
    desc: "Merging tangible craft quality with aspirational cultural identity.",
    points: ["Woven Monogram denim + supple green calf leather durability.", "Pharrell Williams SS26 Menswear leadership linking Paris savoir-faire with street music."]
  },
  judgments: {
    tag: "Tier 3 · Response (What about you?)",
    title: "Judgments & Feelings",
    desc: "Justifying ₹1,39,000 with pride, confidence, and craft credibility.",
    points: ["Retail price integrity beats inflated secondary markups and counterfeit anxiety.", "Subtle IYKYK flex from the 3 Monogram Flowers on the rubber outsole."]
  },
  resonance: {
    tag: "Tier 4 · Relationships (What about us?)",
    title: "Brand Resonance",
    desc: "Turning one launch pair into long-term community & drop loyalty.",
    points: ["300+ authentic #LVTrainerSS26 street fit-checks curated across India.", "Repeat waitlists for future SS/FW Menswear drops & halo leather goods."]
  }
};

const CIALDINI = [
  { p: "Scarcity", desc: "Controlled boutique allocation (especially UK 7–10) & numbered 01/35 seeding crates—zero fake countdown timers." },
  { p: "Social Proof", desc: "12 synced Indian streetwear creators dropping unscripted fit-checks on Day 10 + curated community grid." },
  { p: "Authority", desc: "Creative direction of Pharrell Williams, Maison heritage & press features in GQ India / Homegrown." },
  { p: "Unity", desc: "Grounded in Bandra, Hauz Khas & Indiranagar creative circles, 3v3 rooftop pickup hoops & vinyl DJ culture." },
  { p: "Reciprocity", desc: "Invite-only rooftop cultural night, instant 35mm AirDrop portraits & tailored denim/calfskin care guides." },
  { p: "Commitment", desc: "Polls, lookbook saves & quick RSVP micro-actions smoothly build intent toward private boutique fittings." }
];

const OBJECTIONS = [
  { q: "“₹1,39,000 for sneakers?”", a: "Reframe around Maison craft & enduring silhouette equity: layered Monogram denim, supple green calfskin, and official retail integrity versus volatile ₹1.80L–₹2.30L+ secondary resale markups." },
  { q: "“Isn't green denim hard to style?”", a: "Answer visually via '1 Sneaker, 4 Fits'—deep forest green and muted indigo pair like neutral court classics with washed black denim, ecru trousers, olive shorts, and grey hoodies." },
  { q: "“Too loud for formal or smart settings?”", a: "Use the 'Tailored vs. Street' split-screen Reel: relaxed charcoal suiting and crisp poplin shirts modernize immediately while keeping the 3 outsole flowers understated." },
  { q: "“How do I avoid replicas or sizing stress?”", a: "Drive all high-intent search & retargeting directly to official boutique Client Advisors (Jio World Plaza, The Chanakya, UB City) with private UK size holds and authenticity assurance." }
];

const PERSONAS = {
  arjun: {
    name: "Archive Arjun",
    segment: "Sneakerhead Collector · Ages 20–26 · Tier-1 India",
    bio: "Tracks every Pharrell runway drop, resale index, and collab. Buys 1–2 grail retail pairs/year and prefers ₹1,39,000 boutique pricing over inflated secondary markups.",
    quote: "“Denim grain, green calfskin, three flowers underfoot. Skip the resale queue.”",
    meta: [
      { label: "Top Hook", value: "Slow-mo outsole tilt revealing the 3 Monogram Flowers + panel stitching" },
      { label: "Channels", value: "Instagram Explore, YouTube breakdowns, sneaker Discord/drop groups" },
      { label: "Decision Driver", value: "Craftsmanship proof, Pharrell SS26 context & official boutique access" },
      { label: "Next Action", value: "Boutique sizing alert / waitlist RSVP for UK 7–10" }
    ]
  },
  rhea: {
    name: "Fit-Check Rhea",
    segment: "Street-Luxe Tastemaker · Ages 19–25 · Creative / Campus",
    bio: "Blends baggy thrifted denim, crisp heavyweight tees, and oversized outerwear with one sharp luxury focal piece that carries the entire shoot or night out.",
    quote: "“One sneaker that carries the entire fit from iced coffee to afterparty.”",
    meta: [
      { label: "Top Hook", value: "‘1 Sneaker, 4 Fits’ transition reel in natural dusk street light" },
      { label: "Channels", value: "Instagram Reels/Carousels, Pinterest moodboards, YouTube Shorts" },
      { label: "Decision Driver", value: "Emerald-green + washed-indigo color harmony & high save/share flex" },
      { label: "Next Action", value: "Save lookbook, tag #LVTrainerSS26, attend rooftop 3v3 night" }
    ]
  },
  kabir: {
    name: "Next-Gen Kabir",
    segment: "Young-Affluent First-Time LV Buyer · Ages 24–29",
    bio: "Founder, creative director, or second-gen operator who wants his first Louis Vuitton icon to feel culturally alive and wearable—never overly formal.",
    quote: "“Your first Maison icon shouldn’t sit in a closet. Meet the SS26 LV Trainer.”",
    meta: [
      { label: "Top Hook", value: "Rooftop dusk campaign film + relaxed charcoal tailoring styling" },
      { label: "Channels", value: "Instagram, GQ/Hypebeast India, private WhatsApp advisor lists" },
      { label: "Decision Driver", value: "Effortless versatility, guaranteed authenticity & private fitting service" },
      { label: "Next Action", value: "Request a 1-on-1 Client Advisor boutique sizing appointment" }
    ]
  }
};

const CALENDAR = [
  { day: 1, phase: "seed", channel: "IG / YT Shorts", format: "Teaser (12s)", title: "Three Flowers Underfoot", hook: "Count the flowers on the concrete.", cta: "Follow SS26 drops" },
  { day: 2, phase: "seed", channel: "IG", format: "Carousel (5)", title: "Material Study Triptych", hook: "Monogram denim · green calf · sole.", cta: "Save moodboard" },
  { day: 3, phase: "seed", channel: "DOOH / IG", format: "LED Loop", title: "Rooftop Court Billboard Tease", hook: "Court to Culture · Mumbai/Delhi/BLR.", cta: "Geo-tag & share" },
  { day: 4, phase: "seed", channel: "Creator", format: "Seeding Crate", title: "20 Canvas Court Archive Boxes", hook: "Not for resale. For the culture.", cta: "Organic Story buzz" },
  { day: 5, phase: "seed", channel: "IG / YT Shorts", format: "Reel (15s)", title: "Pharrell SS26 Mood Edit", hook: "Vintage hardwood. Parisian hand.", cta: "Preview RSVP" },
  { day: 6, phase: "seed", channel: "IG", format: "Carousel (6)", title: "Color Story Breakdown", hook: "Why green denim beats all-white.", cta: "Tag fit partner" },
  { day: 7, phase: "seed", channel: "Clienteling", format: "WhatsApp", title: "48-Hr Private Preview Invite", hook: "Core sizes arrived in boutique.", cta: "Request slot" },
  { day: 8, phase: "drop", channel: "IG / YT", format: "Hero Film (30s)", title: "Court to Culture Launch Film", hook: "Built on the court. Worn by the culture.", cta: "Explore LV Trainer" },
  { day: 9, phase: "drop", channel: "IG / YT Shorts", format: "Reel (20s)", title: "Anatomy of ₹1,39,000", hook: "3 details that define the SS26 icon.", cta: "Boutique inquiry" },
  { day: 10, phase: "drop", channel: "Creator", format: "12 Synced Reels", title: "Streetwear Creator Drop Wave", hook: "First look: Green Monogram Denim.", cta: "Comment top fit" },
  { day: 11, phase: "drop", channel: "IG", format: "Lookbook (4)", title: "1 Sneaker, 4 Fits", hook: "From campus clean to gallery night.", cta: "Save guide" },
  { day: 12, phase: "drop", channel: "YT", format: "Breakdown (4m)", title: "Virgil Roots → Pharrell SS26", hook: "Why this is the sharpest Trainer yet.", cta: "Boutique locator" },
  { day: 13, phase: "drop", channel: "Creator", format: "Rooftop Pop-Up", title: "Court to Culture Night (Mumbai)", hook: "3v3 dusk court + vinyl hip-hop DJ.", cta: "100+ UGC clips" },
  { day: 14, phase: "drop", channel: "IG", format: "Recap (20s)", title: "35mm Rooftop Highlight Reel", hook: "Mumbai showed up for SS26.", cta: "Join waitlist" },
  { day: 15, phase: "proof", channel: "IG / YT Shorts", format: "ASMR (18s)", title: "Pavement Walk & Lace Pull", hook: "Volume up. Straight to the street.", cta: "Explore details" },
  { day: 16, phase: "proof", channel: "IG", format: "Carousel (6)", title: "Retail vs. Resale Reality", hook: "₹1,39,000 official boutique clarity.", cta: "Find boutique" },
  { day: 17, phase: "proof", channel: "IG / YT Shorts", format: "Vox-Pop (20s)", title: "Bandra / HKV / Indiranagar Poll", hook: "Green denim or all-white in 2026?", cta: "Vote below" },
  { day: 18, phase: "proof", channel: "Creator", format: "Editorial PR", title: "GQ India & Homegrown Feature", hook: "Inside LV's SS26 street pivot.", cta: "Read story" },
  { day: 19, phase: "proof", channel: "IG", format: "Carousel (5)", title: "Close-Up: Three Flowers", hook: "IYKYK from six feet away.", cta: "Save & share" },
  { day: 20, phase: "proof", channel: "IG / YT Shorts", format: "Split-Screen", title: "Tailored vs. Streetwear", hook: "One silhouette. Zero dress code.", cta: "Book styling" },
  { day: 21, phase: "proof", channel: "IG", format: "Stories AMA", title: "Sizing & Denim Care Q&A", hook: "Ask anything about SS26 Trainer.", cta: "WhatsApp link" },
  { day: 22, phase: "proof", channel: "Clienteling", format: "Email Lookbook", title: "Complete the SS26 Capsule", hook: "Denim, caps & green leather goods.", cta: "Book visit" },
  { day: 23, phase: "convert", channel: "IG / YT Shorts", format: "Reel (15s)", title: "Allocation Pulse Cut", hook: "Core sizes UK 7–10 move first.", cta: "Check stock" },
  { day: 24, phase: "convert", channel: "Clienteling", format: "WhatsApp", title: "Personalized Size Hold", hook: "UK 8/9 available for viewing today.", cta: "Confirm fitting" },
  { day: 25, phase: "convert", channel: "IG", format: "Community Grid", title: "Best of #LVTrainerSS26", hook: "As seen on the streets.", cta: "Tag your fit" },
  { day: 26, phase: "convert", channel: "IG / YT Shorts", format: "Reel (18s)", title: "Box-Fresh Drawer Ritual", hook: "Dust bags, laces & green calf peek.", cta: "Discover in store" },
  { day: 27, phase: "convert", channel: "IG / YT", format: "Retargeting", title: "75% Viewer Advisor Sprint", hook: "Experience ₹1,39,000 craft on foot.", cta: "Book slot" },
  { day: 28, phase: "convert", channel: "IG", format: "Carousel (5)", title: "Denim & Calfskin Care Guide", hook: "Built to age like archive leather.", cta: "Save guide" },
  { day: 29, phase: "convert", channel: "DOOH", format: "Final Wave", title: "Now at LV Boutiques Tag", hook: "Court to Culture · SS26.", cta: "Visit boutique" },
  { day: 30, phase: "convert", channel: "IG / Clienteling", format: "Finale Essay", title: "SS26 Chapter Close", hook: "The culture keeps moving.", cta: "Join next drop" }
];

const COPY_STUDIO = {
  scripts: [
    { tag: "Day 1 Tease · 12s Reel / Short", title: "Three Flowers Underfoot", body: "0–2s: Concrete dust settles after basketball thud.\n2–5s: Macro pan across washed Monogram denim & green calf leather collar.\n5–8s: Foot lifts off ledge — freeze cleanly on the 3 Monogram Flowers on the sole.\nText: THREE FLOWERS. ZERO NOISE.\n8–12s: Cut to black → LV TRAINER · SS26." },
    { tag: "Day 9 Launch · 20s Breakdown", title: "Anatomy of ₹1,39,000", body: "VO: 'Before you ask what ₹1,39,000 buys—look closer.'\n01 · Vintage basketball silhouette\n02 · Monogram denim + green calf leather upper\n03 · Three Monogram Flowers on the outsole\nEnd: 'Pharrell Williams SS26 Menswear. In boutiques now.'" },
    { tag: "Day 11 Lookbook · 22s", title: "1 Sneaker, 4 Fits", body: "Beat 1: Baggy ecru carpenter denim + white heavyweight tee\nBeat 2: Relaxed olive pleated shorts + crew socks\nBeat 3: Wide black wool trousers + tonal denim overshirt\nBeat 4: Relaxed slate-grey SS26 suiting\nText: ONE SILHOUETTE. FOUR ROOMS." },
    { tag: "Day 17 Street Proof · 20s", title: "Bandra / HKV Vox-Pop", body: "Q: 'Green Monogram denim or all-white kicks in 2026?'\nReveal the LV Trainer in dusk light — quick zoom to the 3 outsole flowers.\nEnd Card: LV TRAINER · SS26 · ₹1,39,000 RETAIL" }
  ],
  paid: [
    { tag: "Meta Cold · 9:16 Video", title: "Hero Cultural Reach", body: "Vintage court shape. Monogram denim. Green calf leather. Discover the SS26 LV Trainer from Pharrell Williams' Menswear push.\n\nHeadline: Court to Culture · SS26\nCTA: Explore Now" },
    { tag: "Meta Cold · Macro Hook", title: "Three-Flower Sole Teaser", body: "Three Monogram Flowers sculpted along the sole—made to be noticed up close. Explore the LV Trainer (₹1,39,000 boutique retail).\n\nHeadline: LV Trainer · Green Denim\nCTA: Discover Details" },
    { tag: "DOOH Silent Loop · 10s LED", title: "Mumbai / Delhi / BLR Screens", body: "Frame 1: Rotating green calfskin & Monogram denim profile\nFrame 2: Flash zoom → 3 sculpted sole flowers\nLockup: COURT TO CULTURE · LV TRAINER SS26" },
    { tag: "Retargeting · Spec Card", title: "Private Sizing Appointment", body: "Crafted to endure—₹1,39,000 official boutique retail. Connect with a Louis Vuitton Client Advisor for current size availability.\n\nHeadline: Official SS26 Allocation\nCTA: Book Visit" }
  ],
  search: [
    { tag: "Brand Defense Headlines (≤30 chars)", title: "Google RSA Headlines", body: "Louis Vuitton LV Trainer SS26\nGreen Monogram Denim Edition\nPharrell Williams SS26 Men\nOfficial Boutiques in India\nBook a Private Sizing Visit\nExplore SS26 Menswear" },
    { tag: "Brand Safety Filters", title: "High-Intent vs. Negative Keywords", body: "Target: lv trainer sneaker india, lv trainer green monogram denim, lv trainer price india 139000, pharrell williams lv sneakers 2026\n\nNegatives: first copy, replica, fake, cheap, 1st copy, discount code, master copy, wholesale" }
  ],
  captions: [
    { tag: "Instagram Hero Drop", title: "Launch Day Caption", body: "Built on the court. Worn by the culture.\n\nIntroducing the LV Trainer Sneaker from the Spring-Summer 2026 Menswear collection under Pharrell Williams. A vintage basketball silhouette reimagined in tactile Monogram denim and green calf leather, grounded by three signature Monogram Flowers along the outsole.\n\nRetail: ₹1,39,000. Available at Louis Vuitton boutiques & via private Client Advisor appointment.\n\n#LVTrainerSS26 #CourtToCulture #LouisVuittonMen #PharrellWilliams #StreetwearIndia" },
    { tag: "Macro Carousel", title: "Detail Study Caption", body: "Three flowers underfoot. Zero explanation required.\n\nSwipe for the texture study: washed Monogram denim × emerald green calfskin × technical rubber outsole. Which frame hits hardest—01, 02, or 03?" }
  ],
  clienteling: [
    { tag: "Day 7 / 24 · WhatsApp Advisor", title: "Private Size Hold", body: "Good evening [Name] — our SS26 LV Trainer in Monogram Denim & Green Calf (₹1,39,000) has arrived in limited allocation. Size UK [X] is currently available to view at our [Boutique Name] salon. Would you like me to reserve it for a private fitting this week?" },
    { tag: "Post-Purchase (+3 Days)", title: "Care & Longevity Note", body: "Thank you for welcoming the SS26 LV Trainer into your rotation. To preserve the washed Monogram denim and supple green calf leather, store with cedar shoe trees inside the supplied dust bags and brush dry dust lightly after wear." }
  ]
};

const BUDGET_TIERS = {
  digital: {
    spendCr: 0.25, total: "₹25 L", pairsEq: "~18 pairs", reach: "3.5M+", inquiries: "450+",
    items: [
      { label: "Paid Reels / Shorts & Search", pct: 48, amt: "₹12.0 L" },
      { label: "Creator Seeding & Fit-Checks", pct: 32, amt: "₹8.0 L" },
      { label: "Macro Photo / Reel Production", pct: 12, amt: "₹3.0 L" },
      { label: "WhatsApp Clienteling & Analytics", pct: 8, amt: "₹2.0 L" }
    ]
  },
  city: {
    spendCr: 1.2, total: "₹1.20 Cr", pairsEq: "~87 pairs", reach: "12M+", inquiries: "1,800+",
    items: [
      { label: "Rooftop Court Experience & Displays", pct: 30, amt: "₹36.0 L" },
      { label: "Paid Digital (IG / YouTube / Search)", pct: 25, amt: "₹30.0 L" },
      { label: "DOOH Urban LED Billboards", pct: 16, amt: "₹19.2 L" },
      { label: "Creators, Seeding & Cultural Partners", pct: 15, amt: "₹18.0 L" },
      { label: "Hero Film & Lookbook Production", pct: 10, amt: "₹12.0 L" },
      { label: "Clienteling & Brand-Lift Tracking", pct: 4, amt: "₹4.8 L" }
    ]
  },
  flagship: {
    spendCr: 3.0, total: "₹3.00 Cr", pairsEq: "~216 pairs", reach: "30M+", inquiries: "4,500+",
    items: [
      { label: "3-City Court Tour & Mall Takeovers", pct: 32, amt: "₹96.0 L" },
      { label: "Paid Digital + YouTube Masthead", pct: 24, amt: "₹72.0 L" },
      { label: "DOOH Premium Corridors", pct: 16, amt: "₹48.0 L" },
      { label: "Hip-Hop Headliner & 60+ Creators", pct: 15, amt: "₹45.0 L" },
      { label: "35mm Hero Film & Campaign Shoot", pct: 9, amt: "₹27.0 L" },
      { label: "VIP Clienteling & Attribution", pct: 4, amt: "₹12.0 L" }
    ]
  }
};

let activePhase = "all";
let activeChannel = "all";
let activeSearch = "";
let activeTier = "city";

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__t);
  window.__t = setTimeout(() => el.classList.remove("show"), 1800);
}

async function copyText(txt) {
  try {
    await navigator.clipboard.writeText(txt);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = txt;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }
  toast("Copied to clipboard");
}

// Hotspots
function renderSpot(key) {
  const s = HOTSPOTS[key];
  document.getElementById("spot-detail").innerHTML = `
    <span class="mini-label" style="color:var(--green);">${s.tag}</span>
    <h3>${s.title}</h3>
    <p>${s.desc}</p>
    <div class="spot-hook">${s.hook}</div>
  `;
  document.querySelectorAll("[data-spot]").forEach((el) => el.classList.toggle("active", el.dataset.spot === key));
}

// Map
function renderMapBrand(key) {
  document.getElementById("map-info").textContent = MAP_BRANDS[key];
  document.querySelectorAll(".map-dot").forEach((g) => g.style.opacity = g.dataset.brand === key ? "1" : "0.6");
}

// CBBE
function renderCBBE(key) {
  const c = CBBE[key];
  document.getElementById("cbbe-detail").innerHTML = `
    <span class="mini-label">${c.tag}</span>
    <h3>${c.title}</h3>
    <p>${c.desc}</p>
    <ul>${c.points.map((p) => `<li>${p}</li>`).join("")}</ul>
  `;
  document.querySelectorAll("[data-cbbe]").forEach((b) => b.classList.toggle("active", b.dataset.cbbe === key));
}

// Personas
function renderPersona(key) {
  const p = PERSONAS[key];
  document.getElementById("persona-panel").innerHTML = `
    <div>
      <p class="eyebrow">${p.segment}</p>
      <h3 class="section-title" style="font-size:2rem;margin-bottom:10px;">${p.name}</h3>
      <p class="lead">${p.bio}</p>
      <blockquote class="persona-quote">${p.quote}</blockquote>
    </div>
    <div class="meta-list">${p.meta.map((m) => `<div class="meta-row"><strong>${m.label}</strong><span>${m.value}</span></div>`).join("")}</div>
  `;
}

// Calendar
function renderCalendar() {
  const q = activeSearch.trim().toLowerCase();
  const filtered = CALENDAR.filter((c) => {
    const pOk = activePhase === "all" || c.phase === activePhase;
    const chOk = activeChannel === "all" || c.channel.includes(activeChannel);
    const qOk = !q || `${c.title} ${c.hook} ${c.channel} ${c.format} day ${c.day}`.toLowerCase().includes(q);
    return pOk && chOk && qOk;
  });
  document.getElementById("calendar-count").textContent = `Showing ${filtered.length} of ${CALENDAR.length} drops`;
  document.getElementById("calendar-grid").innerHTML = filtered.length
    ? filtered.map((c) => `
      <article class="cal-card">
        <div class="cal-top"><span class="day-num">Day ${c.day}</span><span class="pill-mini pm-${c.phase}">${c.phase}</span></div>
        <h3>${c.title}</h3>
        <p><strong>Hook:</strong> ${c.hook}</p>
        <div class="cal-foot"><span>${c.channel} · ${c.format}</span><span>${c.cta}</span></div>
      </article>`).join("")
    : `<p class="lead">No drops match your filter. Clear search or switch back to "All".</p>`;
}

// Copy Studio
function renderCopy(cat) {
  const grid = document.getElementById("copy-grid");
  grid.innerHTML = COPY_STUDIO[cat].map((item, i) => `
    <article class="copy-card">
      <div class="copy-head"><span class="copy-tag">${item.tag}</span><button class="copy-btn" data-cat="${cat}" data-idx="${i}">Copy text</button></div>
      <h3>${item.title}</h3>
      <p class="copy-body">${item.body}</p>
    </article>`).join("");
  grid.querySelectorAll(".copy-btn").forEach((b) => b.addEventListener("click", () => copyText(COPY_STUDIO[b.dataset.cat][Number(b.dataset.idx)].body)));
}

// Budget & ROI Simulator
function renderBudget(key) {
  activeTier = key;
  const t = BUDGET_TIERS[key];
  document.getElementById("budget-summary").innerHTML = `
    <div class="budget-stat"><strong>${t.total}</strong><span>Illustrative Budget</span></div>
    <div class="budget-stat"><strong>${t.pairsEq}</strong><span>Retail Parity (₹1.39L/pr)</span></div>
    <div class="budget-stat"><strong>${t.reach}</strong><span>Target Views &amp; DOOH</span></div>
    <div class="budget-stat"><strong>${t.inquiries}</strong><span>Advisor Inquiries</span></div>
  `;
  document.getElementById("budget-bars").innerHTML = t.items.map((it) => `
    <div>
      <div class="bar-meta"><strong>${it.label}</strong><span>${it.amt} (${it.pct}%)</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${it.pct}%"></div></div>
    </div>`).join("");
  renderROI();
}

function renderROI() {
  const pairs = Number(document.getElementById("pairs-slider").value);
  const attach = Number(document.getElementById("halo-slider").value) / 100;
  document.getElementById("pairs-val").textContent = String(pairs);
  document.getElementById("halo-val").textContent = `${Math.round(attach * 100)}%`;

  const directCr = (pairs * 139000) / 10000000;
  const haloCr = (pairs * attach * 45000) / 10000000;
  const totalCr = directCr + haloCr;
  const spendCr = BUDGET_TIERS[activeTier].spendCr;
  const multiple = totalCr / spendCr;

  document.getElementById("roi-outputs").innerHTML = `
    <div class="roi-tile"><strong>₹${directCr.toFixed(2)} Cr</strong><span>Direct Sneaker Sales</span></div>
    <div class="roi-tile"><strong>₹${haloCr.toFixed(2)} Cr</strong><span>Halo Accessories Revenue</span></div>
    <div class="roi-tile"><strong>₹${totalCr.toFixed(2)} Cr</strong><span>Total Retail Impact</span></div>
    <div class="roi-tile"><strong>${multiple.toFixed(2)}×</strong><span>vs. ${BUDGET_TIERS[activeTier].total} Spend</span></div>
  `;
}

// UTM Builder
function renderUTM() {
  const src = document.getElementById("utm-source").value;
  const med = document.getElementById("utm-medium").value;
  const content = (document.getElementById("utm-content").value || "hero_asset").trim().replace(/\s+/g, "_").toLowerCase();
  const url = `https://in.louisvuitton.com/lv-trainer-ss26?utm_source=${src}&utm_medium=${med}&utm_campaign=court_to_culture_ss26&utm_content=${encodeURIComponent(content)}`;
  document.getElementById("utm-preview").textContent = url;
  return url;
}

// Static framework renders
document.getElementById("sevenps-grid").innerHTML = SEVEN_PS.map((item, i) => `
  <div class="sevenp-card"><span class="mini-label">0${i + 1} · P</span><h3>${item.p}</h3><p>${item.desc}</p></div>`).join("");

document.getElementById("aida-funnel").innerHTML = AIDA.map((f) => `
  <div class="funnel-tier" style="width:${f.width};background:${f.bg};">
    <strong>${f.stage}</strong><span>${f.detail}</span><div class="funnel-kpi">${f.kpi}</div>
  </div>`).join("");

document.getElementById("cialdini-grid").innerHTML = CIALDINI.map((c) => `
  <div class="dark-card"><span class="mini-label">Influence Driver</span><h3>${c.p}</h3><p>${c.desc}</p></div>`).join("");

document.getElementById("objections-acc").innerHTML = OBJECTIONS.map((o, i) => `
  <div class="acc-item${i === 0 ? " open" : ""}">
    <button class="acc-btn" type="button"><span>${o.q}</span><span>${i === 0 ? "−" : "+"}</span></button>
    <div class="acc-body">${o.a}</div>
  </div>`).join("");

// Event bindings
document.querySelectorAll("[data-spot]").forEach((el) => el.addEventListener("click", () => renderSpot(el.dataset.spot)));
document.querySelectorAll(".map-dot").forEach((g) => g.addEventListener("click", () => renderMapBrand(g.dataset.brand)));
document.querySelectorAll("[data-cbbe]").forEach((b) => b.addEventListener("click", () => renderCBBE(b.dataset.cbbe)));

document.querySelectorAll("[data-fw]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-fw]").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
    document.querySelectorAll(".fw-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    document.getElementById(`fw-${btn.dataset.fw}`).classList.add("active");
  });
});

document.querySelectorAll(".acc-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const isOpen = item.classList.toggle("open");
    btn.lastElementChild.textContent = isOpen ? "−" : "+";
  });
});

document.querySelectorAll("[data-persona]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-persona]").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderPersona(btn.dataset.persona);
  });
});

document.querySelectorAll("[data-phase]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-phase]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activePhase = btn.dataset.phase;
    renderCalendar();
  });
});

document.getElementById("channel-select").addEventListener("change", (e) => { activeChannel = e.target.value; renderCalendar(); });
document.getElementById("calendar-search").addEventListener("input", (e) => { activeSearch = e.target.value; renderCalendar(); });

document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-copy]").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderCopy(btn.dataset.copy);
  });
});

document.querySelectorAll("[data-tier]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-tier]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderBudget(btn.dataset.tier);
  });
});

document.getElementById("pairs-slider").addEventListener("input", renderROI);
document.getElementById("halo-slider").addEventListener("input", renderROI);
["utm-source", "utm-medium", "utm-content"].forEach((id) => document.getElementById(id).addEventListener("input", renderUTM));
document.getElementById("utm-copy-btn").addEventListener("click", () => copyText(renderUTM()));

// Mobile menu
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Scroll spy
const navAnchors = [...navLinks.querySelectorAll("a")];
window.addEventListener("scroll", () => {
  const y = window.scrollY + 120;
  let current = "";
  navAnchors.forEach((a) => {
    const sec = document.querySelector(a.getAttribute("href"));
    if (sec && sec.offsetTop <= y) current = a.getAttribute("href");
  });
  navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === current));
});

// Initial renders
renderSpot("denim");
renderMapBrand("lv");
renderCBBE("resonance");
renderPersona("arjun");
renderCalendar();
renderCopy("scripts");
renderBudget("city");
renderUTM();
