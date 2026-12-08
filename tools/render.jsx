// Renders every page to static HTML with the Flash design system's React components.
// Run through tools/build.mjs; the generated HTML is committed and served by GitHub Pages as is.
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  MarketingHeader,
  Hero,
  Highlight,
  MarketingSection,
  FeatureGrid,
  ProductShowcase,
  StatBand,
  CtaBand,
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
} from "@flashnetworks/design-system";
import { site, hero, services, networks, stats, pillars, cta, contact } from "./content.mjs";

const year = new Date().getFullYear();

function links(base, isHome) {
  return site.nav
    .filter((l) => isHome || !l.homeOnly)
    .map((l) => ({ label: l.label, href: l.href.startsWith("#") ? l.href : base + l.href }));
}

function Logo({ base }) {
  return <img src={`${base}assets/img/logo.png`} alt="The Flash Networks" width="1600" height="800" className="site-logo" />;
}

function ArrowLink({ href, children }) {
  return (
    <a className="fl-mk-textlink" href={href}>
      {children}
      <svg className="fl-mk-textlink__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </a>
  );
}

// MarketingHeader renders its mobile menu only while open (React state). A static page has no
// React, so the open menu's markup ships in a <template> and assets/js/site.js opens it.
function MenuTemplate({ base, current, isHome }) {
  const cur = current ? base + current : undefined;
  return (
    <template id="site-menu">
      <div className="fl-mk-menu__inner">
        <div className="fl-mk-menu__head">
          <span className="fl-mk-menu__logo" aria-hidden="true">
            <Logo base={base} />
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
        <div className="fl-mk-menu__cta">
          <a className={buttonClasses({ variant: "primary", size: "lg" })} href={`${base}contact/`}>
            {site.ctaLabel}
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
        logo={<Logo base={base} />}
        brandHref={base || "./"}
        links={links(base, isHome)}
        currentHref={current ? base + current : undefined}
        cta={
          <a className={buttonClasses({ variant: "primary", size: "md" })} href={`${base}contact/`}>
            {site.ctaLabel}
          </a>
        }
        skipToContent="#main"
      />
      <MenuTemplate base={base} current={current} isHome={isHome} />
      <main id="main">{children}</main>
      <SiteFooter
        logo={<Logo base={base} />}
        blurb={site.legalEntity}
        columns={[
          { title: "Services", links: services.map((s) => ({ label: s.name, href: `${base}${s.id}/` })) },
          { title: "Networks", links: networks.map((n) => ({ label: n.name, href: `${base}#${n.id}` })) },
        ]}
        contact={site.contact}
        legal={`© ${year} TSF Radio Network, LLC. All rights reserved.`}
      />
    </>
  );
}

function ClosingCta({ base, title = cta.title, description = cta.description, label = site.ctaLabel }) {
  return (
    <CtaBand
      tone="inverse"
      title={title}
      description={description}
      actions={
        <a className={buttonClasses({ variant: "primary", size: "lg" })} href={`${base}contact/`}>
          {label}
        </a>
      }
      details={<ContactDetails items={site.contact} />}
    />
  );
}

function Home() {
  return (
    <Chrome base="" isHome>
      <Hero
        eyebrow={hero.eyebrow}
        title={
          <>
            Local radio, made <Highlight>easy.</Highlight>
          </>
        }
        lede={hero.lede}
        align="start"
        overlay={0.72}
        image={{
          src: "assets/img/bg-hero-2000.jpg",
          srcSet: "assets/img/bg-hero-1000.jpg 1000w, assets/img/bg-hero-2000.jpg 2000w",
          sizes: "100vw",
          width: 2000,
          height: 1333,
        }}
        actions={
          <>
            <a className={buttonClasses({ variant: "primary", size: "lg" })} href="contact/">
              {site.ctaLabel}
            </a>
            <a className={buttonClasses({ variant: "secondary", size: "lg" })} href="#services">
              See what we do
            </a>
          </>
        }
      />
      <MarketingSection id="services" eyebrow="Services" title="Three tools that run the work behind the mic." intro="Built by the team that has produced local content for radio since 2002, and used every day to run our own networks.">
        <ul className="fl-mk-product-cards site-services">
          {services.map((s) => (
            <li key={s.id} className="fl-mk-product-card" data-product={s.product ?? "other"}>
              <p className="fl-mk-product__name">
                <span className="fl-mk-product__rule" aria-hidden="true" />
                <span className="fl-mk-product__label">{s.name}</span>
              </p>
              <h3 className="fl-mk-product-card__title">{s.tagline}</h3>
              <p className="fl-mk-product-card__description">{s.summary}</p>
              <ArrowLink href={`${s.id}/`}>Explore {s.name}</ArrowLink>
            </li>
          ))}
        </ul>
      </MarketingSection>
      <StatBand stats={stats} tone="sunken" label="Flash Networks by the numbers" />
      <MarketingSection id="networks" eyebrow="The networks" title="Customized local news, sports and weather." intro="Flash Networks deliver customized local news, sports, and weather to media companies across the country.">
        <ProductShowcase products={networks} />
      </MarketingSection>
      <MarketingSection tone="sunken" eyebrow="Why stations choose us" title="Local content without the extra work.">
        <FeatureGrid features={pillars} numbered />
      </MarketingSection>
      <ClosingCta base="" />
    </Chrome>
  );
}

