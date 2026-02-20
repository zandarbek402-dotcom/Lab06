// src/Layout.tsx
import { Link, Outlet } from 'react-router-dom';
import './Layout.css';  // Стильдерді жеке файлда анықтаймыз.

function Layout() {
  return (
    <div className="layout-container">
      <nav className="navbar">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/courses" className="nav-link">Courses</Link>
        <Link to="/about" className="nav-link">About</Link>
      </nav>
      <main className="content">
        <Outlet /> {/* Мұнда баламалы маршруттар көрсетіледі */}
      </main>
      <footer className="footer">Student Portal 2026</footer>
    </div>
  );
}

export default Layout;
