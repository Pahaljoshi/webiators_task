const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// @desc    Register a new user
// @route   POST /api/auth/register
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if user exists
    const [existingUsers] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUsers.length > 0) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const [result] = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, 'user']
    );

    const userId = result.insertId;

    // Generate token
    const secretKey = process.env.JWT_SECRET ? String(process.env.JWT_SECRET) : 'jwt_fallback_secret_ecommerce_2026';
    const token = jwt.sign({ id: userId, role: 'user' }, secretKey, {
      expiresIn: '30d',
    });

    res.status(201).json({
      id: userId,
      name,
      email,
      role: 'user',
      token,
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Server Error during registration' });
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Check for user
    const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      // console.log('User not found');
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const user = users[0];
    // console.log(user);
    // console.log(password);

    // Check password (Ensure strict string-type casting inside the compare function so it doesn't fail on any JSON typecasts)
    const exactPasswordString = String(password).trim();
    const isMatch = await bcrypt.compare(exactPasswordString, user.password);
    console.log(`Checking password [${exactPasswordString}] -> isMatch:`, isMatch);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Generate token
    const secretKey = process.env.JWT_SECRET ? String(process.env.JWT_SECRET) : 'jwt_fallback_secret_ecommerce_2026';
    const token = jwt.sign({ id: user.id, role: user.role }, secretKey, {
      expiresIn: '30d',
    });

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server Error during login' });
  }
};
