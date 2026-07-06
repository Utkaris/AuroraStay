import React from 'react';
import HotelCard from './HotelCard';
import { HelpCircle, ChevronLeft, ChevronRight, Info } from 'lucide-react';

export default function HotelGrid({ 
  hotels, 
  isLoading, 
  onViewDetails,
  total,
  limit,
  skip,
  setSkip,
  isMocked
}) {
  const currentPage = Math.floor(skip / limit) + 1;
  const totalPages = Math.ceil(total / limit) || 1;

  const handlePrevPage = () => {
    if (skip >= limit) {
      setSkip(skip - limit);
      window.scrollTo({ top: 350, behavior: 'smooth' });
    }
  };

  const handleNextPage = () => {
    if (skip + limit < total) {
      setSkip(skip + limit);
      window.scrollTo({ top: 350, behavior: 'smooth' });
    }
  };

  // Render skeletons for loading state
  if (isLoading) {
    return (
      <div>
        <div className="hotel-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="hotel-card" style={{ height: '380px' }}>
              <div className="skeleton" style={{ height: '180px', borderRadius: '16px 16px 0 0' }}></div>
              <div style={{ padding: '1.25rem' }}>
                <div className="skeleton" style={{ height: '24px', width: '80%', marginBottom: '1rem' }}></div>
                <div className="skeleton" style={{ height: '16px', width: '100%', marginBottom: '0.5rem' }}></div>
                <div className="skeleton" style={{ height: '16px', width: '90%', marginBottom: '1.5rem' }}></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div className="skeleton" style={{ height: '20px', width: '60px' }}></div>
                  <div className="skeleton" style={{ height: '35px', width: '80px', borderRadius: '8px' }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Render empty state
  if (!hotels || hotels.length === 0) {
    return (
      <div className="empty-state">
        <HelpCircle className="empty-state-icon" size={48} />
        <h3>No Hotels Found</h3>
        <p>Try modifying your filters, clearing your search, or adjusting your price limits.</p>
      </div>
    );
  }

  return (
    <div>
      {isMocked && (
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.5rem', 
          backgroundColor: 'var(--primary-light)', 
          border: '1px solid var(--primary)', 
          borderRadius: '8px', 
          padding: '0.75rem 1rem', 
          marginBottom: '1.5rem',
          fontSize: '0.85rem',
          color: 'var(--text-primary)'
        }}>
          <Info size={16} color="var(--primary)" />
          <span><strong>Offline/Mock Mode:</strong> The hotel API was unreachable. Showing local fallback data. CRUD changes are fully persistent in localStorage.</span>
        </div>
      )}

      {/* Grid list */}
      <div className="hotel-grid">
        {hotels.map(hotel => (
          <HotelCard 
            key={hotel.id} 
            hotel={hotel} 
            onViewDetails={onViewDetails} 
          />
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pagination-container">
          <button 
            className="btn btn-secondary btn-icon-only" 
            onClick={handlePrevPage} 
            disabled={currentPage === 1}
            style={{ opacity: currentPage === 1 ? 0.5 : 1, cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
          >
            <ChevronLeft size={16} />
          </button>
          
          <span className="pagination-info">
            Page {currentPage} of {totalPages}
          </span>

          <button 
            className="btn btn-secondary btn-icon-only" 
            onClick={handleNextPage} 
            disabled={currentPage === totalPages}
            style={{ opacity: currentPage === totalPages ? 0.5 : 1, cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
