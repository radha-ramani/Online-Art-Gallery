import { Link } from "react-router-dom";

function Home() {
  const defaultArtworks = [
    {
      id: 1,
      title: "Colorful Dreams",
      artist: "Rahul Kumar",
      price: 5000,
      category: "Abstract",
      image:
        "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 2,
      title: "Abstract Emotions",
      artist: "Priya Sharma",
      price: 7500,
      category: "Modern Art",
      image:
        "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 3,
      title: "Golden Beauty",
      artist: "Sneha Rao",
      price: 9000,
      category: "Painting",
      image:
        "https://images.unsplash.com/photo-1577083288073-40892c0860a4?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 4,
      title: "Peaceful Nature",
      artist: "Arjun Reddy",
      price: 6200,
      category: "Nature",
      image:
        "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=600&q=80",
    },
  ];

  let adminArtworks = [];

  try {
    adminArtworks = JSON.parse(
      localStorage.getItem("artworks") || "[]"
    );
  } catch {
    adminArtworks = [];
  }

  const featuredArtworks = [
    ...defaultArtworks,
    ...adminArtworks.map((art) => ({
      ...art,
      category: "Featured Artwork",
      image: art.src || "",
    })),
  ].slice(0, 8);

  return (
    <>
      {/* HERO SECTION */}

      <main id="home" className="hero">
        <div className="hero-content">
          <p className="hero-small-text">
            WELCOME TO ONLINE ART GALLERY
          </p>

          <h1>
            Discover Art.
            <br />
            <span>Inspire Your World.</span>
          </h1>

          <p className="hero-description">
            Explore beautiful artworks created by talented
            artists. Discover unique paintings and find
            artwork that inspires you.
          </p>

          <div className="hero-buttons">
            <Link to="/gallery">
              <button className="explore-btn">
                Explore Gallery
              </button>
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1577083288073-40892c0860a4?auto=format&fit=crop&w=800&q=80"
            alt="Featured artwork"
          />
        </div>
      </main>

      {/* GALLERY PREVIEW */}

      <section className="gallery-section">
        <div className="section-title">
          <p>OUR COLLECTION</p>

          <h2>Featured Artworks</h2>

          <span>
            Discover beautiful artworks created by talented artists.
          </span>
        </div>

        <div className="artwork-grid">
          {featuredArtworks.map((art) => (
            <div className="artwork-card" key={art.id}>
              {art.image ? (
                <img
                  src={art.image}
                  alt={art.title}
                />
              ) : (
                <div className="artwork-placeholder">
                  🎨
                </div>
              )}

              <div className="artwork-info">
                <p>{art.category}</p>

                <h3>{art.title}</h3>

                <span>By {art.artist}</span>

                <div className="artwork-bottom">
                  <strong>₹{art.price}</strong>

                  <Link to="/gallery">
                    <button>View</button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* OUR CONTRIBUTION */}

      <section className="our-contribution">
        <h2>Our Contribution</h2>

        <p>🎨 We support artists by showcasing their artwork.</p>

        <p>🌍 We make art easy for everyone to discover.</p>

        <p>❤️ We connect artists with art lovers.</p>
      </section>
    </>
  );
}

export default Home;