// All site copy in one place. Edit here, then run `node tools/build.mjs <design-system checkout>`.
// Sources: the current www.flashnetworks.net (networks copy, contact, legal line), the tsf draft
// (flash-networks.fly.dev: affiliate counts, "Est." years, pillars), and the product repos.

export const site = {
  title: "The Flash Networks",
  description:
    "Flash Networks builds the tools and content local radio runs on: Robot Radio, Easy Traffic, Easy Stream, and customized local news, sports and weather.",
  email: "mike@flashnetworks.net",
  phone: "517-927-4570",
  ctaLabel: "Talk to us",
  legalEntity: "TSF Radio Network, LLC is a Michigan Limited Liability Company.",
  nav: [
    { href: "robot-radio/", label: "Robot Radio" },
    { href: "easy-traffic/", label: "Easy Traffic" },
    { href: "easy-stream/", label: "Easy Stream" },
    { href: "#networks", label: "Networks", home: true },
    { href: "#affiliates", label: "Affiliates", home: true },
    { href: "contact/", label: "Contact" },
  ],
  portalUrl: "https://affiliates.flashnetworks.net/login",
  contact: [
    { kind: "email", value: "mike@flashnetworks.net", label: "Email" },
    { kind: "phone", value: "517-927-4570", label: "Phone" },
  ],
};

export const hero = {
  eyebrow: "Flash Networks",
  title: "The tools and content local radio runs on.",
  lede: "Robot Radio, Easy Traffic and Easy Stream take the busywork out of running a station. Our networks deliver customized local news, sports and weather to media companies across the country.",
};

// The three services Jacob wants front and center. Each gets a card on the home page and its own page.
export const services = [
  {
    id: "robot-radio",
    name: "Robot Radio",
    tagline: "Local content, produced automatically.",
    summary:
      "The production system behind the Flash networks. It builds station-branded updates, voices them and delivers finished audio on schedule.",
    lede: "Robot Radio is the engine behind The News Flash, The Sports Flash and The Weather Flash. It turns local stories into finished, station-branded audio and gets it to your station on time, every time.",
    features: [
      { title: "Built from templates", description: "Each update is composed from a template for your station: your branding, your music beds, your on-air language." },
      { title: "Fed by local sources", description: "Stories come in from local feeds and our editors, so your listeners hear their town, not national noise." },
      { title: "Scheduled around the clock", description: "The scheduler produces new content every few minutes, so updates are fresh when they air." },
      { title: "Delivered to your automation", description: "Finished audio lands in your system by FTP. Your staff does nothing differently; the updates just appear." },
      { title: "An affiliate portal", description: "Station GMs, engineers and billing contacts sign in to see their station, files, billing and contacts." },
      { title: "Watched by our team", description: "Failed jobs alert our staff, so a missed delivery is caught before it airs." },
    ],
    cta: "See Robot Radio in action",
  },
  {
    id: "easy-traffic",
    name: "Easy Traffic",
    product: "traffic",
    tagline: "Commercial traffic without the spreadsheets.",
    summary:
      "Traffic software for radio networks and stations: insertion orders, schedules and logs, proof of performance and invoices, in one place.",
    lede: "Easy Traffic takes a spot from insertion order to invoice. Orders, schedules, logs, affidavits and billing live in one system built for radio networks and the stations they serve.",
    logo: { src: "assets/img/easy-traffic-logo.png", alt: "Easy Traffic", width: 960, height: 249 },
    features: [
      { title: "Insertion orders", description: "Advertisers, agencies, contacts and orders with full revision history, down to ordered units per broadcast week." },
      { title: "Order documents, reconciled", description: "Every order PDF is kept and shown beside what was entered, line by line, with a sign-off when they differ." },
      { title: "Your inventory, set up once", description: "Stations, networks, streams and podcasts, with their programs, dayparts and the standard broadcast calendar." },
      { title: "Schedules, logs and affidavits", description: "From traffic instructions and ISCI or Ad-ID assets to logs by platform and proof of performance." },
      { title: "Reports and billing", description: "Booked and unplaced spots and avails by vehicle, week, month or quarter, with CSV export, through to invoices." },
      { title: "Secure by default", description: "Invite-only accounts, roles for owners and admins, and a full audit trail of every sign-in and change." },
    ],
    cta: "Request an Easy Traffic demo",
  },
  {
    id: "easy-stream",
    name: "Easy Stream",
    tagline: "Your stream, automated. Your spots, on time.",
    summary:
      "Stream automation for radio stations. Easy Stream runs your online stream and inserts your spots automatically, so every commercial airs where it should.",
    lede: "Easy Stream automates your station's online stream, from playout to commercial insertion. Spots run on schedule without anyone at the board.",
    features: [
      { title: "Automated stream playout", description: "Your stream runs around the clock without someone watching it." },
      { title: "Automatic spot insertion", description: "Commercials and other spots drop into your stream on schedule, every break." },
      { title: "Every kind of spot", description: "Commercials, promos and station IDs run in the right place without manual cues." },
      { title: "Set up and supported by us", description: "We configure Easy Stream for your station and help when you need it." },
    ],
    cta: "Ask about Easy Stream",
  },
];

