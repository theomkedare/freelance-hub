"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Briefcase,
  Search,
  Menu,
  X,
  User as UserIcon,
  Bell,
  LogOut,
  ChevronDown,
  Sparkles,
  Shield,
  Layers,
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { UserSession } from "@/types";

interface NavbarProps {
  user: UserSession | null;
  unreadNotificationsCount?: number;
}

export function Navbar({ user, unreadNotificationsCount = 0 }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [demoMenuOpen, setDemoMenuOpen] = useState(false);

  const getDashboardLink = () => {
    if (!user) return "/login";
    if (user.role === "ADMIN") return "/admin";
    if (user.role === "FREELANCER") return "/freelancer/dashboard";
    return "/client/dashboard";
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
                <Briefcase className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                  Freelance<span className="text-indigo-600">Hub</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500">
                  Connect. Book. Create.
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/freelancers"
                className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
              >
                Find Freelancers
              </Link>
              <Link
                href="/freelancers"
                className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
              >
                Explore Services
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
              >
                How It Works
              </Link>
            </nav>
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/freelancers"
              className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
              title="Search"
            >
              <Search className="w-5 h-5" />
            </Link>

            {user ? (
              <div className="flex items-center gap-3">
                {/* Notifications */}
                <Link
                  href={
                    user.role === "FREELANCER"
                      ? "/freelancer/dashboard#notifications"
                      : user.role === "ADMIN"
                      ? "/admin"
                      : "/client/dashboard#notifications"
                  }
                  className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <Bell className="w-5 h-5" />
                  {unreadNotificationsCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-600" />
                  )}
                </Link>

                {/* Dashboard button */}
                <Link href={getDashboardLink()}>
                  <Button variant="outline" size="sm" className="gap-1.5">
                    {user.role === "ADMIN" && <Shield className="w-3.5 h-3.5 text-purple-600" />}
                    {user.role === "FREELANCER" && <Layers className="w-3.5 h-3.5 text-indigo-600" />}
                    Dashboard
                  </Button>
                </Link>

                {/* User menu dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-semibold flex items-center justify-center text-xs border border-indigo-200">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-medium text-slate-700 max-w-[120px] truncate">
                      {user.name}
                    </span>
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="text-xs font-medium text-slate-500">Signed in as</p>
                        <p className="text-sm font-semibold text-slate-800 truncate">{user.name}</p>
                        <Badge
                          variant={
                            user.role === "ADMIN"
                              ? "purple"
                              : user.role === "FREELANCER"
                              ? "success"
                              : "default"
                          }
                          className="mt-1"
                        >
                          {user.role}
                        </Badge>
                      </div>

                      <div className="py-1">
                        <Link
                          href={getDashboardLink()}
                          onClick={() => setUserDropdownOpen(false)}
                          className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                        >
                          My Dashboard
                        </Link>
                        {user.role === "CLIENT" && (
                          <Link
                            href="/client/bookings"
                            onClick={() => setUserDropdownOpen(false)}
                            className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                          >
                            My Bookings
                          </Link>
                        )}
                        {user.role === "FREELANCER" && (
                          <Link
                            href="/freelancer/services"
                            onClick={() => setUserDropdownOpen(false)}
                            className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                          >
                            My Services
                          </Link>
                        )}
                        {user.role === "ADMIN" && (
                          <Link
                            href="/admin/users"
                            onClick={() => setUserDropdownOpen(false)}
                            className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                          >
                            Manage Users
                          </Link>
                        )}
                      </div>

                      <div className="border-t border-slate-100 pt-1">
                        <form action="/api/auth/logout" method="POST">
                          <button
                            type="submit"
                            className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50"
                          >
                            <LogOut className="w-4 h-4" />
                            Sign Out
                          </button>
                        </form>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                {/* Instant presentation demo login dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setDemoMenuOpen(!demoMenuOpen)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg transition-colors cursor-pointer"
                    title="Quick demo access for evaluation"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                    Demo Switcher
                  </button>

                  {demoMenuOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50">
                      <p className="text-[11px] font-semibold text-slate-500 uppercase px-2 py-1">
                        One-Click Presentation Login
                      </p>
                      <form action="/api/auth/demo" method="POST" className="space-y-1">
                        <button
                          type="submit"
                          name="role"
                          value="CLIENT"
                          onClick={() => setDemoMenuOpen(false)}
                          className="w-full text-left px-3 py-2 text-xs rounded-lg hover:bg-slate-100 flex items-center justify-between"
                        >
                          <span className="font-medium text-slate-800">Client Demo</span>
                          <span className="text-[10px] text-slate-500">Alex Morgan</span>
                        </button>
                        <button
                          type="submit"
                          name="role"
                          value="FREELANCER"
                          onClick={() => setDemoMenuOpen(false)}
                          className="w-full text-left px-3 py-2 text-xs rounded-lg hover:bg-slate-100 flex items-center justify-between"
                        >
                          <span className="font-medium text-slate-800">Freelancer Demo</span>
                          <span className="text-[10px] text-slate-500">Elena Rostova</span>
                        </button>
                        <button
                          type="submit"
                          name="role"
                          value="ADMIN"
                          onClick={() => setDemoMenuOpen(false)}
                          className="w-full text-left px-3 py-2 text-xs rounded-lg hover:bg-purple-50 text-purple-700 flex items-center justify-between"
                        >
                          <span className="font-medium">Administrator Demo</span>
                          <span className="text-[10px] text-purple-600">Admin Ops</span>
                        </button>
                      </form>
                    </div>
                  )}
                </div>

                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Log in
                  </Button>
                </Link>
                <Link href="/register">
                  <Button variant="primary" size="sm">
                    Join as Client or Freelancer
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3">
          <Link
            href="/freelancers"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-800 hover:text-indigo-600"
          >
            Find Freelancers
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-medium text-slate-800 hover:text-indigo-600"
          >
            How It Works
          </Link>

          {user ? (
            <div className="border-t border-slate-100 pt-3 space-y-2">
              <div className="flex items-center gap-2 py-2">
                <span className="text-sm font-semibold text-slate-900">{user.name}</span>
                <Badge variant="purple">{user.role}</Badge>
              </div>
              <Link
                href={getDashboardLink()}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-base font-medium text-indigo-600"
              >
                Open Dashboard
              </Link>
              <form action="/api/auth/logout" method="POST">
                <button
                  type="submit"
                  className="w-full text-left py-2 text-base font-medium text-rose-600"
                >
                  Sign Out
                </button>
              </form>
            </div>
          ) : (
            <div className="border-t border-slate-100 pt-4 flex flex-col gap-2">
              <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="outline" className="w-full">
                  Log in
                </Button>
              </Link>
              <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="primary" className="w-full">
                  Create Account
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
