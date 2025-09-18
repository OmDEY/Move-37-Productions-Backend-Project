# Real-Time Polling Application

A full-stack real-time polling application built with Node.js, Express, Socket.IO, React, and Prisma. This application allows users to create polls, vote in real-time, and view live results.

## Features

- User authentication (Signup/Login)
- Create and manage polls
- Real-time voting
- Live results with interactive charts
- Responsive design
- Secure API with JWT authentication

## Tech Stack

### Backend
- Node.js
- Express.js
- Socket.IO (for real-time communication)
- Prisma (ORM)
- PostgreSQL (Database)
- JWT (Authentication)

### Frontend
- React.js
- Tailwind CSS
- Socket.IO Client
- Framer Motion (Animations)
- React Toastify (Notifications)

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- PostgreSQL
- Git

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Move37-Backend-Development-Project/real-time-polling
```

### 2. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the backend directory with the following variables:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/polling_app?schema=public"
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```
   Replace `username`, `password`, and `your_jwt_secret_key` with your PostgreSQL credentials and a secure JWT secret.

4. Set up the database:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```
   The backend server will start on `http://localhost:5000`

### 3. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd polling-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the frontend directory with the following variable:
   ```env
   REACT_APP_API_URL=http://localhost:5000
   ```

4. Start the development server:
   ```bash
   npm start
   ```
   The frontend will be available at `http://localhost:3000`

## Available Scripts

### Backend
- `npm run dev` - Start the development server with nodemon
- `npm start` - Start the production server
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations

### Frontend
- `npm start` - Start the development server
- `npm test` - Run tests
- `npm run build` - Build for production

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Polls
- `GET /api/polls` - Get all polls
- `GET /api/polls/:id` - Get a single poll
- `POST /api/polls` - Create a new poll
- `PUT /api/polls/:id` - Update a poll
- `DELETE /api/polls/:id` - Delete a poll

### Votes
- `POST /api/votes` - Submit a vote
- `GET /api/votes/poll/:pollId` - Get votes for a poll

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built as part of the Move37 Backend Development Project

## Contact

For any questions or feedback, please open an issue in the repository.
