import React, { useState } from 'react';
import { X, Star, MapPin, IndianRupee, Wifi, Coffee, Award, Tv, Dumbbell, ShieldCheck } from 'lucide-react';
import BookingForm from './BookingForm';

export default function HotelDetailsModal({ hotel, onClose }) {
  if (!hotel) return null;
  const { name, location, price, rating, description, photos, thumbnail } = hotel;

  // Active image in gallery state
  const imgList = photos && photos.length > 0 ? photos : [thumbnail];
  const [activeImg, setActiveImg] = useState(imgList[0]);

  // Handle successful booking simulation
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);

  const handleBookingComplete = (details) => {
    setBookingDetails(details);
    setBookingSuccess(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={18} />
        </button>

        <div className="details-layout">
          {/* Left Side: Images and Description */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Gallery */}
            <div>
              <div className="gallery-container">
                <img 
                  src={activeImg || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80'} 
                  alt={name}
                  className="gallery-main-img" 
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80';
                  }}
                />
              </div>
              {imgList.length > 1 && (
                <div className="gallery-thumbs">
                  {imgList.map((photo, i) => (
                    <img 
                      key={i}
                      src={photo} 
                      alt={`Thumb ${i+1}`}
                      className={`gallery-thumb ${activeImg === photo ? 'active' : ''}`}
                      onClick={() => setActiveImg(photo)}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Description Info */}
            <div className="details-info">
              <div className="details-title-section">
                <h2>{name}</h2>
                <div className="details-location">
                  <MapPin size={16} color="var(--primary)" />
                  <span>{location}</span>
                </div>
              </div>

              <div className="details-meta-badges">
                <div className="details-badge rating">
                  <Star size={14} fill="#d97706" stroke="#d97706" />
                  <span>{parseFloat(rating || 0).toFixed(1)} Rating</span>
                </div>
                <div className="details-badge price">
                  <span>₹{parseFloat(price || 0).toLocaleString('en-IN')} / Night</span>
                </div>
              </div>

              <p className="details-desc">{description || 'A gorgeous, well-appointed destination offering guests the ultimate blend of comfort, style, and utility. Relax in spacious suites, swim in the temperature-controlled infinity pools, and dine on award-winning dishes prepared daily by world-class chefs.'}</p>

              {/* Amenities */}
              <div className="amenities-section">
                <h4>Amenities</h4>
                <div className="amenities-grid">
                  <div className="amenity-item"><Wifi size={16} color="var(--secondary)" /> Free High-Speed WiFi</div>
                  <div className="amenity-item"><Coffee size={16} color="var(--secondary)" /> Complimentary Breakfast</div>
                  <div className="amenity-item"><Tv size={16} color="var(--secondary)" /> Smart TV & Cable</div>
                  <div className="amenity-item"><Dumbbell size={16} color="var(--secondary)" /> Gym Access</div>
                  <div className="amenity-item"><Award size={16} color="var(--secondary)" /> World-Class Spa</div>
                  <div className="amenity-item"><ShieldCheck size={16} color="var(--secondary)" /> 24/7 Security</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Booking Area */}
          <div>
            {!bookingSuccess ? (
              <div className="booking-card">
                <div className="booking-header">Book Your Stay</div>
                <BookingForm 
                  pricePerNight={price} 
                  onBookingComplete={handleBookingComplete} 
                />
              </div>
            ) : (
              <div className="booking-card" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--success)' }}>
                <div className="booking-success-container">
                  <div className="success-icon-circle">
                    <ShieldCheck size={36} />
                  </div>
                  <h3>Booking Confirmed!</h3>
                  <p>Your reservation at <strong>{name}</strong> has been secured successfully.</p>
                  
                  <div style={{ 
                    textAlign: 'left', 
                    width: '100%', 
                    backgroundColor: 'var(--bg-tertiary)', 
                    padding: '1rem', 
                    borderRadius: '8px', 
                    fontSize: '0.85rem',
                    marginBottom: '1.5rem',
                    border: '1px solid var(--border-color)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ color: 'var(--text-tertiary)' }}>Reference:</span>
                      <strong>{bookingDetails?.ref}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ color: 'var(--text-tertiary)' }}>Check-in:</span>
                      <strong>{bookingDetails?.checkIn}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ color: 'var(--text-tertiary)' }}>Check-out:</span>
                      <strong>{bookingDetails?.checkOut}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ color: 'var(--text-tertiary)' }}>Guests:</span>
                      <strong>{bookingDetails?.guests} Guest(s)</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.5rem' }}>
                      <strong>Total Paid:</strong>
                      <strong style={{ color: 'var(--success)' }}>₹{bookingDetails?.total.toLocaleString('en-IN')}</strong>
                    </div>
                  </div>

                  <button 
                    className="btn btn-primary"
                    style={{ backgroundColor: 'var(--success)', width: '100%' }}
                    onClick={() => setBookingSuccess(false)}
                  >
                    Book Another Stay
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
