import CarConfigurator from '@/components/CarConfigurator';
import PageProgress from '@/components/PageProgress';
import { cars } from '@/data/cars';

const inventoryHighlights = [
  {
    title: 'Concierge delivery',
    body: 'White-glove delivery with orientation, home charging setup, and digital key handoff on your schedule.'
  },
  {
    title: 'Flexible ownership',
    body: 'Lease, subscription, or purchase programs designed to fit how you drive, with transparent pricing.'
  },
  {
    title: 'Battery confidence',
    body: '10-year battery assurance plus over-the-air updates keep performance at its peak.'
  }
];

const faqItems = [
  {
    question: 'How accurate is the pricing shown?',
    answer:
      'The configurator displays live MSRP with trim, paint, and package adjustments. Taxes, registration, destination, and incentives vary by location and will be confirmed by your specialist.'
  },
  {
    question: 'Can I save or share my build?',
    answer:
      'Absolutely. After you finish a configuration, select “Request a concierge quote” and we’ll email a sharable build sheet that you can revisit or send to friends and family.'
  },
  {
    question: 'What is the typical delivery window?',
    answer:
      'Most Aurora builds arrive within 21–35 days depending on model and customizations. Your concierge will coordinate real-time updates, transport tracking, and at-home delivery.'
  }
];

export default function HomePage() {
  return (
    <main className="page">
      <PageProgress />
      <section className="dealership-hero">
        <div className="dealership-hero__content">
          <span className="dealership-hero__eyebrow">Aurora Motors Dealership</span>
          <h1 className="dealership-hero__title">
            Craft your next drive with the Aurora build studio.
          </h1>
          <p className="dealership-hero__subtitle">
            Explore a curated lineup of electrified vehicles, tailor every detail, and see transparent
            pricing with every choice. Our team delivers concierge support from configuration to
            delivery day.
          </p>
          <div className="dealership-hero__actions">
            <a href="#configurator" className="dealership-button dealership-button--primary">
              Start building
            </a>
            <a href="#ownership" className="dealership-button dealership-button--ghost">
              Meet your concierge
            </a>
          </div>
          <nav className="dealership-hero__tags" aria-label="Page sections">
            <a href="#configurator" className="dealership-hero__tag">
              Configurator
            </a>
            <a href="#ownership" className="dealership-hero__tag">
              Ownership
            </a>
            <a href="#contact" className="dealership-hero__tag">
              Concierge
            </a>
            <a href="#faq" className="dealership-hero__tag">
              FAQs
            </a>
          </nav>
        </div>
        <div className="dealership-hero__stats">
          <article className="dealership-hero__stat">
            <span className="dealership-hero__stat-label">Average delivery</span>
            <span className="dealership-hero__stat-value">21 days</span>
            <p className="dealership-card__body">
              Coordinated transport with real-time tracking and at-home orientation.
            </p>
          </article>
          <article className="dealership-hero__stat">
            <span className="dealership-hero__stat-label">Charging network</span>
            <span className="dealership-hero__stat-value">1,800+</span>
            <p className="dealership-card__body">
              Access ultra-fast 350kW stations across North America with trip planning built in.
            </p>
          </article>
          <article className="dealership-hero__stat">
            <span className="dealership-hero__stat-label">Customer satisfaction</span>
            <span className="dealership-hero__stat-value">4.9 / 5</span>
            <p className="dealership-card__body">
              Transparent pricing, proactive updates, and curated delivery experiences.
            </p>
          </article>
          <article className="dealership-hero__stat">
            <span className="dealership-hero__stat-label">Test drive cities</span>
            <span className="dealership-hero__stat-value">28</span>
            <p className="dealership-card__body">
              Boutique studios with guided drives and immersive technology showcases.
            </p>
          </article>
        </div>
      </section>

      <CarConfigurator models={cars} />

      <section className="dealership-section" id="ownership">
        <h2 className="dealership-section__title">Ownership that fits your journey</h2>
        <p className="dealership-section__subtitle">
          Whether you are joining Aurora Motors for your first electric experience or expanding your
          garage, our advisors build a plan around how you live, commute, and explore.
        </p>
        <div className="dealership-grid dealership-grid--three">
          {inventoryHighlights.map((item) => (
            <article key={item.title} className="dealership-card">
              <h3 className="dealership-card__title">{item.title}</h3>
              <p className="dealership-card__body">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dealership-help" id="contact">
        <div>
          <h2 className="dealership-help__title">Ready for your private consultation?</h2>
          <p className="dealership-help__copy">
            Schedule a virtual or in-studio session with our vehicle specialists. We’ll walk through
            your configuration, explain charging options, and map your delivery timeline.
          </p>
        </div>
        <div className="dealership-hero__actions">
          <a href="mailto:concierge@auroramotors.com" className="dealership-button dealership-button--primary">
            Email concierge
          </a>
          <a href="tel:+18335551234" className="dealership-button dealership-button--ghost">
            Call 833-555-1234
          </a>
        </div>
      </section>

      <section className="dealership-section" id="faq">
        <h2 className="dealership-section__title">FAQs</h2>
        <p className="dealership-section__subtitle">
          A few of the questions we hear most often as drivers explore their Aurora build.
        </p>
        <div className="dealership-faq">
          {faqItems.map((item) => (
            <article key={item.question} className="dealership-faq__item">
              <h3 className="dealership-faq__question">{item.question}</h3>
              <p className="dealership-faq__answer">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

