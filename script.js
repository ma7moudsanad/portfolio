// Spare parts data
const spareParts = [
    { id: 1, name: 'Chair Wheel', price: 10, description: 'Replacement wheel for office chairs.', image: 'images.jfif' },
    { id: 2, name: 'Armrest Pad', price: 15, description: 'Comfortable armrest padding.', image: 'download.jpg' },
    { id: 3, name: 'Backrest Support', price: 20, description: 'Adjustable backrest support.', image: 'download.jpg' },
    { id: 4, name: 'Seat Cushion', price: 25, description: 'Ergonomic seat cushion.', image: 'images/seat-cushion.jpg' }
];

// Load spare parts on page load
document.addEventListener('DOMContentLoaded', function() {
    loadSpareParts();
});

// Function to load spare parts
function loadSpareParts() {
    const container = document.getElementById('parts-list');
    spareParts.forEach(part => {
        const card = document.createElement('div');
        card.className = 'col-md-3';
        card.innerHTML = `
            <div class="card">
                <img src="${part.image}" class="card-img-top" alt="${part.name}">
                <div class="card-body">
                    <h5 class="card-title">${part.name}</h5>
                    <p class="card-text">${part.description}</p>
                    <p class="card-text">$${part.price}</p>
                    <button class="btn btn-primary" onclick="addToCart(${part.id})">Add to Cart</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Simple cart functionality (for demo)
let cart = [];

function addToCart(id) {
    const part = spareParts.find(p => p.id === id);
    cart.push(part);
    alert(`${part.name} added to cart!`);
}

// Booking form submission
document.getElementById('booking-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const date = document.getElementById('date').value;
    const service = document.getElementById('service').value;

    // Simple validation
    if (!name || !email || !phone || !date || !service) {
        alert('Please fill in all fields.');
        return;
    }

    // Store booking (in real app, send to server)
    const booking = { name, email, phone, date, service };
    localStorage.setItem('booking', JSON.stringify(booking));

    // Show confirmation
    document.getElementById('booking-confirmation').style.display = 'block';
    document.getElementById('booking-form').reset();
});
