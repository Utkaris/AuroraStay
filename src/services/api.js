const API_BASE_URL = 'https://demohotelsapi.pythonanywhere.com/hotels';

// Helper to interact with LocalStorage for mock CRUD state
const getLocalChanges = () => {
  const data = localStorage.getItem('hotel_crud_changes');
  if (!data) {
    return {
      deletedIds: [],
      editedHotels: {},
      addedHotels: []
    };
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return { deletedIds: [], editedHotels: {}, addedHotels: [] };
  }
};

const saveLocalChanges = (changes) => {
  localStorage.setItem('hotel_crud_changes', JSON.stringify(changes));
};

// Filter local hotels by search criteria
const filterLocalHotel = (hotel, params) => {
  const { search, location, min_price, max_price, min_rating, max_rating } = params;

  if (search) {
    const q = search.toLowerCase();
    const matchesSearch = 
      hotel.name?.toLowerCase().includes(q) || 
      hotel.location?.toLowerCase().includes(q);
    if (!matchesSearch) return false;
  }

  if (location && location !== 'All') {
    if (hotel.location?.toLowerCase() !== location.toLowerCase()) return false;
  }

  if (min_price && parseFloat(hotel.price) < parseFloat(min_price)) return false;
  if (max_price && parseFloat(hotel.price) > parseFloat(max_price)) return false;

  if (min_rating && parseFloat(hotel.rating) < parseFloat(min_rating)) return false;
  if (max_rating && parseFloat(hotel.rating) > parseFloat(max_rating)) return false;

  return true;
};

// Sort function for list of hotels
const sortHotels = (list, orderBy) => {
  if (!orderBy) return list;
  
  const sorted = [...list];
  const direction = orderBy.startsWith('-') ? -1 : 1;
  const key = orderBy.replace('-', '');

  sorted.sort((a, b) => {
    let valA = key === 'price' || key === 'rating' ? parseFloat(a[key]) || 0 : (a[key] || '').toString().toLowerCase();
    let valB = key === 'price' || key === 'rating' ? parseFloat(b[key]) || 0 : (b[key] || '').toString().toLowerCase();

    if (valA < valB) return -1 * direction;
    if (valA > valB) return 1 * direction;
    return 0;
  });
  
  return sorted;
};

