import { Course } from "../data";

interface RegisteredListProps {
  registered: Course[];
  totalCredits: number;
  maxCredits: number;
  onDrop: (code: string) => void;
}

export default function RegisteredList({
  registered,
  totalCredits,
  maxCredits,
  onDrop,
}: RegisteredListProps) {
  return (
    <div className="box">
      <h2 className="sub-heading">Registered Courses</h2>
      <p className="text-line">
        <strong>
          Total credits: {totalCredits} / {maxCredits}
        </strong>
      </p>

      {registered.length === 0 ? (
        <p className="text-line">No courses registered yet.</p>
      ) : (
        <div>
          {registered.map((course) => (
            <div key={course.code} className="registered-item">
              <span>
                {course.code} - {course.name} ({course.credits} cr)
              </span>
              <button
                type="button"
                className="btn-drop"
                onClick={() => onDrop(course.code)}
              >
                Drop
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
