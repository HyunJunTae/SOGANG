const express = require('express');
const path = require('node:path');

const app = express();

// 성공적으로 처리한 인사말 요청 횟수
// 모든 사용자가 공유하며 서버 재시작 시 초기화됩니다.
let count = 0;

// EJS 설정
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 미들웨어 등록
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// POST: 인사말 생성
app.post('/api/hello', (req, res) => {
  const name = req.body?.name;
  const language = req.body?.language;

  // 이름 검사
  if (typeof name !== 'string') {
    return res.status(400).json({
      message: '이름을 입력하세요.'
    });
  }

  const cleanName = name.trim();

  if (cleanName.length < 1 || cleanName.length > 20) {
    return res.status(400).json({
      message: '이름은 1~20자로 입력하세요.'
    });
  }

  // 언어 검사
  const supportedLanguages = ['ko', 'en', 'ja'];

  if (!supportedLanguages.includes(language)) {
    return res.status(400).json({
      message: '지원하지 않는 언어입니다.'
    });
  }

  // 인사말 생성
  let message;

  if (language === 'ko') {
    message = '안녕하세요, ' + cleanName + '님!';
  } else if (language === 'en') {
    message = 'Hello, ' + cleanName + '!';
  } else {
    message = 'こんにちは、' + cleanName + 'さん！';
  }

  count++;

  // JSON으로 응답
  res.json({
    message: message,
    time: new Date().toISOString(),
    count: count
  });
});

// GET: 성공 요청 횟수 조회
app.get('/api/count', (req, res) => {
  res.json({
    count: count
  });
});

// GET: EJS로 서버 현황 페이지 렌더링
app.get('/report', (req, res) => {
  res.render('report', {
    count: count,
    generatedAt: new Date().toLocaleString('ko-KR'),
    languages: ['한국어', '영어', '일본어']
  });
});

// GET: menu 페이지 렌더링
app.get('/menu', (req, res) => {
  res.render('menu', {
    title : "오늘의 추천 메뉴",
    foods: [
      { name: '김치찌개', price: 8000},
      { name: '비빔밥', price: 9000 },
      { name: '돈가스', price: 10000 }
    ]
  });
});

// 서버 시작
app.listen(3000, () => {
  console.log('인사말 서비스: http://localhost:3000/index4.html');
  console.log('서버 현황: http://localhost:3000/report');
});