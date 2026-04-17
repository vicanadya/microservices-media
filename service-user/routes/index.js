const express = require('express');
const router = express.Router();

const usersRouter = require('./users');
const refreshTokenRouter = require('./refreshToken'); // tambahkan ini

router.get('/', (req, res) => {
  res.send('API jalan');
});

router.use('/users', usersRouter);
router.use('/refresh_tokens', refreshTokenRouter); // tambahkan ini

module.exports = router;