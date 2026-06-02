'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useSession, signOut } from '@/lib/auth-client';
import { Button } from '@heroui/react';

const navLinks = [
  {
    label: 'Browse Jobs',
    href: '/jobs',
  },
  {
    label: 'Companies',
    href: '/companies',
  },
  {
    label: 'Pricing',
    href: '/pricing',
  },
];

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session, isPending } = useSession();

  const user = session?.user;

  console.log("Session data:", session, "Is pending:", isPending);

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/" });
  }

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#0B0B14]/80 backdrop-blur-md py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-r from-violet-600 to-fuchsia-600 text-lg font-bold text-white">
            H
          </div>

          <div>
            <h1 className="text-lg font-bold text-white">
              HireHub
            </h1>
            <p className="text-xs text-zinc-400">
              Hiring Platform
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 rounded-3xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl">

          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-zinc-300 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="h-5 w-px bg-white/10" />
          {
              user ? (
                <>
                  <p>Welcome, {user.name}!</p>
                  <Button
                    onClick={handleSignOut}
                    variant="ghost"
                  >
                    Sign Out
                  </Button>
                </>
              ) : (
                <Link
                  href="/auth/login"
                  className="text-sm font-medium text-violet-400 transition-colors hover:text-violet-300"
                >
                  Sign In
                </Link>
              )
            }

          <Link
            href="/auth/signup"
            className="rounded-2xl bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all hover:scale-105"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <svg
              className="h-6 w-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`mx-4 overflow-hidden transition-all duration-300 md:hidden ${isMenuOpen
          ? 'mt-4 max-h-96 opacity-100'
          : 'max-h-0 opacity-0'
          }`}
      >
        <div className="rounded-3xl border border-white/10 bg-black/80 p-5 backdrop-blur-xl">

          <ul className="space-y-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-zinc-300 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="my-5 h-px bg-white/10" />

          <div className="flex flex-col gap-3">
            {
              user ? (
                <>
                  <p>Welcome, {user.name}!</p>
                  <Button
                    onClick={handleSignOut}
                    variant="ghost"
                  >
                    Sign Out
                  </Button>
                </>
              ) : (
                <Link
                  href="/auth/login"
                  className="text-sm font-medium text-violet-400 transition-colors hover:text-violet-300"
                >
                  Sign In
                </Link>
              )
            }
            <Link
              href="/auth/signup"
              className="rounded-xl bg-white px-4 py-3 text-center font-semibold text-black"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}