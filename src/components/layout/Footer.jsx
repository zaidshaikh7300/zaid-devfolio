import { ArrowUpRight, ArrowUp, Mail, MapPin, Heart } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg)]">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-cyan-400/5 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-6 pt-16 sm:px-8 lg:px-12">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 border-b border-[var(--border)] pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a
              href="#home"
              className="inline-block text-3xl font-bold tracking-tight text-[var(--text)]"
            >
              ZAID<span className="text-cyan-400">.</span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[var(--muted)]">
              I'm Zaid Shaikh, a Full Stack Developer passionate about building
              modern, responsive, and user-friendly web applications using
              React.js, Node.js, and modern web technologies.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/zaidshaikh7300"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--muted)] transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
              >
                <FaGithub size={19} />
              </a>

              <a
                href="https://www.linkedin.com/in/zaidshaikh7400"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--muted)] transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
              >
                <FaLinkedinIn size={19} />
              </a>

              <a
                href="mailto:skzaid7400@gmail.com"
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--muted)] transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
              >
                <Mail size={19} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-base font-bold text-[var(--text)]">
              Quick Links
            </h3>

            <ul className="grid grid-cols-2 gap-x-4 gap-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-[var(--muted)] transition-colors hover:text-cyan-400"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-base font-bold text-[var(--text)]">
              Get In Touch
            </h3>

            <p className="mb-5 text-sm leading-7 text-[var(--muted)]">
              Have an opportunity or project in mind? Let's connect and build
              something meaningful.
            </p>

            <a
              href="mailto:skzaid7400@gmail.com"
              className="group inline-flex items-center gap-2 break-all text-sm font-medium text-cyan-400 transition-colors hover:text-cyan-300"
            >
              <Mail size={16} className="shrink-0" />
              skzaid7400@gmail.com
            </a>

            <div className="mt-4 flex items-center gap-2 text-sm text-[var(--muted)]">
              <MapPin size={16} className="shrink-0 text-cyan-400" />
              Nashik, Maharashtra, India
            </div>

            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-cyan-400/40 px-4 py-2.5 text-sm font-semibold text-cyan-400 transition-all hover:bg-cyan-400 hover:text-slate-950"
            >
              Let's Talk
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[var(--muted)]">
            © {currentYear} Zaid Shaikh. All rights reserved.
          </p>

          <p className="flex items-center gap-1 text-xs text-[var(--muted)]">
            Designed & developed with
            <Heart size={13} className="fill-cyan-400 text-cyan-400" />
            using React.js
          </p>

          <a
            href="#home"
            className="group flex items-center gap-2 text-sm font-medium text-[var(--muted)] transition-colors hover:text-cyan-400"
          >
            Back to Top
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] transition-all group-hover:border-cyan-400 group-hover:bg-cyan-400/10">
              <ArrowUp size={15} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
