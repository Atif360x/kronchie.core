const app = require('./src/app');
const databaseConnection = require('./src/config/database');
const config = require('./src/config/config');
const dns = require('dns');

const startServer = async () => {
  try {

    dns.setServers(['1.1.1.1', '8.8.8.8']);

    
    await databaseConnection().then(() => {
      app.listen(config.port, () => {
        console.log(`Server is running on port ${config.port}`);
      });
    });
  } catch (error) {
    console.error('Error starting server:', error);
  }
};

startServer();