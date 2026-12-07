import Link from "next/link";
import "./basic.css";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="page-wrapper">
      <nav className="navbar">
        <div className="navbar-title">AIUB Course Registration System</div>
        <div className="nav-links">
          <Link href="/registration" className="nav-link">
            Home
          </Link>
          <Link href="/registration/courses" className="nav-link">
            Courses
          </Link>
          <Link href="/registration/courses/CSC-2106" className="nav-link">
            Course Detail
          </Link>
          <Link href="/registration/register" className="nav-link">
            Register
          </Link>
        </div>
      </nav>
      <main>{children}</main>
    </div>
  );
}
