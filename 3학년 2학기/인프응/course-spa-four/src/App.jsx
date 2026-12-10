import { BrowserRouter, Link, NavLink, Route, Routes } from "react-router";
import Home from "./pages/Home.jsx";
import Courses from "./pages/Courses.jsx";
import CourseDetail from "./pages/CourseDetail.jsx";
import About from "./pages/About.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="brand" to="/">웹 프로그래밍</Link>
          <nav className="main-nav" aria-label="주 메뉴">
            <NavLink to="/" end>홈</NavLink>
            <NavLink to="/courses">강좌 목록</NavLink>
            <NavLink to="/about">소개</NavLink>
          </nav>
        </div>
      </header>

      <main className="shell content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:courseId" element={<CourseDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
