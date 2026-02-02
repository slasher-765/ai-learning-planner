# AI Learning Planner

A full-stack application that helps users create personalized learning plans using AI.

## Project Structure

- **backend/**: Node.js + Express server with MongoDB integration
- **frontend/**: React + Vite SPA with Tailwind CSS

## Prerequisites

- Node.js (v16+)
- npm or yarn
- MongoDB Atlas account
- Google AI API key

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory with the following variables:
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   GOOGLE_AI_API_KEY=your_google_ai_key
   ```

   See `.env.example` for reference.

4. Start the development server:
   ```bash
   npm run dev
   ```

   The backend will run on `http://localhost:3000` (or your configured port).

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will typically run on `http://localhost:5173`.

## Available Scripts

### Backend
- `npm run start` - Start the production server
- `npm run dev` - Start the development server
- `npm test` - Run tests (not yet implemented)

### Frontend
- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint checks
- `npm run preview` - Preview the production build

## Features

- User authentication with JWT
- Create and manage learning plans
- AI-powered plan generation and recommendations
- Protected routes for authenticated users
- Responsive UI with Tailwind CSS

## Environment Variables

See `backend/.env.example` for required environment variables.

**Important**: Never commit the `.env` file to version control. Use `.env.example` as a template.

## Technologies Used

### Backend
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- CORS for cross-origin requests
- Google AI API integration

### Frontend
- React 19
- Vite
- React Router v7
- Tailwind CSS
- Axios for API calls
- ESLint for code quality

## Contributing

When contributing, ensure:
1. Environment variables are never committed
2. All dependencies are properly documented
3. Code follows the established ESLint rules

## License

ISC
