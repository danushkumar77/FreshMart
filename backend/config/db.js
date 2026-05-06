const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URI;

const sequelize = new Sequelize(connectionString, {
  dialect: 'postgres',
  logging: false, // Set to true to see SQL queries
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  }
});

module.exports = sequelize;
