const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const getSecret = () => process.env.JWT_SECRET || 'dev_secret_change_me';

const createToken = (user) => {
  const secret = getSecret();
  return jwt.sign(
    { id: user._id.toString(), email: user.email },
    secret,
    { expiresIn: '7d' }
  );
};

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email and password are required.' });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const trimmedName = String(name).trim();

    if (!User) {
      console.error('Register Error: User model not found');
      return res.status(500).json({ error: 'Server configuration error' });
    }

    // check if user exists
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ error: 'User with this email already exists.' });
    }

    // hash password and store in passwordHash (matches schema)
    const hashed = await bcrypt.hash(String(password), 10);

    const user = await User.create({
      name: trimmedName,
      email: normalizedEmail,
      passwordHash: hashed
    });

    const token = createToken(user);

    return res.status(201).json({
      message: 'User registered successfully',
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });

  } catch (err) {
    console.error('Register Error (stack):', err && err.stack ? err.stack : err);
    if (err && err.code === 11000) {
      return res.status(409).json({ error: 'Duplicate entry', details: err.keyValue || undefined });
    }
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: 'Email and password required.' });

    const normalizedEmail = String(email).toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) return res.status(401).json({ error: 'Invalid credentials.' });

    // compare with passwordHash (matches schema)
    const match = await bcrypt.compare(String(password), user.passwordHash);
    if (!match) return res.status(401).json({ error: 'Invalid credentials.' });

    const token = createToken(user);
    return res.json({ message: 'Logged in', token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error('Login Error (stack):', err && err.stack ? err.stack : err);
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.me = async (req, res) => {
  try {
    const userId = req.user?.id || req.userId || req.user;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const user = await User.findById(userId).select('-passwordHash');
    if (!user) return res.status(404).json({ error: 'User not found' });

    return res.json({ user });
  } catch (err) {
    console.error('Me Error (stack):', err && err.stack ? err.stack : err);
    return res.status(500).json({ error: 'Server error' });
  }
};
