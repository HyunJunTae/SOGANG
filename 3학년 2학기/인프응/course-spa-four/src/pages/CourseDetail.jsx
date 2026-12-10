import { Link, useParams } from "react-router";
import { courses } from "../courses.js";
import NotFound from "./NotFound.jsx";

export default function CourseDetail() {
  const { courseId } = useParams();
  const course = courses.find((item) => item.id === courseId);

  if (!course) return <NotFound courseMissing />;

  return (
    <>
      <Link className="back-link" to="/courses">← 강좌 목록</Link>
      <h1>{course.title}</h1>
      <p>{course.description}</p>

      <dl className="topics">
        <dt>학습 주제</dt>
        <dd>{course.topics.join(", ")}</dd>
      </dl>
    </>
  );
}
