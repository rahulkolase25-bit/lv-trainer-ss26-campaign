const PERSONAS = {
  arjun: {
    name: "Archive Arjun",
    segment: "Sneakerhead Collector · Ages 20–26 · Tier-1 India",
    bio: "Tracks every Pharrell runway drop, resale index, and collab. Buys 1–2 grail retail pairs per year and prefers ₹1,39,000 official boutique pricing over inflated ₹1.8L–₹2.3L+ secondary markups.",
    quote: "“Denim grain, green calfskin, three flowers underfoot. Skip the resale queue.”",
    meta: [
      { label: "Top Hook", value: "Slow-mo outsole tilt revealing the 3 Monogram Flowers + panel stitching" },
      { label: "Channels", value: "Instagram Explore, YouTube breakdowns, sneaker Discord/drop groups" },
      { label: "Decision Driver", value: "Craftsmanship proof, Pharrell SS26 context & authentic boutique access" },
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
    {
      tag: "Day 1 Tease · 12s Reel / Short",
      title: "Three Flowers Underfoot",
      body: "0–2s: Concrete dust settles after basketball thud.\n2–5s: Macro pan across washed Monogram denim & green calf leather collar.\n5–8s: Foot lifts off ledge — freeze cleanly on the 3 Monogram Flowers on the sole.\nText: THREE FLOWERS. ZERO NOISE.\n8–12s: Cut to black → LV TRAINER · SS26."
    },
    {
      tag: "Day 9 Launch · 20s Breakdown",
      title: "Anatomy of ₹1,39,000",
      body: "VO: 'Before you ask what ₹1,39,000 buys—look closer.'\n01 · Vintage basketball silhouette\n02 · Monogram denim + green calf leather upper\n03 · Three Monogram Flowers on the outsole\nEnd: 'Pharrell Williams SS26 Menswear. In boutiques now.'"
    },
    {
      tag: "Day 11 Lookbook · 22s",
      title: "1 Sneaker, 4 Fits",
      body: "Beat 1: Baggy ecru carpenter denim + white heavyweight tee\nBeat 2: Relaxed olive pleated shorts + crew socks\nBeat 3: Wide black wool trousers + tonal denim overshirt\nBeat 4: Relaxed slate-grey SS26 suiting\nText: ONE SILHOUETTE. FOUR ROOMS."
    },
    {
      tag: "Day 17 Street Proof · 20s",
      title: "Bandra / HKV Vox-Pop",
      body: "Q: 'Green Monogram denim or all-white kicks in 2026?'\nReveal the LV Trainer in dusk light — quick zoom to the 3 outsole flowers.\nEnd Card: LV TRAINER · SS26 · ₹1,39,000 RETAIL"
    }
  ],
  paid: [
    {
      tag: "Meta Cold · 9:16 Video",
      title: "Hero Cultural Reach",
      body: "Vintage court shape. Monogram denim. Green calf leather. Discover the SS26 LV Trainer from Pharrell Williams' Menswear push.\n\nHeadline: Court to Culture · SS26\nCTA: Explore Now"
    },
    {
      tag: "Meta Cold · Macro Hook",
      title: "Three-Flower Sole Teaser",
      body: "Three Monogram Flowers sculpted along the sole—made to be noticed up close. Explore the LV Trainer (₹1,39,000 boutique retail).\n\nHeadline: LV Trainer · Green Denim\nCTA: Discover Details"
    },
    {
      tag: "DOOH Silent Loop · 10s LED",
      title: "Mumbai / Delhi / BLR Screens",
      body: "Frame 1: Rotating green calfskin & Monogram denim profile\nFrame 2: Flash zoom → 3 sculpted sole flowers\nLockup: COURT TO CULTURE · LV TRAINER SS26"
    },
    {
      tag: "Retargeting · Spec Card",
      title: "Private Sizing Appointment",
      body: "Crafted to endure—₹1,39,000 official boutique retail. Connect with a Louis Vuitton Client Advisor for current size availability.\n\nHeadline: Official SS26 Allocation\nCTA: Book Visit"
    }
  ],
  captions: [
    {
      tag: "Instagram Hero Drop",
      title: "Launch Day Caption",
      body: "Built on the court. Worn by the culture.\n\nIntroducing the LV Trainer Sneaker from the Spring-Summer 2026 Menswear collection under Pharrell Williams. A vintage basketball silhouette reimagined in tactile Monogram denim and green calf leather, grounded by three signature Monogram Flowers along the outsole.\n\nRetail: ₹1,39,000. Available at Louis Vuitton boutiques & via private Client Advisor appointment.\n\n#LVTrainerSS26 #CourtToCulture #LouisVuittonMen #PharrellWilliams #StreetwearIndia"
    },
    {
      tag: "Macro Carousel",
      title: "Detail Study Caption",
      body: "Three flowers underfoot. Zero explanation required.\n\nSwipe for the texture study: washed Monogram denim × emerald green calfskin × technical rubber outsole. Which frame hits hardest—01, 02, or 03?"
    }
  ],
  clienteling: [
    {
      tag: "Day 7 / 24 · WhatsApp Advisor",
      title: "Private Size Hold",
      body: "Good evening [Name] — our SS26 LV Trainer in Monogram Denim & Green Calf (₹1,39,000) has arrived in limited allocation. Size UK [X] is currently available to view at our [Boutique Name] salon. Would you like me to reserve it for a private fitting this week?"
    },
    {
      tag: "Post-Purchase (+3 Days)",
      title: "Care & Longevity Note",
      body: "Thank you for welcoming the SS26 LV Trainer into your rotation. To preserve the washed Monogram denim and supple green calf leather, store with cedar shoe trees inside the supplied dust bags and brush dry dust lightly after wear."
    }
  ]
};

const BUDGET_TIERS = {
  digital: {
    total: "₹25 L",
    pairsEq: "~18 pairs",
    reach: "3.5M+",
    inquiries: "450+",
    items: [
      { label: "Paid Reels / Shorts & Search", pct: 48, amt: "₹12.0 L" },
      { label: "Creator Seeding & Fit-Checks", pct: 32, amt: "₹8.0 L" },
      { label: "Macro Photo / Reel Production", pct: 12, amt: "₹3.0 L" },
      { label: "WhatsApp Clienteling & Analytics", pct: 8, amt: "₹2.0 L" }
    ]
  },
  city: {
    total: "₹1.20 Cr",
    pairsEq: "~87 pairs",
    reach: "12M+",
    inquiries: "1,800+",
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
    total: "₹3.00 Cr",
    pairsEq: "~216 pairs",
    reach: "30M+",
    inquiries: "4,500+",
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

function renderPersona(key) {
  const p = PERSONAS[key];
  document.getElementById("persona-panel").innerHTML = `
    <div>
      <p class="eyebrow">${p.segment}</p>
      <h3 class="section-title" style="font-size:2rem;margin-bottom:10px;">${p.name}</h3>
      <p class="lead">${p.bio}</p>
      <blockquote class="persona-quote">${p.quote}</blockquote>
    </div>
    <div class="meta-list">
      ${p.meta.map((m) => `<div class="meta-row"><strong>${m.label}</strong><span>${m.value}</span></div>`).join("")}
    </div>
  `;
}

function renderCalendar() {
  const filtered = CALENDAR.filter((c) => {
    const pOk = activePhase === "all" || c.phase === activePhase;
    const chOk = activeChannel === "all" || c.channel.includes(activeChannel);
    return pOk && chOk;
  });
  document.getElementById("calendar-count").textContent = `Showing ${filtered.length} of ${CALENDAR.length} drops`;
  document.getElementById("calendar-grid").innerHTML = filtered
    .map(
      (c) => `
    <article class="cal-card">
      <div class="cal-top">
        <span class="day-num">Day ${c.day}</span>
        <span class="pill-mini pm-${c.phase}">${c.phase}</span>
      </div>
      <h3>${c.title}</h3>
      <p><strong>Hook:</strong> ${c.hook}</p>
      <div class="cal-foot"><span>${c.channel} · ${c.format}</span><span>${c.cta}</span></div>
    </article>`
    )
    .join("");
}

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__t);
  window.__t = setTimeout(() => el.classList.remove("show"), 1800);
}

function renderCopy(cat) {
  const grid = document.getElementById("copy-grid");
  grid.innerHTML = COPY_STUDIO[cat]
    .map(
      (item, i) => `
    <article class="copy-card">
      <div class="copy-head">
        <span class="copy-tag">${item.tag}</span>
        <button class="copy-btn" data-cat="${cat}" data-idx="${i}">Copy text</button>
      </div>
      <h3>${item.title}</h3>
      <p class="copy-body">${item.body}</p>
    </article>`
    )
    .join("");

  grid.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const txt = COPY_STUDIO[btn.dataset.cat][Number(btn.dataset.idx)].body;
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
    });
  });
}

function renderBudget(key) {
  const t = BUDGET_TIERS[key];
  document.getElementById("budget-summary").innerHTML = `
    <div class="budget-stat"><strong>${t.total}</strong><span>Illustrative Budget</span></div>
    <div class="budget-stat"><strong>${t.pairsEq}</strong><span>Retail Parity (₹1.39L/pr)</span></div>
    <div class="budget-stat"><strong>${t.reach}</strong><span>Target Views &amp; DOOH</span></div>
    <div class="budget-stat"><strong>${t.inquiries}</strong><span>Advisor Inquiries</span></div>
  `;
  document.getElementById("budget-bars").innerHTML = t.items
    .map(
      (it) => `
    <div>
      <div class="bar-meta"><strong>${it.label}</strong><span>${it.amt} (${it.pct}%)</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${it.pct}%"></div></div>
    </div>`
    )
    .join("");
}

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
document.getElementById("channel-select").addEventListener("change", (e) => {
  activeChannel = e.target.value;
  renderCalendar();
});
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

renderPersona("arjun");
renderCalendar();
renderCopy("scripts");
renderBudget("city");
