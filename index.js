// index.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// --- MIDDLEWARE ---
app.use(express.json());

// CORS Configuration (Crucial for Deployment)
// This allows your frontend to talk to this backend
app.use(cors({
  origin: '*', // For now, allow all. Once deployed, change this to your Vercel URL.
  methods: ['GET', 'POST'],
  credentials: true
}));

// --- DATABASE CONNECTION ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// --- SCHEMA ---
const UserSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  phone: String,
  college: String,
  isDeclared: Boolean,
  submittedAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);

// --- ROUTES ---
app.get('/', (req, res) => {
  res.send('Wall Street Backend is Running!');
});

app.post('/register', async (req, res) => {
  try {
    const { fullName, email, phone, college, isDeclared } = req.body;
    
    // Basic validation
    if (!fullName || !email || !phone || !college) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const newUser = new User({ fullName, email, phone, college, isDeclared });
    await newUser.save();

    res.status(201).json({ message: 'Registration Successful' });
  } catch (error) {
    console.error("Save Error:", error);
    res.status(500).json({ error: 'Server Error' });
  }
});

// --- START SERVER ---
const PORT = process.env.PORT || 5000; // Render sets its own PORT, so we must use process.env.PORT
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));