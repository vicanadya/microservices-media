const express = require('express');
const router = express.Router();

const mediaRouter = require('./media');

router.use('/media', mediaRouter);

router.get('/', (req, res) => {
  res.send('API Gateway OK');
});

module.exports = router;