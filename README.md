# 🌍 TravelHub - Tourism Website Project

A complete, responsive tourism website built with **HTML, CSS, and JavaScript**. This project features multiple pages, interactive components, and modern UI design perfect for showcasing travel destinations and tour packages.

---

## 📁 Project Structure

```
tourist/
├── index.html              # Main HTML file with all sections
├── css/
│   └── style.css          # Complete styling with dark mode support
├── js/
│   └── script.js          # JavaScript functionality and interactivity
├── assets/
│   ├── images/            # Placeholder for custom images
│   └── icons/             # Placeholder for custom icons
└── README.md              # This file
```

---

## ✨ Features Included

### ✅ Website Pages & Sections

1. **Navigation Bar**
   - Sticky responsive navbar with logo
   - Navigation links with smooth scroll
   - Mobile hamburger menu
   - Dark mode toggle button

2. **Hero Banner**
   - Eye-catching hero section
   - Search bar for destinations
   - Animated image slider (auto-rotating)
   - Call-to-action button

3. **Top Countries to Visit**
   - Grid layout with destination cards
   - High-quality images from Unsplash
   - Star ratings and reviews
   - "View Packages" buttons
   - Filter by region (All, Asia, Europe, Americas)

4. **Tour Packages Page**
   - 8 different tour packages
   - Package name, price, duration
   - What's included (hotel, flight, meals, guide)
   - Badge system (Popular, Best Seller, Budget, etc.)
   - "Book Now" buttons

5. **Photo Gallery**
   - Responsive image gallery
   - Hover effects with magnifying glass icon
   - Grid layout that adapts to screen size

6. **About Us Section**
   - Company description
   - Statistics display (countries, travelers, packages)
   - Image with text content
   - Responsive 2-column layout

7. **Contact & Booking Form**
   - Contact information with icons
   - Complete booking form with fields:
     - Name
     - Email
     - Phone
     - Country selection
     - Package selection
     - Travel date picker
     - Special requests textarea
   - Form validation
   - Success popup modal
   - Social media links

8. **Footer**
   - Multiple footer sections
   - Quick links
   - Services section
   - Social media links
   - Copyright information

---

## 🎨 Features Implemented

### ✅ Technical Features

✓ **Responsive Design**
- Mobile-first approach
- Breakpoints for tablets (768px) and mobile (480px)
- Hamburger menu for small screens
- Flexible grid layouts

✓ **Smooth Scrolling**
- Navigation links scroll smoothly to sections
- Intersection Observer API for scroll animations
- SPA-like experience without page reloads

✓ **Hover Animations**
- Card lift effects on hover
- Icon rotations
- Color transitions
- Scale animations

✓ **Image Slider/Carousel**
- Auto-rotating hero slider
- Manual navigation buttons
- 4 featured destinations
- Smooth transitions

✓ **Form Validation**
- Name validation (minimum 3 characters)
- Email format validation
- Phone number validation
- All fields required
- Success modal popup
- Form reset after submission

✓ **Dark Mode Toggle**
- Toggle button in navbar
- Persistent storage (localStorage)
- Full dark mode styling throughout
- Smooth color transitions

✓ **Search Functionality**
- Real-time destination search
- Search by name or description
- Instant filtering results
- User-friendly message for no results

✓ **Region Filtering**
- Filter destinations by continent
- Active button highlighting
- Dynamic card rendering

---

## 🛠️ Technical Implementation Details

### HTML (`index.html`)
- Semantic HTML5 structure
- Proper meta tags for responsiveness
- External CDN links for:
  - Google Fonts (Poppins, Playfair Display)
  - Font Awesome Icons v6.4.0
- Modular sections for easy maintenance

### CSS (`css/style.css`)
- **~1300 lines** of comprehensive styling
- CSS Custom Properties (variables) for colors
- Flexbox and Grid layouts
- Media queries for 3 breakpoints
- Smooth transitions and animations
- Dark mode support throughout
- Professional color scheme:
  - Primary: #FF6B6B (Coral Red)
  - Secondary: #4ECDC4 (Turquoise)
  - Dark: #1a1a1a

