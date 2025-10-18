// backend/server.js

import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import dbConnect from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import fileRoutes from './routes/fileRoutes.js';

// Load environment variables from .env file
dotenv.config(); 

// Connect to Database (Abhi yeh file banani hai)
dbConnect();

const app = express();

// Middleware
app.use(express.json()); // Body-parser for JSON data
app.use(cors()); // Allow frontend to talk to backend

// Basic test route
app.get('/', (req, res) => {
    res.send('HealthMate Backend API is running...');
});

app.use('/api/auth', authRoutes);
app.use('/api/files', fileRoutes);

// Port setting
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// *Note: Abhi yeh code error dega kyunki dbConnect aur authRoutes define nahi hain. Hum aage banayenge.*