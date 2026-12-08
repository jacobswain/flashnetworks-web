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
    { href: "#networks", label: "Networks", homeOnly: true },
    { href: "contact/", label: "Contact" },
  ],
  contact: [
    { kind: "email", value: "mike@flashnetworks.net", label: "Email" },
    { kind: "phone", value: "517-927-4570", label: "Phone" },
  ],
};

export const hero = {
  eyebrow: "Trusted by 850+ affiliate stations since 2002",
  title: "Run your station the easy way.",
  lede: "Robot Radio, Easy Traffic and Easy Stream run the work behind the mic, and our networks deliver customized local news, sports and weather to media companies across the country.",
};

// The three services Jacob wants front and center. Each gets a card on the home page and its own page.
export const services = [
  {
    id: "robot-radio",
    name: "Robot Radio",
    tagline: "Local content, produced automatically.",
    summary:
      "The production system behind the Flash networks. Robot Radio builds station-branded updates from templates and local sources, voices them, and delivers finished audio to every affiliate on schedule.",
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
    tagline: "Your station, streaming everywhere.",
    summary:
      "Streaming for local stations, set up and run by Flash Networks, so your listeners can find you on any device.",
    lede: "Easy Stream puts your station online without a project. We set up your stream, keep it running, and give you one place to see how it's doing.",
    features: [
      { title: "Set up for you", description: "We configure your stream and players, so you're live without hiring an engineer." },
      { title: "Every device", description: "Listeners tune in on the web, on phones and on smart speakers." },
      { title: "Sounds like your station", description: "Your branding and your programming, the same as on air." },
      { title: "Kept running", description: "We monitor the stream and fix problems before your listeners notice." },
    ],
    cta: "Ask about Easy Stream",
    draft: true,
  },
];

// The networks, carried over from the current site.
export const networks = [
  {
    id: "news",
    product: "news",
    name: "The News Flash",
    title: "Your town. Your stories.",
    description:
      "“The News Flash” delivers quality local news to our media partners. Our anchors focus on one thing: “Your town. Your stories.” Local stories that impact the lives of your listeners, not politics. We keep your community informed on the events that impact their lives. “The News Flash” reinforces our commitment to local content.",
    logo: { src: "assets/img/newsflash.png", alt: "The News Flash Radio Network", width: 1200, height: 1200 },
    action: { href: "contact/", label: "Add The News Flash" },
  },
  {
    id: "sports",
    product: "sports",
    name: "The Sports Flash",
    since: "Est. 2002",
    title: "Your teams. Your scores.",
    description:
      "Since 2002, “The Sports Flash” has delivered customized, local sports reports for media companies across the country, focusing on one thing: “Your teams. Your scores.” We drill down for the content that matters most to your listeners. Yes! That includes high school sports.",
    bullets: [
      "Headline-oriented updates that fit sports and news-talk stations, and all formats: adult contemporary, Christian talk, classic hits, classic rock, country, Hot AC, religious and many more",
      "Fully integrated into your station, using your station branding and music beds",
      "We'll even cross-promote your play-by-play broadcasts",
    ],
    logo: { src: "assets/img/sportsflash.png", alt: "The Sports Flash Radio Network", width: 1200, height: 1200 },
    action: { href: "contact/", label: "Add The Sports Flash" },
  },
  {
    id: "weather",
    product: "weather",
    name: "The Weather Flash",
    title: "Your town. Your weather.",
    description:
      "There's nothing more local than the weather, impacting audiences all day, every day. That's why “The Weather Flash” delivers 24/7/365 content with hourly updates that include current conditions, temperature, watches, and warnings. We keep audiences informed when conditions change.",
    logo: { src: "assets/img/weatherflash.png", alt: "The Weather Flash Radio Network", width: 1200, height: 1200 },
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

export const cta = {
  title: "Ready to make your station easier to run?",
  description: "Tell us about your station and we'll show you what Flash Networks can do for it.",
};

export const contact = {
  title: "Contact us",
  intro: "For Robot Radio, Easy Traffic, Easy Stream, or customized local content for your radio station, please contact Founder & Chief Executive Officer Mike Sinnott.",
  sentNote: "Your email app should open with your message. If it doesn't, email mike@flashnetworks.net.",
};
