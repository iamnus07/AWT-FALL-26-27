import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export const instant = false;

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const course = initialCourses.find(
    (c) => c.code.replace(" ", "-") === code
  );

  if (!course) {
    notFound();
  }

  const isFull = course.enrolled >= MAX_SEATS;
  const seatsLeft = MAX_SEATS - course.enrolled;
  const missingPrereq = course.prereq.find(
    (p) => !student.completed.includes(p)
  );

  return (
    <div>
      <h1 className="heading">
        {course.code} - {course.name}
      </h1>

      <div className="box">
        <p className="text-line">
          <strong>Course Code:</strong> {course.code}
        </p>
        <p className="text-line">
          <strong>Course Name:</strong> {course.name}
        </p>
        <p className="text-line">
          <strong>Credits:</strong> {course.credits}
        </p>
        <p className="text-line">
          <strong>Prerequisite:</strong>{" "}
          {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
        </p>
        <p className="text-line">
          <strong>Seats:</strong> {course.enrolled} / {MAX_SEATS} (
          {isFull ? (
            <span className="status-full">FULL</span>
          ) : (
            <span className="status-open">{seatsLeft} seats left</span>
          )}
          )
        </p>
        <p className="text-line">
          <strong>Eligibility for {student.name}:</strong>{" "}
          {missingPrereq ? (
            <span className="status-full">
              Not eligible: missing {missingPrereq}
            </span>
          ) : (
            <span className="status-open">Eligible</span>
          )}
        </p>
      </div>

      <Link href="/registration/courses" className="btn">
        Back to Courses
      </Link>
    </div>
  );
}
