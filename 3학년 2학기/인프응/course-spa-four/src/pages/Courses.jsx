import { Link } from "react-router";
import { courses } from "../courses.js";

export default function Courses() {
  return (
    <>
      <h1>강좌 목록</h1>

      <ul className="course-list">
        {courses.map((course) => (
          <li key={course.id}>
            <Link className="course-link" to={`/courses/${course.id}`}>
              <strong>{course.title}</strong>
              <span className="course-category">{course.category}</span>
              <span className="course-arrow" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
