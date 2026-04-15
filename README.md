# Infrol ITIT Solutions  Solutions - IT Services & Training Company

A complete production-ready MERN stack website for an IT Services and Training Company.

## Tech Stack

- **Frontend:** React.js (Vite), Tailwind CSS v3, React Router v7, Lucide React icons
- **Backend:** Node.js, Express.js, JWT Authentication
- **Database:** MongoDB (Mongoose ODM)
- **HTTP Client:** Axios

## Project Structure

```
├── client/                  # React Frontend
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable components (Navbar, Footer, SEO, etc.)
│   │   ├── hooks/           # Custom React hooks
│   │   ├── pages/           # Page components
│   │   │   ├── admin/       # Admin dashboard pages
│   │   │   └── *.jsx        # Public pages
│   │   ├── utils/           # API client, constants
│   │   ├── App.jsx          # Route definitions
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── index.html           # HTML template
│   ├── vite.config.js       # Vite configuration
│   ├── tailwind.config.js   # Tailwind CSS config
│   └── package.json
├── server/                  # Express Backend
│   ├── config/              # Database configuration
│   ├── controllers/         # Route handlers
│   ├── middleware/           # Auth & error handling
│   ├── models/              # Mongoose models
│   ├── routes/              # API routes
│   ├── seed.js              # Admin user seeder
│   ├── server.js            # Entry point
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js 18+ and npm
- MongoDB (local or Atlas)

## Installation

### 1. Clone the repository

```bash
cd "IT services"
```

### 2. Install server dependencies

```bash
cd server
npm install
```

### 3. Install client dependencies

```bash
cd ../client
npm install
```

### 4. Environment Variables

Create a `.env` file in the `server/` directory (one is already provided with defaults):

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/it-services
JWT_SECRET=your_jwt_secret_key_change_this_in_production
```

> **For MongoDB Atlas:** Replace `MONGO_URI` with your Atlas connection string.

### 5. Seed Admin User

```bash
cd server
npm run seed
```

This creates an admin user with:
- **Email:** `admin@itservices.com`
- **Password:** `admin123456`

## Running the Application

### Development Mode

**Start the backend:**
```bash
cd server
npm run dev
```

**Start the frontend (in a new terminal):**
```bash
cd client
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Admin Dashboard: http://localhost:3000/admin/login

### Production Build

```bash
cd client
npm run build
```

Then set `NODE_ENV=production` in server `.env` and run:
```bash
cd server
npm start
```

## API Endpoints

| Method | Endpoint               | Access  | Description            |
|--------|------------------------|---------|------------------------|
| POST   | `/api/auth/login`      | Public  | Admin login            |
| GET    | `/api/auth/profile`    | Admin   | Get admin profile      |
| GET    | `/api/services`        | Public  | List active services   |
| POST   | `/api/services`        | Admin   | Create service         |
| PUT    | `/api/services/:id`    | Admin   | Update service         |
| DELETE | `/api/services/:id`    | Admin   | Delete service         |
| GET    | `/api/projects`        | Public  | List active projects   |
| GET    | `/api/projects/featured` | Public | Featured projects    |
| POST   | `/api/projects`        | Admin   | Create project         |
| PUT    | `/api/projects/:id`    | Admin   | Update project         |
| DELETE | `/api/projects/:id`    | Admin   | Delete project         |
| GET    | `/api/blogs`           | Public  | List published blogs   |
| POST   | `/api/blogs`           | Admin   | Create blog            |
| PUT    | `/api/blogs/:id`       | Admin   | Update blog            |
| DELETE | `/api/blogs/:id`       | Admin   | Delete blog            |
| POST   | `/api/contact`         | Public  | Submit contact form    |
| GET    | `/api/contact`         | Admin   | View all messages      |
| PUT    | `/api/contact/:id/read`| Admin   | Mark message as read   |
| DELETE | `/api/contact/:id`     | Admin   | Delete message         |

## Website Pages

### Public Pages
- **Home** — Hero, services, technologies, testimonials, CTA
- **About** — Overview, mission/vision, team, achievements
- **Services** — All services + individual service detail pages
- **Projects** — Portfolio with category filter + project detail pages
- **Industries** — Healthcare, Education, Finance, E-Commerce, Government, Startups
- **Blog** — Blog listing + individual blog posts
- **Careers** — Job openings with apply forms
- **Contact** — Contact form, Google Maps, social links

### Admin Dashboard (`/admin`)
- Dashboard overview with stats
- Manage Services (CRUD)
- Manage Projects (CRUD)
- Manage Blog Posts (CRUD)
- View Contact Submissions

## Deployment (Hostinger / VPS)

1. Build the frontend: `cd client && npm run build`
2. Upload the entire project to your VPS
3. Install dependencies: `cd server && npm install`
4. Set up MongoDB on the VPS or use MongoDB Atlas
5. Configure `.env` with production values
6. Use PM2 to run the server: `pm2 start server.js`
7. Set up Nginx as reverse proxy to port 5000

## License

MIT
