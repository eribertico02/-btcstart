const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize('btcstart_db', 'btcstart_admin', 'btcstart123', {
    host: 'localhost',
    dialect: 'postgres',
    logging: false
});

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ PostgreSQL connected for btcstart P2P Engine');
    } catch (error) {
        console.error('❌ P2P Engine: Unable to connect to the database:', error);
    }
};

module.exports = { sequelize, connectDB };
