//src/utils/cache.js [cite: 283]
const NodeCache = require('node-cache'); 

// TTL default 60 detik, bisa disesuaikan per endpoint 
const cache = new NodeCache({ stdTTL: 60, checkperiod: 128 }); 

module.exports = cache; 