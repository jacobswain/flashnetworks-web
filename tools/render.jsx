// Renders every page to static HTML with the Flash design system's React components.
// Run through tools/build.mjs; the generated HTML is committed and served by GitHub Pages as is.
//
// Layout language, taken from the two product surfaces Mike likes:
// - Easy Traffic (traffic.flashnetworks.net/app): warm canvas, white cards with hairlines and a soft
//   shadow, semibold titles at app sizes, stat cards divided by hairlines, quiet sentence-case labels.
// - The affiliate portal sign-in (affiliates.flashnetworks.net/login): the khaki indicator bar, the
//   vector wordmark and the broadcast rings, on light surfaces (Mike prefers light backgrounds).
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  MarketingHeader,
  ContactBlock,
  ContactDetails,
  SiteFooter,
  TextField,
  TextAreaField,
  FormLayout,
  FormLayoutItem,
  FormActions,
  FormStatus,
  buttonClasses,
  Card,
  CardHeader,
  StatusBadge,
} from "@flashnetworks/design-system";
import { WORDMARK_VIEWBOX, WORDMARK_TRANSFORM, WORDMARK_D } from "./wordmark.mjs";
import { site, hero, services, networks, stats, pillars, portal, cta, contact } from "./content.mjs";

const year = new Date().getFullYear();
const btn = (variant, size = "lg") => buttonClasses({ variant, size });

function links(base, isHome) {
  return site.nav.map((l) => ({ label: l.label, href: l.href.startsWith("#") ? (isHome ? l.href : `${base}${l.href}`) : base + l.href }));
}

/* ------------------------------------------------------------ brand pieces */

// The vector wordmark from the affiliate portal, colored by CSS.
function Logo({ label = "The Flash Networks", className = "site-logo" }) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} className={className} role="img" aria-label={label} focusable="false">
      <path fill="currentColor" transform={WORDMARK_TRANSFORM} d={WORDMARK_D} />
    </svg>
  );
}

// Concentric "broadcast" rings from the portal's sign-in panel.
function Rings({ className = "site-rings" }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true" focusable="false" fill="none">
      {[
        [60, 2, 0.16],
        [110, 1.25, 0.14],
        [160, 1.25, 0.12],
        [210, 1.25, 0.1],
        [260, 1.25, 0.08],
        [310, 1.25, 0.06],
      ].map(([r, w, o]) => (
        <circle key={r} cx="400" cy="400" r={r} stroke="currentColor" strokeWidth={w} strokeOpacity={o} />
      ))}
      <circle cx="400" cy="400" r="18" fill="currentColor" fillOpacity="0.18" />
    </svg>
  );
}

