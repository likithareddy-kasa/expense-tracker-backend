// middleware/verifyToken.js
const jwt = require('jsonwebtoken');

function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Expect "Bearer <token>"

  if (!token) return res.status(401).json({ message: 'Access denied, token missing!' });

  try {
    const secretKey = 'secret'; // 🔥 MUST MATCH JWT_SECRET in auth.js
    const verified = jwt.verify(token, secretKey);
    req.user = verified; // user info from token
    req.userId = verified.id; // to use in controllers
    next();
  } catch (err) {
    console.error('Invalid Token:', err);
    res.status(401).json({ message: 'Invalid Token' });
  }
}

module.exports = verifyToken;
