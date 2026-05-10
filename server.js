import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';

import connectDB from './config/databse.js';
import authRoute from './routes/authRoutes.js';

const app = express();

dotenv.config();

// Database Config
connectDB();

const port = process.env.PORT || 8000;

// Middleware
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());


// Routes
app.use('/api/auth', authRoute);

app.get('/', (req, res) => {

    res.json({
        message: "Hello i am backend Server"
    });
});

// Server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});