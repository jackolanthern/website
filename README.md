# Simple Next.js Website

This is a minimal Next.js website using the App Router.

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Open http://localhost:3000

## Backend routes

- `GET /api/health`: backend health status
- `GET /api/messages`: list messages
- `POST /api/messages`: create message with JSON body:
  ```json
  {
    "name": "Your Name",
    "content": "Your message"
  }
  ```
