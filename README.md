# WhereIsIt — Lost & Found Backend API

Express.js + MongoDB REST API powering the **WhereIsIt** lost-and-found platform. Handles Firebase-backed authentication with HTTP-only JWT cookies, lost/found item inventory management, item recovery tracking, and public content endpoints (FAQs, blogs, highlights, stats, and contact info).

## Tech Stack

- **Runtime & Framework:** Node.js, Express 5 (`express`)
- **Database:** MongoDB (`mongodb` native driver)
- **Authentication:** Firebase Admin SDK (`firebase-admin`) + JWT (`jsonwebtoken`) + `cookie-parser`
- **Deployment:** Vercel (`vercel.json`)

## Prerequisites

- Node.js (v18+ recommended)
- MongoDB Atlas or local MongoDB instance
- Firebase project service account credentials

## Environment Variables

Create a `.env` file in the project root with the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

FIREBASE_TYPE=service_account
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
```

## Getting Started

```bash
# Install dependencies
npm install

# Run in development mode (with nodemon)
npm run dev

# Run in production mode
npm start
```

The server listens on `PORT` (defaults to `5000`). On startup, it connects to the `whereisit` MongoDB database and seeds initial `faqs`, `contactInfo`, and `blogs` collections if empty.

## API Endpoints

### Health
- `GET /` — API health check

### Users & Auth
- `POST /users/firebase-login` — Verify Firebase token and issue JWT cookie
- `POST /users/logout` — Clear auth cookie
- `GET /users/profile` *(protected)* — Get authenticated user's profile
- `GET /users/check-email` — Check if an email exists

### Inventory (Lost & Found Items)
- `GET /inventory` — List lost/found items
- `GET /inventory/:id` — Get single item details
- `POST /inventory` *(protected)* — Report a new lost or found item
- `PATCH /inventory/:id` *(protected)* — Update an item
- `DELETE /inventory/:id` *(protected)* — Delete an item
- `GET /my-items` *(protected)* — List items posted by the authenticated user

### Recoveries
- `POST /inventory/:id/recover` *(protected)* — Submit a recovery claim/record for an item
- `GET /recoveries` *(protected)* — List recoveries for the authenticated user
- `PATCH /recoveries/:id` *(protected)* — Update a recovery status/record

### Public Content
- `GET /highlights` — Carousel/featured slides
- `GET /blogs` — Blog posts
- `GET /stats` — Platform statistics
- `GET /contact-info` — Support contact details
- `GET /faqs` — Frequently asked questions

## Deployment

Configured for serverless deployment on Vercel via [`vercel.json`](./vercel.json).
