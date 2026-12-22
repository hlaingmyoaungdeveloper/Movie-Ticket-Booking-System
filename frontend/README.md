# Movie Ticket Booking Frontend

A React-based frontend for the Movie Ticket Booking System, built with Vite and Tailwind CSS.

## Features

- **Home Page**: Welcome screen with quick navigation
- **Movies**: Browse and search movies
- **Shows**: View showtimes, filter by movie
- **Bookings**: Manage bookings, view QR codes
- **Responsive Design**: Works on all devices

## Tech Stack

- **React 19**
- **Vite** (fast build tool)
- **Tailwind CSS** (styling)
- **React Router** (navigation)
- **Axios** (API calls)

## Getting Started

### Installation

```bash
cd frontend
npm install
```

### Development

Make sure your Spring Boot backend is running on port 8081 first!

```bash
npm run dev
```

The customer frontend will start on http://localhost:3000 and the management workspace is available at http://localhost:3000/admin.

### Build for Production

```bash
npm run build
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── MovieCard.jsx
│   │   ├── ShowCard.jsx
│   │   └── BookingCard.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Movies.jsx
│   │   ├── Shows.jsx
│   │   └── Bookings.jsx
│   ├── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## API Integration

The frontend communicates with the backend API at `/api` (proxied from http://localhost:8081).

API endpoints used:
- `/api/movies` - Movie management
- `/api/shows` - Show management
- `/api/bookings` - Booking management

