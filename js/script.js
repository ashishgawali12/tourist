// ========================================
// Destination Data
// ========================================

const destinations = [
    {
        id: 1,
        name: "France",
        description: "Experience the romance and culture of Paris, the City of Light.",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop",
        rating: 4.8,
        reviews: 250,
        region: "europe"
    },
    {
        id: 2,
        name: "Japan",
        description: "Discover ancient temples and modern cities in the Land of the Rising Sun.",
        image: "https://images.unsplash.com/photo-1522383150241-6c85cf17eac6?w=400&h=300&fit=crop",
        rating: 4.9,
        reviews: 320,
        region: "asia"
    },
    {
        id: 3,
        name: "Thailand",
        description: "Explore tropical beaches and vibrant culture in the land of smiles.",
        image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=300&fit=crop",
        rating: 4.7,
        reviews: 280,
        region: "asia"
    },
    {
        id: 4,
        name: "Italy",
        description: "Immerse yourself in history, art, and delicious cuisine.",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop",
        rating: 4.8,
        reviews: 290,
        region: "europe"
    },
    {
        id: 5,
        name: "USA",
        description: "From Grand Canyon to New York City, experience diverse landscapes.",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
        rating: 4.6,
        reviews: 310,
        region: "americas"
    },
    {
        id: 6,
        name: "Australia",
        description: "Adventure awaits in the land down under with unique wildlife.",
        image: "https://images.unsplash.com/photo-1489493072403-c1b66f93b879?w=400&h=300&fit=crop",
        rating: 4.7,
        reviews: 200,
        region: "asia"
    },
    {
        id: 7,
        name: "Brazil",
        description: "Dance to the rhythm of samba and explore the Amazon rainforest.",
        image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=300&fit=crop",
        rating: 4.5,
        reviews: 180,
        region: "americas"
    },
    {
        id: 8,
        name: "Egypt",
        description: "Witness the majesty of ancient pyramids and the Nile river.",
        image: "https://images.unsplash.com/photo-1584551910762-a8e4f9c6b8a5?w=400&h=300&fit=crop",
        rating: 4.6,
        reviews: 240,
        region: "europe"
    }
];

// ========================================
// Tour Packages Data
// ========================================

const packages = [
    {
        id: 1,
        name: "Classic Paris Tour",
        destination: "France",
        price: "$1,299",
        duration: "5 Days",
        badge: "Popular",
        includes: ["Hotel (4-star)", "Flight", "Meals (3x daily)", "Professional Guide"]
    },
    {
        id: 2,
        name: "Tokyo Cultural Experience",
        destination: "Japan",
        price: "$1,599",
        duration: "7 Days",
        badge: "Best Seller",
        includes: ["Hotel (4-star)", "Flight", "Meals (3x daily)", "Professional Guide"]
    },
    {
        id: 3,
        name: "Bangkok Beach Retreat",
        destination: "Thailand",
        price: "$899",
        duration: "5 Days",
        badge: "Budget Friendly",
        includes: ["Hotel (3-star)", "Flight", "Meals (2x daily)", "Tour Assistant"]
    },
    {
        id: 4,
        name: "Rome & Florence Tour",
        destination: "Italy",
        price: "$1,499",
        duration: "6 Days",
        badge: "Romantic",
        includes: ["Hotel (4-star)", "Flight", "Meals (3x daily)", "Art Historian Guide"]
    },
    {
        id: 5,
        name: "Grand Canyon Adventure",
        destination: "USA",
        price: "$1,199",
        duration: "5 Days",
        badge: "Adventure",
        includes: ["Hotel (3-star)", "Flight", "Meals (2x daily)", "Adventure Guide"]
    },
    {
        id: 6,
        name: "Sydney Harbor Experience",
        destination: "Australia",
        price: "$1,699",
        duration: "7 Days",
        badge: "Luxury",
        includes: ["Hotel (5-star)", "Flight", "Meals (3x daily)", "Premium Guide"]
    },
    {
        id: 7,
        name: "Amazon Jungle Expedition",
        destination: "Brazil",
        price: "$1,399",
        duration: "6 Days",
        badge: "Eco-Tourism",
        includes: ["Lodge", "Flight", "Meals (3x daily)", "Nature Expert"]
    },
    {
        id: 8,
        name: "Nile Cruise & Pyramids",
        destination: "Egypt",
        price: "$1,449",
        duration: "8 Days",
        badge: "Historic",
        includes: ["Cruise (4-star)", "Flight", "Meals (3x daily)", "Egyptologist"]
    }
];

// ========================================
// Gallery Images
// ========================================

const galleryImages = [
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1522383150241-6c85cf17eac6?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1489493072403-c1b66f93b879?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1584551910762-a8e4f9c6b8a5?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=400&fit=crop"
];

// ========================================
// Dark Mode Toggle
// ========================================

const darkModeBtn = document.getElementById('darkModeBtn');
const body = document.body;

darkModeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', body.classList.contains('dark-mode'));
});

// Load dark mode preference from localStorage
if (localStorage.getItem('darkMode') === 'true') {
    body.classList.add('dark-mode');
}

// ========================================
// Mobile Menu Toggle
// ========================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ========================================
// Image Slider
// ========================================

let currentSlide = 0;
const sliderItems = document.querySelectorAll('.slider-item');

function changeSlide(n) {
    sliderItems[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + n + sliderItems.length) % sliderItems.length;
    sliderItems[currentSlide].classList.add('active');
}

