import './App.css';

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Bloom & Blossom 🌸</h2>
      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#flowers">Flowers</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>
      <button className="nav-button">Shop Now</button>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-subtitle">WELCOME TO BLOOM & BLOSSOM</p>
        <h1>
          Flowers Make
          <br />
          Life More <span>Beautiful</span>
        </h1>
        <p>
          Discover the beauty of fresh flowers.
          Make every moment special with our
          beautiful floral collections.
        </p>
        <button className="hero-button">Explore Flowers</button>
      </div>
    </section>
  );
}

function FeaturedFlowers() {
  const flowers = [
    {
      name: 'Pink Roses',
      price: '₹499',
      image: 'https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=500'
    },
    {
      name: 'White Tulips',
      price: '₹599',
      image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?w=500'
    },
    {
      name: 'Sunflowers',
      price: '₹399',
      image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=500'
    }
  ];

  return (
    <section className="featured" id="flowers">
      <div className="section-heading">
        <p>OUR COLLECTION</p>
        <h2>Featured Flowers</h2>
        <span>Beautiful blooms for every special moment.</span>
      </div>

      <div className="flower-container">
        {flowers.map((flower, index) => (
          <div className="flower-card" key={index}>
            <img src={flower.image} alt={flower.name} />
            <div className="flower-info">
              <h3>{flower.name}</h3>
              <p>{flower.price}</p>
              <button>Shop Now</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700"
          alt="Beautiful flower arrangement"
        />
      </div>

      <div className="about-content">
        <p className="about-subtitle">ABOUT OUR SHOP</p>
        <h2>
          Bringing Nature's
          <br />
          Beauty to <span>Your Life</span>
        </h2>
        <p>
          At Bloom & Blossom, we believe that flowers
          have the power to make every moment special.
          We offer beautiful and fresh flowers for
          birthdays, celebrations, weddings and
          everyday happiness.
        </p>
        <p>
          Our mission is to spread love, joy and
          happiness through the beauty of flowers.
        </p>
        <button className="about-button">Discover More</button>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const features = [
    {
      icon: '🌷',
      title: 'Fresh Flowers',
      description: 'We provide fresh and beautiful flowers every day.'
    },
    {
      icon: '🚚',
      title: 'Fast Delivery',
      description: 'Get your favourite flowers delivered to your doorstep.'
    },
    {
      icon: '💝',
      title: 'Beautiful Gifts',
      description: 'Make every occasion special with our lovely bouquets.'
    },
    {
      icon: '🌿',
      title: 'Best Quality',
      description: 'We carefully select the finest flowers for you.'
    }
  ];

  return (
    <section className="why-choose" id="why-us">
      <div className="section-heading">
        <p>WHY BLOOM & BLOSSOM</p>
        <h2>Why Choose Us?</h2>
        <span>We make every flower experience special.</span>
      </div>

      <div className="features-container">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-heading">
        <p>GET IN TOUCH</p>
        <h2>Let's Talk Flowers!</h2>
        <span>We would love to hear from you.</span>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Contact Information</h3>
          <p>🌸 Bloom & Blossom</p>
          <p>📍 Karaikudi, Tamil Nadu</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ hello@bloomandblossom.com</p>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" required />
          <textarea placeholder="Your Message" rows="5" required />
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h2>Bloom & Blossom 🌸</h2>

        <p>
          Spreading happiness through beautiful flowers.
          Make every moment bloom!
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#flowers">Flowers</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-social">
          <a href="https://www.instagram.com/">Instagram</a>
          <a href="https://www.facebook.com/">Facebook</a>
          <a href="https://www.pinterest.com/">Pinterest</a>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Bloom & Blossom. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedFlowers />
      <About />
      <WhyChooseUs />
      <Contact />
      <Footer />
    </>
  );
}

export default App;