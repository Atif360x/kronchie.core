const mongoose = require('mongoose');
const config = require('../config/config');

const databaseConnection = async () => {
    try {
        await mongoose.connect(config.database);

        console.log('Connected to MongoDB');

    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        throw error;
    }
};

module.exports = databaseConnection;
