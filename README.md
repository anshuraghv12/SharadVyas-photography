# Photo Platform

A full-stack photo download platform built with React, Express, MongoDB, and Cloudinary.

## Features

- Admin panel for managing categories and photos
- Public photo gallery with search and filtering
- Cloudinary integration for image storage
- JWT authentication for admin
- Responsive design with Tailwind CSS

## Setup

### Prerequisites

- Node.js 18+
- MongoDB Atlas account
- Cloudinary account

### Installation

1. Clone the repository
2. Install frontend dependencies:
   ```bash
   npm install
   ```

3. Install server dependencies:
   ```bash
   cd server
   npm install
   cd ..
   ```

4. Configure environment variables in `.env`:
   ```
   VITE_API_BASE_URL=http://localhost:5000/api
   MONGODB_URI=your-mongodb-atlas-uri
   JWT_SECRET=your-jwt-secret
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ```

5. Seed the database with admin user:
   ```bash
   cd server
   node seed.js
   cd ..
   ```

6. Start the server:
   ```bash
   cd server
   npm run dev
   ```

7. In another terminal, start the frontend:
   ```bash
   npm run dev
   ```

## Admin Login

- Email: admin@example.com
- Password: admin123

## API Endpoints

- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category (admin)
- `GET /api/photos` - Get all photos
- `POST /api/photos` - Create photo (admin)
- `POST /api/auth/login` - Admin login
- `POST /api/upload/photo` - Upload photo (admin)

## Technologies

- Frontend: React, TypeScript, Tailwind CSS, Framer Motion
- Backend: Express.js, MongoDB, Mongoose
- Auth: JWT
- Image Storage: Cloudinary