// Auto-rotate slider every 5 seconds
setInterval(() => {
    changeSlide(1);
}, 5000);

// ========================================
// Destinations Grid
// ========================================

function renderDestinations(filter = 'all') {
    const destinationsGrid = document.getElementById('destinationsGrid');
    destinationsGrid.innerHTML = '';

    const filtered = filter === 'all' 
        ? destinations 
        : destinations.filter(dest => dest.region === filter);

    filtered.forEach(dest => {
        const card = document.createElement('div');
        card.className = 'destination-card';
        card.innerHTML = `
            <img src="${dest.image}" alt="${dest.name}" class="destination-image">
            <div class="destination-info">
                <h3 class="destination-name">${dest.name}</h3>
                <p class="destination-description">${dest.description}</p>
                <div class="destination-rating">
                    <span>★★★★★</span>
                    <span>${dest.rating} (${dest.reviews} reviews)</span>
                </div>
                <button class="view-packages-btn" onclick="scrollToPackages('${dest.name}')">
                    View Packages
                </button>
            </div>
        `;
        destinationsGrid.appendChild(card);
    });
}

function filterDestinations(region) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Render filtered destinations
    renderDestinations(region);
}

function scrollToPackages(destination) {
    document.getElementById('packages').scrollIntoView({ behavior: 'smooth' });
}

// ========================================
// Packages Grid
// ========================================

function renderPackages() {
    const packagesGrid = document.getElementById('packagesGrid');
    packagesGrid.innerHTML = '';

    packages.forEach(pkg => {
        const card = document.createElement('div');
        card.className = 'package-card';
        card.innerHTML = `
            <div class="package-badge">${pkg.badge}</div>
            <div class="package-content">
                <h3 class="package-name">${pkg.name}</h3>
                <div class="package-price">${pkg.price}</div>
                <div class="package-duration">
                    <i class="fas fa-calendar"></i>
                    <span>${pkg.duration}</span>
                </div>
                <div class="package-includes">
                    ${pkg.includes.map(item => `
                        <div class="include-item">
                            <i class="fas fa-check"></i>
                            <span>${item}</span>
                        </div>
                    `).join('')}
                </div>
                <button class="book-now-btn" onclick="scrollToContact()">Book Now</button>
            </div>
        `;
        packagesGrid.appendChild(card);
    });
}

function scrollToContact() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// ========================================
// Gallery Grid
// ========================================

function renderGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = '';

    galleryImages.forEach(image => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${image}" alt="Gallery Image">
            <div class="gallery-overlay">
                <i class="fas fa-search-plus"></i>
            </div>
        `;
        galleryGrid.appendChild(item);
    });
}

// ========================================
// Search Functionality
// ========================================

const searchInput = document.getElementById('searchInput');

searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    
    if (searchTerm === '') {
        renderDestinations('all');
        return;
    }

    const filtered = destinations.filter(dest => 
        dest.name.toLowerCase().includes(searchTerm) ||
        dest.description.toLowerCase().includes(searchTerm)
    );

    const destinationsGrid = document.getElementById('destinationsGrid');
    destinationsGrid.innerHTML = '';

    if (filtered.length === 0) {
        destinationsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No destinations found</p>';
        return;
    }

    filtered.forEach(dest => {
        const card = document.createElement('div');
        card.className = 'destination-card';
        card.innerHTML = `
            <img src="${dest.image}" alt="${dest.name}" class="destination-image">
            <div class="destination-info">
                <h3 class="destination-name">${dest.name}</h3>
                <p class="destination-description">${dest.description}</p>
                <div class="destination-rating">
                    <span>★★★★★</span>
                    <span>${dest.rating} (${dest.reviews} reviews)</span>
                </div>
                <button class="view-packages-btn" onclick="scrollToPackages('${dest.name}')">
                    View Packages
                </button>
            </div>
        `;
        destinationsGrid.appendChild(card);
    });
});

// ========================================
// Booking Form Validation
// ========================================

const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const country = document.getElementById('country').value;
    const package_val = document.getElementById('package').value;
    const date = document.getElementById('date').value;

    // Validation
    if (!name || name.length < 3) {
        alert('Please enter a valid name (at least 3 characters)');
        return;
    }

    if (!validateEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }

    if (!validatePhone(phone)) {
        alert('Please enter a valid phone number');
        return;
    }

    if (!country) {
        alert('Please select a country');
        return;
    }

    if (!package_val) {
        alert('Please select a package');
        return;
    }

    if (!date) {
        alert('Please select a travel date');
        return;
    }

    // If all validations pass, show success modal
    showSuccessModal();
    
    // Reset form
    bookingForm.reset();
});

// Email validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation
function validatePhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// ========================================
// Modal Functions
// ========================================

const successModal = document.getElementById('successModal');

function showSuccessModal() {
    successModal.style.display = 'block';
}

function closeModal() {
    successModal.style.display = 'none';
}

// Close modal when clicking outside of it
window.addEventListener('click', (e) => {
    if (e.target === successModal) {
        closeModal();
    }
});

// ========================================
// Initialize Page
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    renderDestinations('all');
    renderPackages();
    renderGallery();
});

// ========================================
// Smooth Scroll for Navigation
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ========================================
// Scroll Animations
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.destination-card, .package-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.5s ease';
    observer.observe(el);
});
