const express = require('express');
const router = express.Router();

router.get('/order', (req, res) => {
  const student = {
    '아이디': req.query.user_id,
    '성': req.query.user_lastname,
    '이름': req.query.user_firstname,
    '성별': req.query.user_gender,
    '학번': req.query.user_student_id,
    '생년월일': req.query.user_birthdate,
    '전화번호': req.query.user_tel,
    '이메일': req.query.user_email,
    'URL': req.query.user_url,
    '좋아하는 색깔': req.query.user_color,
    '코멘트': req.query.user_comment
  };

  if (req.query.format === 'json') {
    return res.json(student);
  }

  res.render('registration-result', { student });
});

module.exports = router;