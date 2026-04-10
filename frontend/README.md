# Verse & Thread — React E-Commerce App

A faith-based apparel store selling Bible verse jumpers, t-shirts, and caps.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher) — download at https://nodejs.org
- npm (comes with Node.js)

### Install & Run

```bash
# 1. Navigate into the project folder
cd verse-and-thread

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at **http://localhost:3000**

### Build for Production

```bash
npm run build
```

---

## 📁 Project Structure

```
verse-and-thread/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js        # Top navigation bar
│   │   └── ProductCard.js   # Product card component
│   ├── data/
│   │   └── products.js      # All product data
│   ├── pages/
│   │   ├── HomePage.js      # Landing page with hero + featured products
│   │   ├── ShopPage.js      # Full shop with filter chips
│   │   ├── ProductDetailPage.js  # Individual product page
│   │   └── CartPage.js      # Cart with promo code + order summary
│   ├── tokens.js            # Design tokens (colors, fonts)
│   ├── App.js               # Main app with routing logic
│   └── index.js             # Entry point
└── package.json
```

## 🛍️ Pages

| Page | Description |
|------|-------------|
| **Home** | Hero banner, featured products, daily verse, promo |
| **Shop** | All 6 products with category filters |
| **Product Detail** | Full product page with size/colour selector |
| **Cart** | Cart items, quantity controls, promo code, checkout summary |

## ✏️ Customising

- **Add products** → edit `src/data/products.js`
- **Change colours** → edit `src/tokens.js`
- **Change brand name** → edit `src/components/Navbar.js`
- **Change daily verse** → edit `src/pages/HomePage.js`

## 🙏 Brand

**Verse & Thread** — Wear the Word. Live the Faith.

Promo code: `FAITH10` (10% off)
