//src/utils/httpClient.js [cite: 289]
const axios = require('axios'); 

const httpClient = axios.create({ 
  timeout: 15000 // 15 detik [cite: 291]
});

module.exports = httpClient;