// Lucide icon paths (the design system's icon set), inlined so the pages need no JS.
const ICONS = {
  "robot-radio": ["M4.9 19.1C1 15.2 1 8.8 4.9 4.9", "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", "M19.1 4.9C23 8.8 23 15.1 19.1 19", "M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"],
  "easy-traffic": ["M8 2v4", "M16 2v4", "M3 10h18", "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "m9 16 2 2 4-4"],
  "easy-stream": ["M2 12h2", "M6 8v8", "M10 5v14", "M14 9v6", "M18 7v10", "M22 12h-2"],
  arrow: ["M5 12h14", "m12 5 7 7-7 7"],
  external: ["M15 3h6v6", "M10 14 21 3", "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"],
  check: ["M20 6 9 17l-5-5"],
  file: ["M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", "M14 2v4a2 2 0 0 0 2 2h4", "M10 9H8", "M16 13H8", "M16 17H8"],
  receipt: ["M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", "M12 17.5v-11"],
  users: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0", "M22 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"],
  "radio-tower": ["M4.9 16.1C1 12.2 1 5.8 4.9 1.9", "M7.8 4.7a6.14 6.14 0 0 0-.8 7.5", "M12 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", "M16.2 4.8c2 2 2.26 5.11.8 7.47", "M19.1 1.9a9.96 9.96 0 0 1 0 14.1", "M9.5 18h5", "m8 22 4-11 4 11"],
};
function Svg({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICONS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

function ArrowLink({ href, children, external = false, stretch = false }) {
  return (
    <a className={stretch ? "site-link site-link--stretch" : "site-link"} href={href}>
      {children}
      <Svg name={external ? "external" : "arrow"} className="site-link__icon" />
    </a>
  );
}

/* ------------------------------------------------------------ layout pieces */

// A page section: one container, one intro (label, title, optional lede), then content.
function Section({ id, label, title, lede, children, className = "" }) {
  const titleId = id ? `${id}-title` : undefined;
  return (
    <section id={id} aria-labelledby={titleId} className={`site-section ${className}`.trim()}>
      <div className="site-container">
        {title ? (
          <header className="site-intro" data-reveal="">
            {label ? <p className="site-label">{label}</p> : null}
            <h2 id={titleId} className="site-h2">
              {title}
            </h2>
            {lede ? <p className="site-lede">{lede}</p> : null}
          </header>
        ) : null}
        {children}
      </div>
    </section>
  );
}

// The page hero: white, with the portal's khaki bar and broadcast rings.
function ShellHero({ label, title, lede, actions, aside }) {
  return (
    <section className="site-hero" aria-labelledby="page-title">
      <div className="site-bar" aria-hidden="true" />
      <Rings />
      <div className="site-container site-hero__grid">
        <div className="site-hero__text">
          {label ? <p className="site-label">{label}</p> : null}
          <h1 id="page-title" className="site-h1">
            {title}
          </h1>
          <p className="site-hero__lede">{lede}</p>
          <div className="site-actions">{actions}</div>
        </div>
        {aside ? <div className="site-hero__aside">{aside}</div> : null}
      </div>
    </section>
  );
}

// The hero's right column: a station's day across the three services, drawn with Card and StatusBadge.
// Illustrative, so it carries no figures.
function AppPreview() {
  const rows = [
    { service: "robot-radio", item: "Morning sports update", status: "Delivered", tone: "success" },
    { service: "robot-radio", item: "Local news, 7:00 AM ET", status: "Delivered", tone: "success" },
    { service: "easy-traffic", item: "Spring promo order", status: "Accepted", tone: "success" },
    { service: "easy-traffic", item: "Tomorrow's log", status: "Scheduled", tone: "info" },
    { service: "easy-stream", item: "Spot break, 8:20 AM ET", status: "Inserted", tone: "success" },
  ];
  return (
    <Card className="site-preview" aria-label="Example: a station's day with Flash Networks">
      <CardHeader title="Today at your station" description="Content, orders and stream" headingLevel={2} />
      <ul className="site-preview__list">
        {rows.map((r) => (
          <li key={r.item} className="site-preview__row">
            <span className="site-preview__icon">
              <Svg name={r.service} />
            </span>
            <span className="site-preview__text">
              <span className="site-preview__item">{r.item}</span>
              <span className="site-preview__service">{services.find((s) => s.id === r.service).name}</span>
            </span>
            <StatusBadge tone={r.tone}>{r.status}</StatusBadge>
          </li>
        ))}
      </ul>
    </Card>
  );
}

// Service-page hero card: the product's name (or logo) and what it does, as an app card.
function ServicePreview({ service, base }) {
  return (
    <Card className="site-preview" aria-label={`${service.name} at a glance`}>
      <div className="site-preview__head">
        {service.logo ? (
          <img className="site-preview__logo" src={base + service.logo.src} alt={service.logo.alt} width={service.logo.width} height={service.logo.height} />
        ) : (
          <span className="site-preview__brand">
            <span className="site-icon">
              <Svg name={service.id} />
            </span>
            <span>
              <span className="site-preview__name">{service.name}</span>
              <span className="site-preview__service">by Flash Networks</span>
            </span>
          </span>
        )}
      </div>
      <ul className="site-preview__list">
        {service.features.slice(0, 4).map((f) => (
          <li key={f.title} className="site-preview__row site-preview__row--check">
            <span className="site-pillar__icon">
              <Svg name="check" />
            </span>
            <span className="site-preview__item">{f.title}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function ServiceCard({ s, base }) {
  return (
    <li className="site-card site-card--link" data-reveal="">
      <span className="site-icon">
        <Svg name={s.id} />
      </span>
      <p className="site-card__label">{s.name}</p>
      <h3 className="site-h3">{s.tagline}</h3>
      <p className="site-card__text">{s.summary}</p>
      <ArrowLink href={`${base}${s.id}/`} stretch>
        Explore {s.name}
      </ArrowLink>
    </li>
  );
}

// Four figures in one card divided by hairlines, like Easy Traffic's overview.
function StatStrip() {
  return (
    <ul data-reveal="" className="site-stats" aria-label="Flash Networks by the numbers">
      {stats.map((st) => (
        <li key={st.label} className="site-stat">
          <p className="site-stat__value">
            {st.value}
            {st.suffix ?? ""}
          </p>
          <p className="site-stat__label">{st.label}</p>
          <p className="site-stat__hint">{st.hint}</p>
        </li>
      ))}
    </ul>
  );
}

// A picture of the affiliate portal: a station's page, drawn like the hero's app card.
// Illustrative, so it carries no figures or real call letters.
function PortalPreview() {
  const rows = [
    { icon: "robot-radio", item: "Programming", detail: "The News Flash, The Sports Flash", status: "Active", tone: "success" },
    { icon: "file", item: "Files", detail: "Morning sports update", status: "New", tone: "info" },
    { icon: "receipt", item: "Billing", detail: "This month's invoice", status: "Paid", tone: "success" },
    { icon: "users", item: "Contacts", detail: "GM, engineering, traffic, billing", status: "Up to date", tone: "neutral" },
  ];
  return (
    <div className="site-portal" aria-hidden="true">
      <div className="site-portal__bar" />
      <div className="site-portal__top">
        <Logo className="site-portal__logo" />
        <span className="site-portal__tag">Affiliate portal</span>
      </div>
      <div className="site-portal__station">
        <span className="site-portal__avatar">
          <Svg name="radio-tower" />
        </span>
        <span>
          <span className="site-portal__name">Your station</span>
          <span className="site-preview__service">Signed in as General Manager</span>
        </span>
      </div>
      <ul className="site-preview__list">
        {rows.map((r) => (
          <li key={r.item} className="site-preview__row">
            <span className="site-preview__icon">
              <Svg name={r.icon} />
            </span>
            <span className="site-preview__text">
              <span className="site-preview__item">{r.item}</span>
              <span className="site-preview__service">{r.detail}</span>
            </span>
            <StatusBadge tone={r.tone}>{r.status}</StatusBadge>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ClosingCta({ base, title = cta.title, description = cta.description, label = site.ctaLabel }) {
  return (
    <section className="site-section site-section--cta" aria-labelledby="cta-title">
      <div className="site-container">
        <div className="site-cta" data-reveal="">
          <div className="site-cta__text">
            <h2 id="cta-title" className="site-h2">
              {title}
            </h2>
            <p className="site-lede">{description}</p>
          </div>
          <div className="site-cta__side">
            <a className={btn("primary")} href={`${base}contact/`}>
              {label}
            </a>
            <ContactDetails items={site.contact} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ chrome */

// MarketingHeader renders its phone menu only while open (React state). A static page has no React,
// so the open menu's markup ships in a <template> and assets/js/site.js opens it.
function MenuTemplate({ base, current, isHome }) {
  const cur = current ? base + current : undefined;
  return (
    <template id="site-menu">
      <div className="fl-mk-menu__inner">
        <div className="fl-mk-menu__head">
          <span className="fl-mk-menu__logo" aria-hidden="true">
            <Logo />
          </span>
          <button type="button" className="fl-mk-header__toggle" aria-label="Close menu" data-menu-close="">
            <svg className="fl-mk-header__toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
        <nav aria-label="Main" className="fl-mk-menu__nav">
          <ul className="fl-mk-menu__links">
            {links(base, isHome).map((l) => (
              <li key={l.href}>
                <a className="fl-mk-menu__link" href={l.href} aria-current={l.href === cur ? "page" : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="fl-mk-menu__cta site-menu-cta">
          <a className={btn("primary")} href={`${base}contact/`}>
            {site.ctaLabel}
          </a>
          <a className={btn("secondary")} href={site.portalUrl}>
            {portal.login}
          </a>
        </div>
      </div>
    </template>
  );
}

function Chrome({ base, current, isHome = false, children }) {
  return (
    <>
      <MarketingHeader
        logo={<Logo />}
        brandHref={base || "./"}
        links={links(base, isHome)}
        currentHref={current ? base + current : undefined}
        cta={
          <div className="site-header-actions">
            <a className={btn("ghost", "md")} href={site.portalUrl}>
              {portal.login}
            </a>
            <a className={btn("primary", "md")} href={`${base}contact/`}>
              {site.ctaLabel}
            </a>
          </div>
        }
        skipToContent="#main"
      />
      <MenuTemplate base={base} current={current} isHome={isHome} />
      <main id="main">{children}</main>
      <SiteFooter
        className="site-footer"
        logo={<Logo />}
        blurb={site.legalEntity}
        columns={[
          { title: "Services", links: services.map((s) => ({ label: s.name, href: `${base}${s.id}/` })) },
          {
            title: "Company",
            links: [
              { label: "Networks", href: `${base}#networks` },
              { label: portal.login, href: site.portalUrl },
              { label: "Contact", href: `${base}contact/` },
            ],
          },
        ]}
        contact={site.contact}
        legal={`© ${year} TSF Radio Network, LLC. All rights reserved.`}
      />
    </>
  );
}

/* ------------------------------------------------------------ pages */

function Home() {
  return (
    <Chrome base="" isHome>
      <ShellHero
        title={hero.title}
        lede={hero.lede}
        actions={
          <>
            <a className={btn("primary")} href="contact/">
              {site.ctaLabel}
            </a>
            <a className={btn("secondary")} href="#services">
              See our services
            </a>
          </>
        }
        aside={<AppPreview />}
      />

      <Section id="services" label="Services" title="Three tools that run the work behind the mic." lede="Built by the team that has produced local content for radio since 2002, and used every day to run our own networks.">
        <ul className="site-grid site-grid--3">
          {services.map((s) => (
            <ServiceCard key={s.id} s={s} base="" />
          ))}
        </ul>
      </Section>

      <Section id="networks" label="Networks" title="Customized local news, sports and weather." lede="Updates produced for your market and voiced to sound like part of your station.">
        <StatStrip />
        <ul className="site-grid site-grid--3">
          {networks.map((n) => (
            <li key={n.id} className="site-card site-card--network site-card--link" data-reveal="">
              <div className="site-card__media">
                <img src={n.logo.src} alt={n.logo.alt} width={n.logo.width} height={n.logo.height} loading="lazy" />
              </div>
              <div className="site-card__body">
                <p className="site-card__label">
                  {n.name}
                  {n.since ? <span className="site-card__since">{n.since}</span> : null}
                </p>
                <h3 className="site-h3">{n.title}</h3>
                <p className="site-card__text">{n.summary}</p>
                <ArrowLink href="contact/" stretch>
                  {n.action.label}
                </ArrowLink>
              </div>
            </li>
          ))}
        </ul>
        <ul className="site-pillars" data-reveal="">
          {pillars.map((p) => (
            <li key={p.title} className="site-pillar">
              <span className="site-pillar__icon">
                <Svg name="check" />
              </span>
              <div>
                <h3 className="site-pillar__title">{p.title}</h3>
                <p className="site-pillar__text">{p.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <section id="affiliates" aria-labelledby="affiliates-title" className="site-section">
        <div className="site-container site-split">
          <div className="site-split__text" data-reveal="">
            <p className="site-label">{portal.eyebrow}</p>
            <h2 id="affiliates-title" className="site-h2">
              {portal.title}
            </h2>
            <p className="site-lede">{portal.intro}</p>
            <ul className="site-checklist">
              {portal.features.map((f) => (
                <li key={f.title}>
                  <span className="site-pillar__icon">
                    <Svg name="check" />
                  </span>
                  <span>
                    <strong>{f.title}.</strong> {f.description}
                  </span>
                </li>
              ))}
            </ul>
            <div className="site-actions">
              <a className={btn("primary")} href={site.portalUrl}>
                {portal.login}
              </a>
              <a className={btn("secondary")} href="contact/">
                Become an affiliate
              </a>
            </div>
          </div>
          <PortalPreview />
        </div>
      </section>

      <ClosingCta base="" />
    </Chrome>
  );
}

function ServicePage({ service }) {
  const base = "../";
  return (
    <Chrome base={base} current={`${service.id}/`}>
      <ShellHero
        label={service.name}
        title={service.tagline}
        lede={service.lede}
        actions={
          <>
            <a className={btn("primary")} href={`${base}contact/`}>
              {service.cta}
            </a>
            <a className={btn("secondary")} href="#features">
              What's included
            </a>
          </>
        }
        aside={<ServicePreview service={service} base={base} />}
      />
      <Section id="features" label="What's included" title={`Everything ${service.name} does for you.`}>
        <ul data-reveal="" className={`site-feature-panel site-feature-panel--${service.features.length % 3 === 0 ? 3 : 2}`}>
          {service.features.map((f) => (
            <li key={f.title} className="site-feature">
              <h3 className="site-feature__title">{f.title}</h3>
              <p className="site-feature__text">{f.description}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section label="More from Flash Networks" title="Works with the rest of your station.">
        <ul className="site-grid site-grid--2">
          {services
            .filter((s) => s.id !== service.id)
            .map((s) => (
              <ServiceCard key={s.id} s={s} base={base} />
            ))}
        </ul>
      </Section>
      <ClosingCta base={base} title={`Ready to try ${service.name}?`} label={service.cta} />
    </Chrome>
  );
}

function Contact() {
  const base = "../";
  return (
    <Chrome base={base} current="contact/">
      <ContactBlock
        title={contact.title}
        headingLevel={1}
        intro={<p>{contact.intro}</p>}
        details={site.contact}
        media={
          <p className="site-contact-portal">
            Already an affiliate? <ArrowLink href={site.portalUrl}>{portal.login}</ArrowLink>
          </p>
        }
      >
        <form className="contact-form" data-to={site.email}>
          <FormLayout columns={2}>
            <TextField label="First name" name="fname" autoComplete="given-name" required />
            <TextField label="Last name" name="lname" autoComplete="family-name" required />
            <FormLayoutItem span="full">
              <TextField label="Email" name="email" type="email" autoComplete="email" required />
            </FormLayoutItem>
            <FormLayoutItem span="full">
              <TextField label="Station or company" name="station" autoComplete="organization" optional />
            </FormLayoutItem>
            <FormLayoutItem span="full">
              <TextAreaField label="Message" name="message" rows={6} required />
            </FormLayoutItem>
          </FormLayout>
          <FormActions align="start">
            <button type="submit" className={btn("primary")}>
              Send message
            </button>
          </FormActions>
          <div className="contact-form__note" hidden>
            <FormStatus tone="info">{contact.sentNote}</FormStatus>
          </div>
        </form>
      </ContactBlock>
    </Chrome>
  );
}

function NotFound() {
  // 404.html is served at any depth, so build.mjs adds <base href> for the site root.
  return (
    <Chrome base="">
      <ShellHero
        title="We couldn't find that page."
        lede="The page may have moved. Go back to the home page or get in touch."
        actions={
          <>
            <a className={btn("primary")} href="./">
              Go to the home page
            </a>
            <a className={btn("secondary")} href="contact/">
              Contact us
            </a>
          </>
        }
      />
    </Chrome>
  );
}

export const pages = [
  { file: "index.html", path: "", title: `${site.title} | Robot Radio, Easy Traffic, Easy Stream`, description: site.description, element: <Home /> },
  ...services.map((s) => ({ file: `${s.id}/index.html`, path: `${s.id}/`, depth: 1, title: `${s.name} | ${site.title}`, description: s.summary, element: <ServicePage service={s} /> })),
  { file: "contact/index.html", path: "contact/", depth: 1, title: `Contact | ${site.title}`, description: contact.intro, element: <Contact /> },
  { file: "404.html", path: null, notFound: true, title: `Page not found | ${site.title}`, description: site.description, element: <NotFound /> },
];

export const render = (el) => renderToStaticMarkup(el);
