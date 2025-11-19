"use client";

import { useState } from "react";
import Link from "next/link";
import { HiMenu, HiX, HiPlus } from "react-icons/hi";
import { useRequireAuth } from "@/hooks/userRequireAuth.js";
import { logout } from "@/features/auth/authSlice.js";
import { useSelector, useDispatch } from "react-redux";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { isAuthenticated, loading } = useRequireAuth();

  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <nav className="w-full bg-white border-b fixed top-0 left-0 z-50">
      <div className="mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-3xl font-bold text-purple-600 font-crakeTest">
          <Link href="/">
            <span className="text-black">Your</span>
            <span>Feedz</span>
          </Link>
        </div>

        <div className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <Link href="/">Home</Link>
          <Link href="/explore">Explore</Link>
          <Link href="/about">About</Link>
        </div>

        <div className="hidden md:flex items-center space-x-4">
          {!loading && isAuthenticated ? (
            <>
              <Link
                href="/create"
                className="px-4 py-2 rounded-xl text-white bg-purple-600 hover:bg-purple-700 transition flex items-center gap-2"
              >
                <HiPlus size={18} />
                Create
              </Link>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="focus:outline-none"
                >
                  <img
                    src={user.profilePic}
                    alt="User Avatar"
                    className="w-10 h-10 rounded-full border-2 border-purple-600"
                  />
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg py-2 text-sm">
                    <div className="px-4 py-2 border-b">
                      <p className="font-semibold">{user.username}</p>
                      <p className="text-gray-500 text-xs">{user.email}</p>
                    </div>
                    <Link
                      href="/profile"
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Profile
                    </Link>
                    <button
                      type="button"
                      className="w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="px-4 py-2 rounded-xl text-white bg-purple-600 hover:bg-purple-700 transition"
              >
                Login
              </Link>
              <Link
                href="/auth/signup"
                className="px-4 py-2 rounded-xl border border-purple-600 text-purple-600 hover:bg-purple-700 hover:text-white transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="md:hidden p-2 rounded-md text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-4">
          <div className="flex flex-col space-y-3 text-gray-700 font-medium">
            <Link href="/" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link href="/explore" onClick={() => setIsOpen(false)}>
              Explore
            </Link>
            <Link href="/about" onClick={() => setIsOpen(false)}>
              About
            </Link>
          </div>

          <div className="flex flex-col space-y-3 pt-4 border-t border-gray-200">
            {!loading && isAuthenticated ? (
              <>
                <Link
                  href="/create"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-lg text-white bg-purple-600 hover:bg-purple-700 transition flex items-center gap-2"
                >
                  <HiPlus size={18} />
                  Create
                </Link>
                <Link
                  href="/profile"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-lg border border-black text-black hover:bg-purple-600 hover:text-white transition"
                >
                  Profile
                </Link>
                <button
                  type="button"
                  className="px-4 py-2 rounded-lg border border-black text-black hover:bg-purple-600 hover:text-white transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-lg border border-black text-black hover:bg-purple-600 hover:text-white transition"
                >
                  Login
                </Link>
                <Link
                  href="/auth/signup"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-lg border border-black text-black hover:bg-purple-600 hover:text-white transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
