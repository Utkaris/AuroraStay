import React from 'react';
import { Star, MapPin, IndianRupee } from 'lucide-react';

export default function HotelCard({ hotel, onViewDetails }) {
  const { name, location, price, rating, thumbnail, description } = hotel;

  // Format price
  const formattedPrice = parseFloat(price || 0).toLocaleString('en-IN', {
    maximumFractionDigits: 0
  });

  return (
    <article className="hotel-card">
      <div className="hotel-card-image">
        <img 
          src={thumbnail || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80'} 
          alt={name} 
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80';
          }}
          loading="lazy"
        />
        <div className="rating-badge">
          <Star size={14} fill="#fbbf24" stroke="#fbbf24" />
          <span>{parseFloat(rating || 0).toFixed(1)}</span>
        </div>
        <div className="location-badge">
          <span>{location}</span>
        </div>
      </div>

      <div className="hotel-card-content">
        <h3 className="hotel-card-title">{name}</h3>
        <p className="hotel-card-desc">{description || 'A beautiful, cozy hotel offering excellent amenities, room service, and comfortable beds for the perfect stay.'}</p>
        
        <div className="hotel-card-footer">
          <div className="hotel-price">
            <span className="price-label">Price per night</span>
            <span className="price-amount" style={{ display: 'flex', alignItems: 'center' }}>
              <IndianRupee size={16} style={{ strokeWidth: 2.5 }} />
              {formattedPrice}
            </span>
          </div>
          <button 
            className="btn btn-primary" 
            style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
            onClick={() => onViewDetails(hotel)}
          >
            Details
          </button>
        </div>
      </div>
    </article>
  );
}
