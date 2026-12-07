import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import { ArrowUpRight, Download, Code2, Sparkles } from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const roles = [
  "Full Stack Developer",
  "React.js Developer",
  "Node.js Developer",
];

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center
        overflow-hidden bg-[var(--bg)]
        pt-28 pb-16
        px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16"
    >
      {/* Background Effects */}
      <div
        className="absolute top-20 left-[-100px]
          w-72 h-72 sm:w-80 sm:h-80
          bg-cyan-500/10 blur-[120px]
          rounded-full pointer-events-none"
      />

      <div
        className="absolute bottom-10 right-[-100px]
          w-72 h-72 sm:w-96 sm:h-96
          bg-indigo-500/10 blur-[130px]
          rounded-full pointer-events-none"
      />

      {/* Main Container */}
      <div
        className="relative z-10
          w-full max-w-[1200px] mx-auto
          grid grid-cols-1 lg:grid-cols-2
          gap-12 sm:gap-14 lg:gap-10 xl:gap-16
          items-center"
      >
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full min-w-0 max-w-[560px]
            mx-auto lg:mx-0"
        >
          {/* Availability */}
          <div
            className="inline-flex items-center gap-2
              px-4 py-2 rounded-full
              border border-cyan-400/20
              bg-cyan-400/5 mb-6"
          >
            <span
              className="w-2 h-2 rounded-full
                bg-emerald-400 animate-pulse shrink-0"
            />

            <span
              className="text-xs sm:text-sm
                text-cyan-400 font-medium"
            >
              Full Stack Developer
            </span>
          </div>

          {/* Heading */}
          <p className="text-[var(--muted)] text-base sm:text-lg mb-3">
            Hello, I'm
          </p>

          <h1
            className="text-5xl sm:text-6xl
              md:text-7xl xl:text-8xl
              font-bold tracking-tight
              text-[var(--text)] leading-[1.08]"
          >
            Zaid
            <span
              className="block
                bg-gradient-to-r from-cyan-400
                via-blue-500 to-indigo-500
                bg-clip-text text-transparent"
            >
              Shaikh.
            </span>
          </h1>

          {/* Animated Role */}
          <div className="mt-5 flex items-center gap-3 min-w-0">
            <Code2 className="text-cyan-400 shrink-0" size={23} />

            <motion.div
              key={roleIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-lg sm:text-xl lg:text-2xl
                font-semibold text-[var(--text)]"
            >
              {roles[roleIndex]}
            </motion.div>
          </div>

          {/* Description */}
          <p
            className="mt-5 max-w-xl
              text-[var(--muted)]
              text-sm sm:text-base lg:text-lg
              leading-relaxed"
          >
            I'm a Full Stack Developer passionate about building responsive web
            applications, developing REST APIs and creating user-friendly
            digital experiences.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-8">
            <a
              href="/resume/Zaid-Shaikh-Resume.pdf"
              download
              className="inline-flex items-center justify-center
                gap-2 px-4 sm:px-6 py-3
                rounded-xl bg-cyan-400
                text-slate-950 text-sm sm:text-base
                font-semibold whitespace-nowrap
                hover:bg-cyan-300
                hover:shadow-lg hover:shadow-cyan-400/20
                transition-all duration-300"
            >
              <Download size={18} />
              Download Resume
            </a>

            <a
              href="#projects"
              className="inline-flex items-center justify-center
                gap-2 px-4 sm:px-6 py-3
                rounded-xl border border-[var(--border)]
                text-[var(--text)] text-sm sm:text-base
                whitespace-nowrap
                hover:border-cyan-400
                hover:text-cyan-400
                transition-all duration-300"
            >
              View My Projects
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <span className="text-sm text-[var(--muted)]">Connect with me</span>

            <a
              href="https://github.com/zaidshaikh7300"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-[var(--muted)]
                hover:text-cyan-400 transition-colors"
            >
              <FaGithub size={21} />
            </a>

            <a
              href="https://www.linkedin.com/in/zaidshaikh7400"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-[var(--muted)]
                hover:text-cyan-400 transition-colors"
            >
              <FaLinkedinIn size={21} />
            </a>
          </div>
        </motion.div>

        {/* Right Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative w-full min-w-0
            flex justify-center items-center mx-auto"
        >
          {/* Neon Glow */}
          <div
            className="absolute
              w-56 h-56 sm:w-72 sm:h-72
              md:w-80 md:h-80
              lg:w-80 lg:h-80 xl:w-96 xl:h-96
              rounded-full bg-cyan-400/20
              blur-[80px] pointer-events-none"
          />

          {/* Profile Frame */}
          <div
            className="relative
              w-56 h-56
              sm:w-72 sm:h-72
              md:w-80 md:h-80
              lg:w-[350px] lg:h-[350px]
              xl:w-[420px] xl:h-[420px]
              rounded-[45%_45%_35%_35%]
              border border-cyan-400/40
              p-2
              shadow-[0_0_50px_rgba(0,212,255,0.15)]
              overflow-hidden"
          >
            <img
              src="/images/profile.png"
              alt="Zaid Shaikh - Full Stack Developer"
              className="w-full h-full object-cover
                rounded-[45%_45%_35%_35%]"
            />
          </div>

          {/* Floating Badge */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute
              bottom-4 left-0
              sm:bottom-8 sm:left-2
              lg:bottom-8 lg:left-0
              bg-[var(--card)]
              border border-[var(--border)]
              rounded-xl p-3 sm:p-4
              shadow-xl"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 sm:w-10 sm:h-10
                  rounded-lg bg-cyan-400/10
                  flex items-center justify-center shrink-0"
              >
                <Sparkles className="text-cyan-400" />
              </div>

              <div>
                <p className="text-sm font-bold text-[var(--text)]">
                  Full Stack
                </p>

                <p className="text-xs text-[var(--muted)]">Web Development</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
