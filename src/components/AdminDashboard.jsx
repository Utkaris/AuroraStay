import React, { useState } from 'react';
import { Plus, Search, Trash2, Edit, TrendingUp, Hotel, DollarSign, Star, MapPin } from 'lucide-react';

export default function AdminDashboard({ 
  hotels, 
  onAddHotel, 
  onEditHotel, 
  onDeleteHotel 
}) {
  const [adminSearch, setAdminSearch] = useState('');

  const totalHotels = hotels.length;
  
  const avgPrice = totalHotels > 0 
    ? Math.round(hotels.reduce((sum, h) => sum + parseFloat(h.price || 0), 0) / totalHotels)
    : 0;

  const highestRated = totalHotels > 0
    ? [...hotels].sort((a, b) => parseFloat(b.rating || 0) - parseFloat(a.rating || 0))[0]
    : null;

  // Filter hotels based on admin search query
  const filteredHotels = hotels.filter(h => 
    h.name?.toLowerCase().includes(adminSearch.toLowerCase()) ||
    h.location?.toLowerCase().includes(adminSearch.toLowerCase())
  );

  return (
    <div className="admin-layout container">
      {/* Header */}
      <div className="admin-header">
        <div>
          <h1 style={{ fontSize: '2rem', color: 'var(--text-primary)' }}>Manager Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your hotel registry and view database insights.</p>
        </div>
        <button className="btn btn-primary" onClick={onAddHotel}>
          <Plus size={16} />
          Add New Hotel
        </button>
      </div>

      {/* Metrics Bar */}
      <div className="admin-stats-grid">
        <div className="stat-card">
          <div className="stat-icon-wrapper">
            <Hotel size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{totalHotels}</span>
            <span className="stat-label">Total Properties</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }}>
            <DollarSign size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">₹{avgPrice.toLocaleString('en-IN')}</span>
            <span className="stat-label">Avg. Nightly Rate</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)' }}>
            <Star size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              {highestRated ? parseFloat(highestRated.rating).toFixed(1) : 'N/A'}
              {highestRated && <Star size={16} fill="var(--warning)" stroke="var(--warning)" />}
            </span>
            <span className="stat-label">
              Top Pick: {highestRated ? highestRated.name.slice(0, 16) + '...' : 'None'}
            </span>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="table-container">
        {/* Table Toolbar */}
        <div className="table-header-bar">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Hotel Directory</h3>
          <div style={{ width: '280px' }}>
            <div className="search-input-wrapper">
              <Search className="search-input-icon" size={16} />
              <input 
                type="text" 
                placeholder="Search catalog..." 
                value={adminSearch}
                onChange={(e) => setAdminSearch(e.target.value)}
                style={{ padding: '0.5rem 0.5rem 0.5rem 2.2rem', fontSize: '0.85rem' }}
              />
            </div>
          </div>
        </div>

        {/* Catalog Table */}
        {filteredHotels.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            No hotels match your directory search.
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Hotel Detail</th>
                  <th>Location</th>
                  <th>Price / Night</th>
                  <th>Rating</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredHotels.map((hotel) => (
                  <tr key={hotel.id}>
                    <td>
                      <div className="admin-hotel-info">
                        <img 
                          className="admin-hotel-thumb" 
                          src={hotel.thumbnail || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=100&q=80'} 
                          alt={hotel.name} 
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=100&q=80';
                          }}
                        />
                        <div>
                          <strong style={{ display: 'block', color: 'var(--text-primary)', fontWeight: 600 }}>
                            {hotel.name}
                          </strong>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {hotel.description || 'No description provided.'}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        <MapPin size={12} color="var(--primary)" />
                        {hotel.location}
                      </span>
                    </td>
                    <td>
                      <strong style={{ color: 'var(--primary)' }}>
                        ₹{parseFloat(hotel.price || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                      </strong>
                    </td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem', color: 'var(--warning)', fontWeight: 700 }}>
                        <Star size={12} fill="var(--warning)" stroke="var(--warning)" />
                        {parseFloat(hotel.rating || 0).toFixed(1)}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div className="admin-actions" style={{ justifyContent: 'flex-end' }}>
                        <button 
                          className="btn-table-action edit" 
                          onClick={() => onEditHotel(hotel)}
                          title="Edit hotel details"
                        >
                          <Edit size={14} />
                        </button>
                        <button 
                          className="btn-table-action delete" 
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete ${hotel.name}?`)) {
                              onDeleteHotel(hotel.id);
                            }
                          }}
                          title="Delete hotel"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
