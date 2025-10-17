const express = require('express');
const router = express.Router();

// ✅ createProject 불러오기를 누락했기 때문에 아래 줄이 꼭 필요해!
const { getProjects, createProject } = require('../controllers/projectController');

// GET 요청 (프로젝트 목록)
router.get('/', getProjects);

// ✅ POST 요청 (프로젝트 등록)
router.post('/', createProject);

module.exports = router;
