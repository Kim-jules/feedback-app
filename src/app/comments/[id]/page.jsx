"use client";

import { useState } from "react";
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
import { HiMiniAdjustmentsHorizontal } from "react-icons/hi2";

// Helper: format time ago
function timeAgo(dateString) {
  if (!dateString) return "Just now";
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

const sortOptions = ["Best", "Top", "New", "Old", "Controversial"];

const PostWithComments = ({ post }) => {
  const [vote, setVote] = useState(null);
  const [follow, setFollow] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [sortBy, setSortBy] = useState("Best");
  const [search, setSearch] = useState("");

  // 🛑 If no post provided
  if (!post) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <p className="text-gray-500">Loading post...</p>
      </div>
    );
  }

  // Ensure comments is always an array
  const comments = Array.isArray(post.comments) ? post.comments : [];

  // Filter + sort comments
  const filteredComments = comments
    .filter((c) => c.text.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "New")
        return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === "Old")
        return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === "Top") return b.upvotes - a.upvotes;
      return 0; // fallback (Best/Controversial could be custom logic later)
    });

  return (
    <div className="flex flex-col items-center mt-20 px-3 sm:px-4">
      <div className="container flex flex-col gap-2">
        <Divider className="mb-5" />

        {/* Post Card */}
        <section className="post-card bg-white p-4 w-full max-w-2xl hover:bg-purple-50 rounded-2xl flex flex-col gap-2">
          {/* Top */}
          <section className="flex justify-between items-center">
            <div className="flex items-center gap-2 text-sm">
              {post?.author?.profilePic && (
                <Image
                  src={post.author.profilePic}
                  alt={post?.author?.username || "user"}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              )}
              <p className="font-semibold">
                {post?.author?.username || "Unknown"}
              </p>
              <span className="mx-1 text-gray-500">•</span>
              <p className="text-gray-500 text-xs">
                {timeAgo(post?.createdAt)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFollow(!follow)}
              className={`${
                follow
                  ? "text-gray-600 bg-gray-100 hover:bg-gray-200"
                  : "text-purple-600 bg-purple-100 hover:bg-purple-200"
              } px-3 py-2 ml-3 rounded-full flex items-center gap-1 text-xs sm:text-sm`}
            >
              <HiPlus className={follow ? "rotate-45" : ""} size={14} />
              <span>{follow ? "Unfollow" : "Follow"}</span>
            </button>
          </section>

          {/* Middle */}
          <section>
            {post?.category && (
              <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                {post.category}
              </span>
            )}
            <h2 className="font-bold text-lg mb-1 mt-2">{post?.title}</h2>
            {post?.description && (
              <p className="text-gray-700 mb-3">{post.description}</p>
            )}
            {post?.image && (
              <Image
                src={post.image}
                alt={post?.title}
                width={600}
                height={400}
                className="rounded-2xl w-full h-auto object-cover"
              />
            )}
          </section>

          {/* Bottom (buttons) */}
          <section className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2 sm:gap-4">
              <button
                type="button"
                onClick={() => setVote(vote === "up" ? null : "up")}
                className={`flex items-center gap-1 px-3 py-2 rounded-full ${
                  vote === "up"
                    ? "bg-blue-100 text-blue-600"
                    : "bg-gray-100 text-gray-600 hover:bg-blue-100"
                }`}
              >
                <HiArrowUp size={18} />
                <span>{(post.upvotes || 0) + (vote === "up" ? 1 : 0)}</span>
              </button>
              <button
                type="button"
                onClick={() => setVote(vote === "down" ? null : "down")}
                className={`flex items-center gap-1 px-3 py-2 rounded-full ${
                  vote === "down"
                    ? "bg-red-100 text-red-600"
                    : "bg-gray-100 text-gray-600 hover:bg-red-100"
                }`}
              >
                <HiArrowDown size={18} />
                <span>{(post.downvotes || 0) + (vote === "down" ? 1 : 0)}</span>
              </button>
              <button
                type="button"
                className="flex items-center gap-1 px-3 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-600 hover:text-gray-100"
              >
                <HiChat size={18} />
                <span>{comments.length}</span>
              </button>
              <button
                type="button"
                className="flex items-center gap-1 px-3 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-600 hover:text-gray-100"
              >
                <HiShare size={18} />
                <span>Share</span>
              </button>
            </div>
            <button
              type="button"
              className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full"
            >
              <HiDotsVertical size={20} className="text-gray-600" />
            </button>
          </section>
        </section>

        {/* Comment Input */}
        <section className="w-full max-w-2xl mt-6 bg-white p-4 rounded-2xl">
          <textarea
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none resize-none"
            rows={3}
          />
          <div className="flex justify-end mt-2">
            <button
              type="button"
              className="px-4 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700"
            >
              Post Comment
            </button>
          </div>
        </section>

        {/* Sort + Search Header */}
        <section className="w-full max-w-2xl flex flex-col sm:flex-row justify-between items-center gap-4 mt-6">
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-purple-400"
            >
              {sortOptions.map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          </div>
          <div className="relative flex-1 max-w-sm">
            <input
              type="text"
              placeholder="Search comments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-3 py-2 rounded-lg border bg-gray-50 focus:ring-2 focus:ring-purple-400"
            />
            <HiSearch className="absolute left-3 top-2.5 text-gray-400" />
          </div>
        </section>

        {/* Comments List */}
        <section className="w-full max-w-2xl mt-6 flex flex-col gap-4">
          {filteredComments.length === 0 ? (
            <p className="text-gray-500 text-center">No comments yet.</p>
          ) : (
            filteredComments.map((c) => (
              <div
                key={c.id}
                className="flex gap-3 bg-white p-4 rounded-2xl shadow-sm hover:bg-gray-50"
              >
                {c?.author?.profilePic && (
                  <Image
                    src={c.author.profilePic}
                    alt={c.author.username}
                    width={36}
                    height={36}
                    className="rounded-full"
                  />
                )}
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-sm mb-1">
                    <span className="font-semibold">
                      {c?.author?.username || "Anon"}
                    </span>
                    <span className="text-gray-500 text-xs">
                      {timeAgo(c?.createdAt)}
                    </span>
                  </div>
                  <p className="text-gray-700 text-sm mb-2">{c?.text}</p>
                  <div className="flex gap-2 text-xs">
                    <button
                      type="button"
                      className="px-2 py-1 rounded hover:bg-gray-100"
                    >
                      <HiArrowUp className="inline" /> {c?.upvotes || 0}
                    </button>
                    <button
                      type="button"
                      className="px-2 py-1 rounded hover:bg-gray-100"
                    >
                      <HiArrowDown className="inline" /> {c?.downvotes || 0}
                    </button>
                    <button
                      type="button"
                      className="px-2 py-1 rounded hover:bg-gray-100"
                    >
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
};

export default PostWithComments;
