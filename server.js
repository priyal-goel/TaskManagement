const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const authRoutes = require('./api/routes/authRoutes');
const taskRoutes = require('./api/routes/taskRoutes');
dotenv.config();
const app = express();
const { Server } = require('socket.io');
const http = require('http');


app.use(cors()); 
app.use(express.json({ extended: false }));

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI); 
        console.log('MongoDB Connected...');
    } catch (err) {
        console.error(err.message);
        process.exit(1);
    }
};
connectDB();
app.use('/api/auth', authRoutes); 
app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => res.send('Task Manager API Running'));
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
});

io.on('connection', (socket) => {
  console.log('🟢 A user connected');
  socket.on('disconnect', () => console.log('🔴 User disconnected'));
});

app.set('io', io);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
