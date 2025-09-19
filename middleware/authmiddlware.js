const jwt = require('jsonwebtoken');

function checktokenValid(req, res, next) {
  try {
    const token = req.header['authorization'];
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'authorization header missing',
      });
    }

    const actualToken = token.startswith('Bearer');
    const decoded = jwt.verify(actualToken, process.env.SECRET_KEY);
    req.Users = decoded.Users;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: error,
      message: 'token is invalid or expired',
    });
  }
}

module.exports = checktokenValid