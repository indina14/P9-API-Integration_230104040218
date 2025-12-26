//src/routes/weather.routes.js [cite: 222]
const express = require('express'); 
const controller = require('../controllers/weather.controller'); 
const router = express.Router(); 

router.get('/', controller.getByCity); // /api/weather?city=Palangkaraya [cite: 226]

module.exports = router; 