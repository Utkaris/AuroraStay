import React, { useState, useEffect } from 'react';
import { Search, MapPin } from 'lucide-react';

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?crop=entropy&cs=tinysrgb&fit=crop&w=1200&h=400&q=80",
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?crop=entropy&cs=tinysrgb&fit=crop&w=1200&h=400&q=80",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?crop=entropy&cs=tinysrgb&fit=crop&w=1200&h=400&q=80",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?crop=entropy&cs=tinysrgb&fit=crop&w=1200&h=400&q=80"
];

export default function HeroSection({ searchQuery, setSearchQuery, onSearchSubmit }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hero-wrapper">
      <div className="hero-slider">
        {HERO_IMAGES.map((src, index) => (
          <div
            key={index}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
      </div>

      <div className="hero-content">
        <div className="hero-badge">✦ Curated escapes • Boutique stays</div>
        <h2>Discover Elevated Escapes</h2>
        <p>Browse serene beach retreats, skyline suites, and intimate hideaways crafted for unforgettable stays.</p>
        <div className="hero-highlights">
          <span>Oceanfront villas</span>
          <span>City sanctuaries</span>
          <span>Mountain retreats</span>
        </div>

        <div style={{ maxWidth: '500px', margin: '1.5rem auto 0 auto' }}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (onSearchSubmit) onSearchSubmit();
            }}
            className="search-input-wrapper"
          >
            <Search className="search-input-icon" size={18} />
            <input
              type="text"
              placeholder="Search retreats, cities, or vibes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                color: '#0f172a',
                padding: '0.875rem 1rem 0.875rem 2.8rem',
                fontSize: '1rem',
                borderRadius: '50px',
                border: 'none',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)'
              }}
            />
          </form>
        </div>
      </div>
    </div>
  );
}
