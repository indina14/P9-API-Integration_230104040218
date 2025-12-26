//src/controllers/weather.controller.js [cite: 147]
const { fetchweatherByCity } = require('../services/weather.service'); 

async function getByCity(req, res, next) { 
  try { 
    const city = req.query.city || 'Palangkaraya'; 
    const apikey = process.env.OWM_API_KEY; 
    const data = await fetchweatherByCity(city, apikey);
    res.json(data); 
  } catch (err) { 
    next(err); 
  } 
}

module.exports = { getByCity };