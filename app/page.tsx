import Image from "next/image";

const instagram = "https://www.instagram.com/lamour_flowers_amd/";

const collections = [
  {
    number: "01",
    title: "Hand-tied bouquets",
    copy: "Soft, garden-led bunches composed flower by flower for birthdays, milestones and just-because moments.",
    tone: "pink",
  },
  {
    number: "02",
    title: "Signature arrangements",
    copy: "Sculptural boxes, baskets and floral objects that turn the act of gifting into a little piece of theatre.",
    tone: "yellow",
  },
  {
    number: "03",
    title: "Floral workshops",
    copy: "A playful, hands-on session for learning the L’Amour way of colour, composition and flower care.",
    tone: "green",
  },
];

const gallery = [
  { src: "/flowers/pink-lilies.jpg", alt: "Pink lilies and roses wrapped in kraft paper", className: "gallery-a" },
  { src: "/flowers/pastel-box.jpg", alt: "Pastel flower arrangement in a pink handled box", className: "gallery-b" },
  { src: "/flowers/mirror-bouquet.jpg", alt: "Round mirror bouquet edged with sunflowers and roses", className: "gallery-c" },
  { src: "/flowers/pink-wrap.jpg", alt: "Happy customer holding a pink wrapped bouquet", className: "gallery-d" },
  { src: "/flowers/sunflower-box.jpg", alt: "Sunflowers and white flowers arranged in a gift box", className: "gallery-e" },
  { src: "/flowers/rose-craft.jpg", alt: "Florist handcrafting a dense pink rose arrangement", className: "gallery-f" },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="L’Amour Flowers home">
          <span className="brand-mark">L’</span>
          <span className="brand-text">L’AMOUR<br /><small>FLOWERS</small></span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#collections">Collections</a>
          <a href="#story">Our studio</a>
          <a href="#order">How to order</a>
        </nav>
        <a className="mini-cta" href={instagram} target="_blank" rel="noreferrer">
          Order on Instagram <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span>Ahmedabad</span> · Luxury floral studio</p>
          <h1>Flowers<br />that <em>feel</em><br />like <span className="love-pill">love.</span></h1>
          <p className="hero-intro">Designer bouquets and joy-filled arrangements, handcrafted to make somebody’s whole day.</p>
          <div className="hero-actions">
            <a className="button button-dark" href={instagram} target="_blank" rel="noreferrer">Start your order <span>↗</span></a>
            <a className="text-link" href="#gallery">See the flowers <span>↓</span></a>
          </div>
        </div>

        <div className="hero-art" aria-label="A signature L’Amour floral arrangement">
          <div className="sun-bubble" aria-hidden="true">✽</div>
          <div className="hero-photo-wrap">
            <Image className="hero-photo" src="/flowers/pastel-box.jpg" alt="Colourful L’Amour flower arrangement in a pink handled box" fill priority unoptimized sizes="(max-width: 800px) 86vw, 43vw" />
          </div>
          <div className="clay-tag tag-one">made<br />with care</div>
          <div className="clay-tag tag-two">fresh<br />&amp; joyful</div>
          <div className="scribble" aria-hidden="true">a little<br />magic →</div>
        </div>
        <div className="marquee" aria-hidden="true">
          <div><span>HANDCRAFTED IN AHMEDABAD</span><b>✿</b><span>DESIGNER BOUQUETS</span><b>✿</b><span>DOORSTEP DELIVERY</span><b>✿</b><span>HANDCRAFTED IN AHMEDABAD</span></div>
        </div>
      </section>

      <section className="collections section-pad" id="collections">
        <div className="section-heading">
          <p className="eyebrow">The flower menu</p>
          <h2>Made for your<br /><em>big feelings.</em></h2>
          <p>Not ordinary flowers. Personal, expressive pieces designed around the moment and the person.</p>
        </div>
        <div className="collection-grid">
          {collections.map((item) => (
            <article className={`collection-card ${item.tone}`} key={item.number}>
              <span className="card-number">{item.number}</span>
              <div className="card-flower" aria-hidden="true">✿</div>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <a href={instagram} target="_blank" rel="noreferrer" aria-label={`Enquire about ${item.title}`}>Enquire <span>↗</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="story" id="story">
        <div className="story-image">
          <Image src="/flowers/florist.jpg" alt="A L’Amour florist arranging flowers outdoors" fill unoptimized sizes="(max-width: 800px) 100vw, 50vw" />
          <span className="story-sticker">locally<br />made ♥</span>
        </div>
        <div className="story-copy">
          <p className="eyebrow">Our flower philosophy</p>
          <h2>A love language,<br /><em>in full bloom.</em></h2>
          <p className="lead">L’Amour is an Ahmedabad floral design studio for people who want their gifts to feel deeply personal.</p>
          <p>Every bouquet begins with your story. We bring it to life through unexpected colour, playful textures and beautiful seasonal flowers—then hand it over, ready for its main-character moment.</p>
          <div className="founder-line">
            <span className="founder-monogram">SD</span>
            <p><strong>Suravi Das</strong><br />Founder &amp; Botanist</p>
          </div>
          <div className="story-note"><span>✦</span><p><strong>Always made to order</strong><br />Pre-ordering gives us the time to source and compose your flowers with intention.</p></div>
        </div>
      </section>

      <section className="gallery section-pad" id="gallery">
        <div className="gallery-title">
          <h2>Fresh from<br /><em>the studio.</em></h2>
          <a className="button button-light" href={instagram} target="_blank" rel="noreferrer">Follow the flowers <span>↗</span></a>
        </div>
        <div className="gallery-grid">
          {gallery.map((item) => (
            <figure className={item.className} key={item.src}>
              <Image src={item.src} alt={item.alt} fill unoptimized sizes="(max-width: 700px) 92vw, 40vw" />
            </figure>
          ))}
          <div className="gallery-quote"><span>“</span><p>Say it with<br /><em>something beautiful.</em></p></div>
        </div>
      </section>

      <section className="order section-pad" id="order">
        <div className="order-heading">
          <p className="eyebrow">How to order</p>
          <h2>From your heart<br /><em>to their doorstep.</em></h2>
        </div>
        <ol className="steps">
          <li><span>1</span><div><h3>Tell us the story</h3><p>Message us on Instagram with the occasion, date, budget and the feeling you want to create.</p></div></li>
          <li><span>2</span><div><h3>We design the magic</h3><p>We’ll help shape the palette and style, then handcraft your one-of-a-kind floral piece.</p></div></li>
          <li><span>3</span><div><h3>Delivered with love</h3><p>Your flowers are carefully prepared for doorstep delivery across Ahmedabad.</p></div></li>
        </ol>
        <div className="order-cta">
          <div><span>Ready when you are</span><h3>Let’s make<br />someone’s day.</h3></div>
          <a href={instagram} target="_blank" rel="noreferrer" aria-label="Message L’Amour Flowers on Instagram">Message us <span>↗</span></a>
        </div>
      </section>

      <footer>
        <div className="footer-brand">L’Amour <em>Flowers</em></div>
        <div className="footer-meta"><p>Luxury floral design studio<br />Ahmedabad, Gujarat</p><p>Pre-orders only<br />Doorstep delivery</p></div>
        <a href={instagram} target="_blank" rel="noreferrer">Instagram <span>↗</span></a>
        <p className="copyright">© {new Date().getFullYear()} L’Amour Flowers</p>
      </footer>
    </main>
  );
}
