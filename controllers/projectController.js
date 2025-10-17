const Project = require('../models/Project');

// 목록 조회
const getProjects = async (req, res) => {
  try {
    const projects = await Project.findAll();
    res.json(projects);
  } catch (error) {
    console.error('❌ 프로젝트 목록 조회 오류:', error.message);
    res.status(500).json({ message: '서버 오류' });
  }
};

// ✅ 새 프로젝트 등록
const createProject = async (req, res) => {
  try {
    const { title, description, imageUrl, githubUrl, demoUrl } = req.body;

    // 필수값 체크
    if (!title) {
      return res.status(400).json({ message: 'title은 필수입니다.' });
    }

    const newProject = await Project.create({
      title,
      description,
      imageUrl,
      githubUrl,
      demoUrl,
    });

    res.status(201).json(newProject);
  } catch (error) {
    console.error('❌ 프로젝트 등록 오류:', error.message);
    res.status(500).json({ message: '서버 오류' });
  }
};

module.exports = {
  getProjects,
  createProject,
};
