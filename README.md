# Eco-Tourism Management Website

A full-stack web application for promoting sustainable travel, connecting tourists with eco-friendly destinations.

## Features

- **User & Admin Roles**: distinct portals for tourists and administrators.
- **Eco-Destinations**: Browse locations with sustainability scores and detailed info.
- **Booking System**: Secure booking for tours and activities.
- **Reviews**: Community-driven ratings and reviews.
- **Authentication**: Secure JWT-based login and signup.

## Tech Stack

- **Frontend**: React (Vite), Vanilla CSS (Nature-inspired design)
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Authentication**: JWT, BCrypt

## Note on Database
This project requires a running MongoDB instance. If MongoDB is not detected, the frontend will automatically switch to **Mock Mode**, using simulated data for demonstration purposes (Login, Destinations, Booking).

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB URI

### Backend Setup
1. `cd server`
2. `npm install`
3. Create `.env` file with `MONGO_URI` and `JWT_SECRET`.
4. `npm start` (or `npm run dev` for nodemon)

### Frontend Setup
1. `cd client`
2. `npm install`
3. `npm run dev`

## Project Structure
- `/server`: Backend API and Database models
- `/client`: React Frontend
