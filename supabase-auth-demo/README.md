# Supabase Auth Demo
Create Supabase project, enable Email auth.

Backend .env:
SUPABASE_URL=your_url
SUPABASE_KEY=your_anon_key

Frontend .env:
VITE_API_URL=http://127.0.0.1:8000

Backend:
pip install -r requirements.txt
uvicorn main:app --reload

Frontend:
npm install
npm run dev
