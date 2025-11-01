"use client";
import { useEffect, useState, useCallback } from "react";
import { Download, Github, Mail } from "lucide-react";
import profileImg from "@/assets/myprofile.png";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import type { Engine } from "tsparticles-engine";

const roles = [
  "Full-stack Developer",
  "UI/UX Designer", 
  "Frontend Engineer",
];

export default function Hero() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);

  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  // simple typewriter
  useEffect(() => {
    const word = roles[roleIndex];
    let i = 0;
    setText("");
    const timer = setInterval(() => {
      setText(word.slice(0, i + 1));
      i++;
      if (i === word.length) {
        clearInterval(timer);
        setTimeout(() => {
          setRoleIndex((roleIndex + 1) % roles.length);
        }, 1200);
      }
    }, 60);
    return () => clearInterval(timer);
  }, [roleIndex]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative mx-auto max-w-6xl px-4 py-16 overflow-hidden">
      {/* Particles Background */}
      <div className="absolute inset-0 -z-10">
        <Particles
          id="tsparticles"
          init={particlesInit}
          options={{
            background: {
              color: {
                value: "transparent",
              },
            },
            fpsLimit: 120,
            particles: {
              color: {
                value: "#ffffff",
              },
              links: {
                enable: false,
              },
              move: {
                direction: "none",
                enable: true,
                outModes: {
                  default: "out",
                },
                random: true,
                speed: 0.5,
                straight: false,
              },
              number: {
                density: {
                  enable: true,
                  area: 800,
                },
                value: 80,
              },
              opacity: {
                value: { min: 0.1, max: 0.3 },
                animation: {
                  enable: true,
                  speed: 1,
                  sync: false,
                },
              },
              shape: {
                type: "circle",
              },
              size: {
                value: { min: 1, max: 3 },
              },
            },
            detectRetina: true,
          }}
          className="absolute inset-0 dark:opacity-40 opacity-20"
        />
      </div>

      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 relative z-10">
        <div className="order-2 md:order-1">
          <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            Hi, I'm <span className="text-blue-600 dark:text-blue-400">Vihangi Himaya</span>
          </h1>
          <p className="mt-3 text-xl sm:text-2xl">
            <span className="border-r-2 border-blue-600 pr-1">{text}</span>
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {/* Download CV */}
            <a
              href="/Himaya-Meedumee-CV.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm sm:text-base text-white hover:opacity-90 transition-opacity"
            >
              <Download className="h-4 w-4" /> Download CV
            </a>

            {/* View GitHub */}
            <a
              href="https://github.com/Vihangihimaya"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 px-4 py-2 text-sm sm:text-base hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-800 transition-colors"
            >
              <Github className="h-4 w-4" /> View GitHub
            </a>

            {/* Contact Me */}
            <button
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 px-4 py-2 text-sm sm:text-base hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-800 transition-colors"
            >
              <Mail className="h-4 w-4" /> Contact Me
            </button>
          </div>

          {/* About Me Description */}
          <div className="mt-8 p-6 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">About Me</h3>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
              I'm a Sri Lanka-based developer focused on building clean, responsive web applications.
              I care about UX details, performance, and maintainable code. Recently I've been
              working with Next.js, TypeScript, and modern design systems to ship
              accessible, mobile-first experiences.
            </p>
          </div>
        </div>

        <div className="order-1 md:order-2 mx-auto">
          <div className="aspect-square w-56 overflow-hidden rounded-2xl ring-2 ring-blue-500/20 shadow-2xl sm:w-64 md:w-72 lg:w-80">
            <img
              src={profileImg}
              alt="Himaya Meedumee profile photo"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}