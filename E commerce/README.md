# TechNova Store - E-Commerce Website

A modern, responsive e-commerce website for selling tech products and gadgets. Built with HTML, CSS, and vanilla JavaScript with a focus on user experience and performance.

## 🌟 Features

- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Product Catalog** - Browse a wide range of tech products with detailed information
- **Shopping Cart** - Add/remove products, manage quantities with localStorage persistence
- **Dark Mode** - Toggle between light and dark themes
- **Contact Page** - Get in touch with customer support
- **Fast & Lightweight** - No heavy frameworks, pure vanilla JavaScript
- **Modern UI** - Clean, professional design with Font Awesome icons
- **Mobile Navigation** - Hamburger menu for mobile users

## 📁 Project Structure

```
E-commerce/
├── index.html          # Home page with hero section and featured products
├── products.html       # Full product catalog
├── cart.html          # Shopping cart and checkout
├── contact.html       # Contact form and information
├── script.js          # Core functionality (cart, navigation, theme)
├── style.css          # Responsive styling
├── images/            # Product and promotional images
│   ├── hero.jpg
│   ├── laptop.jpg
│   ├── product1.jpg
│   └── ...
└── README.md          # This file
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely on the client-side

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/technova-store.git
   cd technova-store
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js
     npx http-server
     ```
   - Visit `http://localhost:8000` in your browser

## 💻 Usage

### Browsing Products
1. Navigate to the **Products** page from the header
2. View product details including price and description
3. Click "Add to Cart" to add items to your shopping cart

### Shopping Cart
- Click the **shopping cart icon** in the header to view your cart
- Adjust product quantities using +/- buttons
- Remove items with the "Remove" button
- Cart data is saved in browser localStorage automatically

### Theme Toggle
- Click the **moon icon** in the header to switch between light and dark modes
- Your theme preference is saved locally

### Contact
- Visit the **Contact** page to reach out with inquiries
- Includes Google Maps integration and contact form

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎨 Customization

### Colors
Edit `style.css` to modify the color scheme:
```css
:root {
    --primary-color: #007bff;
    --secondary-color: #6c757d;
    /* ... more variables */
}
```

### Adding Products
Edit `products.html` and `script.js` to add new products:
```javascript
{
    id: "product-id",
    name: "Product Name",
    price: 29999,
    description: "Product description",
    image: "images/product.jpg"
}
```

## 🔜 Future Enhancements

- [ ] Backend API integration (Node.js/Express)
- [ ] Database (MongoDB/MySQL)
- [ ] User authentication (Login/Signup)
- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Order management system
- [ ] Admin panel for product management
- [ ] Search and filter functionality
- [ ] Product reviews and ratings
- [ ] Wishlist feature

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Icons**: Font Awesome 6.5.2
- **Fonts**: Google Fonts (Poppins)
- **Storage**: Browser localStorage
- **APIs**: Google Maps (Contact page)

## 📄 Pages

### Home Page (`index.html`)
- Hero banner with call-to-action
- Feature highlights (Free Shipping, 24/7 Support, etc.)
- Featured products showcase
- Newsletter subscription area
- Footer with links and information

### Products Page (`products.html`)
- Complete product catalog
- Product cards with images, prices, and descriptions
- Add to cart functionality
- Responsive grid layout

### Cart Page (`cart.html`)
- Shopping cart items display
- Quantity adjustment controls
- Order summary with totals
- Checkout button
- Empty cart state with link to browse products

### Contact Page (`contact.html`)
- Contact form (requires backend integration)
- Business information
- Google Maps integration
- Social media links

## 💾 localStorage Data Structure

Cart items stored as JSON:
```javascript
[
    {
        id: "product-id",
        name: "Product Name",
        price: 29999,
        image: "images/product.jpg",
        quantity: 1
    }
]
```

## 🐛 Known Issues

- Contact form requires backend integration for email functionality
- Images need to be added to the `images/` folder locally
- No payment processing (needs Stripe/PayPal integration)

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 📞 Support

For support, email support@technova.com or open an issue on GitHub.

## 🗺️ Roadmap

- Q3 2026: Backend development with Node.js + Express
- Q4 2026: Database integration and user authentication
- Q1 2027: Payment gateway and order management
- Q2 2027: Admin dashboard and analytics

---

**Last Updated**: July 6, 2026
