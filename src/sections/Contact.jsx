import { useState } from "react";
import emailjs from "@emailjs/browser";

import { Mail, MapPin, Send, MessageCircle } from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const SERVICE_ID = "service_d6mwft4";
const TEMPLATE_ID = "template_gygxtcd";
const PUBLIC_KEY = "TZ__DPWLue2E62o9k";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "skzaid7400@gmail.com",
    link: "mailto:skzaid7400@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Nashik, Maharashtra, India",
    link: null,
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSending(true);
    setStatus("");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        {
          publicKey: PUBLIC_KEY,
        },
      );

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Get In Touch
          </span>

          <h2 className="text-3xl font-bold text-[var(--text)] sm:text-4xl lg:text-5xl">
            Let's Work <span className="text-cyan-400">Together</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
            Have a project in mind or an opportunity to discuss? Feel free to
            reach out. I'd love to connect with you.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Left Side */}
          <div className="lg:col-span-2">
            <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8">
              <div className="mb-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                  <MessageCircle size={25} />
                </div>

                <h3 className="text-2xl font-bold text-[var(--text)]">
                  Let's Connect
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  I'm open to discussing new projects, full-stack development
                  opportunities, and collaborations.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-5">
                {contactDetails.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.label} className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs text-[var(--muted)]">
                          {item.label}
                        </p>

                        {item.link ? (
                          <a
                            href={item.link}
                            className="break-all text-sm font-medium text-[var(--text)] transition-colors hover:text-cyan-400"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-[var(--text)]">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Social Links */}
              <div className="mt-9 border-t border-[var(--border)] pt-6">
                <p className="mb-4 text-sm font-semibold text-[var(--text)]">
                  Connect with me
                </p>

                <div className="flex gap-3">
                  <a
                    href="https://github.com/zaidshaikh7300"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--muted)] transition-all hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
                  >
                    <FaGithub size={20} />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/zaidshaikh7400"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--muted)] transition-all hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
                  >
                    <FaLinkedinIn size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8"
            >
              <h3 className="mb-2 text-2xl font-bold text-[var(--text)]">
                Send Me a Message
              </h3>

              <p className="mb-7 text-sm text-[var(--muted)]">
                Fill out the form below and I'll get back to you.
              </p>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-[var(--text)]"
                  >
                    Your Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-all placeholder:text-[var(--muted)] focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-[var(--text)]"
                  >
                    Your Email
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-all placeholder:text-[var(--muted)] focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                  />
                </div>

                {/* Subject */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-sm font-medium text-[var(--text)]"
                  >
                    Subject
                  </label>

                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Enter message subject"
                    required
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-all placeholder:text-[var(--muted)] focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                  />
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium text-[var(--text)]"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    rows={5}
                    required
                    className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-all placeholder:text-[var(--muted)] focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSending}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 text-sm font-bold text-slate-950 transition-all hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-[0_8px_25px_rgba(0,212,255,0.2)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSending ? "Sending..." : "Send Message"}
                <Send size={17} />
              </button>

              {/* Status Messages */}
              {status === "success" && (
                <p
                  role="status"
                  className="mt-4 text-sm font-medium text-green-500"
                >
                  Message sent successfully! I'll get back to you soon.
                </p>
              )}

              {status === "error" && (
                <p
                  role="alert"
                  className="mt-4 text-sm font-medium text-red-500"
                >
                  Failed to send message. Please try again.
                </p>
              )}

              <p className="mt-4 text-xs leading-6 text-[var(--muted)]">
                Your message will be sent directly to my email inbox.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
