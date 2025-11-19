"use client";
import React, { useState } from "react";

const FiltersSidebar = () => {
  const categories = [
    "All",
    "Feature",
    "Bug",
    "Improvement",
    "Discussion",
    "Question",
    "Announcement",
    "UI/UX",
    "Performance",
    "Security",
    "Integration",
    "Feedback",
  ];

  const filters = [
    { id: "recent", label: "Most Recent" },
    { id: "popular", label: "Most Popular" },
    { id: "commented", label: "Most Commented" },
    { id: "upvoted", label: "Most Upvoted" },
    { id: "trending", label: "Trending" },
  ];

  const [selectedFilters, setSelectedFilters] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const toggleFilter = (id) => {
    setSelectedFilters((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  return (
    <aside className="hidden md:block fixed left-0 top-20 h-[calc(100vh-5rem)] xl:w-[360px] bg-white shadow-md border-r p-8 overflow-y-auto scrollbar-thin-xx scrollbar-thumb-gray-300 scrollbar-track-gray-100">
      {/* Filters */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold mb-2">Filter by</h3>
        <ul className="space-y-2">
          {filters.map((f) => (
            <li key={f.id}>
              <button
                type="button"
                onClick={() => toggleFilter(f.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                  selectedFilters.includes(f.id)
                    ? "bg-purple-200 text-purple-700 font-medium"
                    : "hover:bg-gray-100"
                }`}
              >
                {f.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-sm font-semibold mb-2">Categories</h3>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat}>
              <button
                type="button"
                onClick={() => toggleCategory(cat)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                  selectedCategories.includes(cat)
                    ? "bg-purple-200 text-purple-700 font-medium"
                    : "hover:bg-gray-100"
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default FiltersSidebar;
