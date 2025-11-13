require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const chefRoutes = require('./routes/chefRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/chefs', chefRoutes);
app.use('/api/orders', orderRoutes);

const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI).then(()=>{
  const server = app.listen(PORT, ()=> console.log('Server started on', PORT));
  // Optional socket.io (placeholder)
  // const io = require('socket.io')(server, { cors: { origin: '*' } });
});
