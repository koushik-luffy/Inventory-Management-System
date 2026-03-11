const checkApiKey = (req, res, next) => {
  const apiKey = req.header('X-API-KEY');
  
  if (!apiKey) {
    return res.status(401).json({ error: 'API Key is missing' });
  }

  // Use environment variable for the valid API key
  const validApiKey = process.env.API_KEY || 'default-secret-key';
  
  if (apiKey !== validApiKey) {
    return res.status(403).json({ error: 'Invalid API Key' });
  }

  next();
};

module.exports = { checkApiKey };
