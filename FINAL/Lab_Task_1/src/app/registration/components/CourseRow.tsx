import { Course } from "../data";

interface CourseRowProps {
  course: Course;
  maxSeats: number;
  onTake: (course: Course) => void;
}

export default function CourseRow({
  course,
  maxSeats,
  onTake,
}: CourseRowProps) {
  const isFull = course.enrolled >= maxSeats;
  const seatsLeft = maxSeats - course.enrolled;

  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</td>
      <td>
        {course.enrolled} / {maxSeats}
      </td>
      <td>
        {isFull ? (
          <span className="status-full">FULL</span>
        ) : (
          <span className="status-open">{seatsLeft} seats left</span>
        )}
      </td>
      <td>
        <button type="button" className="btn" onClick={() => onTake(course)}>
          Take
        </button>
      </td>
    </tr>
  );
}