function ServicePage({ service }) {
  const base = "../";
  return (
    <Chrome base={base} current={`${service.id}/`}>
      <Hero
        eyebrow={service.name}
        eyebrowVariant="rule"
        title={service.tagline}
        lede={service.lede}
        align="start"
        media={service.logo ? <img src={base + service.logo.src} alt={service.logo.alt} width={service.logo.width} height={service.logo.height} className="site-service-logo" /> : undefined}
        actions={
          <>
            <a className={buttonClasses({ variant: "primary", size: "lg" })} href={`${base}contact/`}>
              {service.cta}
            </a>
            <a className={buttonClasses({ variant: "secondary", size: "lg" })} href="#features">
              What's included
            </a>
          </>
        }
      />
      <MarketingSection id="features" tone="sunken" eyebrow="What's included" title={`Everything ${service.name} does for you.`}>
        <FeatureGrid features={service.features} columns={service.features.length === 4 ? 2 : 3} />
      </MarketingSection>
      <MarketingSection eyebrow="More from Flash Networks" title="Works with the rest of your station.">
        <ul className="fl-mk-product-cards site-services">
          {services
            .filter((s) => s.id !== service.id)
            .map((s) => (
              <li key={s.id} className="fl-mk-product-card" data-product={s.product ?? "other"}>
                <p className="fl-mk-product__name">
                  <span className="fl-mk-product__rule" aria-hidden="true" />
                  <span className="fl-mk-product__label">{s.name}</span>
                </p>
                <h3 className="fl-mk-product-card__title">{s.tagline}</h3>
                <p className="fl-mk-product-card__description">{s.summary}</p>
                <ArrowLink href={`${base}${s.id}/`}>Explore {s.name}</ArrowLink>
              </li>
            ))}
          <li className="fl-mk-product-card" data-product="other">
            <p className="fl-mk-product__name">
              <span className="fl-mk-product__rule" aria-hidden="true" />
              <span className="fl-mk-product__label">The Flash networks</span>
            </p>
            <h3 className="fl-mk-product-card__title">Local news, sports and weather.</h3>
            <p className="fl-mk-product-card__description">Customized updates for your station from The News Flash, The Sports Flash and The Weather Flash.</p>
            <ArrowLink href={`${base}#networks`}>See the networks</ArrowLink>
          </li>
        </ul>
      </MarketingSection>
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
        media={<img src="../assets/img/microphone-map-1000.jpg" srcSet="../assets/img/microphone-map-1000.jpg 1000w, ../assets/img/microphone-map-2000.jpg 2000w" sizes="(min-width: 1024px) 40vw, 100vw" alt="" width="1000" height="750" loading="lazy" />}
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
            <button type="submit" className={buttonClasses({ variant: "primary", size: "lg" })}>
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
      <MarketingSection width="narrow" title="We couldn't find that page" headingLevel={1} intro="The page may have moved. Go back to the home page or get in touch.">
        <div className="site-actions">
          <a className={buttonClasses({ variant: "primary", size: "lg" })} href="./">
            Go to the home page
          </a>
          <a className={buttonClasses({ variant: "secondary", size: "lg" })} href="contact/">
            Contact us
          </a>
        </div>
      </MarketingSection>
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
