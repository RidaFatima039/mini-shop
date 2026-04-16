# Small E-Commerce (React + Django)

A small full-stack e-commerce demo app with:
- Django + Django REST Framework backend
- React (Vite) frontend
- Product listing, cart quantity selection, and order checkout

## Project Structure

- `backend/` Django API
- `frontend/` React app

## Backend Setup

1. Open terminal in `backend/`
2. Create and activate virtual environment
3. Install dependencies:
   - `pip install -r requirements.txt`
4. Run migrations:
   - `python manage.py migrate`
5. Seed demo products:
   - `python manage.py seed_data`
6. Start server:
   - `python manage.py runserver`

Backend runs at `http://127.0.0.1:8000`

API endpoints:
- `GET /api/products/`
- `POST /api/cart/summary/`
- `POST /api/orders/`
- `GET /api/orders/<id>/`

## Frontend Setup

1. Open terminal in `frontend/`
2. Install dependencies:
   - `npm install`
3. Start dev server:
   - `npm run dev`

Frontend runs at `http://127.0.0.1:5173`

## Notes

- CORS is enabled for local development.
- Database is SQLite (`backend/db.sqlite3`).
