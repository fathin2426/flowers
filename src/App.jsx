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

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedFlowers />
    </>
  );
}

export default App;