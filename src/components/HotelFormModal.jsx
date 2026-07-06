import React, { useState, useEffect } from 'react';
import { X, Save, Plus } from 'lucide-react';

const CITIES = [
  "Ahmedabad", "Bengaluru", "Chennai", "Delhi", "Goa", 
  "Gurgaon", "Hyderabad", "Jaipur", "Kolkata", "Mumbai", "Noida", "Pune"
];

export default function HotelFormModal({ hotel, onClose, onSave }) {
  const isEditMode = !!hotel;

  const [name, setName] = useState('');
  const [location, setLocation] = useState('Mumbai');
  const [price, setPrice] = useState('');
  const [rating, setRating] = useState('4.0');
  const [thumbnail, setThumbnail] = useState('');
  const [description, setDescription] = useState('');
  const [photosStr, setPhotosStr] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Load hotel data if in edit mode
  useEffect(() => {
    if (hotel) {
      setName(hotel.name || '');
      setLocation(hotel.location || 'Mumbai');
      setPrice(hotel.price || '');
      setRating(hotel.rating || '4.0');
      setThumbnail(hotel.thumbnail || '');
      setDescription(hotel.description || '');
      setPhotosStr(hotel.photos ? hotel.photos.join(', ') : '');
    } else {
      // Defaults for a new hotel to make testing fast and premium
      setName('');
      setLocation('Mumbai');
      setPrice('3500');
      setRating('4.5');
      setThumbnail('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80');
      setDescription('Experience boutique style and unparalleled comfort. Conveniently located near top sites, offering spacious rooms, free WiFi, and breakfast.');
      setPhotosStr('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80, https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&q=80');
    }
  }, [hotel]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    // Validations
    if (!name.trim()) return setErrorMsg('Hotel name is required');
    if (!price || parseFloat(price) <= 0) return setErrorMsg('Price must be greater than 0');
    
    const rNum = parseFloat(rating);
    if (isNaN(rNum) || rNum < 0 || rNum > 5) {
      return setErrorMsg('Rating must be a number between 0.0 and 5.0');
    }

    if (!thumbnail.trim()) return setErrorMsg('Thumbnail image URL is required');
    if (!description.trim()) return setErrorMsg('Description is required');

    // Parse photos list
    const photos = photosStr
      ? photosStr.split(',').map(s => s.trim()).filter(s => s !== '')
      : [thumbnail];

    const hotelData = {
      name: name.trim(),
      location,
      price: parseFloat(price).toFixed(2),
      rating: rNum,
      thumbnail: thumbnail.trim(),
      description: description.trim(),
      photos
    };

    onSave(hotelData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container admin-form-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={18} />
        </button>

        <h2 style={{ padding: '1.5rem 1.5rem 0.5rem 1.5rem', fontSize: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
          {isEditMode ? 'Edit Hotel Registry' : 'Add New Property'}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {errorMsg && (
              <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', padding: '0.75rem', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 600 }}>
                {errorMsg}
              </div>
            )}

            {/* Hotel Name */}
            <div className="form-group">
              <label>Hotel Name</label>
              <input 
                type="text" 
                placeholder="e.g. Luxe Haven Palace"
                value={name} 
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            {/* Row 2: Location and Rating */}
            <div className="form-row-2">
              <div className="form-group">
                <label>Location</label>
                <select 
                  value={location} 
                  onChange={(e) => setLocation(e.target.value)}
                >
                  {CITIES.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Star Rating (0.0 - 5.0)</label>
                <input 
                  type="number" 
                  step="0.1" 
                  min="0" 
                  max="5" 
                  placeholder="4.5"
                  value={rating} 
                  onChange={(e) => setRating(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Price per night */}
            <div className="form-group">
              <label>Nightly Rate (₹ INR)</label>
              <input 
                type="number" 
                placeholder="e.g. 4500"
                value={price} 
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>

            {/* Thumbnail URL */}
            <div className="form-group">
              <label>Thumbnail Image URL</label>
              <input 
                type="url" 
                placeholder="https://unsplash.com/... (Image Link)"
                value={thumbnail} 
                onChange={(e) => setThumbnail(e.target.value)}
                required
              />
            </div>

            {/* Image Gallery URLs */}
            <div className="form-group">
              <label>Gallery Image URLs (separated by commas)</label>
              <textarea 
                rows="2"
                placeholder="URL 1, URL 2, URL 3..."
                value={photosStr} 
                onChange={(e) => setPhotosStr(e.target.value)}
              />
            </div>

            {/* Description */}
            <div className="form-group">
              <label>Property Description</label>
              <textarea 
                rows="3"
                placeholder="Describe features, services, proximity to landmarks..."
                value={description} 
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Form Footer */}
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {isEditMode ? <Save size={16} /> : <Plus size={16} />}
              {isEditMode ? 'Save Changes' : 'Register Hotel'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
