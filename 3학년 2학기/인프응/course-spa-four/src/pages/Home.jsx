import { Link } from "react-router";

export default function Home() {
  return (
    <section className="home-panel">
      <h1>홈</h1>
      <p>React와 웹 개발 강좌를 찾아보세요.</p>
      <Link className="button" to="/courses">강좌 목록 보기</Link>
    </section>
  );
}
