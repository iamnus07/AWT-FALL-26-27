"use client";

import { useState } from "react";
import { categories, events } from "../data";
import EventCard from "../components/EventCard";

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter((event) => event.category === selectedCategory);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">All Events</h1>
      <p className="mt-1 text-sm text-gray-600">
        Filter events by category and book your seat before slots run out.
      </p>

      {/* Category Filter Buttons */}
      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((category) => {
          const isSelected = selectedCategory === category;
          const buttonClass = isSelected
            ? "bg-blue-600 text-white"
            : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-100";

          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${buttonClass}`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Events Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
