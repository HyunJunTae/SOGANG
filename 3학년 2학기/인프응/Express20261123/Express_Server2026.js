const express = require("express");
const app = express();

/* localhost:8081/ 접속시 나올 메시지 */
app.get("/", (request, response) => { 
   response.sendFile(__dirname+"/index.html");
});

/* localhost:8081/서강대 접속시 나올 메시지 */
app.get("/Sogang", (request, response) => { 
    response.send(`<h1>ROOT 서강대학교 컴퓨터공학과 인터넷 프로그래밍 jhnang</h1>`);
});

/* localhost:8081/calculator.html 접속시 나올 메시지 */
app.get("/calculator", (request, response) => { 
   response.sendFile(__dirname+"/calculator.html");
});

/* localhost:8081/main 접속시 나올 메시지 */
app.get("/main", (request, response) => {  
  response.send(`
    <h1>Hello World</h1>
    <p>This is main page</p> 
    `);
});

app.get("/hello/:name", (request, response) => {
    response.json({message: 'Hello, ' + request.params.name + '!'}) ;
})

/* localhost:8081/ 혹은 localhost:8081/main 외의
get하지 않은 페이지 접속시 나올 메시지. */
app.use((request, response) => {
  response.send(`<h1>Sorry, page not found (msg by Express Server !! ):(</h1>`);
});

/* 8081 포트에서 서버 구동 */
app.listen(8081, () => {
  console.log("localhost:8081 에서 서버가 시작됩니다.");
});
