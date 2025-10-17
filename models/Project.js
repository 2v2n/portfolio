// models/Project.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Project = sequelize.define('Project', {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  imageUrl: {
    type: DataTypes.STRING,
  },
  githubUrl: {
    type: DataTypes.STRING,
  },
  demoUrl: {
    type: DataTypes.STRING,
  },
});

// 모델 테이블 자동 생성
Project.sync(); // 또는 Project.sync({ alter: true });

module.exports = Project;
