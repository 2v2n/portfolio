const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db'); // ✅ DB 연결 함수 임포트
const projectRoutes = require('./routes/projectRoutes');

dotenv.config(); // .env 파일 읽기

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ MySQL 연결 실행
connectDB();

app.use(cors());
app.use(express.json());

// API 라우터
app.use('/api/projects', projectRoutes);

// 기본 라우트
app.get('/', (req, res) => {
    res.send('백엔드 서버 정상 작동');
});

app.listen(PORT, () => {
    console.log(`서버 실행중 : http://localhost:${PORT}`);
});
