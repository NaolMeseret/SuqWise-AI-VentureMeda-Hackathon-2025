# SUQWise AI

**Personalized Comparison & Demand Insight Engine for E‑Commerce**

> SUQWise AI helps buyers compare similar products across multiple stores and gives personalized recommendations. For sellers and admins it surfaces trending searches and demand gaps to help discover unmet product opportunities.

---

## 🚀 Project Overview

**MVP goals**

* Cross-store product comparison
* Smart ranking (price, rating, delivery)
* Seller dashboard showing trending searches
* Multi-language UI selectors (English, Amharic, Afaan Oromo)

This repository contains the frontend (React + Tailwind), backend API (Express.js), a MySQL schema for persistence and an AI ranking microservice (Python — FastAPI/Flask) used to compute ranked comparison results.

---

## ✨ Key Features (MVP)

### Buyer (User Portal)

* Product search across shops
* Add 2–5 products to comparison
* AI comparison result (weighted scoring by price, rating, delivery)
* Product detail view (image, description, rating)

### Seller Insight Dashboard

* Trending search queries chart
* Demand gap alerts (frequently searched but unavailable products)
* Export insights as CSV (optional)

### Admin Panel

* CRUD Products
* Manage Shops

---

## 🧠 Ranking & Scoring

The ranking engine computes a final score with weighted components:

```
FinalScore = (0.5 * PriceScore) + (0.3 * RatingScore) + (0.2 * DeliveryScore)
```

The frontend sends selected product items to the Python AI service which returns a ranked list.

---

## 📦 Tech Stack

* **Frontend:** React + Tailwind CSS
* **Backend API:** Express.js (Node.js)
* **Database:** MySQL
* **AI/ML Service:** Python (FastAPI or Flask)
* **Auth:** JWT
* **Dev Tools:** Postman, Docker (optional)

---

## 📚 Database Schema (MySQL)

Example tables (simplified):

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255) UNIQUE,
  password_hash VARCHAR(255),
  role ENUM('user','seller','admin') DEFAULT 'user'
);

CREATE TABLE shops (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  address TEXT
);

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  shop_id INT,
  name VARCHAR(255),
  `desc` TEXT,
  price DECIMAL(10,2),
  rating DECIMAL(3,2) DEFAULT 0,
  image_url VARCHAR(1024),
  FOREIGN KEY (shop_id) REFERENCES shops(id)
);

CREATE TABLE search_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  text VARCHAR(512),
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🧭 Architecture & Data Flow

1. React frontend → user performs search or selects products to compare
2. Frontend calls Express.js API to fetch matching products from MySQL
3. When user sends products for comparison, backend forwards items to Python AI service
4. Python service returns ranked results using the scoring model
5. Search queries are stored in `search_logs` for analytics
6. Dashboard reads search logs and computes trending queries / demand gaps

---

## 🔧 Local Development (Quickstart)

> Assumes Node.js, Python, MySQL and Docker (optional) are installed.

### 1. Clone & install

```bash
# if you're contributing, fork and clone your fork
git clone https://github.com/<your-username>/suqwise-ai.git
cd suqwise-ai
```

### 2. Backend (Express)

```bash
cd backend
npm install
# copy example env
cp .env.example .env
# edit .env to add DB connection and JWT secret
npm run dev
```

**.env.example**

```
DATABASE_URL=mysql://user:pass@localhost:3306/suqwise
JWT_SECRET=replace_with_strong_secret
AI_SERVICE_URL=http://localhost:8000
```

### 3. AI Service (Python)

```bash
cd ../ai-service
python -m venv .venv
source .venv/bin/activate  # or .\.venv\Scripts\activate on Windows
pip install -r requirements.txt
# configure connection (if needed)
uvicorn main:app --reload --port 8000
```

AI service should expose an endpoint like `POST /rank` that accepts a JSON payload of products and returns ranked output.

### 4. Frontend (React)

```bash
cd ../frontend
npm install
cp .env.local.example .env.local
# set REACT_APP_API_URL=http://localhost:3000 (or your backend port)
npm run dev
```

### 5. Database

* Create the MySQL database and run migrations (or use the provided SQL schema).
* Seed some example products and shops for demo.

---

## 🧪 Example API Endpoints (Express)

```
POST /api/auth/register  # register user -> returns JWT
POST /api/auth/login     # login -> returns JWT
GET  /api/products?q=phone  # search products
GET  /api/products/:id     # product detail
POST /api/compare          # send array of product ids -> returns ranked list
GET  /api/dashboard/trends # admin/seller insights
```

> Ensure JWT is passed in Authorization header: `Authorization: Bearer <token>`

---

## 📦 Docker (Optional)

Add `docker-compose.yml` to orchestrate MySQL, backend, frontend and AI service. Example snippet for MySQL:

```yaml
version: '3.8'
services:
  db:
    image: mysql:8
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: suqwise
    volumes:
      - db-data:/var/lib/mysql
    ports:
      - "3306:3306"

volumes:
  db-data:
```

---

## 🧑‍🤝‍🧑 Contribution Guide

You’re welcome to contribute! Please follow this flow:

1. Fork the repository
2. Create a branch: `git checkout -b feat/your-feature`
3. Make clear, atomic commits
4. Push to your fork and open a Pull Request against `main`

Please include a screenshot or short demo GIF for UI changes and describe the testing steps.

---

## 🗺 Roadmap (Post-MVP)

* NLP sentiment analysis for product reviews
* Voice search in local languages
* Demand prediction model to forecast product gaps
* Multi-region deployment and caching for faster search

---

## 🎨 Branding & UI Notes

Primary color suggestions from requirement doc:

* Blue: `#1A73E8`
* Green Accent: `#00C853`
* Neutral backgrounds: `#FFFFFF` / light gray

UI guidelines: mobile-first, search-centered landing page, compare screen with side-by-side cards and dynamic badges (Best Value, Highest Rated, Fastest Delivery).


---

## 📞 Contact

Created by the SUQWise AI team. For questions and collaboration, open an issue or reach out via GitHub.

---

*Happy hacking — make comparisons smarter.*
