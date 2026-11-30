var express = require('express');
var router = express.Router();
const path = require('path');


router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Registration.html'));
});

// /* GET /pizza  */
// router.get('/', function (req, res, next) {
//     /*  res.send('respond with a pizza'); */
//     const filePath = path.join(__dirname, 'pizza.html');
//     res.sendFile(filePath, (err) => { // 절대 경로를 사용
//         if (err) {
//             console.error('파일 전송 중 오류 발생:', err);
//             res.status(500).send('파일을 찾을 수 없습니다.');
//         } else {
//             console.log('파일 전송 완료:', filePath);
//         }
//     });
// })

// /* GET /pizza/order  */
// router.get('/order', function (req, res, next) {
//     /* res.send('respond with a pizza order test'); */
//     result = "name : " + req.query.name + "<br>" +
//         "address : " + req.query.address + "<br>" +
//         "phone : " + req.query.phone + "<br>" +
//         "topping : " + req.query.topping + "<br>" +
//         "paymethod : " + req.query.paymethod + "<br>" +
//         "call_first? : " + req.query.callfirst + "<br>";

//     res.send(result);
//     res.end();
// })

module.exports = router;

