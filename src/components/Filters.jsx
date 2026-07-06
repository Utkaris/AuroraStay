import React from 'react';
import { SlidersHorizontal, MapPin, IndianRupee, Star, RotateCcw } from 'lucide-react';

const CITIES = [
  "Ahmedabad", "Bengaluru", "Chennai", "Delhi", "Goa", 
  "Gurgaon", "Hyderabad", "Jaipur", "Kolkata", "Mumbai", "Noida", "Pune"
];

export default function Filters({ 
  selectedCity, 
  setSelectedCity, 
  minPrice, 
  setMinPrice, 
  maxPrice, 
  setMaxPrice, 
  minRating, 
  setMinRating, 
  sortBy, 
  setSortBy,
  handleReset 
}) {
  return (
    <aside className="filters-sidebar">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
        <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <SlidersHorizontal size={20} color="var(--primary)" />
          Filters
        </h2>
        <button 
          onClick={handleReset}
          className="btn" 
          style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem', backgroundColor: 'transparent', border: 'none', color: 'var(--text-secondary)' }}
          title="Reset all filters"
        >
          <RotateCcw size={12} />
          Reset
        </button>
      </div>

      {/* Location Filter */}
      <div className="filter-section">
        <h3>
          <MapPin size={16} color="var(--primary)" />
          Location
        </h3>
        <select 
          className="select-input" 
          value={selectedCity} 
          onChange={(e) => setSelectedCity(e.target.value)}
        >
          <option value="All">All Locations</option>
          {CITIES.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      {/* Price Range Filter */}
      <div className="filter-section">
        <h3>
          <IndianRupee size={16} color="var(--primary)" />
          Price Range (₹)
        </h3>
        <div className="range-inputs">
          <label>
            Min Price
            <input 
              type="number" 
              placeholder="0" 
              value={minPrice} 
              onChange={(e) => setMinPrice(e.target.value)}
              min="0"
            />
          </label>
          <label>
            Max Price
            <input 
              type="number" 
              placeholder="15000" 
              value={maxPrice} 
              onChange={(e) => setMaxPrice(e.target.value)}
              min="0"
            />
          </label>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="filter-section">
        <h3>
          <Star size={16} color="var(--primary)" />
          Minimum Rating
        </h3>
        <div className="stars-selector">
          {[
            { label: 'All Ratings', value: 0 },
            { label: '4.5 & Up (Excellent)', value: 4.5 },
            { label: '4.0 & Up (Very Good)', value: 4.0 },
            { label: '3.5 & Up (Good)', value: 3.5 },
            { label: '3.0 & Up (Fair)', value: 3.0 }
          ].map(opt => (
            <div 
              key={opt.value}
              className={`stars-option ${minRating === opt.value ? 'active' : ''}`}
              onClick={() => setMinRating(opt.value)}
            >
              <input 
                type="radio" 
                checked={minRating === opt.value} 
                onChange={() => {}} // Controlled by div click
                style={{ cursor: 'pointer', accentColor: 'var(--primary)' }}
              />
              <span>{opt.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sort By Filter */}
      <div className="filter-section">
        <h3>
          <SlidersHorizontal size={16} color="var(--primary)" />
          Sort By
        </h3>
        <select 
          className="select-input" 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Recommended</option>
          <option value="price">Price: Low to High</option>
          <option value="-price">Price: High to Low</option>
          <option value="-rating">Rating: High to Low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </div>
    </aside>
  );
}
