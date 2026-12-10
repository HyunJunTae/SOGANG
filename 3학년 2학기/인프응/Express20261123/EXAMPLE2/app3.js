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
/*
app.use(express.json()) : 
모든 요청이 거쳐 가긴 하는데, 실제로 일을 하는 건 JSON 본문이 담긴 요청이 올 때뿐이에요.

express.json()은 요청이 올 때마다 이걸 확인해요.
"이 요청에 본문이 있고, 헤더가 Content-Type: application/json이야?"
• 예: 본문을 파싱해서 req.body에 넣고 next()
• 아니요: 아무것도 안 하고 바로 next()로 통과

*/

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
app.get('/report', (req, res) => {  // /report 주소로 뭔가 입력이 오면, 여기서 처리.
  res.render('report', {
    count: count,
    generatedAt: new Date().toLocaleString('ko-KR'),
    languages: ['한국어', '영어', '일본어']
  });
});

// 서버 시작
app.listen(3000, () => {
  console.log('인사말 서비스: http://localhost:3000/index3.html');
  console.log('서버 현황: http://localhost:3000/report');
});