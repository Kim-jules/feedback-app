"use client";

import Divider from "@mui/material/Divider";
import Image from "next/image";
import {
  HiDotsVertical,
  HiArrowUp,
  HiArrowDown,
  HiChat,
  HiShare,
  HiPlus,
  HiSearch,
} from "react-icons/hi";
import { useState } from "react";
import { HiMiniAdjustmentsHorizontal } from "react-icons/hi2";
import Link from "next/link";

function timeAgo(dateString) {
  const now = new Date();
  const date = new Date(dateString);
  const seconds = Math.floor((now - date) / 1000);

  let interval = Math.floor(seconds / 31536000);
  if (interval > 1) return `${interval} years ago`;
  if (interval === 1) return "1 year ago";

  interval = Math.floor(seconds / 2592000);
  if (interval > 1) return `${interval} months ago`;
  if (interval === 1) return "1 month ago";

  interval = Math.floor(seconds / 86400);
  if (interval > 1) return `${interval} days ago`;
  if (interval === 1) return "1 day ago";

  interval = Math.floor(seconds / 3600);
  if (interval > 1) return `${interval} hrs ago`;
  if (interval === 1) return "1 hr ago";

  interval = Math.floor(seconds / 60);
  if (interval > 1) return `${interval} mins ago`;
  if (interval === 1) return "1 min ago";

  return "Just now";
}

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

const PostCard = ({ data }) => {
  const [vote, setVote] = useState(null);
  const [follow, setFollow] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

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

  const filteredPosts = data
    .filter((post) => post.title.toLowerCase().includes(search.toLowerCase()))
    .filter(
      (post) =>
        selectedCategories.length === 0 ||
        selectedCategories.includes(post.category)
    );

  return (
    <div className="flex flex-col items-center mt-20 px-3 sm:px-4">
      <div className="md:hidden w-full mb-4 overflow-x-auto">
        <div className="flex gap-2 py-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => toggleCategory(cat)}
              className={`flex-shrink-0 px-3 py-1 rounded-full text-sm transition ${
                selectedCategories.includes(cat)
                  ? "bg-purple-200 text-purple-700 font-medium"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Search + Filter */}
      <div className="relative flex flex-row md:flex-row justify-center items-center gap-4 w-full max-w-2xl mb-6">
        <div className="relative flex-1 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-3 py-3 rounded-full bg-gray-100 focus:ring-2 focus:ring-purple-400 outline-none"
          />
          <HiSearch className="absolute left-3 top-4 text-gray-400" size={18} />
        </div>

        <div className="relative flex mt-2 md:mt-0 md:hidden">
          <button
            type="button"
            onClick={() => setShowDropdown(!showDropdown)}
            className="px-4 py-2 rounded-full bg-gray-100 flex items-center justify-center gap-2"
          >
            <span>
              <HiMiniAdjustmentsHorizontal />
            </span>
            <span>Filters</span>
          </button>
          {showDropdown && (
            <ul className="absolute z-10 mt-2 w-48 bg-white rounded-xl shadow-lg p-2">
              {filters.map((f) => (
                <li key={f.id}>
                  <button
                    type="button"
                    onClick={() => toggleFilter(f.id)}
                    className={`w-full rounded-lg text-left px-3 py-2 text-sm transition ${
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
          )}
        </div>
      </div>

      {/* Posts */}
      {filteredPosts.map((post) => (
        <div key={post.id} className="container flex flex-col gap-2">
          <Divider className="mb-5" />
          <Link href={`/comments/${post.id}`} className="">
            <section className="post-card bg-white p-3 sm:p-4 w-full max-w-2xl hover:bg-purple-50 rounded-2xl flex flex-col gap-2">
              <section className="top-section flex justify-between items-center mt-4">
                <div className="left-part flex items-center gap-2 text-sm">
                  <div className="avatar rounded-full overflow-hidden">
                    <Image
                      src={post.author.profilePic}
                      alt={post.author.username}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                  </div>
                  <p className="username font-semibold">
                    {post.author.username}
                  </p>
                  <span className="mx-1 text-gray-500">•</span>
                  <p className="time text-gray-500 text-xs">
                    {timeAgo(post.createdAt)}
                  </p>
                </div>

                <div className="right-part">
                  <button
                    type="button"
                    className={`${
                      follow
                        ? "text-gray-600 bg-gray-100 hover:bg-gray-200"
                        : "text-purple-600 bg-purple-100 hover:bg-purple-200"
                    } px-3 py-2 ml-3 rounded-full flex items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm`}
                    onClick={() => setFollow(!follow)}
                  >
                    <HiPlus className={follow ? "rotate-45" : ""} size={14} />
                    <span>{follow ? "Unfollow" : "Follow"}</span>
                  </button>
                </div>
              </section>

              {/* Middle section */}
              <section className="middle-section mb-3">
                <div className="category mb-3">
                  <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
                <div className="title">
                  <h2 className="font-bold text-base sm:text-lg mb-1">
                    {post.title}
                  </h2>
                </div>
                {post?.description && (
                  <p className="text-gray-700 text-sm sm:text-base mb-3">
                    {post.description}
                  </p>
                )}
                {post?.image && (
                  <div className="media">
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={600}
                      height={400}
                      className="rounded-2xl w-full h-auto object-cover"
                    />
                  </div>
                )}
              </section>

              {/* Bottom section */}
              <section className="bottom-section flex flex-wrap items-center justify-between gap-3 sm:gap-4 text-sm font-jetbrainsMono">
                <div className="left-part flex flex-wrap items-center gap-2 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => setVote(vote === "up" ? null : "up")}
                    className={`flex items-center gap-1 px-3 py-2 rounded-full transition ${
                      vote === "up"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-gray-100 text-gray-600 hover:bg-blue-100"
                    }`}
                  >
                    <HiArrowUp size={18} />
                    <span>{post.upvotes + (vote === "up" ? 1 : 0)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setVote(vote === "down" ? null : "down")}
                    className={`flex items-center gap-1 px-3 py-2 rounded-full transition ${
                      vote === "down"
                        ? "bg-red-100 text-red-600"
                        : "bg-gray-100 text-gray-600 hover:bg-red-200"
                    }`}
                  >
                    <HiArrowDown size={18} />
                    <span>{post.downvotes + (vote === "down" ? 1 : 0)}</span>
                  </button>

                  <button
                    type="button"
                    className="flex items-center gap-1 px-3 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-600 hover:text-gray-100 transition"
                  >
                    <HiChat size={18} />
                    <span>{post.comments.length}</span>
                  </button>

                  <button
                    type="button"
                    className="flex items-center gap-1 px-3 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-600 hover:text-gray-100 transition"
                  >
                    <HiShare size={18} />
                    <span>Share</span>
                  </button>
                </div>

                <div className="right-part">
                  <button
                    type="button"
                    className="options-btn p-2 bg-gray-100 hover:bg-gray-200 rounded-full"
                  >
                    <HiDotsVertical size={20} className="text-gray-600" />
                  </button>
                </div>
              </section>
            </section>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default PostCard;