### JavaScript (`js/script.js`)
- **~500 lines** of interactive functionality
- **8 Destination Cards** with data array
- **8 Tour Package Cards** with detailed info
- **9 Gallery Images** for photo showcase
- Dark mode persistence with localStorage
- Mobile menu toggle functionality
- Image slider with auto-rotation
- Search filtering with regex
- Form validation with regex patterns
- Modal popup system
- Intersection Observer for scroll animations
- Smooth scrolling navigation

---

## 🚀 How to Run the Project

### Option 1: Direct File Opening
1. Navigate to `c:\Users\ashis\OneDrive\Desktop\tourist`
2. Right-click on `index.html`
3. Select "Open with" → Your preferred browser (Chrome, Firefox, Edge, etc.)

### Option 2: Using a Local Server (Recommended)
**Python 3.x:**
```bash
cd c:\Users\ashis\OneDrive\Desktop\tourist
python -m http.server 8000
# Then open: http://localhost:8000
```

**Python 2.x:**
```bash
cd c:\Users\ashis\OneDrive\Desktop\tourist
python -m SimpleHTTPServer 8000
```

**Node.js (with http-server):**
```bash
npm install -g http-server
cd c:\Users\ashis\OneDrive\Desktop\tourist
http-server -p 8000
```

### Option 3: VS Code Live Server Extension
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Browser opens automatically at `http://127.0.0.1:5500`

---

## 📱 Responsive Breakpoints

### Desktop (> 768px)
- Full navigation menu visible
- Multi-column grid layouts
- Large hero section
- Side-by-side about section

### Tablet (768px - 480px)
- Hamburger menu active
- 1-2 column layouts
- Adjusted font sizes
- Compact navigation

### Mobile (< 480px)
- Full-width layouts
- Single column everything
- Larger touch targets
- Optimized images
- Simplified footer grid

---

## 🎯 How the Code Works

### 1. **Navigation & Menu**
```javascript
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});
```
- Toggles hamburger menu visibility on small screens
- Updates CSS classes to animate menu

### 2. **Dark Mode**
```javascript
darkModeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', body.classList.contains('dark-mode'));
});
```
- Adds/removes `dark-mode` class to body
- Persists preference in localStorage
- CSS updates all colors via CSS variables

### 3. **Image Slider**
```javascript
function changeSlide(n) {
    sliderItems[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + n + sliderItems.length) % sliderItems.length;
    sliderItems[currentSlide].classList.add('active');
}
setInterval(() => changeSlide(1), 5000); // Auto-rotate every 5 seconds
```
- Tracks current slide index
- Uses modulo operator for wrapping
- Auto-rotates every 5 seconds
- Manual navigation with buttons

### 4. **Dynamic Card Generation**
```javascript
destinations.forEach(dest => {
    const card = document.createElement('div');
    card.className = 'destination-card';
    card.innerHTML = `...`;
    destinationsGrid.appendChild(card);
});
```
- Loops through data arrays
- Creates DOM elements dynamically
- Appends to grid container
- Supports filtering and searching

### 5. **Form Validation**
```javascript
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
```
- Email: checks @ and . symbols
- Phone: checks length and numeric format
- Name: checks minimum 3 characters
- All fields required
- Shows alerts for errors

### 6. **Search Functionality**
```javascript
const filtered = destinations.filter(dest => 
    dest.name.toLowerCase().includes(searchTerm) ||
    dest.description.toLowerCase().includes(searchTerm)
);
```
- Real-time input listening
- Case-insensitive search
- Searches both name and description
- Re-renders grid with results

### 7. **Intersection Observer**
```javascript
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
});
```
- Animates elements when they come into view
- Better performance than scroll event
- Smooth fade-in and slide-up effect

---

## 🎨 Color Scheme & Design

### Primary Colors
- **Coral Red**: #FF6B6B (Buttons, highlights)
- **Turquoise**: #4ECDC4 (Secondary actions)
- **Dark**: #1a1a1a (Background, text)
- **Light**: #f8f9fa (Card backgrounds)

### Typography
- **Headings**: Playfair Display (serif, elegant)
- **Body**: Poppins (sans-serif, modern)
- **Font Weights**: 300, 400, 500, 600, 700

### Icons
- **Font Awesome 6.4.0** for all icons
- Globe, calendar, phone, email, social media, etc.

---

## 🔧 External Dependencies

### CDN Resources (Automatically Loaded)
1. **Google Fonts**
   - Poppins (Modern sans-serif)
   - Playfair Display (Elegant serif)

