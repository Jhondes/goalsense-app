
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";
import { useUser } from "@/context/UserContext";
import { UsersRound } from "lucide-react";

export default function Navbar() {
  const { user, hasPremium, premiumExpiryText } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-800 bg-gray-900 px-4 py-3">
      <div className="mx-auto flex max-w-7xl items-center justify-between">

        {/* Logo */}
        <Link
          href="/#generator"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-2"
        >
          
<div className="relative h-10 w-10 shrink-0 sm:h-12 sm:w-12">
  <Image
    src="/logomain.png"
    alt="GoalSense"
    width={50}
    height={50}
    className="h-full w-full object-contain drop-shadow-[0_0_6px_rgba(16,185,129,0.35)]"
    priority
  />

  {/* Christmas Santa Hat */}
  <svg
    viewBox="0 0 40 32"
    className="pointer-events-none absolute -right-1 -top-3 z-10 w-8 sm:-right-1.5 sm:-top-3.5 sm:w-9"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5 23 C9 13 17 5 29 3 C27 10 31 17 35 21 Z"
      fill="#DC2626"
      stroke="#991B1B"
      strokeWidth="1"
    />
    <path
      d="M5 23 C13 19 26 17 35 21 L37 26 C26 22 14 25 6 28 Z"
      fill="#FFFFFF"
      stroke="#D1D5DB"
      strokeWidth="1"
    />
    <circle
      cx="29"
      cy="3"
      r="4"
      fill="#FFFFFF"
      stroke="#D1D5DB"
      strokeWidth="0.8"
    />
  </svg>
</div>


          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-xl font-extrabold text-transparent">
            GoalSense
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <Link
  href="/community-picks"
  className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 transition hover:text-emerald-300"
>
  <UsersRound size={17} strokeWidth={1.9} />
  Community Picks
</Link>

          {user ? (
            <div className="flex items-center gap-4">

              <div className="flex flex-col items-end">
                <div className="rounded-full bg-emerald-500/15 px-3 py-1">
                  <span className="text-xs font-semibold text-emerald-400">
                    {hasPremium ? "Premium ✓" : "Logged in ✓"}
                  </span>
                </div>

                <span className="mt-1 hidden text-xs text-gray-400 lg:block">
                  {user.email}
                </span>

                {hasPremium && premiumExpiryText && (
                  <span className="mt-1 text-[11px] text-yellow-300">
                    👑 {premiumExpiryText}
                  </span>
                )}
              </div>

              <button
                onClick={handleLogout}
                className="rounded-lg px-3 py-2 text-sm text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-emerald-500 px-5 py-2 font-medium text-black transition hover:bg-emerald-400"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-700 text-emerald-400 transition hover:bg-gray-800 md:hidden"
        >
          {menuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="mt-3 border-t border-gray-800 pt-4 pb-2 md:hidden">
          <div className="mx-auto max-w-7xl space-y-3">

            <Link
  href="/community-picks"
  onClick={() => setMenuOpen(false)}
  className="flex items-center justify-between rounded-xl bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-400 transition hover:bg-emerald-500/15"
>
  <span className="flex items-center gap-2">
    <UsersRound size={18} strokeWidth={1.9} />
    Community Picks
  </span>
  <span>→</span>
</Link>

            {user ? (
              <>
                <div className="rounded-xl border border-gray-800 bg-gray-800/50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-gray-300">
                      Account status
                    </span>

                    <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
                      {hasPremium ? "Premium ✓" : "Logged in ✓"}
                    </span>
                  </div>

                  {user.email && (
                    <p className="mt-2 break-all text-xs text-gray-400">
                      {user.email}
                    </p>
                  )}

                  {hasPremium && premiumExpiryText && (
                    <p className="mt-2 text-xs font-medium text-yellow-300">
                      👑 {premiumExpiryText}
                    </p>
                  )}
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-left text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl bg-emerald-500 px-4 py-3 text-center text-sm font-semibold text-black transition hover:bg-emerald-400"
              >
                Login
              </Link>
            )}

          </div>
        </div>
      )}
    </nav>
  );
}