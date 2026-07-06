import React, { useState, useEffect } from 'react';
import { Calendar, UserPlus } from 'lucide-react';

export default function BookingForm({ pricePerNight, onBookingComplete }) {
  // Helper to format date as YYYY-MM-DD
  const formatDate = (date) => {
    const d = new Date(date);
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');
  };

  const todayStr = formatDate(new Date());
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = formatDate(tomorrow);

  const [checkIn, setCheckIn] = useState(todayStr);
  const [checkOut, setCheckOut] = useState(tomorrowStr);
  const [guests, setGuests] = useState(1);
  const [nights, setNights] = useState(1);
  const [errorMsg, setErrorMsg] = useState('');

  // Calculate nights whenever dates change
  useEffect(() => {
    if (!checkIn || !checkOut) return;
    
    const date1 = new Date(checkIn);
    const date2 = new Date(checkOut);
    
    if (date2 <= date1) {
      setErrorMsg('Check-out must be after check-in date');
      setNights(0);
      return;
    }
    
    setErrorMsg('');
    const timeDiff = Math.abs(date2.getTime() - date1.getTime());
    const diffNights = Math.ceil(timeDiff / (1000 * 3600 * 24));
    setNights(diffNights);
  }, [checkIn, checkOut]);

  const pNight = parseFloat(pricePerNight || 0);
  const subtotal = pNight * nights;
  const serviceFee = subtotal > 0 ? Math.round(subtotal * 0.05) : 0; // 5% fee
  const total = subtotal + serviceFee;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nights <= 0) {
      setErrorMsg('Please select valid check-in and check-out dates');
      return;
    }

    const refCode = 'LH-' + Math.floor(100000 + Math.random() * 900000);
    onBookingComplete({
      ref: refCode,
      checkIn,
      checkOut,
      guests,
      total
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      
      {/* Dates selectors */}
      <div className="booking-form-grid">
        <label>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Calendar size={12} />
            Check-In
          </span>
          <input 
            type="date" 
            value={checkIn} 
            onChange={(e) => setCheckIn(e.target.value)} 
            min={todayStr}
            required
          />
        </label>
        
        <label>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Calendar size={12} />
            Check-Out
          </span>
          <input 
            type="date" 
            value={checkOut} 
            onChange={(e) => setCheckOut(e.target.value)} 
            min={checkIn || todayStr}
            required
          />
        </label>
      </div>

      {/* Guests Selector */}
      <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <UserPlus size={12} />
          Guests
        </span>
        <select 
          className="select-input" 
          value={guests} 
          onChange={(e) => setGuests(parseInt(e.target.value))}
          style={{ padding: '0.5rem', backgroundColor: 'var(--bg-secondary)' }}
        >
          <option value={1}>1 Guest</option>
          <option value={2}>2 Guests</option>
          <option value={3}>3 Guests</option>
          <option value={4}>4 Guests</option>
          <option value={5}>5 Guests</option>
        </select>
      </label>

      {/* Error Message */}
      {errorMsg && (
        <span style={{ color: 'var(--danger)', fontSize: '0.75rem', fontWeight: 600 }}>
          {errorMsg}
        </span>
      )}

      {/* Dynamic Summary */}
      {nights > 0 && (
        <div className="booking-summary">
          <div className="summary-row">
            <span>₹{pNight.toLocaleString('en-IN')} x {nights} night(s)</span>
            <span>₹{subtotal.toLocaleString('en-IN')}</span>
          </div>
          <div className="summary-row">
            <span>Service Fee (5%)</span>
            <span>₹{serviceFee.toLocaleString('en-IN')}</span>
          </div>
          <div className="summary-row total">
            <span>Total Price</span>
            <span className="summary-value highlight">₹{total.toLocaleString('en-IN')}</span>
          </div>
        </div>
      )}

      <button 
        type="submit" 
        className="btn btn-primary" 
        style={{ width: '100%', padding: '0.75rem' }}
        disabled={!!errorMsg || nights <= 0}
      >
        Confirm Reservation
      </button>
    </form>
  );
}
