const express = require('express');
const router = express.Router();

const usersHandler = require('./handler/refresh-tokens'); // akan mengambil index.js

router.post('/', usersHandler.create);
router.get('/', usersHandler.getToken);


module.exports = router;