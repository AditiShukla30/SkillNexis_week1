
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(error => console.log(error));

app.use('/api/auth', require('./routes/authRoutes'));

app.listen(5001, () => {
    console.log('Server running on port 5001');
});
