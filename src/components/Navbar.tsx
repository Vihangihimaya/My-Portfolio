"use client";
import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, Github, Mail } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Set theme on first render
    const saved = localStorage.getItem("theme");
    const html = document.documentElement;
    if (saved === "dark") {
      html.classList.add("dark");
      setDark(true);
    } else if (saved === "light") {
      html.classList.remove("dark");
      setDark(false);
    } else {
      // Default to system preference
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (prefersDark) {
        html.classList.add("dark");
        setDark(true);
      }
    }
  }, []);

  // Theme toggle function
  const toggleTheme = () => {
    const html = document.documentElement;
    const isDark = html.classList.toggle("dark");
    setDark(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  const NavLinks = () => (
    <ul className="flex flex-col gap-4 md:flex-row md:items-center">
      <li><button onClick={() => scrollToSection("about")} className="hover:opacity-80 transition-opacity">About</button></li>
      <li><button onClick={() => scrollToSection("skills")} className="hover:opacity-80 transition-opacity">Skills</button></li>
      <li><button onClick={() => scrollToSection("projects")} className="hover:opacity-80 transition-opacity">Projects</button></li>
      <li><button onClick={() => scrollToSection("education")} className="hover:opacity-80 transition-opacity">Education</button></li>
      <li><button onClick={() => scrollToSection("contact")} className="hover:opacity-80 transition-opacity">Contact</button></li>
    </ul>
  );

  if (!mounted) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/50 bg-white/70 backdrop-blur dark:bg-neutral-900/70 dark:border-neutral-800">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button onClick={() => scrollToSection("home")} className="font-semibold text-lg">
          Himaya
        </button>

        <div className="hidden md:block">
          <NavLinks />
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Vihangihimaya"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-3 py-1.5 text-sm hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-800 transition-colors"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a
            href="mailto:himayameedumee@gmail.com"
            className="hidden md:inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-3 py-1.5 text-sm hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-800 transition-colors"
          >
            <Mail className="h-4 w-4" /> Email
          </a>
          <button
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="rounded-lg border border-neutral-200 p-2 hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-800 transition-colors"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button 
            className="md:hidden p-2" 
            onClick={() => setOpen(v => !v)}
            aria-label="Toggle mobile menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-neutral-200/70 bg-white px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900 md:hidden">
          <NavLinks />
          <a
            href="mailto:himayameedumee@gmail.com"
            className="mt-4 inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-3 py-1.5 text-sm hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-800 transition-colors"
          >
            <Mail className="h-4 w-4" /> Email
          </a>
        </div>
      )}
    </header>
  );
}