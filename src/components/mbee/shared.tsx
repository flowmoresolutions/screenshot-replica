import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Menu, X, Plus, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { categories, contact, faqs, steps, testimonials } from "@/lib/content";
import { photo } from "@/lib/photos";
const navigation = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Custom Design", to: "/custom-jewelry" },
  { name: "Gallery", to: "/gallery" },
  { name: "Testimonials", to: "/testimonials" },
  { name: "Contact", to: "/contact" },
] as const;
export function Header() {
  const [mobile, setMobile] = useState(false);
  const [jewelry, setJewelry] = useState(false);
  const close = () => {
    setMobile(false);
    setJewelry(false);
  };
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" onClick={close} aria-label="M Bee Jewelry home">
          <img className="brand-logo" src={photo(28).src} alt="M Bee Jewelry" />
        </Link>
        <nav aria-label="Main navigation" className="desktop-nav">
          {navigation.slice(0, 2).map((n) => (
            <Link key={n.to} to={n.to} className="nav-link">
              {n.name}
            </Link>
          ))}
          <div className="nav-dropdown" data-open={jewelry}>
            <Button
              variant="text"
              className="nav-link"
              aria-expanded={jewelry}
              onClick={() => setJewelry(!jewelry)}
            >
              Jewelry <ChevronDown size={12} />
            </Button>
            <div className="mega-menu">
              <Link to="/jewelry" onClick={close}>
                Explore All Jewelry <ArrowRight size={14} />
              </Link>
              {categories.map((c) => (
                <Link key={c.path} to={c.path} onClick={close}>
                  {c.name}
                </Link>
              ))}
              <Link to="/jewelry-sourcing" onClick={close}>
                Jewelry Sourcing
              </Link>
              <Link to="/jewelry-care" onClick={close}>
                Jewelry Care & Repairs
              </Link>
            </div>
          </div>
          {navigation.slice(2).map((n) => (
            <Link key={n.to} to={n.to} className="nav-link">
              {n.name}
            </Link>
          ))}
        </nav>
        <Button variant="editorial" className="header-connect" asChild>
          <Link to="/contact">
            Let’s Connect <ArrowRight />
          </Link>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-toggle"
          onClick={() => setMobile(!mobile)}
          aria-label={mobile ? "Close menu" : "Open menu"}
          aria-expanded={mobile}
        >
          {mobile ? <X /> : <Menu />}
        </Button>
      </div>
      {mobile && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.slice(0, 2).map((n) => (
            <Link to={n.to} key={n.to} onClick={close}>
              {n.name}
            </Link>
          ))}
          <Button variant="ghost" onClick={() => setJewelry(!jewelry)} aria-expanded={jewelry}>
            Jewelry <ChevronDown />
          </Button>
          {jewelry && (
            <div className="mobile-submenu">
              <Link to="/jewelry" onClick={close}>
                Explore All Jewelry
              </Link>
              {categories.map((c) => (
                <Link to={c.path} key={c.path} onClick={close}>
                  {c.name}
                </Link>
              ))}
              <Link to="/jewelry-sourcing" onClick={close}>
                Jewelry Sourcing
              </Link>
              <Link to="/jewelry-care" onClick={close}>
                Care & Repairs
              </Link>
            </div>
          )}
          {navigation.slice(2).map((n) => (
            <Link to={n.to} key={n.to} onClick={close}>
              {n.name}
            </Link>
          ))}
          <Button variant="editorial" asChild>
            <Link to="/contact" onClick={close}>
              Let’s Connect <ArrowRight />
            </Link>
          </Button>
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" aria-label="M Bee Jewelry home">
              <img className="brand-logo" src={photo(28).src} alt="M Bee Jewelry" loading="lazy" />
            </Link>
            <p>
              A personalized approach to fine jewelry through thoughtful sourcing, custom design and
              exceptional client care.
            </p>
          </div>
          <div>
            <h3>Discover</h3>
            <div className="footer-links">
              <Link to="/about">About Megan</Link>
              <Link to="/custom-jewelry">Custom Jewelry</Link>
              <Link to="/gallery">Gallery</Link>
              <Link to="/testimonials">Client Stories</Link>
              <Link to="/faq">Frequently Asked Questions</Link>
            </div>
          </div>
          <div>
            <h3>Jewelry & Services</h3>
            <div className="footer-links">
              {categories.map((c) => (
                <Link to={c.path} key={c.path}>
                  {c.name}
                </Link>
              ))}
              <Link to="/jewelry-sourcing">Jewelry Sourcing</Link>
              <Link to="/jewelry-care">Care & Repairs</Link>
            </div>
          </div>
          <div>
            <h3>Let’s Connect</h3>
            <div className="footer-links">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href="tel:+14152154205">{contact.phone}</a>
              <span>Denver, Colorado</span>
              <span>{contact.hours}</span>
              <span>{contact.weekends}</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} M Bee Jewelry LLC. All rights reserved.</span>
          <span>Fine jewelry. Personal by design.</span>
        </div>
      </div>
    </footer>
  );
}
export function CTA() {
  return (
    <section className="final-cta">
      <div className="eyebrow">Made personal. Made meaningful.</div>
      <h2>Let’s Create Something Meaningful.</h2>
      <p>
        M Bee Jewelry is your personal jewelry concierge. Whether you have a clear vision or need a
        little inspiration, Megan will help you find or create something uniquely yours.
      </p>
      <Button variant="editorial" asChild>
        <Link to="/contact">
          Start Your Jewelry Journey <ArrowRight />
        </Link>
      </Button>
    </section>
  );
}
export function PageHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="container page-heading">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / {label}
      </div>
      <div className="eyebrow eyebrow-lg">M Bee Jewelry · {label}</div>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}
export function Categories() {
  return (
    <div className="category-grid">
      {categories.map((c) => (
        <Link to={c.path} className="category-card" key={c.path}>
          <img
            className="category-image"
            src={photo(c.image).src}
            alt={photo(c.image).alt}
            loading="lazy"
          />
          <h3>
            {c.name}
            <ArrowRight size={16} />
          </h3>
        </Link>
      ))}
    </div>
  );
}
export function Process() {
  return (
    <section className="section container">
      <div className="eyebrow">Thoughtfully guided, from start to finish</div>
      <h2>
        A More Personal Way to
        <br />
        Find Your Perfect Piece.
      </h2>
      <div className="process">
        {steps.map((s, i) => (
          <div className="process-item" key={s.name}>
            <span className="number">0{i + 1}</span>
            <h3>{s.name}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export function FAQs({ preview = false }: { preview?: boolean }) {
  return (
    <div className="faq-list">
      {faqs.slice(0, preview ? 3 : faqs.length).map((f) => (
        <details key={f.question} className="faq-item">
          <summary>
            {f.question}
            <Plus size={17} />
          </summary>
          <p>{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
export function QuoteFeature() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index] ?? testimonials[0];
  return (
    <section className="quote-feature container">
      <div className="eyebrow">A little love from our clients</div>
      <blockquote>“{t.text}”</blockquote>
      <div className="quote-attribution">
        {t.name} · {t.location}
      </div>
      <div className="quote-controls">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Previous testimonial"
          onClick={() => setIndex((index + 2) % 3)}
        >
          <ArrowLeft />
        </Button>
        <span className="text-muted-foreground text-xs">0{index + 1} / 03</span>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Next testimonial"
          onClick={() => setIndex((index + 1) % 3)}
        >
          <ArrowRight />
        </Button>
      </div>
    </section>
  );
}
