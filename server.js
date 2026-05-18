require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/tasks');

const app = express();
connectDB();

app.use(express.json());             // parse JSON request bodies
app.use('/api/tasks', taskRoutes);

app.listen(5000, () => console.log('Server on port 5000'));