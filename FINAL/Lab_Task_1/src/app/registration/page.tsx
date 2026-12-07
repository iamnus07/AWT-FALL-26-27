import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHomePage() {
  return (
    <div>
      <h1 className="heading">Welcome to AIUB Course Registration</h1>

      <div className="box">
        <h2 className="sub-heading">Student Information</h2>
        <p className="text-line">
          <strong>Name:</strong> {student.name}
        </p>
        <p className="text-line">
          <strong>ID:</strong> {student.id}
        </p>
        <p className="text-line">
          <strong>Completed Courses:</strong> {student.completed.join(", ")}
        </p>
      </div>

      <div className="box">
        <h2 className="sub-heading">Registration Rules</h2>
        <ol className="rules-list">
          <li>
            <strong>No duplicate:</strong> You cannot take a course you have
            already registered for.
          </li>
          <li>
            <strong>Prerequisite:</strong> Every prerequisite of the course must
            be in your completed courses.
          </li>
          <li>
            <strong>Seat limit:</strong> Each course allows a maximum of{" "}
            {MAX_SEATS} students.
          </li>
          <li>
            <strong>Credit limit:</strong> Total registered credits cannot
            exceed {MAX_CREDITS} credits.
          </li>
        </ol>
      </div>

      <Link href="/registration/register" className="btn">
        Start Registration
      </Link>
    </div>
  );
}