2. **Font Awesome Icons**
   - v6.4.0 from cdnjs.cloudflare.com

3. **Unsplash Images**
   - High-quality travel images
   - Automatically sized/cropped

### No Build Tools Required!
- Pure HTML, CSS, JavaScript
- No npm/yarn dependencies
- No webpack/bundler needed
- Works in any modern browser

---

## 📊 Data Structure

### Destinations Array (8 items)
```javascript
{
    id: 1,
    name: "France",
    description: "...",
    image: "url",
    rating: 4.8,
    reviews: 250,
    region: "europe"
}
```

### Packages Array (8 items)
```javascript
{
    id: 1,
    name: "Classic Paris Tour",
    destination: "France",
    price: "$1,299",
    duration: "5 Days",
    badge: "Popular",
    includes: ["Hotel", "Flight", "Meals", "Guide"]
}
```

### Gallery Images (9 items)
Array of image URLs from Unsplash

---

## 🌐 Browser Compatibility

✅ **Supported Browsers:**
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

**Features Used:**
- CSS Grid & Flexbox
- CSS Custom Properties
- localStorage API
- Intersection Observer API
- ES6 JavaScript

---

## 💡 Customization Guide

### Change Colors
Edit variables in `css/style.css`:
```css
:root {
    --primary-color: #FF6B6B;
    --secondary-color: #4ECDC4;
    /* ... */
}
```

### Add More Destinations
Add objects to `destinations` array in `js/script.js`:
```javascript
{
    id: 9,
    name: "Spain",
    description: "...",
    image: "url",
    rating: 4.7,
    reviews: 200,
    region: "europe"
}
```

### Update Contact Info
Edit the contact section in `index.html`:
- Phone number
- Email address
- Physical address
- Social media links

### Change Hero Images
Update image URLs in hero slider:
```html
<div class="slider-item">
    <img src="YOUR_IMAGE_URL" alt="Description">
</div>
```

---

## 🎓 Learning Outcomes

This project teaches:
- ✅ Semantic HTML5 structure
- ✅ Advanced CSS (Grid, Flexbox, Animations)
- ✅ Responsive design principles
- ✅ JavaScript DOM manipulation
- ✅ Event listeners and handlers
- ✅ Form validation techniques
- ✅ Data arrays and iteration
- ✅ Regular expressions for validation
- ✅ localStorage API
- ✅ CSS custom properties
- ✅ Intersection Observer API

---

## 🐛 Troubleshooting

### Images Not Loading
- Check internet connection (uses Unsplash CDN)
- Images load from external URLs, not local files
- Works best with active internet

### Dark Mode Not Persisting
- Check if localStorage is enabled in browser
- Clear browser cache and reload
- Try a different browser

### Form Submission Issues
- Ensure all required fields are filled
- Check phone number format (10+ digits)
- Verify email format (must contain @)

### Mobile Menu Not Working
- Check if JavaScript is enabled
- Try clearing browser cache
- Test in different browser

---

## 📝 Notes

- Project uses **only HTML, CSS, JavaScript** - no frameworks needed
- **No backend** - form submission shows popup (for demo)
- All images from **Unsplash** (free high-quality images)
- **100% responsive** and mobile-friendly
- **Dark mode supported** throughout
- Easy to customize and extend

---

## 🚀 Future Enhancements

Potential additions:
- Backend integration for real bookings
- User authentication/login
- Payment gateway integration
- Testimonials/reviews section
- Blog/travel tips section
- Video background in hero
- Multi-language support
- Advanced filters (price range, rating)
- Map integration (Google Maps)
- Email notifications

---

## 📄 License

Free to use for personal and commercial projects.

---

## 👨‍💻 Developer Notes

- **Total Lines of Code**: ~2,800+
- **CSS Lines**: ~1,300
- **JavaScript Lines**: ~500+
- **HTML Sections**: 10+
- **Development Time**: Professional-grade project
- **Code Quality**: Clean, commented, maintainable

---

## 📞 Support & Questions

For issues or questions:
1. Check this README documentation
2. Review code comments in files
3. Test in different browsers
4. Clear browser cache and reload
5. Check browser console for errors (F12)

---

**Enjoy your TravelHub Tourism Website! Happy travels! 🌍✈️🏖️**
