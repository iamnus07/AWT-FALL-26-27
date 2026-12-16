"use client";

import { useState } from "react";
import { events } from "../data";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");
  const [selectedEvent, setSelectedEvent] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [errors, setErrors] = useState({
    name: "",
    studentId: "",
    email: "",
    selectedEvent: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const newErrors = {
      name: "",
      studentId: "",
      email: "",
      selectedEvent: "",
    };

    if (!name.trim()) {
      newErrors.name = "Full name is required.";
    }
    if (!studentId.trim()) {
      newErrors.studentId = "Student ID is required.";
    }
    if (!email.trim()) {
      newErrors.email = "Email is required.";
    }
    if (!selectedEvent) {
      newErrors.selectedEvent = "Please select an event.";
    }

    setErrors(newErrors);

    if (
      newErrors.name ||
      newErrors.studentId ||
      newErrors.email ||
      newErrors.selectedEvent
    ) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
  }

  function handleReset() {
    setName("");
    setStudentId("");
    setEmail("");
    setSelectedEvent("");
    setErrors({
      name: "",
      studentId: "",
      email: "",
      selectedEvent: "",
    });
    setSubmitted(false);
  }

  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-gray-200 bg-white p-6 shadow-lg md:p-8">
      <h1 className="text-2xl font-bold text-gray-900">Event Registration</h1>
      <p className="mt-1 text-sm text-gray-600">
        Fill out the form below to reserve your seat at AIUB Tech Fest 2026.
      </p>

      {submitted ? (
        <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-6 text-green-800">
          <h2 className="text-lg font-bold">Registration Successful!</h2>
          <p className="mt-2 text-sm">
            Thank you, <span className="font-semibold">{name}</span> ({studentId}). Your seat for{" "}
            <span className="font-semibold">{selectedEvent}</span> has been registered.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
          >
            Register Another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {/* Full Name */}
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.name ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
          </div>

          {/* Student ID */}
          <div>
            <label htmlFor="studentId" className="mb-1 block text-sm font-medium text-gray-700">
              AIUB Student ID
            </label>
            <input
              id="studentId"
              type="text"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="e.g. 22-12345-1"
              className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.studentId ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.studentId && <p className="mt-1 text-sm text-red-600">{errors.studentId}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@student.aiub.edu"
              className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
          </div>

          {/* Event Dropdown */}
          <div>
            <label htmlFor="event" className="mb-1 block text-sm font-medium text-gray-700">
              Select Event
            </label>
            <select
              id="event"
              value={selectedEvent}
              onChange={(e) => setSelectedEvent(e.target.value)}
              className={`w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.selectedEvent ? "border-red-500" : "border-gray-300"
              }`}
            >
              <option value="">-- Choose an event --</option>
              {events.map((event) => {
                const isFull = event.booked >= event.seats;
                return (
                  <option key={event.id} value={event.title} disabled={isFull}>
                    {event.title} {isFull ? "(Sold out)" : ""}
                  </option>
                );
              })}
            </select>
            {errors.selectedEvent && (
              <p className="mt-1 text-sm text-red-600">{errors.selectedEvent}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Submit Registration
          </button>
        </form>
      )}
    </div>
  );
}
