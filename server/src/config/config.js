const dotenv = require('dotenv');
dotenv.config();

const config = {
  database: process.env.DATABASE,
  port: process.env.PORT,
}

module.exports = config;