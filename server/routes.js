const express = require('express');
const router = express.Router();

// All routes are defined in index.js for simplicity
router.get('/', (req, res) => {
  res.send('API is running');
});

module.exports = router;