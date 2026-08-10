# ShopEase — Full Stack E-Commerce (React + FastAPI + MongoDB + Razorpay)

## Structure
- `backend/` — FastAPI + MongoDB (Motor) + JWT auth + Razorpay payment
- `frontend/` — React (Vite) with your dark violet theme, cart, checkout, order history

## Backend setup

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env            # then fill in MONGO_URI, JWT_SECRET, RAZORPAY keys
uvicorn app.main:app --reload --port 8000
```

Get Razorpay test keys free at https://dashboard.razorpay.com/app/keys (switch to Test Mode).

MongoDB: either run locally (`mongod`) or use a free MongoDB Atlas cluster and paste its connection string into `MONGO_URI`.

Interactive API docs will be at: http://localhost:8000/docs

## Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Runs at http://localhost:5173 — talks to backend at http://localhost:8000 by default.
Override with a `.env` file: `VITE_API_URL=http://localhost:8000`

## Adding products
There's no admin UI yet — add products directly via the API docs (`POST /products/` at `/docs`) or with curl:

```bash
curl -X POST http://localhost:8000/products/ \
  -H "Content-Type: application/json" \
  -d '{"name":"Wireless Mouse","price":799,"image_url":"https://example.com/mouse.jpg","category":"Electronics","stock":50,"description":"Ergonomic wireless mouse"}'
```

## Payment flow
1. User checks out → frontend calls `POST /payment/create-order`
2. Backend creates a Razorpay order, saves a `created` order in MongoDB
3. Razorpay checkout modal opens on the frontend
4. On success, frontend calls `POST /payment/verify` with the returned signature
5. Backend verifies the HMAC signature server-side and marks the order `paid`

Test card for Razorpay test mode: `4111 1111 1111 1111`, any future expiry, any CVV.

## Next steps to harden for production
- Move JWT out of localStorage into an httpOnly cookie
- Add rate limiting on `/auth/login`
- Add an admin-only guard on `POST /products/`
- Add Razorpay webhook as a backup verification path (in case the browser closes before `/verify` fires)
- Add stock decrement logic on successful payment
