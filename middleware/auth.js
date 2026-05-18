// middleware/auth.js

const authenticate = (req, res, next) => {

  // 1. Read the API key from the request header
  const apiKey = req.headers['x-api-key'];

  // 2. If no key was sent at all
  if (!apiKey) {
    return res.status(401).json({
      success: false,
      error: 'Unauthorized: Missing API key. Include x-api-key in your headers.',
    });
  }

  // 3. If a key was sent but it's wrong
  if (apiKey !== process.env.API_KEY) {
    return res.status(403).json({
      success: false,
      error: 'Forbidden: Invalid API key.',
    });
  }

  // 4. Key is correct — pass control to the next middleware or route
  next();
};

module.exports = authenticate;