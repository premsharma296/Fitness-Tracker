@echo off
REM FitTrack Setup Script for Windows

echo 🚀 FitTrack Pro - Setup Guide
echo ==============================
echo.
echo 📋 Prerequisites:
echo   1. Make sure MongoDB is running on your system
echo      - Local: mongod (runs on localhost:27017 by default)
echo      - Or use MongoDB Atlas (cloud)
echo.
echo   2. Update .env file if using MongoDB Atlas:
echo      - Edit: .env
echo      - Set: MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/fittrack
echo.
echo 📦 Starting the backend server...
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

echo Starting Node.js backend on port 5000...
call npm start
