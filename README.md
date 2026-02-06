# Weather App

A full-stack weather application with a React frontend and Node.js/Express backend.

## Project Structure

```
weather_app/
├── backend/              # Express.js backend API
│   ├── server.js         # Main server file
│   ├── models/           # MongoDB schemas
│   │   ├── User.js
│   │   └── Weather.js
│   ├── routes/           # API routes
│   │   ├── userRoutes.js
│   │   └── weatherRoutes.js
│   └── package.json
├── src/                  # React frontend
│   ├── App.js           # Main React component
│   ├── index.js         # Entry point
│   ├── styles.css       # Application styles
│   └── components/      # React components
│       ├── Register.js
│       └── Weather.js
├── package.json         # Frontend dependencies
└── README.md
```

## Features

- User authentication and registration
- Real-time weather data display
- MongoDB database integration
- RESTful API backend
- React-based responsive UI
- Cross-origin resource sharing (CORS) enabled

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB (running locally on port 27017)

## Installation

### Frontend Setup
```bash
npm install
```

### Backend Setup
```bash
cd backend
npm install
cd ..
```

## Running the Application

### Start Backend Server
```bash
cd backend
npm start
```
The backend will run on `http://localhost:5000`

### Start Frontend (in a new terminal)
```bash
npm start
```
The frontend will run on `http://localhost:3000`

## Available Frontend Scripts

### `npm start`
Runs the app in development mode.  
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm run build`
Builds the app for production to the `build` folder.

### `npm test`
Launches the test runner in interactive watch mode.

## Backend Routes

### User Routes (`/api/users`)
- `POST /register` - Register a new user
- `POST /login` - User login

### Weather Routes (`/api/weather`)
- `GET /` - Get weather data
- `POST /` - Add weather information

## Database Models

### User Schema
- Email
- Password (hashed with bcrypt)
- Created timestamp

### Weather Schema
- Location
- Temperature
- Conditions
- Humidity
- Wind speed
- User reference

## Technologies Used

### Frontend
- React 18.3.1
- React Router 6.28.0
- Axios for API calls

### Backend
- Express.js 4.21.1
- MongoDB with Mongoose 8.8.2
- Bcrypt for password hashing
- CORS for cross-origin requests

## Configuration

### MongoDB Connection
- Default connection: `mongodb://localhost:27017/weatherApp`
- Update in `backend/server.js` if using a different MongoDB instance

## License

ISC

## Author

Prajan