// The networks, carried over from the current site.
export const networks = [
  {
    id: "news",
    product: "news",
    name: "The News Flash",
    title: "Your town. Your stories.",
    summary: "Local stories that impact the lives of your listeners, not politics, from anchors focused on your town.",
    description:
      "“The News Flash” delivers quality local news to our media partners. Our anchors focus on one thing: “Your town. Your stories.” Local stories that impact the lives of your listeners, not politics. We keep your community informed on the events that impact their lives. “The News Flash” reinforces our commitment to local content.",
    logo: { src: "assets/img/newsflash-card.png", alt: "The News Flash Radio Network", width: 1100, height: 815 },
    action: { href: "contact/", label: "Add The News Flash" },
  },
  {
    id: "sports",
    product: "sports",
    name: "The Sports Flash",
    title: "Your teams. Your scores.",
    summary: "Customized local sports reports since 2002, high school sports included, in your station\u2019s own sound.",
    description:
      "Since 2002, “The Sports Flash” has delivered customized, local sports reports for media companies across the country, focusing on one thing: “Your teams. Your scores.” We drill down for the content that matters most to your listeners. Yes! That includes high school sports.",
    bullets: [
      "Headline-oriented updates that fit sports and news-talk stations, and all formats: adult contemporary, Christian talk, classic hits, classic rock, country, Hot AC, religious and many more",
      "Fully integrated into your station, using your station branding and music beds",
      "We'll even cross-promote your play-by-play broadcasts",
    ],
    logo: { src: "assets/img/sportsflash-card.png", alt: "The Sports Flash Radio Network", width: 1100, height: 815 },
    action: { href: "contact/", label: "Add The Sports Flash" },
  },
  {
    id: "weather",
    product: "weather",
    name: "The Weather Flash",
    title: "Your town. Your weather.",
    summary: "Hourly local updates, 24/7/365, with current conditions, temperature, watches and warnings.",
    description:
      "There's nothing more local than the weather, impacting audiences all day, every day. That's why “The Weather Flash” delivers 24/7/365 content with hourly updates that include current conditions, temperature, watches, and warnings. We keep audiences informed when conditions change.",
    logo: { src: "assets/img/weatherflash-card.png", alt: "The Weather Flash Radio Network", width: 1100, height: 815 },
    action: { href: "contact/", label: "Add The Weather Flash" },
  },
];

export const stats = [
  { value: 850, suffix: "+", label: "Sports affiliates", hint: "The Sports Flash" },
  { value: 200, suffix: "+", label: "News and weather stations", hint: "Across the country" },
  { value: 2002, label: "Serving radio since", hint: "Over two decades" },
  { value: "24/7", label: "Local coverage", hint: "News, sports and weather" },
];

export const pillars = [
  { title: "Sounds exactly like your station.", description: "We use your branding, your music beds and your on-air language. Your listeners will never know it wasn't produced in-house." },
  { title: "Zero extra work for your team.", description: "Production, scheduling and delivery are on us. Your staff does nothing differently; the updates just appear." },
  { title: "Built for your format, whatever it is.", description: "From country to Christian talk to AC to sports radio, our headline-driven updates fit any programming format." },
];

// The affiliate portal (affiliates.flashnetworks.net), from robot_radio/portal/README.md.
export const portal = {
  eyebrow: "Affiliate portal",
  title: "Everything your station needs, in one sign-in.",
  intro: "Every Flash Networks affiliate gets the affiliate portal. Your GM, engineers, traffic and billing contacts each see what they need for your station.",
  panelTitle: "Your station's programming, files and billing, in one place.",
  features: [
    { title: "Your station", description: "Station details and the programming you carry, kept current by our team." },
    { title: "Files", description: "The audio and documents delivered to your station, ready when you need them." },
    { title: "Billing", description: "Invoices across all of an owner's stations, with secure online payment for GMs and billing contacts." },
    { title: "Contacts", description: "GMs invite their team and choose who handles engineering, traffic and billing." },
  ],
  login: "Affiliate login",
};

export const cta = {
  title: "Ready to make your station easier to run?",
  description: "Tell us about your station and we'll show you what Flash Networks can do for it.",
};

export const contact = {
  title: "Contact us",
  intro: "For Robot Radio, Easy Traffic, Easy Stream, or customized local content for your radio station, please contact Founder & Chief Executive Officer Mike Sinnott.",
  sentNote: "Your email app should open with your message. If it doesn't, email mike@flashnetworks.net.",
};
