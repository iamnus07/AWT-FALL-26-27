"use client";

import { useState } from "react";
import {
  student,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  Course,
} from "../data";
import CourseRow from "../components/CourseRow";
import RegisteredList from "../components/RegisteredList";

interface Message {
  text: string;
  type: "success" | "error";
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(course: Course) {
    // 1. Check no duplicate
    const alreadyTaken = registered.some((c) => c.code === course.code);
    if (alreadyTaken) {
      setMessage({
        text: `You have already taken ${course.code}.`,
        type: "error",
      });
      return;
    }

    // 2. Check prerequisite
    const hasAllPrereqs = course.prereq.every((p) =>
      student.completed.includes(p),
    );
    if (!hasAllPrereqs) {
      const missingPrereq = course.prereq.find(
        (p) => !student.completed.includes(p),
      );
      setMessage({
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missingPrereq}.`,
        type: "error",
      });
      return;
    }

    // 3. Check seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`,
        type: "error",
      });
      return;
    }

    // 4. Check credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    // All rules passed: add course, increase enrolled by 1, show success
    setRegistered([...registered, course]);
    setCourses(
      courses.map((c) =>
        c.code === course.code ? { ...c, enrolled: c.enrolled + 1 } : c,
      ),
    );
    setMessage({
      text: `${course.code} registered successfully.`,
      type: "success",
    });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(
      courses.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c,
      ),
    );
    setMessage({
      text: `${code} dropped.`,
      type: "success",
    });
  }

  return (
    <div>
      <h1 className="heading">Course Registration</h1>

      <div className="box">
        <p className="text-line">
          <strong>Student:</strong> {student.name} ({student.id})
        </p>
        <p className="text-line">
          <strong>Completed Courses:</strong> {student.completed.join(", ")}
        </p>
      </div>

      {message && (
        <div
          className={
            message.type === "success" ? "message-success" : "message-error"
          }
        >
          {message.text}
        </div>
      )}

      <RegisteredList
        registered={registered}
        totalCredits={totalCredits}
        maxCredits={MAX_CREDITS}
        onDrop={handleDrop}
      />

      <h2 className="sub-heading">Offered Courses</h2>
      <table className="course-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Course Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <CourseRow
              key={course.code}
              course={course}
              maxSeats={MAX_SEATS}
              onTake={handleTake}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
