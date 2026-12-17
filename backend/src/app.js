const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./db/db')
const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use(express.urlencoded({extended : true}));
const authRoutes = require('./routes/auth.routes')
const musicRoutes = require('./routes/music.routes');


app.use('/api/auth', authRoutes);
app.use('/api/music', musicRoutes);

module.exports = app; 
