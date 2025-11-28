import React, { useContext, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Menu, X } from "lucide-react";

import { Context } from "../../main";
import { Button } from "../ui/button";
import { cn } from "../../lib/utils";
import ThemeToggle from "../ui/theme-toggle";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthorized, setIsAuthorized, user, theme } = useContext(Context);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4000/api/v1/user/logout",
        {
          withCredentials: true,
        }
      );
      toast.success(response.data.message);
      setIsAuthorized(false);
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to logout");
      setIsAuthorized(true);
    }
  };

  const navLinks = useMemo(() => {
    const baseLinks = [
      { label: "Home", to: "/" },
      { label: "Browse Jobs", to: "/jobs" },
      { label: "AI Copilot", to: "/ai-advisor" },
      {
        label: user?.role === "Employer" ? "Applicants" : "My Applications",
        to: "/my-applications",
      },
    ];

    if (user?.role === "Employer") {
      baseLinks.push(
        { label: "Post a Job", to: "/post-job" },
        { label: "My Jobs", to: "/my-jobs" }
      );
    }

    return baseLinks;
  }, [user]);

  if (!isAuthorized) {
    return null;
  }

  const logoSrc =
    theme === "dark" ? "/careerconnect-white.png" : "/careerconnect-black.png";

  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-white/80 backdrop-blur-xl shadow-sm dark:border-slate-800/80 dark:bg-slate-950/70">
      <div className="container flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logoSrc}
            alt="CareerConnect"
            className="h-10 w-auto"
          />
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              CareerConnect
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Find work that matters
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition",
                location.pathname === link.to
                  ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden md:inline-flex" />
          <Button
            variant="ghost"
            size="sm"
            className="hidden md:inline-flex dark:text-slate-200"
            asChild
          >
            <Link to="/jobs">Explore</Link>
          </Button>
          <Button size="sm" onClick={handleLogout} className="dark:bg-blue-500">
            Logout
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden dark:text-slate-200"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="border-t border-slate-100 bg-white/90 backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/80">
          <div className="container flex flex-col gap-2 px-4 py-4 sm:px-6 lg:px-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "rounded-lg px-4 py-2 text-sm font-semibold",
                  location.pathname === link.to
                    ? "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-200"
                    : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button variant="outline" onClick={handleLogout} className="flex-1">
                Logout
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
