import { Link } from "react-router";

export default function NotFound({ courseMissing = false }) {
  return (
    <>
      <h1>{courseMissing ? "강좌를 찾을 수 없습니다" : "페이지를 찾을 수 없습니다"}</h1>
      <Link className="back-link" to={courseMissing ? "/courses" : "/"}>
        {courseMissing ? "← 강좌 목록" : "← 홈"}
      </Link>
    </>
  );
}
