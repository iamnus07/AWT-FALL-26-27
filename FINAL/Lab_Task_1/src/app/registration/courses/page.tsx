import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <div>
      <h1 className="heading">Offered Courses</h1>
      <p className="text-line">
        Click any course code to view its full details and eligibility.
      </p>

      <table className="course-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Course Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {initialCourses.map((course) => {
            const isFull = course.enrolled >= MAX_SEATS;
            const seatsLeft = MAX_SEATS - course.enrolled;

            return (
              <tr key={course.code}>
                <td>
                  <Link
                    href={`/registration/courses/${course.code.replace(" ", "-")}`}
                    className="course-link"
                  >
                    {course.code}
                  </Link>
                </td>
                <td>{course.name}</td>
                <td>{course.credits}</td>
                <td>
                  {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
                </td>
                <td>
                  {course.enrolled} / {MAX_SEATS}
                </td>
                <td>
                  {isFull ? (
                    <span className="status-full">FULL</span>
                  ) : (
                    <span className="status-open">{seatsLeft} seats left</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
