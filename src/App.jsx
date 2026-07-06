import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import Filters from './components/Filters';
import HotelGrid from './components/HotelGrid';
import HotelDetailsModal from './components/HotelDetailsModal';
import AdminDashboard from './components/AdminDashboard';
import HotelFormModal from './components/HotelFormModal';
import { apiService } from './services/api';

const CITIES = [
  "Ahmedabad", "Bengaluru", "Chennai", "Delhi", "Goa",
  "Gurgaon", "Hyderabad", "Jaipur", "Kolkata", "Mumbai", "Noida", "Pune"
];

function App() {
  // Navigation & Theme Views
  const [view, setView] = useState('explore'); // 'explore' or 'admin'
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark' ||
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Hotel Catalog States
  const [hotels, setHotels] = useState([]);
  const [totalHotelsCount, setTotalHotelsCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isMocked, setIsMocked] = useState(false);

  // Modal States
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formHotel, setFormHotel] = useState(null); // null for Add, hotel object for Edit

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('');
  const [limit] = useState(12); // Grid layout items limit
  const [skip, setSkip] = useState(0);

  // Sync theme mode
  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
      setSkip(0); // Reset pagination on new search
    }, 450);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Trigger page resets when filters change
  useEffect(() => {
    setSkip(0);
  }, [selectedCity, minPrice, maxPrice, minRating, sortBy]);

  // Fetch hotels helper function
  const loadHotels = async () => {
    setIsLoading(true);
    try {
      const params = {
        limit,
        skip,
        search: debouncedSearchQuery,
        location: selectedCity !== 'All' ? selectedCity : undefined,
        min_price: minPrice || undefined,
        max_price: maxPrice || undefined,
        min_rating: minRating || undefined,
        order_by: sortBy || undefined
      };

      const response = await apiService.fetchHotels(params);
      setHotels(response.data);
      setTotalHotelsCount(response.total);
      setIsMocked(!!response.isMocked);
    } catch (e) {
      console.error('Error in App loadHotels:', e);
    } finally {
      setIsLoading(false);
    }
  };

  // Run initial and filter fetches
  useEffect(() => {
    loadHotels();
  }, [debouncedSearchQuery, selectedCity, minPrice, maxPrice, minRating, sortBy, skip]);

  // Reset all filters helper
  const handleResetFilters = () => {
    setSearchQuery('');
    setDebouncedSearchQuery('');
    setSelectedCity('All');
    setMinPrice('');
    setMaxPrice('');
    setMinRating(0);
    setSortBy('');
    setSkip(0);
  };

  // CRUD Operations
  const handleAddHotel = () => {
    setFormHotel(null);
    setIsFormOpen(true);
  };

  const handleEditHotel = (hotel) => {
    setFormHotel(hotel);
    setIsFormOpen(true);
  };

  const handleSaveHotel = async (hotelData) => {
    setIsFormOpen(false);
    setIsLoading(true);
    try {
      if (formHotel) {
        // Edit Mode
        await apiService.updateHotel(formHotel.id, hotelData);
      } else {
        // Add Mode
        await apiService.createHotel(hotelData);
      }
      // Reload lists
      await loadHotels();
      setFormHotel(null);
    } catch (e) {
      console.error('Error saving hotel:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteHotel = async (id) => {
    setIsLoading(true);
    try {
      await apiService.deleteHotel(id);
      await loadHotels();
    } catch (e) {
      console.error('Error deleting hotel:', e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Header bar */}
      <Header
        currentView={view}
        setView={setView}
        isDark={isDark}
        toggleTheme={() => setIsDark(!isDark)}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
      />

      {/* Primary Customer Interface */}
      {view === 'explore' && (
        <main style={{ flexGrow: 1, paddingBottom: '3rem' }}>
          {/* Hero Slider */}
          <HeroSection
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onSearchSubmit={loadHotels}
          />

          <div className="container">
            {/* Quick Filter City Badges */}
            <div className="city-badges-container">
              <button
                className={`city-badge ${selectedCity === 'All' ? 'active' : ''}`}
                onClick={() => setSelectedCity('All')}
              >
                All Cities
              </button>
              {CITIES.map(city => (
                <button
                  key={city}
                  className={`city-badge ${selectedCity === city ? 'active' : ''}`}
                  onClick={() => setSelectedCity(city)}
                >
                  {city}
                </button>
              ))}
            </div>

            {/* Split layout (Filters Sidebar + Cards Grid) */}
            <div className="explorer-layout">
              <Filters
                selectedCity={selectedCity}
                setSelectedCity={setSelectedCity}
                minPrice={minPrice}
                setMinPrice={setMinPrice}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                minRating={minRating}
                setMinRating={setMinRating}
                sortBy={sortBy}
                setSortBy={setSortBy}
                handleReset={handleResetFilters}
              />

              <HotelGrid
                hotels={hotels}
                isLoading={isLoading}
                onViewDetails={setSelectedHotel}
                total={totalHotelsCount}
                limit={limit}
                skip={skip}
                setSkip={setSkip}
                isMocked={isMocked}
              />
            </div>
          </div>
        </main>
      )}

      {/* Admin Panel Dashboard View */}
      {view === 'admin' && (
        <main style={{ flexGrow: 1 }}>
          <AdminDashboard
            hotels={hotels}
            onAddHotel={handleAddHotel}
            onEditHotel={handleEditHotel}
            onDeleteHotel={handleDeleteHotel}
          />
        </main>
      )}

      {/* Detail View Overlay Modal */}
      {selectedHotel && (
        <HotelDetailsModal
          hotel={selectedHotel}
          onClose={() => setSelectedHotel(null)}
        />
      )}

      {/* Add / Edit Hotel Overlay Form Modal */}
      {isFormOpen && (
        <HotelFormModal
          hotel={formHotel}
          onClose={() => {
            setIsFormOpen(false);
            setFormHotel(null);
          }}
          onSave={handleSaveHotel}
        />
      )}

      {/* Footer bar */}
      <footer className="app-footer">
        <div className="container">
          <p>© 2026 AuroraStay. Integrated with the <a href="https://demohotelsapi.pythonanywhere.com/" target="_blank" rel="noopener noreferrer">Hotel Search API</a>.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
