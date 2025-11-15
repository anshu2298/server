# Fathom Webhook Backend

Express backend for receiving meeting transcripts from Fathom AI via Zapier and storing them in Supabase.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
```
PORT=5000
ZAPIER_SECRET=your_secret_here
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

3. Create the `meetings` table in Supabase:
```sql
CREATE TABLE meetings (
  id BIGSERIAL PRIMARY KEY,
  meeting_id TEXT NOT NULL,
  meeting_title TEXT NOT NULL,
  summary TEXT NOT NULL,
  transcript TEXT NOT NULL,
  action_items JSONB NOT NULL,
  meeting_date TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

## Running

Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### POST /webhook/fathom

Receives meeting data from Zapier.

**Headers:**
- `x-zapier-secret`: Must match `ZAPIER_SECRET` from `.env`

**Body:**
```json
{
  "meeting_id": "mtng_123",
  "meeting_title": "Sales Call",
  "summary": "Discussion about pricing.",
  "transcript": "Full transcript...",
  "action_items": ["Send proposal", "Schedule follow-up"],
  "date": "2025-11-14T10:00:00Z"
}
```

**Response:**
```json
{
  "success": true,
  "data": { ... }
}
```

### GET /health

Health check endpoint.

## Security

- Uses service role key for Supabase (admin privileges)
- Never expose `.env` file or commit it to version control
- Webhook endpoint requires `x-zapier-secret` header authentication