export const apiService = {
  // Read all hotels with filters
  async fetchHotels(params = {}) {
    const changes = getLocalChanges();
    const queryParts = [];

    // Build URL parameters for API
    // We fetch a larger pool if paging isn't specified, or paginate on the server
    const limit = params.limit || 15;
    const skip = params.skip || 0;
    
    queryParts.push(`limit=${limit + 50}`); // Fetch slightly more to account for local edits/deletes
    queryParts.push(`skip=${skip}`);

    if (params.search) queryParts.push(`search=${encodeURIComponent(params.search)}`);
    if (params.location && params.location !== 'All') queryParts.push(`location=${encodeURIComponent(params.location)}`);
    if (params.min_price) queryParts.push(`min_price=${params.min_price}`);
    if (params.max_price) queryParts.push(`max_price=${params.max_price}`);
    if (params.min_rating) queryParts.push(`min_rating=${params.min_rating}`);
    if (params.max_rating) queryParts.push(`max_rating=${params.max_rating}`);
    if (params.order_by) queryParts.push(`order_by=${params.order_by}`);

    const queryString = queryParts.length ? `?${queryParts.join('&')}` : '';
    const url = `${API_BASE_URL}/${queryString}`;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('API server returned error');
      const result = await response.json();
      
      let apiData = result.data || [];

      // 1. Apply local edits to API items
      apiData = apiData.map(hotel => {
        if (changes.editedHotels[hotel.id]) {
          return { ...hotel, ...changes.editedHotels[hotel.id] };
        }
        return hotel;
      });

      // 2. Remove locally deleted items
      apiData = apiData.filter(hotel => !changes.deletedIds.includes(hotel.id.toString()) && !changes.deletedIds.includes(hotel.id));

      // 3. Add locally created items that match the filters
      const matchingLocalAdds = changes.addedHotels.filter(hotel => filterLocalHotel(hotel, params));
      
      let mergedList = [...matchingLocalAdds, ...apiData];

      // Remove duplicate IDs just in case
      const seenIds = new Set();
      mergedList = mergedList.filter(item => {
        if (seenIds.has(item.id)) return false;
        seenIds.add(item.id);
        return true;
      });

      // Apply client-side sorting to make sure local hotels are sorted properly alongside API data
      if (params.order_by) {
        mergedList = sortHotels(mergedList, params.order_by);
      }

      // Calculate pagination slice locally to be perfectly precise
      const totalCount = mergedList.length + changes.deletedIds.length - matchingLocalAdds.length; // Approximate total
      const paginatedData = mergedList.slice(0, limit);

      return {
        data: paginatedData,
        total: Math.max(mergedList.length, result.count || mergedList.length),
        status: 200
      };
    } catch (error) {
      console.warn('API Error, falling back to local storage and offline mock mode:', error);
      // In case of API failure, simulate with a fallback mock datasets based on local additions
      const changes = getLocalChanges();
      
      // Let's create a few high-quality default mock hotels if we are completely offline/error
      const defaultMock = [
        {
          id: 101,
          name: "The Royal Orchid Palace",
          price: "8500.00",
          thumbnail: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80",
          rating: 4.8,
          location: "Bengaluru",
          description: "Experience royal luxury in the heart of Bengaluru. Features a world-class infinity pool, full-service spa, and award-winning dining.",
          photos: [
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80",
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&q=80"
          ]
        },
        {
          id: 102,
          name: "Mumbai Seaside Vista",
          price: "4200.00",
          thumbnail: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500&q=80",
          rating: 4.2,
          location: "Mumbai",
          description: "Stunning oceanfront rooms facing the Arabian Sea. Cozy, budget-friendly comfort with complimentary breakfast and coastal tour guides.",
          photos: [
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500&q=80"
          ]
        },
        {
          id: 103,
          name: "Delhi Heritage Manor",
          price: "3200.00",
          thumbnail: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=500&q=80",
          rating: 3.9,
          location: "Delhi",
          description: "Charming boutique hotel located minutes away from heritage landmarks. Features elegant architecture, local cuisine, and comfortable modern rooms.",
          photos: [
            "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=500&q=80"
          ]
        },
        {
          id: 104,
          name: "Goa Coco Palms Resort",
          price: "6800.00",
          thumbnail: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&q=80",
          rating: 4.6,
          location: "Goa",
          description: "A tropical oasis steps away from the beach. Offers private cabanas, watersports gear rental, and beachside barbecue dining options.",
          photos: [
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&q=80"
          ]
        }
      ];

      let mergedList = [...changes.addedHotels, ...defaultMock];
      
      // Apply local edits
      mergedList = mergedList.map(hotel => {
        if (changes.editedHotels[hotel.id]) {
          return { ...hotel, ...changes.editedHotels[hotel.id] };
        }
        return hotel;
      });

      // Apply deletes
      mergedList = mergedList.filter(hotel => !changes.deletedIds.includes(hotel.id.toString()) && !changes.deletedIds.includes(hotel.id));

      // Filter
      mergedList = mergedList.filter(hotel => filterLocalHotel(hotel, params));

      // Sort
      if (params.order_by) {
        mergedList = sortHotels(mergedList, params.order_by);
      }

      const limit = params.limit || 15;
      const skip = params.skip || 0;
      const paginatedData = mergedList.slice(skip, skip + limit);

      return {
        data: paginatedData,
        total: mergedList.length,
        status: 200,
        isMocked: true
      };
    }
  },

  // Read single hotel details
  async fetchHotelById(id) {
    const changes = getLocalChanges();
    
    // 1. If it's a local addition, return directly from local state
    const localAdd = changes.addedHotels.find(h => h.id.toString() === id.toString());
    if (localAdd) {
      return localAdd;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/${id}/`);
      if (!response.ok) throw new Error('Failed to fetch hotel from API');
      const hotel = await response.json();
      
      // Apply local edits if they exist
      if (changes.editedHotels[id]) {
        return { ...hotel, ...changes.editedHotels[id] };
      }
      return hotel;
    } catch (error) {
      console.warn(`Error fetching hotel ${id}, returning local or mock data:`, error);
      
      // Fallback
      if (changes.editedHotels[id]) {
        return changes.editedHotels[id];
      }
      
      // Generate some dummy properties in case of failure
      return {
        id,
        name: `Hotel Haven #${id}`,
        price: "4500.00",
        thumbnail: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80",
        rating: 4.0,
        location: "Mumbai",
        description: "A wonderful stay with excellent premium facilities, high-speed WiFi, spacious rooms, and scenic city views.",
        photos: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80"]
      };
    }
  },

  // Create new hotel (POST)
  async createHotel(hotelData) {
    const changes = getLocalChanges();
    const newId = 'local_' + Date.now();
    const newHotel = {
      ...hotelData,
      id: newId,
      rating: parseFloat(hotelData.rating) || 3.0,
      price: parseFloat(hotelData.price).toFixed(2),
      photos: hotelData.photos || [hotelData.thumbnail]
    };

    // We try to make an actual API POST request. If it fails (due to read-only API/CORS/auth),
    // we save it locally and return the local object.
    try {
      const response = await fetch(`${API_BASE_URL}/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newHotel)
      });
      
      if (response.ok) {
        const created = await response.json();
        // Even if API succeeds, we can store it or just return it
        return created;
      }
    } catch (e) {
      console.warn('POST failed, saving to local storage (Offline Mode):', e);
    }

    // Save locally
    changes.addedHotels.unshift(newHotel);
    saveLocalChanges(changes);
    return newHotel;
  },

  // Update existing hotel (PUT/PATCH)
  async updateHotel(id, hotelData) {
    const changes = getLocalChanges();
    const updatedHotel = {
      ...hotelData,
      id,
      rating: parseFloat(hotelData.rating) || 3.0,
      price: parseFloat(hotelData.price).toFixed(2),
      photos: hotelData.photos || [hotelData.thumbnail]
    };

    // Check if it's a locally added hotel
    const isLocalAdd = changes.addedHotels.some(h => h.id.toString() === id.toString());
    
    if (isLocalAdd) {
      changes.addedHotels = changes.addedHotels.map(h => h.id.toString() === id.toString() ? updatedHotel : h);
      saveLocalChanges(changes);
      return updatedHotel;
    }

    // Try to hit API
    try {
      const response = await fetch(`${API_BASE_URL}/${id}/`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedHotel)
      });
      if (response.ok) {
        const updated = await response.json();
        return updated;
      }
    } catch (e) {
      console.warn('PUT failed, saving to local storage (Offline Mode):', e);
    }

    // Save edit locally
    changes.editedHotels[id] = updatedHotel;
    saveLocalChanges(changes);
    return updatedHotel;
  },

  // Delete hotel (DELETE)
  async deleteHotel(id) {
    const changes = getLocalChanges();

    // Check if it's a locally added hotel
    const isLocalAdd = changes.addedHotels.some(h => h.id.toString() === id.toString());

    if (isLocalAdd) {
      changes.addedHotels = changes.addedHotels.filter(h => h.id.toString() !== id.toString());
      saveLocalChanges(changes);
      return { success: true };
    }

    // Try API DELETE
    try {
      const response = await fetch(`${API_BASE_URL}/${id}/`, {
        method: 'DELETE'
      });
      if (response.ok) {
        return { success: true };
      }
    } catch (e) {
      console.warn('DELETE failed, registering delete locally (Offline Mode):', e);
    }

    // Register delete locally
    if (!changes.deletedIds.includes(id.toString())) {
      changes.deletedIds.push(id.toString());
    }
    saveLocalChanges(changes);
    return { success: true };
  }
};
