const mockRestaurants = [
    {
        id: 1,
        name: "Sakura Sushi House",
        tags: ["Sushi", "Japanese"],
        rating: 4.8,
        distance: "0.8 mi",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=400&fit=crop"
    },
    {
        id: 2,
        name: "The Rustic Burger",
        tags: ["Burgers", "American"],
        rating: 4.6,
        distance: "1.2 mi",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop"
    },
    {
        id: 3,
        name: "Green Leaf Eatery",
        tags: ["Vegan", "Healthy"],
        rating: 4.9,
        distance: "2.5 mi",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop"
    },
    {
        id: 4,
        name: "Napoli Oven",
        tags: ["Pizza", "Italian"],
        rating: 4.7,
        distance: "3.0 mi",
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600&h=400&fit=crop"
    },
    {
        id: 5,
        name: "Morning Brew Cafe",
        tags: ["Cafe", "Bakery"],
        rating: 4.5,
        distance: "0.5 mi",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop"
    },
    {
        id: 6,
        name: "Dragon Wok",
        tags: ["Chinese", "Asian Fusion"],
        rating: 4.4,
        distance: "1.8 mi",
        image: "https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=600&h=400&fit=crop"
    }
];
const restaurantGrid = document.getElementById('restaurantGrid');
const filterChips = document.querySelectorAll('.filter-chip');
const searchInput = document.getElementById('searchInput');
function renderRestaurants(data) {
    restaurantGrid.innerHTML = '';
    data.forEach((restaurant, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.animation = `slideUp 0.5s ease-out ${index * 0.1}s forwards`;
        card.style.opacity = '0';
        
        card.innerHTML = `
            <img src="${restaurant.image}" alt="${restaurant.name}" class="card-img">
            <div class="card-content">
                <h3>${restaurant.name}</h3>
                <div class="card-tags">${restaurant.tags.join(' • ')}</div>
                <div class="card-footer">
                    <span class="rating">★ ${restaurant.rating}</span>
                    <span class="distance">${restaurant.distance}</span>
                </div>
            </div>
        `;
        restaurantGrid.appendChild(card);
    });
}
// Initial render
renderRestaurants(mockRestaurants);
// Filter logic
filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
        // Toggle active class
        const isActive = chip.classList.contains('active');
        filterChips.forEach(c => c.classList.remove('active'));
        if (!isActive) chip.classList.add('active');
        // Filter data
        const query = isActive ? '' : chip.textContent.trim().split(' ')[1];
        if (query) {
            const filtered = mockRestaurants.filter(r => r.tags.includes(query));
            renderRestaurants(filtered);
        } else {
            renderRestaurants(mockRestaurants);
        }
        searchInput.value = '';
    });
});
// Search logic
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    filterChips.forEach(c => c.classList.remove('active'));
    
    const filtered = mockRestaurants.filter(r => 
        r.name.toLowerCase().includes(query) || 
        r.tags.some(tag => tag.toLowerCase().includes(query))
    );
    renderRestaurants(filtered);
});
