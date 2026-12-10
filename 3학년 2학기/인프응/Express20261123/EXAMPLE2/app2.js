const express = require('express');
const path = require('node:path');

const app = express();

// 성공한 인사말 요청의 수
let count = 0;

app.use(express.json());
// app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'public'), { index: 'index2.html' }));

// 인사말 생성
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

  // 선택한 언어로 인사말 생성
  let message;

  if (language === 'ko') {
    message = '안녕하세요, ' + cleanName + '님!';
  } else if (language === 'en') {
    message = 'Hello, ' + cleanName + '!';
  } else {
    message = 'こんにちは、' + cleanName + 'さん！';
  }

  // 검증을 통과한 요청만 횟수 증가
  count++;

  res.json({
    message: message,
    time: new Date().toISOString(),
    count: count
  });
});

// 처리 횟수 조회
app.get('/api/count', (req, res) => {
  res.json({
    count: count
  });
});

app.listen(3000, () => {
  console.log('http://localhost:3000');
});