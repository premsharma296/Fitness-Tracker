const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Serve static files (HTML, CSS, JS)

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/fittrack';

let mongoConnected = false;

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('✓ MongoDB connected');
        mongoConnected = true;
    })
    .catch(err => {
        console.warn('⚠ MongoDB unavailable:', err.message);
        console.log('✓ Using in-memory user storage (data will reset on server restart)');
    });

// User Schema
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        next(err);
    }
});

// Method to compare passwords
userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);

// Fallback in-memory user storage (for when MongoDB is unavailable)
const inMemoryUsers = [];

// Routes

// Signup
app.post('/api/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validation
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }

        if (password.length < 6) {
            return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
        }

        if (!email.includes('@')) {
            return res.status(400).json({ success: false, message: 'Invalid email format' });
        }

        if (mongoConnected) {
            // Use MongoDB
            try {
                // Check if user already exists
                const existingUser = await User.findOne({ email });
                if (existingUser) {
                    return res.status(409).json({ success: false, message: 'Email already registered' });
                }

                // Create new user
                const newUser = new User({ name, email, password });
                await newUser.save();

                res.json({
                    success: true,
                    message: 'Account created successfully',
                    user: {
                        id: newUser._id,
                        name: newUser.name,
                        email: newUser.email
                    }
                });
            } catch (dbError) {
                console.error('Database error:', dbError);
                res.status(500).json({ success: false, message: 'Database error' });
            }
        } else {
            // Use in-memory fallback
            const existingUser = inMemoryUsers.find(u => u.email === email);
            if (existingUser) {
                return res.status(409).json({ success: false, message: 'Email already registered' });
            }

            // Hash password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            const newUser = {
                id: Date.now().toString(),
                name,
                email,
                password: hashedPassword,
                createdAt: new Date()
            };
            inMemoryUsers.push(newUser);

            res.json({
                success: true,
                message: 'Account created successfully (using temporary storage)',
                user: {
                    id: newUser.id,
                    name: newUser.name,
                    email: newUser.email
                }
            });
        }
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ success: false, message: 'Server error during signup' });
    }
});

// Login
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Email and password are required' });
        }

        if (mongoConnected) {
            // Use MongoDB
            try {
                const user = await User.findOne({ email });
                if (!user) {
                    return res.status(401).json({ success: false, message: 'Invalid credentials' });
                }

                // Compare password
                const isValidPassword = await user.comparePassword(password);
                if (!isValidPassword) {
                    return res.status(401).json({ success: false, message: 'Invalid credentials' });
                }

                // Return user data
                res.json({
                    success: true,
                    message: 'Login successful',
                    user: {
                        id: user._id,
                        name: user.name,
                        email: user.email
                    }
                });
            } catch (dbError) {
                console.error('Database error:', dbError);
                res.status(500).json({ success: false, message: 'Database error' });
            }
        } else {
            // Use in-memory fallback
            const user = inMemoryUsers.find(u => u.email === email);
            if (!user) {
                return res.status(401).json({ success: false, message: 'Invalid credentials' });
            }

            // Compare password
            const isValidPassword = await bcrypt.compare(password, user.password);
            if (!isValidPassword) {
                return res.status(401).json({ success: false, message: 'Invalid credentials' });
            }

            res.json({
                success: true,
                message: 'Login successful',
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email
                }
            });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, message: 'Server error during login' });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'Server is running',
        database: mongoConnected ? 'MongoDB connected' : 'Using in-memory storage',
        users: mongoConnected ? 'Database' : inMemoryUsers.length + ' users in memory'
    });
});

// Server Port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 FitTrack Server running on http://localhost:${PORT}`);
    console.log(`📝 API: http://localhost:${PORT}/api`);
    console.log(`💾 Database: ${mongoConnected ? 'MongoDB connected ✓' : 'In-memory fallback (temp storage)'}`);
    console.log(`✓ Server ready for requests`);
});
