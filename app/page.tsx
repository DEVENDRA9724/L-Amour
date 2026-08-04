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

const flowerGuide = [
  {
    name: "Garden roses",
    botanical: "Rosa",
    image: "/flowers/rose-craft.jpg",
    meaning: "Love · gratitude · admiration",
    specialty: "Velvety layers, nuanced colour and a timeless sense of romance.",
    availability: "Often available year-round; premium shades need advance notice.",
    rarity: "Classic / select varieties",
    occasions: "Anniversaries · proposals · heartfelt thank-yous",
    color: "rose",
  },
  {
    name: "Pink lilies",
    botanical: "Lilium",
    image: "/flowers/pink-lilies.jpg",
    meaning: "Admiration · compassion · abundance",
    specialty: "Sculptural blooms that open slowly and become more dramatic each day.",
    availability: "Best through cooler months; pre-ordering is recommended.",
    rarity: "Select seasonal stem",
    occasions: "Milestone birthdays · new beginnings · just because",
    color: "lily",
  },
  {
    name: "Sunflowers",
    botanical: "Helianthus",
    image: "/flowers/sunflower-box.jpg",
    meaning: "Joy · loyalty · adoration",
    specialty: "A bold, high-contrast bloom that instantly brings warmth and energy.",
    availability: "Seasonal and market-led; please confirm when ordering.",
    rarity: "Statement seasonal",
    occasions: "Congratulations · cheering up · friendship",
    color: "sun",
  },
  {
    name: "Gerberas",
    botanical: "Gerbera jamesonii",
    image: "/flowers/pastel-box.jpg",
    meaning: "Cheerfulness · optimism · delight",
    specialty: "Clean graphic petals and a playful spectrum of joyful colours.",
    availability: "Usually available across seasons in a changing colour palette.",
    rarity: "Studio favourite",
    occasions: "Birthdays · celebrations · bright little surprises",
    color: "gerbera",
  },
];

const occasions = [
  { icon: "♥", title: "Romantic love", flowers: "Roses + lilies", note: "Layered, expressive and impossible to ignore." },
  { icon: "☀", title: "Birthday joy", flowers: "Gerberas + sunflowers", note: "Colour-forward flowers with instant happy energy." },
  { icon: "✦", title: "Congratulations", flowers: "Sunflowers + bold roses", note: "A confident arrangement for a brilliant new chapter." },
  { icon: "∞", title: "Thank you", flowers: "Pink roses + seasonal whites", note: "Graceful flowers that communicate heartfelt gratitude." },
  { icon: "↗", title: "New beginnings", flowers: "Lilies + fresh greens", note: "Airy, sculptural and full of possibility." },
  { icon: "☺", title: "Just because", flowers: "Suravi’s seasonal pick", note: "The best kind of surprise needs no calendar date." },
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
          <a href="#flower-guide">Flower guide</a>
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

      <section className="flower-guide section-pad" id="flower-guide">
        <div className="guide-heading">
          <div>
            <p className="eyebrow">Suravi’s flower notes</p>
            <h2>Meet your<br /><em>main characters.</em></h2>
          </div>
          <div className="guide-intro">
            <p>Every stem brings its own mood, movement and meaning. Use this guide to find the flower that says what you feel—or let our botanist choose the most beautiful market-fresh combination.</p>
            <span>Availability is indicative and changes with season, weather and flower-market supply.</span>
          </div>
        </div>

        <div className="flower-card-grid">
          {flowerGuide.map((flower, index) => (
            <article className={`flower-card ${flower.color}`} key={flower.name}>
              <div className="flower-card-image">
                <Image src={flower.image} alt={`${flower.name} arranged by L’Amour Flowers`} fill unoptimized sizes="(max-width: 700px) 90vw, 42vw" />
                <span className="flower-index">0{index + 1}</span>
                <span className="rarity-badge">{flower.rarity}</span>
              </div>
              <div className="flower-card-body">
                <p className="botanical">{flower.botanical}</p>
                <h3>{flower.name}</h3>
                <p className="flower-meaning">{flower.meaning}</p>
                <div className="flower-details">
                  <div><span>Speciality</span><p>{flower.specialty}</p></div>
                  <div><span>Availability</span><p>{flower.availability}</p></div>
                  <div><span>Beautiful for</span><p>{flower.occasions}</p></div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="occasion-guide section-pad" id="occasion-guide">
        <div className="occasion-top">
          <div>
            <p className="eyebrow">The occasion compass</p>
            <h2>What should<br />I send <em>when?</em></h2>
          </div>
          <p>Think less about rules and more about intention. Choose the feeling you want to leave behind; we’ll translate it into flowers.</p>
        </div>
        <div className="occasion-grid">
          {occasions.map((occasion) => (
            <article key={occasion.title}>
              <span className="occasion-icon" aria-hidden="true">{occasion.icon}</span>
              <p>{occasion.title}</p>
              <h3>{occasion.flowers}</h3>
              <small>{occasion.note}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="why-flowers">
        <div className="why-copy">
          <p className="eyebrow">Why flowers?</p>
          <h2>Because feelings<br />deserve <em>form.</em></h2>
          <p className="why-lead">Flowers make an invisible feeling visible. They arrive as colour, scent and surprise—and turn an ordinary day into a story worth remembering.</p>
          <a className="button button-dark" href={instagram} target="_blank" rel="noreferrer">Send a feeling <span>↗</span></a>
        </div>
        <div className="why-reasons">
          <article><span>01</span><div><h3>Say what words cannot</h3><p>A thoughtful bouquet carries love, pride, comfort or gratitude before the card is even opened.</p></div></article>
          <article><span>02</span><div><h3>Create a memory anchor</h3><p>The colour, scent and moment of receiving flowers stay connected long after the petals have gone.</p></div></article>
          <article><span>03</span><div><h3>Make it unmistakably theirs</h3><p>A custom palette and hand-selected stems show that this was chosen for one person—not everyone.</p></div></article>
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
        <div className="footer-topline">
          <div>
            <p className="eyebrow">Made with feeling in Ahmedabad</p>
            <div className="footer-brand">L’Amour <em>Flowers</em></div>
          </div>
          <a className="footer-order" href={instagram} target="_blank" rel="noreferrer">Start an order <span>↗</span></a>
        </div>
        <div className="footer-info">
          <div className="footer-statement">
            <p>Flowers for the words you can’t quite find.</p>
            <span>Hand-tied bouquets · Signature arrangements · Floral workshops</span>
          </div>
          <div className="footer-column">
            <p>Explore</p>
            <a href="#collections">Collections</a>
            <a href="#flower-guide">Flower guide</a>
            <a href="#occasion-guide">Occasion compass</a>
            <a href="#story">Our studio</a>
            <a href="#order">How to order</a>
          </div>
          <div className="footer-column">
            <p>Studio</p>
            <span>Suravi Das</span>
            <small>Founder &amp; Botanist</small>
            <span>Ahmedabad, Gujarat</span>
            <span>Pre-orders only</span>
            <span>Doorstep delivery</span>
          </div>
          <div className="footer-column footer-contact">
            <p>Say hello</p>
            <a href={instagram} target="_blank" rel="noreferrer">Instagram <span>↗</span></a>
            <span>DM us with your date,<br />occasion and budget.</span>
            <small>Flower availability changes with the season and local market.</small>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} L’Amour Flowers</p>
          <p>Luxury floral design studio · Ahmedabad</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
