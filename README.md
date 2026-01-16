# URL Shortener API

A REST API for shortening URLs built with Node.js, Express, and MongoDB.

## Features
- Shorten long URLs with unique or custom short codes
- Redirect via short codes with click tracking
- URL stats and analytics
- Rate limiting
- Input validation
- Auto-expire URLs after 30 days
- Health check endpoint

## Endpoints
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api` | API info |
| POST | `/api/url/shorten` | Shorten a URL |
| GET | `/api/url` | List recent URLs |
| GET | `/api/url/stats/:code` | Get URL stats |
| DELETE | `/api/url/:code` | Delete a URL |
| GET | `/:code` | Redirect to original |
| GET | `/health` | Health check |

## Setup
```bash
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev
```

## Tech
- Node.js + Express
- MongoDB + Mongoose
- nanoid for code generation
- express-rate-limit

## Usage Example
```bash
# Shorten a URL
curl -X POST http://localhost:3000/api/url/shorten \
  -H 'Content-Type: application/json' \
  -d '{"originalUrl": "https://example.com/very/long/url"}'

# With custom code
curl -X POST http://localhost:3000/api/url/shorten \
  -H 'Content-Type: application/json' \
  -d '{"originalUrl": "https://example.com", "customCode": "mylink"}'
```
