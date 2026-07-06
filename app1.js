// Global Application State
const API_URL = 'https://demohotelsapi.pythonanywhere.com/hotels/';
let hotelsData = [];

// DOM Element Selectors
const hotelsGrid = document.getElementById('hotelsGrid');
const loadingElement = document.getElementById('loading');
const errorElement = document.getElementById('error');
const noResultsElement = document.getElementById('noResults');
const searchInput = document.getElementById('searchInput');
const priceFilter = document.getElementById('priceFilter');

// Fetch data from the API safely
async function fetchHotels() {
    showState('loading');
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Network response failure');
        
        hotelsData = await response.json();
        renderHotels(hotelsData);
    } catch (err) {
        console.error("API Error: ", err);
        showState('error');
    }
}

// Render UI Cards Dynamically
function renderHotels(hotels) {
    hotelsGrid.innerHTML = ''; // Clear previous content
    
    if (hotels.length === 0) {
        showState('no-results');
        return;
    }

    showState('grid');
    
    hotels.forEach(hotel => {
        // Fallback placeholder image if none is provided by API array data
        const hotelImg = hotel.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80';
        
        const cardHTML = `
            <div class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col">
                <div class="relative h-48 w-full bg-gray-200">
                    <img src="${hotelImg}" alt="${hotel.name}" class="w-full h-full object-cover">
                    <span class="absolute top-3 right-3 bg-indigo-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
                        ★ ${hotel.rating || '4.5'}
                    </span>
                </div>
                <div class="p-5 flex-1 flex flex-col justify-between">
                    <div>
                        <h3 class="text-xl font-bold text-gray-900 mb-1">${hotel.name}</h3>
                        <p class="text-sm text-gray-500 flex items-center mb-3">
                            📍 ${hotel.location || 'Premium Location'}
                        </p>
                        <p class="text-gray-600 text-sm line-clamp-2 mb-4">
                            ${hotel.description || 'Experience ultimate luxury, comfortable spaces, and high-end room services during your stay.'}
                        </p>
                    </div>
                    <div class="pt-4 border-t border-gray-100 flex items-center justify-between">
                        <div>
                            <span class="text-xs text-gray-400 block">Price / Night</span>
                            <span class="text-xl font-extrabold text-indigo-600">$${hotel.price || '120'}</span>
                        </div>
                        <button onclick="alert('Booking feature coming soon for ${hotel.name}!')" class="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
                            Book Now
                        </button>
                    </div>
                </div>
            </div>
        `;
        hotelsGrid.insertAdjacentHTML('beforeend', cardHTML);
    });
}

// Interactive Real-time Filters & Search Functionality
function filterHotels() {
    const searchTerm = searchInput.value.toLowerCase();
    const priceSelection = priceFilter.value;

    const filtered = hotelsData.filter(hotel => {
        const matchesSearch = hotel.name.toLowerCase().includes(searchTerm) || 
                              (hotel.location && hotel.location.toLowerCase().includes(searchTerm));
        
        // Handle variations in API element missing properties safely
        const price = hotel.price || 120; 
        let matchesPrice = true;
        if (priceSelection === 'low') matchesPrice = price < 100;
        if (priceSelection === 'high') matchesPrice = price >= 100;

        return matchesSearch && matchesPrice;
    });

    renderHotels(filtered);
}

// UI State Toggler Utility
function showState(state) {
    loadingElement.classList.add('hidden');
    errorElement.classList.add('hidden');
    hotelsGrid.classList.add('hidden');
    noResultsElement.classList.add('hidden');

    if (state === 'loading') loadingElement.classList.remove('hidden');
    if (state === 'error') errorElement.classList.remove('hidden');
    if (state === 'grid') hotelsGrid.classList.remove('hidden');
    if (state === 'no-results') noResultsElement.classList.remove('hidden');
}

// Event Listeners
searchInput.addEventListener('input', filterHotels);
priceFilter.addEventListener('change', filterHotels);

// Initialize App
document.addEventListener('DOMContentLoaded', fetchHotels);