import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft, X, Mail } from "lucide-react";
import { useState, useEffect, useRef, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { categories, testimonials, contact, carePolicy } from "@/lib/content";
import { photo, jewelryPhotos } from "@/lib/photos";
import { Categories, CTA, FAQs, PageHeading, Process, QuoteFeature } from "./shared";
export function HomePage() {
  return (
    <>
      <section className="hero">
        <img
          src={photo(18).src}
          alt="A thoughtful collection of gold and diamond rings"
          fetchPriority="high"
        />
        <div className="container hero-content">
          <div className="eyebrow">Your personal fine jewelry concierge</div>
          <h1>
            M Bee Jewelry.
            <br />
            <em>Your story,</em>
            <br />
            beautifully told.
          </h1>
          <p>
            Exceptional jewelry. Personal guidance.
            <br />A beautifully tailored experience.
          </p>
          <div className="hero-actions">
            <Button variant="editorial" asChild>
              <Link to="/jewelry">
                Explore Jewelry <ArrowRight />
              </Link>
            </Button>
            <Button variant="hero" asChild>
              <Link to="/contact">
                Work With Megan <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="hero-note">Denver, Colorado · Personal by design</div>
      </section>
      <section className="intro-band">
        <div className="container">
          <div className="eyebrow">Not just a piece. A personal experience.</div>
          <h2>
            More Than Jewelry.
            <br />A Personal Experience.
          </h2>
          <p>
            The most beautiful jewelry begins with you. At M Bee Jewelry, Megan thoughtfully sources
            and helps create fine jewelry around your style, your budget and the moments that
            matter—without the traditional retail experience.
          </p>
          <Button variant="text" asChild>
            <Link to="/about">
              Discover Our Story <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Find what speaks to you</div>
            <h2>A World of Possibilities.</h2>
          </div>
          <Button variant="text" asChild>
            <Link to="/jewelry">
              Explore All Jewelry <ArrowRight />
            </Link>
          </Button>
        </div>
        <Categories />
      </section>
      <section className="muted-band section">
        <div className="container editorial-split">
          <img src={photo(17).src} alt="Gold rings with colorful gemstones" loading="lazy" />
          <div className="editorial-copy">
            <div className="eyebrow">One of a kind. Just like you.</div>
            <h2>
              Your Vision.
              <br />
              Your Jewelry.
              <br />
              <em>Your Story.</em>
            </h2>
            <p>
              A meaningful milestone. A long-held idea. A design that could only be yours. Megan
              brings a thoughtful eye and personal guidance to every detail, helping turn your
              inspiration into something you will treasure.
            </p>
            <Button variant="text" asChild>
              <Link to="/custom-jewelry">
                Explore Custom Jewelry <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section container editorial-split">
        <div className="editorial-copy">
          <div className="eyebrow">The person behind every piece</div>
          <h2>Meet Megan.</h2>
          <p>Jewelry is personal. So is the person helping you find it.</p>
          <p>
            With a background in engineering, economics and architectural design, Megan brings a
            rare blend of precision and creativity to fine jewelry. But what she loves most is
            getting to know you—and finding the piece that feels perfectly yours.
          </p>
          <Button variant="text" asChild>
            <Link to="/about">
              Get to Know Megan <ArrowRight />
            </Link>
          </Button>
        </div>
        <img src={photo(0).src} className="portrait" alt={photo(0).alt} loading="lazy" />
      </section>
      <div className="muted-band">
        <Process />
      </div>
      <section className="section container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">A little inspiration</div>
            <h2>Beauty, in Every Detail.</h2>
          </div>
          <Button variant="text" asChild>
            <Link to="/gallery">
              View the Gallery <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="gallery-preview">
          {[26, 7, 21].map((id) => (
            <Link to="/gallery" key={id}>
              <img src={photo(id).src} alt={photo(id).alt} loading="lazy" />
            </Link>
          ))}
        </div>
      </section>
      <div className="muted-band">
        <QuoteFeature />
        <div className="text-center pb-12">
          <Button variant="text" asChild>
            <Link to="/testimonials">
              More Client Stories <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
      <section className="section container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">A few things you may be wondering</div>
            <h2>Your Questions, Answered.</h2>
          </div>
          <Button variant="text" asChild>
            <Link to="/faq">
              View All FAQs <ArrowRight />
            </Link>
          </Button>
        </div>
        <FAQs preview />
      </section>
      <CTA />
    </>
  );
}
export function AboutPage() {
  return (
    <>
      <PageHeading
        label="About Megan"
        title="The Story Behind M Bee Jewelry."
        description="A thoughtful eye. A personal connection. A lifelong love of creating something meaningful."
      />
      <section className="container category-editorial">
        <img src={photo(0).src} className="portrait" alt={photo(0).alt} />
        <div>
          <div className="eyebrow">Hello, I’m Megan</div>
          <h2>
            Precision meets
            <br />
            <em>possibility.</em>
          </h2>
          <p>
            I believe the most meaningful jewelry begins with a relationship. Listening to your
            story, understanding what matters to you, and guiding you toward something you love—that
            is the heart of M Bee Jewelry.
          </p>
          <p>
            I graduated from the University of Virginia with degrees in engineering and economics.
            Investment banking taught me technical detail and precision; architectural design and
            construction project management helped shape my eye for aesthetics.
          </p>
          <p>
            Today, I bring that same blend of creativity and attention to detail to your fine
            jewelry experience.
          </p>
        </div>
      </section>
      <section className="section muted-band">
        <div className="container">
          <div className="eyebrow">My journey</div>
          <h2>A passion that became personal.</h2>
          <div className="timeline">
            <div>
              <span className="year">2002</span>
              <h3>A creative beginning.</h3>
              <p>
                Designing jewelry began as a personal hobby, making special pieces for family and
                friends.
              </p>
            </div>
            <div>
              <span className="year">2021</span>
              <h3>A new chapter.</h3>
              <p>
                Entering the jewelry industry revealed a love for client relationships and the joy
                of creating meaningful pieces together.
              </p>
            </div>
            <div>
              <span className="year">2024</span>
              <h3>M Bee Jewelry.</h3>
              <p>
                A business bringing together technical expertise, an eye for beauty and deeply
                personal service.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section container editorial-split">
        <div>
          <div className="eyebrow">My mission & vision</div>
          <h2>
            A different kind of
            <br />
            jewelry experience.
          </h2>
          <p>
            My mission is to help you feel confident and excited about every special purchase. I
            offer jewelry on demand rather than carrying traditional inventory, researching curated
            collections and working with you on custom ideas.
          </p>
          <p>
            Personal attention, transparency and thoughtful quality are at the center of my
            approach. Lower overhead makes competitive pricing possible without the conventional
            showroom experience.
          </p>
          <h3>Relationships, not transactions.</h3>
          <p>
            From inspiration to the final reveal, I want you to feel heard, informed and delighted.
            This is about building trust, one special piece at a time.
          </p>
        </div>
        <img src={photo(27).src} alt="A selection of gold necklaces and earrings" loading="lazy" />
      </section>
      <CTA />
    </>
  );
}
export function CollectionsPage() {
  return (
    <>
      <PageHeading
        label="Jewelry Collections"
        title="Explore the World of M Bee Jewelry."
        description="A collection of possibilities, thoughtfully selected around you. Find your inspiration—and let Megan help with the rest."
      />
      <section className="container pb-20">
        <Categories />
      </section>
      <section className="section muted-band">
        <div className="container editorial-split">
          <img src={photo(25).src} alt="A collection of fine gold jewelry" loading="lazy" />
          <div>
            <div className="eyebrow">Curated for you</div>
            <h2>
              Not a catalog.
              <br />
              <em>A conversation.</em>
            </h2>
            <p>
              Every photograph is an invitation to explore. M Bee Jewelry does not hold conventional
              retail inventory. Megan researches pieces from curated collections, compares options
              and guides you toward jewelry that fits your style and budget.
            </p>
            <Button variant="text" asChild>
              <Link to="/jewelry-sourcing">
                Discover Jewelry Sourcing <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
export function CategoryPage({ name }: { name: string }) {
  const c = categories.find((c) => c.name === name);
  if (!c) return null;
  return (
    <>
      <PageHeading label={c.name} title={c.title} description={c.intro} />
      <section
        className={`container category-editorial ${["Earrings", "Rings"].includes(name) ? "reverse" : ""}`}
      >
        <img src={photo(c.image).src} alt={photo(c.image).alt} />
        <div>
          <div className="eyebrow">{c.name} · Personal by design</div>
          <h2>{c.heading}</h2>
          <p>{c.body}</p>
          <Button variant="text" asChild>
            <Link to="/contact">
              Find Your {name === "Bridal Jewelry" ? "Perfect Piece" : name} <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="section muted-band">
        <div className="container category-details">
          <div>
            <div className="eyebrow">Explore the possibilities</div>
            <h2>
              Beautifully considered.
              <br />
              Thoughtfully selected.
            </h2>
            <p>
              These are inspirations, not an inventory. Megan can help source a piece or guide a
              custom design, tailoring the details to your preferences and budget.
            </p>
          </div>
          <ul>
            {c.options.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <h2>{name === "Bridal Jewelry" ? "A promise in every detail." : "A closer look."}</h2>
          <Button variant="text" asChild>
            <Link to="/gallery">
              Explore the Gallery <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="image-grid">
          {c.images
            .filter((id) => id !== c.image)
            .map((id) => (
              <Link to="/gallery" key={id}>
                <img src={photo(id).src} alt={photo(id).alt} loading="lazy" />
              </Link>
            ))}
        </div>
      </section>
      {name === "Necklaces" && (
        <section className="quote-feature muted-band">
          <div className="container">
            <div className="eyebrow">A necklace, a story, a delighted client</div>
            <blockquote>“{testimonials[0].text}”</blockquote>
            <span className="quote-attribution">Kimberly Boigon · San Francisco</span>
          </div>
        </section>
      )}
      <section className="section container">
        <div className="section-heading">
          <h2>Keep exploring.</h2>
        </div>
        <div className="flex flex-wrap gap-8">
          {categories
            .filter((other) => other.name !== name)
            .map((other) => (
              <Button variant="text" asChild key={other.path}>
                <Link to={other.path}>
                  {other.name} <ArrowRight />
                </Link>
              </Button>
            ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
export function CustomPage() {
  return (
    <>
      <PageHeading
        label="Custom Jewelry"
        title="Designed Around You."
        description="Your inspiration, brought to life through thoughtful guidance, considered details and a truly personal approach."
      />
      <section className="container category-editorial reverse">
        <img src={photo(9).src} alt="A selection of red gemstones in different cuts" />
        <div>
          <div className="eyebrow">Your vision. Your jewelry. Your story.</div>
          <h2>
            Begin with
            <br />
            <em>something meaningful.</em>
          </h2>
          <p>
            A milestone, an idea, a favorite stone. Whatever your starting point, Megan helps you
            explore the possibilities and refine a design that feels unmistakably yours.
          </p>
          <p>
            From consultations and material choices to design details and the final reveal, she
            guides, sources and coordinates the creation of your piece with appropriate jewelry
            partners.
          </p>
          <Button variant="text" asChild>
            <Link to="/contact">
              Discuss Your Design <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
      <div className="muted-band">
        <Process />
      </div>
      <section className="section container category-details">
        <div>
          <div className="eyebrow">Every detail matters</div>
          <h2>
            Choose your
            <br />
            own expression.
          </h2>
          <p>
            Engagement rings, wedding bands, necklaces, bracelets, earrings, personalized gifts and
            statement pieces can all begin with a custom conversation.
          </p>
        </div>
        <div>
          <h3>Materials & gemstones</h3>
          <p>
            Explore yellow, white and rose gold, platinum and sterling silver. Discover diamonds,
            precious gemstones and semi-precious stones, with guidance on the materials that suit
            your design and budget.
          </p>
          <h3>A collaborative creation</h3>
          <p>
            Megan listens to your inspiration, explores design concepts with you, and helps refine
            the final details before coordinating your finished piece.
          </p>
        </div>
      </section>
      <section className="container image-grid pb-20">
        {[16, 24, 15].map((id) => (
          <img src={photo(id).src} alt={photo(id).alt} loading="lazy" key={id} />
        ))}
      </section>
      <CTA />
    </>
  );
}
export function SourcingPage() {
  return (
    <>
      <PageHeading
        label="Jewelry Sourcing"
        title="Finding the Extraordinary."
        description="Sometimes the perfect piece already exists. You simply need the right person to help you find it."
      />
      <section className="container category-editorial">
        <img src={photo(26).src} alt="A thoughtfully arranged selection of fine jewelry" />
        <div>
          <div className="eyebrow">Your personal jewelry concierge</div>
          <h2>
            A world of options.
            <br />
            <em>One thoughtful guide.</em>
          </h2>
          <p>
            Megan begins by understanding your style, preferences, occasion and budget. She then
            researches suitable options, compares quality and details, and presents a curated
            selection for you to consider.
          </p>
          <p>
            No overwhelming showroom. No pressure to choose from what is on hand. Just personal
            guidance and a thoughtful search for the piece that feels right.
          </p>
          <Button variant="text" asChild>
            <Link to="/contact">
              Share What You’re Looking For <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="section muted-band">
        <div className="container">
          <h2>Confidence in every choice.</h2>
          <div className="process">
            {[
              ["Listen", "Understand your preferences, lifestyle and the occasion."],
              ["Research", "Explore suitable options across curated jewelry collections."],
              ["Compare", "Evaluate quality, materials and the details that matter."],
              ["Choose", "Consider selected possibilities with personal guidance."],
            ].map(([name, text], i) => (
              <div className="process-item" key={name}>
                <span className="number">0{i + 1}</span>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
export function CarePage() {
  return (
    <>
      <PageHeading
        label="Jewelry Care & Repairs"
        title="Keep Your Favorite Pieces Beautiful."
        description="Thoughtful care for the jewelry you love, with guidance and ongoing attention from Megan."
      />
      <section className="container category-editorial">
        <img src={photo(2).src} alt="A detailed gold chain bracelet" />
        <div>
          <div className="eyebrow">Care that continues</div>
          <h2>
            A little attention.
            <br />
            <em>Lasting beauty.</em>
          </h2>
          <h3>Cleaning & polishing</h3>
          <p>{carePolicy.cleaning}. Connect with Megan to arrange care for your piece.</p>
          <h3>Jewelry repairs</h3>
          <p>
            {carePolicy.repairEligibility}. The typical timeframe is approximately{" "}
            {carePolicy.repairWeeks[0]}–{carePolicy.repairWeeks[1]} weeks, depending on the repair.
            Megan will provide an estimate after evaluating your jewelry.
          </p>
          <Button variant="text" asChild>
            <Link to="/contact">
              Arrange Jewelry Care <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="section muted-band">
        <div className="container">
          <div className="eyebrow">Everyday care</div>
          <h2>Protect the pieces you treasure.</h2>
          <div className="process">
            {[
              ["Store carefully", "Keep jewelry in a cool, dry place away from direct sunlight."],
              ["Avoid chemicals", "Avoid household cleaners, harsh chemicals and chlorine."],
              [
                "Remove when needed",
                "Take off jewelry before sports, heavy lifting or activities that may damage it.",
              ],
              [
                "Maintain regularly",
                "Arrange regular cleaning and maintenance to preserve its beauty.",
              ],
            ].map(([name, text]) => (
              <div className="process-item" key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
export function TestimonialsPage() {
  return (
    <>
      <PageHeading
        label="Testimonials"
        title="Kind Words from Our Clients."
        description="The pieces are beautiful. The relationships mean even more. A few stories from clients who have shared their jewelry journey with Megan."
      />
      <section className="container pb-20">
        {testimonials.map((t, i) => (
          <article className="testimonial-row" key={t.name}>
            <div>
              <div className="eyebrow">Client story 0{i + 1}</div>
              <h3>{t.name}</h3>
              <p>{t.location}</p>
            </div>
            <blockquote>“{t.text}”</blockquote>
          </article>
        ))}
      </section>
      <CTA />
    </>
  );
}
export function FAQPage() {
  return (
    <>
      <PageHeading
        label="Frequently Asked Questions"
        title="A Little Clarity. A Lot of Possibility."
        description="Your questions about custom jewelry, sourcing and caring for the pieces you treasure."
      />
      <section className="container pb-20">
        <FAQs />
      </section>
      <CTA />
    </>
  );
}
export function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<number | null>(null);
  const modal = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const visible = jewelryPhotos.filter(
    (p) =>
      filter === "All" ||
      p.category === filter ||
      (filter === "Bridal" && [14, 18, 23].includes(p.id)),
  );
  const item = active === null ? null : visible[active];
  useEffect(() => {
    if (active === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    modal.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActive(null);
        opener.current?.focus();
      }
      if (e.key === "ArrowRight") setActive((n) => (n === null ? null : (n + 1) % visible.length));
      if (e.key === "ArrowLeft")
        setActive((n) => (n === null ? null : (n + visible.length - 1) % visible.length));
      if (e.key === "Tab") {
        const controls = modal.current?.querySelectorAll<HTMLButtonElement>("button");
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", key);
    };
  }, [active, visible.length]);
  const close = () => {
    setActive(null);
    opener.current?.focus();
  };
  return (
    <>
      <PageHeading
        label="Gallery"
        title="A Collection of Beautiful Creations."
        description="Explore a selection of jewelry that celebrates personal style, thoughtful design and timeless beauty."
      />
      <section className="container pb-20">
        <div className="gallery-filters" aria-label="Filter jewelry">
          {["All", "Bracelets", "Bridal", "Earrings", "Necklaces", "Rings"].map((f) => (
            <Button
              variant="ghost"
              className="gallery-filter"
              aria-pressed={filter === f}
              key={f}
              onClick={() => {
                setFilter(f);
                setActive(null);
              }}
            >
              {f}
            </Button>
          ))}
        </div>
        <div className="masonry">
          {visible.map((p, i) => (
            <Button
              variant="ghost"
              className="gallery-tile"
              key={p.id}
              aria-label={`Enlarge ${p.alt} ${p.id}`}
              onClick={(e) => {
                opener.current = e.currentTarget;
                setActive(i);
              }}
            >
              <img src={p.src} alt={p.alt} loading="lazy" />
            </Button>
          ))}
        </div>
      </section>
      {item && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Jewelry photograph"
          ref={modal}
          tabIndex={-1}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <Button
            variant="ghost"
            className="lightbox-close"
            size="icon"
            onClick={close}
            aria-label="Close photograph"
          >
            <X />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lightbox-arrow"
            aria-label="Previous photograph"
            onClick={() =>
              setActive((n) => (n === null ? null : (n + visible.length - 1) % visible.length))
            }
          >
            <ArrowLeft />
          </Button>
          <img className="lightbox-image" src={item.src} alt={item.alt} />
          <Button
            variant="ghost"
            size="icon"
            className="lightbox-arrow"
            aria-label="Next photograph"
            onClick={() => setActive((n) => (n === null ? null : (n + 1) % visible.length))}
          >
            <ArrowRight />
          </Button>
          <div className="lightbox-caption">
            {item.alt} · {(active ?? 0) + 1} / {visible.length}
          </div>
        </div>
      )}
      <CTA />
    </>
  );
}
export function ContactPage() {
  const [notice, setNotice] = useState("");
  const [error, setError] = useState(false);
  const [draft, setDraft] = useState("");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const first = String(data.get("first") ?? "").trim();
    const last = String(data.get("last") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!first || !last || !message || !email.includes("@")) {
      setError(true);
      setNotice("Please complete your name, a valid email address and your message.");
      return;
    }
    const interest = String(data.get("interest"));
    const body = `Hello Megan,\n\n${message}\n\n${first} ${last}\nEmail: ${email}\nPhone: ${data.get("phone") || "Not provided"}\nInterest: ${interest}\nBudget: ${data.get("budget") || "Not provided"}`;
    const href = `mailto:${contact.email}?subject=${encodeURIComponent(`Jewelry inquiry — ${interest}`)}&body=${encodeURIComponent(body)}`;
    setDraft(href);
    setError(false);
    setNotice(
      "Your email draft is ready. Open it below and send it from your email app. This inquiry has not been sent by the website.",
    );
  }
  return (
    <>
      <PageHeading
        label="Contact"
        title="Let’s Start a Conversation."
        description="Whether you’re searching for something special, exploring a custom design or simply have a question, Megan would love to hear from you."
      />
      <section className="container contact-layout">
        <div className="contact-details">
          <div className="eyebrow">Personal from the very beginning</div>
          <h2>Connect with Megan.</h2>
          <a href="tel:+14152154205">{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <p className="mt-7 text-muted-foreground">
            Denver, Colorado
            <br />
            {contact.hours}
            <br />
            {contact.weekends}
          </p>
          <img
            src={photo(10).src}
            alt="A jewelry ring worn beside a presentation box"
            loading="lazy"
          />
        </div>
        <form className="inquiry-form" onSubmit={submit}>
          <div className="form-row">
            <Field name="first" label="First Name" required />
            <Field name="last" label="Last Name" required />
          </div>
          <div className="form-row">
            <Field name="email" label="Email Address" type="email" required />
            <Field name="phone" label="Phone Number (optional)" type="tel" />
          </div>
          <div className="form-field">
            <label htmlFor="interest">Jewelry Interest</label>
            <select name="interest" id="interest" required>
              <option value="">Select your interest</option>
              {[
                "Custom Jewelry",
                "Bridal Jewelry",
                "Bracelets",
                "Earrings",
                "Necklaces",
                "Rings",
                "Jewelry Sourcing",
                "Cleaning & Repairs",
                "Other",
              ].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </div>
          <Field name="budget" label="Budget Range (optional)" />
          <div className="form-field">
            <label htmlFor="message">Your Message</label>
            <textarea id="message" name="message" rows={5} required />
          </div>
          <p className="form-notice">
            Direct website delivery is not connected. This form prepares an email for you to review
            and send to Megan.
          </p>
          <div>
            <Button variant="editorial" type="submit">
              Prepare Inquiry Email <Mail />
            </Button>
          </div>
          {notice && (
            <div className={error ? "form-error" : "form-notice"} role={error ? "alert" : "status"}>
              {notice}
            </div>
          )}
          {draft && (
            <Button variant="text" asChild>
              <a href={draft}>
                Open Email Draft <ArrowRight />
              </a>
            </Button>
          )}
        </form>
      </section>
    </>
  );
}
function Field({
  name,
  label,
  type = "text",
  required = false,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} required={required} />
    </div>
  );
}
