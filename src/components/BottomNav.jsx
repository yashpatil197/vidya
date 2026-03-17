import { NavLink } from 'react-router-dom';

export default function BottomNav() {
  return (
    <nav className="bottom-nav" id="bottom-nav">
      <NavLink
        to="/"
        end
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <span className="nav-icon">🏠</span>
        <span>Home</span>
      </NavLink>
      <NavLink
        to="/lessons"
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <span className="nav-icon">📖</span>
        <span>Learn</span>
      </NavLink>
      <NavLink
        to="/quizzes"
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <span className="nav-icon">📝</span>
        <span>Quiz</span>
      </NavLink>
      <NavLink
        to="/profile"
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <span className="nav-icon">👤</span>
        <span>Profile</span>
      </NavLink>
    </nav>
  );
}
