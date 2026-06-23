# CommercePulse Dashboard

**A full-stack e-commerce analytics dashboard for tracking sales, customers, products, funnels, and revenue performance.**

CommercePulse Dashboard is a portfolio-ready full-stack prototype for the project topic **E-Commerce Metrics Dashboard**. It is not an Amazon, Flipkart, Shopify, or shopping website clone. It focuses only on mock e-commerce analytics: revenue, orders, average order value, conversion rate, product performance, customer behavior, funnel drop-off, refunds, cart abandonment, and marketing channel performance.

## Tech Stack

**Frontend**

- React.js with Vite
- Tailwind CSS
- React Router DOM
- Axios
- Recharts
- Lucide React icons

**Backend**

- Node.js
- Express.js
- CORS
- SQLite
- Nodemon

## Features

- Demo role-based login using localStorage
- Main business metrics dashboard
- Sales analytics page
- Product analytics page
- Customer analytics page
- Funnel analytics page
- Marketing analytics page
- Orders table with search and status filters
- PRD page
- Wireframes page
- SQLite database created automatically
- Mock data seeded automatically when the database is empty
- REST APIs for every analytics page

## Demo Accounts

All demo accounts use this password:

```text
demo123
```

| Role | Email |
| --- | --- |
| Business Analyst | analyst@commercepulse.com |
| Product Manager | pm@commercepulse.com |
| Admin | admin@commercepulse.com |

## Folder Structure

```text
commercepulse-dashboard/
  README.md
  backend/
    package.json
    server.js
    database/
      db.js
      seed.js
    routes/
      authRoutes.js
      dashboardRoutes.js
      salesRoutes.js
      productRoutes.js
      customerRoutes.js
      funnelRoutes.js
      marketingRoutes.js
      orderRoutes.js
      analyticsRoutes.js
    controllers/
      authController.js
      dashboardController.js
      salesController.js
      productController.js
      customerController.js
      funnelController.js
      marketingController.js
      orderController.js
      analyticsController.js
    utils/
      revenueCalculator.js
      conversionCalculator.js
      aovCalculator.js
      retentionCalculator.js
      refundCalculator.js
      insightGenerator.js
    data/
      commercepulse.sqlite
  frontend/
    package.json
    index.html
    vite.config.js
    tailwind.config.js
    postcss.config.js
    src/
      main.jsx
      App.jsx
      index.css
      api/
        api.js
      components/
      layouts/
      pages/
      utils/
```

## Setup on Windows 11 with VS Code

### 1. Install Node.js

Install the LTS version from:

[https://nodejs.org](https://nodejs.org)

After installing, open PowerShell and check:

```powershell
node -v
npm -v
```

### 2. Open the project in VS Code

```powershell
cd "C:\Users\Uttam\OneDrive\Desktop\manager projects\6. E-Commerce Metrics Dashboard\commercepulse-dashboard"
code .
```

### 3. Install backend dependencies

Open a VS Code terminal:

```powershell
cd backend
npm install
```

### 4. Install frontend dependencies

Open a second VS Code terminal:

```powershell
cd frontend
npm install
```

### 5. Run the backend

In the backend terminal:

```powershell
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

The SQLite database file is created automatically at:

```text
backend/data/commercepulse.sqlite
```

### 6. Run the frontend

In the frontend terminal:

```powershell
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Open that URL in your browser and sign in with any demo account.

## If Port 5000 Is Already Busy

If another app is already using backend port `5000`, run the backend on another port:

```powershell
cd backend
$env:PORT=5055
npm run dev
```

Then run the frontend with the matching API URL:

```powershell
cd frontend
$env:VITE_API_URL="http://localhost:5055/api"
npm run dev
```

## Useful API Endpoints

```text
GET  /api/health
POST /api/auth/login
GET  /api/auth/demo-users
GET  /api/dashboard/overview
GET  /api/sales/analytics
GET  /api/products/analytics
GET  /api/customers/analytics
GET  /api/funnel/analytics
GET  /api/marketing/analytics
GET  /api/orders
GET  /api/analytics/insights
```

## Business Metrics Included

- Revenue
- Total orders
- Net orders
- Average order value
- Conversion rate
- Cart abandonment
- Refund rate
- Product revenue
- Category performance
- Low-performing products
- New vs returning customers
- Customer lifetime value
- Customer segments
- Region-wise revenue
- Marketing ROAS
- Channel conversion
- Funnel drop-off

## How Metrics Are Calculated

**Average Order Value**

```text
net revenue / net orders
```

**Conversion Rate**

```text
purchases / visitors * 100
```

**Cart Abandonment**

```text
(add to cart - purchases) / add to cart * 100
```

**Refund Rate**

```text
refunded orders / total orders * 100
```

**ROAS**

```text
revenue / marketing spend
```

## Portfolio Explanation

This project demonstrates:

- Full-stack architecture
- REST API design
- SQLite schema design
- Automatic mock data seeding
- Business metric calculation
- Dashboard UI/UX design
- Data visualization
- Product thinking through PRD and wireframes
- E-commerce analytics understanding

## Future Improvements

- Add date range filters
- Add CSV export
- Add user permissions per role
- Add campaign drill-down views
- Add product detail pages
- Add refund reason analytics
- Add automated tests
- Add deployment instructions
