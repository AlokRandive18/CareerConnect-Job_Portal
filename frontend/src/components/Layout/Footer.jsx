import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { RiInstagramFill } from "react-icons/ri";

import { Context } from "../../main";

function Footer() {
  const { isAuthorized } = useContext(Context);

  if (!isAuthorized) {
    return null;
  }

  const socials = [
    {
      icon: <FaGithub className="h-5 w-5" />,
      href: "https://github.com/exclusiveabhi",
      label: "GitHub",
    },
    {
      icon: <SiLeetcode className="h-5 w-5" />,
      href: "https://leetcode.com/u/exclusiveabhi/",
      label: "LeetCode",
    },
    {
      icon: <FaLinkedin className="h-5 w-5" />,
      href: "https://www.linkedin.com/in/abhishek-rajput-/",
      label: "LinkedIn",
    },
    {
      icon: <RiInstagramFill className="h-5 w-5" />,
      href: "https://www.instagram.com/exclusiveabhi/",
      label: "Instagram",
    },
  ];

  return (
    <footer className="border-t border-slate-200 bg-white/90 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/70">
      <div className="container flex flex-col gap-4 px-4 py-6 text-sm text-slate-600 dark:text-slate-300 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>
          &copy; {new Date().getFullYear()} CareerConnect · Crafted by Alok.
        </p>
        <div className="flex items-center gap-3">
          {socials.map((social) => (
            <Link
              key={social.label}
              to={social.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-500/60 dark:hover:bg-blue-500/20 dark:hover:text-blue-200"
              aria-label={social.label}
            >
              {social.icon}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
