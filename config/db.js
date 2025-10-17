// config/db.js
const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,     // 데이터베이스 이름
  process.env.DB_USER,     // 사용자
  process.env.DB_PASSWORD, // 비밀번호
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false,
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('MySQL 연결 성공');
  } catch (error) {
    console.error('MySQL 연결 실패:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
