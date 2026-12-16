import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function TechFestHomePage() {
  let totalSeats = 0;
  let totalBooked = 0;

  for (let i = 0; i < events.length; i++) {
    totalSeats += events[i].seats;
    totalBooked += events[i].booked;
  }

  const availableSeats = totalSeats - totalBooked;
  const featuredEvents = events.slice(0, 3);

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-8 text-white md:p-10">
        <h1 className="text-4xl font-bold md:text-5xl">AIUB Tech Fest 2026</h1>
        <p className="mt-3 max-w-2xl text-base text-sky-100 md:text-lg">
          Explore coding competitions, hands-on workshops, and innovative student showcases at AIUB.
        </p>
        <Link
          href="/techfest/register"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-3 text-sm font-semibold text-indigo-700 hover:bg-gray-100"
        >
          Register now
        </Link>
      </section>

      {/* Stats Row */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Total Events</p>
          <p className="mt-1 text-3xl font-bold text-gray-900">{events.length}</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Total Seats</p>
          <p className="mt-1 text-3xl font-bold text-gray-900">{totalSeats}</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Available Seats</p>
          <p className="mt-1 text-3xl font-bold text-blue-600">{availableSeats}</p>
        </div>
      </section>

      {/* Featured Events */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Featured Events</h2>
          <Link
            href="/techfest/events"
            className="text-sm font-semibold text-blue-600 hover:text-blue-800"
          >
            View all events
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
