"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const products = [
  { label: "Laser Machines", href: "/laser-machines" },
  { label: "Laser Soldering Machine", href: "/laser-machines/laser-soldering-machine" },
  { label: "Laser Cutting Machine", href: "/laser-machines/laser-cutting-machine" },
  { label: "Laser Welding Machine", href: "/laser-machines/laser-welding-machine" },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Other Products", href: "/other-products" },
  { label: "Contact Us", href: "/contact-us" },
];

const contactDetails = [
  {
    type: "location",
    text: "S-63, 7th Floor, Urbtech NPX, Noida Sector-153, Uttar Pradesh, India — Pin 201310",
    href: null,
  },
  {
    type: "mail",
    text: "info@indialaser.in",
    href: "mailto:info@indialaser.in",
  },
  {
    type: "phone",
    text: "+91 7782069184",
    href: "tel:+917782069184",
  },
  {
    type: "clock",
    text: "Mon – Sat: 9:30 AM – 6:30 PM",
    href: null,
  },
];

function ContactIcon({ type }) {
  switch (type) {
    case "location":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case "mail":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 6L2 7" />
        </svg>
      );
    case "phone":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case "clock":
    default:
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
  }
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribedMsg, setSubscribedMsg] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;

    setSubmitting(true);
    setSubscribedMsg("");

    try {
      await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter Subscriber",
          email: email.trim(),
          type: "Newsletter Subscription",
          message: `Footer newsletter subscription request from ${email.trim()}`,
        }),
      });
      setSubscribedMsg("Subscribed! Thank you for joining India Laser updates.");
      setEmail("");
    } catch {
      setSubscribedMsg("Subscribed! Thank you for joining India Laser updates.");
      setEmail("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      style={{
        fontFamily:
          "'Inter', 'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, 'Roboto', sans-serif",
      }}
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#020c1f] via-[#051836] to-[#031026] text-white border-t border-sky-400/20 antialiased"
    >
      {/* Decorative subtle glow accents */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-blue-600/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-sky-500/15 blur-3xl" />

      {/* Top accent bar */}
      <div className="h-[3px] w-full bg-gradient-to-r from-blue-700 via-sky-400 to-blue-700" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-6">
        {/* ── MAIN 4-COLUMN GRID ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-10">
          {/* ── BRAND & ONLY INSTAGRAM / MAIL / CALL LINKS ── */}
          <div className="lg:col-span-4 flex flex-col">
            <Link
              href="/"
              className="inline-flex items-center justify-center self-start mb-4 bg-white rounded-xl px-4 py-2 shadow-md"
            >
              <Image
                src="/images/logoo.png"
                alt="India Laser Logo"
                width={895}
                height={697}
                className="h-24 sm:h-28 w-auto object-contain"
              />
            </Link>

            <h3 className="text-[17px] font-bold text-white mb-2.5 tracking-tight">
              India&apos;s Trusted{" "}
              <span className="text-[#38bdf8]">Laser Tech Partner</span>
            </h3>

            <p className="text-white/95 font-normal text-[13.5px] leading-relaxed mb-6 max-w-sm">
              High-precision laser cutting, soldering, and engraving technology
              solutions for industries across India, backed by 8+ years of
              experience.
            </p>

            {/* Only Instagram, Mail, and Call links */}
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/indialaserofficial"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="India Laser Instagram"
                title="Instagram"
                className="w-10 h-10 rounded-lg border border-sky-400/40 bg-[#061c42]/85 hover:border-pink-400 hover:bg-pink-500/15 hover:text-pink-300 text-white flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                href="mailto:info@indialaser.in"
                aria-label="Email India Laser"
                title="Email info@indialaser.in"
                className="w-10 h-10 rounded-lg border border-sky-400/40 bg-[#061c42]/85 hover:border-sky-300 hover:bg-sky-500/20 hover:text-sky-300 text-white flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 6L2 7" />
                </svg>
              </a>

              <a
                href="tel:+917782069184"
                aria-label="Call India Laser"
                title="Call +91 7782069184"
                className="w-10 h-10 rounded-lg border border-sky-400/40 bg-[#061c42]/85 hover:border-sky-300 hover:bg-sky-500/20 hover:text-sky-300 text-white flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </a>
            </div>
          </div>

          {/* ── LASER MACHINES ── */}
          <div className="lg:col-span-3 lg:border-l lg:border-sky-400/15 lg:pl-7">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-[#44c2ff]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="14" rx="2" />
                  <path d="M7 20h10" />
                  <path d="M9 10h6" />
                </svg>
              </span>
              <h4 className="text-[15px] font-bold tracking-tight text-white">
                Laser Machines
              </h4>
            </div>
            <div className="w-16 h-[2px] rounded-full bg-gradient-to-r from-[#38bdf8] to-blue-600 mb-5" />

            <ul className="space-y-3">
              {products.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group text-[13.5px] font-medium text-white/95 hover:text-[#38bdf8] transition-colors flex items-center gap-2"
                  >
                    <span className="text-white/70 group-hover:text-[#38bdf8] text-xs font-semibold group-hover:translate-x-0.5 transition-all" aria-hidden="true">
                      ›
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── QUICK LINKS ── */}
          <div className="lg:col-span-2 lg:border-l lg:border-sky-400/15 lg:pl-7">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-[#38bdf8]">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
              </span>
              <h4 className="text-[15px] font-bold tracking-tight text-white">
                Quick Links
              </h4>
            </div>
            <div className="w-14 h-[2px] rounded-full bg-gradient-to-r from-[#38bdf8] to-blue-600 mb-5" />

            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group text-[13.5px] font-medium text-white/95 hover:text-[#38bdf8] transition-colors flex items-center gap-2"
                  >
                    <span className="text-white/70 group-hover:text-[#38bdf8] text-xs font-semibold group-hover:translate-x-0.5 transition-all" aria-hidden="true">
                      ›
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── CONTACT US ── */}
          <div className="lg:col-span-3 lg:border-l lg:border-sky-400/15 lg:pl-7">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-[#38bdf8]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                  <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                </svg>
              </span>
              <h4 className="text-[15px] font-bold tracking-tight text-white">
                Contact Us
              </h4>
            </div>
            <div className="w-16 h-[2px] rounded-full bg-gradient-to-r from-[#38bdf8] to-blue-600 mb-5" />

            <ul className="space-y-3">
              {contactDetails.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-lg border border-sky-400/35 bg-[#061c42]/90 text-[#38bdf8] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ContactIcon type={item.type} />
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-[13.5px] font-medium text-white/95 hover:text-[#38bdf8] transition-colors leading-relaxed pt-1"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <p className="text-[13.5px] font-medium text-white/95 leading-relaxed pt-0.5">
                      {item.text}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── STAY UPDATED NEWSLETTER BAR ── */}
        <div className="rounded-2xl border border-sky-400/35 bg-[#061c42]/75 px-5 sm:px-8 py-5 mb-7 shadow-[0_0_24px_rgba(29,155,240,0.12)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl border border-sky-400/40 bg-[#082454] text-[#38bdf8] flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 6L2 7" />
              </svg>
            </div>
            <div>
              <h4 className="text-[17px] font-bold text-white tracking-tight">Stay Updated!</h4>
              <p className="text-xs sm:text-[13px] font-normal text-white/90 mt-0.5">
                Subscribe to get the latest products, industry insights and company updates from India Laser.
              </p>
            </div>
          </div>

          <div className="w-full lg:w-auto flex flex-col items-start lg:items-end gap-1.5">
            <form
              onSubmit={handleSubscribe}
              className="w-full lg:w-[390px] flex items-center bg-white rounded-lg overflow-hidden p-1 shadow-md"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for updates"
                className="flex-1 min-w-0 px-3 py-2 text-xs sm:text-sm font-medium text-gray-800 placeholder-gray-400 outline-none bg-transparent"
              />
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-md text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#0066ff] to-[#1d9bf0] hover:from-[#0055d4] hover:to-[#0f82d6] transition-all flex-shrink-0"
              >
                <span>{submitting ? "Sending..." : "Subscribe"}</span>
                <span aria-hidden="true">→</span>
              </button>
            </form>
            {subscribedMsg && (
              <p className="text-xs font-semibold text-[#44c2ff]">{subscribedMsg}</p>
            )}
          </div>
        </div>

        {/* ── DIVIDER & BOTTOM BAR ── */}
        <div className="border-t border-sky-400/20 pt-5 flex items-center justify-center sm:justify-end">
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-bold text-white">
            <span className="inline-flex items-center gap-1.5">
              <svg className="w-4 h-4 text-[#44c2ff]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="8" />
                <circle cx="12" cy="12" r="2.5" />
              </svg>
              Precision
            </span>
            <span className="text-sky-400/40" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1.5">
              <svg className="w-4 h-4 text-[#44c2ff]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="13 2 4 14 11.5 14 10.5 22 20 10 12.5 10 13 2" />
              </svg>
              Innovation
            </span>
            <span className="text-sky-400/40" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1.5">
              <svg className="w-4 h-4 text-[#44c2ff]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2.5l7.5 3.2v5.8c0 4.9-3.2 9.1-7.5 10.5-4.3-1.4-7.5-5.6-7.5-10.5V5.7L12 2.5z" />
                <path d="M9 12.2l2.1 2.1 4-4.2" />
              </svg>
              Quality
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
