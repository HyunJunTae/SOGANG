const express = require('express');
const path = require('node:path');

const app = express();

// JSON 요청 본문을 읽어 req.body에 저장
app.use(express.json());

// public 폴더의 HTML 파일 제공
app.use(express.static(path.join(__dirname, 'public')));

// 이름을 받아 인사말 반환
app.post('/api/hello', (req, res) => {
  const name = req.body?.name;

  if (typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({
      message: '이름을 입력하세요.'
    });
  }

  res.json({
    message: 'Hello, ' + name.trim() + '!'
  });
});

app.listen(3000, () => {
  console.log('http://localhost:3000');
});


/*
정리하면 요청이 두 번 일어납니다.
1. 주소창에 localhost:3000/ 입력 → GET / → express.static이 public/index.html을 보내줌 (화면 표시)
2. 버튼 클릭 → 스크립트가 POST /api/hello 요청 → app.post('/api/hello')가 { message: 'Hello, 이름!' } JSON 응답 → 스크립트가 그걸 <p id="result">에 넣어서 화면 아래에 글자가 나타남

*/