const sequelize = require('./config/db');
const Product = require('./models/Product');
const User = require('./models/User');
const Order = require('./models/Order');

async function alterDb() {
  try {
    await sequelize.sync({ alter: true });
    console.log("Database altered successfully.");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
alterDb();
