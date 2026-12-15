"use client";
import EnquiryPopup from "./EnquiryPopup";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
export const metadata = { title: "India Laser - High-Quality Laser Machines and Testing Equipment", 
  description: "Discover top-notch laser machines and testing equipment at India Laser. We offer a wide range of products including fiber lasers, CO2 lasers, UV lasers, welding machines, and gold testing equipment. Our solutions are designed to meet the needs of various industries with precision and reliability.",
};
const NAV = "#003B7E";
const NAV_DARK = "#002a5c";
const NAV_LIGHT = "#e8eef7";
const GRAY_BG = "#f5f6f8";
const GRAY_MID = "#6b7280";
const GRAY_BORDER = "#d1d5db";
const WHITE = "#ffffff";

const productCategories = [
  {
    id: "testing",
    badge: "gold testing machine",
    heading: "XRF Machine",
    body: [
      "XRF Gold Testing Machines are advanced analytical instruments designed for accurate, non-destructive gold purity analysis and precious metal composition testing in modern jewellery, trading, and refinery industries. These machines use X-Ray Fluorescence (XRF) technology to deliver fast and precise measurement of gold karat value and alloying element content without damaging the sample.",
      "XRF gold testing technology provides excellent accuracy, reliable results, and consistent performance, making it ideal for hallmarking centres, jewellery manufacturers, gold traders, pawn shops, and quality control laboratories. The process ensures accurate identification of gold purity while eliminating the need for acid testing, fire assay, or any destructive method.",
      "These machines are suitable for testing gold jewellery, gold bars, coins, dental gold, electronic scrap, plated items, and precious metal alloys. With programmable control systems and high-speed analysis, XRF Gold Testing Machines improve testing efficiency, traceability, and compliance with BIS and international purity standards.",
    ],
    img: {
      src: "/laser-machines/xrf-gold file.png",
      alt: "XRF gold testing machine for jewellery and precious metal purity analysis",
    },
    imageFirst: true,
  },
  {
    id: "solar panel",
    badge: "solar panel testing",
    heading: "Universal Testing Machine (Double Arm)",
    body: [
      "The Universal Testing Machine (Double Arm) for Solar Testing — also known as a Twin-Column UTM or Dual-Arm UTM for PV module testing — is a high-capacity, high-precision mechanical testing instrument specifically engineered for the structural qualification of full-size solar photovoltaic (PV) modules.",
      "Designed for solar panel frames, solar mounting structures, utility-scale racking systems, and large solar assembly components under controlled tensile, compressive, flexural, and shear loading. The twin-column frame provides a rigid, symmetric load path.",
      "With a large, unobstructed test space capable of accommodating full-size solar modules (up to 2400 mm × 1200 mm with appropriate fixtures) for IEC 61215 static mechanical load testing, frame pull strength qualification, and module-level flexural and dynamic load testing.",
    ],
    img: {
      src: "/other-products/double-arm.png",
      alt: "Universal testing machine double arm for solar panel structural testing",
    },
    imageFirst: false,
  },
  {
    id: "cutting",
    badge: "Laser cutting & soldering",
    heading: "Fiber Laser Cutting & Soldering Systems",
    body: [
      "Our laser soldering machines use a precision fiber laser beam for contactless soldering of PCBs, SMD components, and micro-electronic assemblies. Laser soldering eliminates mechanical stress and thermal damage, making it the preferred soldering solution for sensitive electronics manufacturing where traditional soldering methods fall short.",
      "Indialaser's laser soldering systems can solder a wide range of materials including steel, aluminium, stainless steel, polymers, and rubber components. Each system supports 2D barcode integration, serial number tracking, and seamless connectivity with your existing production line — delivering consistent, audit-ready results.",
    ],
    img: {
      src: "/laser-machines/laser soldering(2).png",
      alt: "Fiber laser cutting machine for metal sheet cutting India",
    },
    imageFirst: true,
  },
];

const faqItems = [
  {
    q: "What materials can your laser marking machines mark?",
    a: "Our fiber laser and CO₂ laser marking machines permanently mark steel, aluminium, stainless steel, titanium, polymers, rubber, coated metals, and many more industrial materials — with high-contrast, durable results that survive polishing and post-processing.",
  },
  {
    q: "Do you provide laser machine installation and operator training?",
    a: "Yes — every laser machine purchase includes on-site installation, full commissioning, and hands-on operator training so your team is productive from day one, anywhere in India.",
  },
  {
    q: "What warranty do your laser machines carry?",
    a: "We offer a 1-year comprehensive warranty on all laser machines, with optional Annual Maintenance Contracts (AMC) and extended service contracts available up to 3 years.",
  },
  {
    q: "Can laser machines be customised for my production line?",
    a: "Absolutely. We offer custom laser machine configurations including field size, power output, conveyor integration, rotary attachments, and software API access — tailored to your specific production workflow.",
  },
  {
    q: "What is the typical delivery timeline for a laser machine?",
    a: "Standard laser machine models are dispatched within 7–10 working days. Custom-configured laser systems typically take 3–4 weeks depending on specifications.",
  },
  {
    q: "Do you offer after-sales laser machine support across India?",
    a: "Yes. We have a pan-India network of trained laser machine service engineers who provide prompt on-site support, preventive maintenance under AMC, and genuine spare parts supply across 28+ cities.",
  },
];

function FAQItem({ q, a, isOpen, onToggle }) {
  return (
    <div className="border-b border-gray-200 first:border-t first:border-gray-200">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
      >
        <span
          className="text-[15px] font-semibold transition-colors"
          style={{ color: isOpen ? NAV : "#1f2937" }}
        >
          {q}
        </span>
        <span
          className="flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-200"
          style={{
            background: isOpen ? NAV : "#f3f4f6",
            borderColor: isOpen ? NAV : "#d1d5db",
            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
          }}
          aria-hidden="true"
        >
          <svg
            style={{ color: isOpen ? "#ffffff" : "#6b7280" }}
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="6" y1="1" x2="6" y2="11" />
            <line x1="1" y1="6" x2="11" y2="6" />
          </svg>
        </span>
      </button>

      <div
        className="grid transition-all duration-300 ease-in-out"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="text-sm text-gray-600 leading-relaxed pb-5">{a}</p>
        </div>
      </div>
    </div>
  );
}

const heroSlides = [
  {
    id: "industrial-lasers",
    image: "/images/home-slider-1.webp",
    alt: "Indialaser fiber laser marking and cutting machines for industrial use",
    badge: "India's Trusted Laser Machine Manufacturer",
    headingStart: "Laser Marking, Cutting & Engraving Machines for",
    headingHighlight: "Industries",
    description:
      "Industrial-grade laser marking machines, laser cutting machines, and laser engraving systems — trusted by 1,000+ manufacturing sectors in India for precision, durability, and high performance.",
    primaryCtaLabel: "Get a Free Quote",
    secondaryCtaLabel: "Explore Laser Machines",
    secondaryCtaHref: "/laser-machines",
    features: [
      { icon: "precision", line1: "High", line2: "Precision" },
      { icon: "durability", line1: "Industrial", line2: "Durability" },
      { icon: "performance", line1: "Superior", line2: "Performance" },
      { icon: "applications", line1: "Wide Industry", line2: "Applications" },
    ],
  },
  {
    id: "fiber-co2-lasers",
    image: "/images/home-slider-2.webp",
    alt: "Advanced fiber laser and CO2 laser marking machines by Indialaser India",
    badge: "Precision Fiber & CO₂ Laser Systems",
    headingStart: "Fiber Laser & CO₂ Laser Machines Built for",
    headingHighlight: "Precision",
    description:
      "Our fiber laser and CO₂ laser systems deliver sub-micron accuracy, high speed, and long-term reliability across automotive, electronics, jewellery, and heavy engineering industries.",
    primaryCtaLabel: "Get a Free Quote",
    secondaryCtaLabel: "View Marking Machines",
    secondaryCtaHref: "/laser-machines/laser-marking-machine",
    features: [
      { icon: "precision", line1: "Sub-Micron", line2: "Accuracy" },
      { icon: "durability", line1: "100,000+ Hrs", line2: "Laser Source" },
      { icon: "performance", line1: "High-Speed", line2: "Galvo Scan" },
      { icon: "applications", line1: "28+ Cities", line2: "Pan-India Support" },
    ],
  },
  {
    id: "xrf-gold-testing",
    image: "/images/home-slider-3.webp",
    alt: "Indialaser XRF gold testing machine for non-destructive purity analysis",
    badge: "India's Trusted Gold Testing Equipment",
    headingStart: "Non-Destructive XRF Gold Testing",
    headingHighlight: "Machines",
    description:
      "High-precision X-Ray Fluorescence (XRF) analyzers for instant gold karat purity and multi-element precious metal testing — trusted by jewellers, hallmarking centres, and refineries across India.",
    primaryCtaLabel: "Get a Free Quote",
    secondaryCtaLabel: "Explore XRF Machine",
    secondaryCtaHref: "/other-products/gold-testing-equiments/xrf-machine",
    features: [
      { icon: "precision", line1: "99.99% Purity", line2: "Accuracy" },
      { icon: "durability", line1: "100%", line2: "Non-Destructive" },
      { icon: "performance", line1: "Fast Results", line2: "In Seconds" },
      { icon: "applications", line1: "BIS & Assay", line2: "Compliance" },
    ],
  },
  {
    id: "cupellation-furnace",
    image: "/images/home-slider-4.webp",
    alt: "Indialaser Cupellation Furnace Machine for precision gold fire assay testing",
    badge: "Precision Fire Assay & Gold Refining",
    headingStart: "High-Temperature Cupellation Furnace",
    headingHighlight: "Machines",
    description:
      "Engineered for accurate gold and silver fire assay recovery with ±2°C PID temperature control up to 1100°C — trusted by BIS hallmarking centres, refineries, and assay laboratories across India.",
    primaryCtaLabel: "Get a Free Quote",
    secondaryCtaLabel: "Explore Cupellation Furnace",
    secondaryCtaHref: "/other-products/gold-testing-equiments/cupellation-furnace",
    features: [
      { icon: "precision", line1: "±2°C PID", line2: "Temp Accuracy" },
      { icon: "durability", line1: "Up to 1100°C", line2: "SiC Heating" },
      { icon: "performance", line1: "18 Cupels", line2: "Batch Capacity" },
      { icon: "applications", line1: "BIS & Assay", line2: "Lab Ready" },
    ],
  },
];

function FeatureIcon({ name }) {
  switch (name) {
    case "precision":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="7" />
          <circle cx="12" cy="12" r="2.2" />
          <line x1="12" y1="2" x2="12" y2="6" />
          <line x1="12" y1="18" x2="12" y2="22" />
          <line x1="2" y1="12" x2="6" y2="12" />
          <line x1="18" y1="12" x2="22" y2="12" />
        </svg>
      );
    case "durability":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.5l7.5 3.2v5.8c0 4.9-3.2 9.1-7.5 10.5-4.3-1.4-7.5-5.6-7.5-10.5V5.7L12 2.5z" />
          <path d="M9 12.2l2.1 2.1 4-4.2" />
        </svg>
      );
    case "performance":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="13 2 4 14 11.5 14 10.5 22 20 10 12.5 10 13 2" />
        </svg>
      );
    case "applications":
    default:
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
  }
}


export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const totalSlides = heroSlides.length;

  const goToSlide = (index) => {
    setCurrent((index + totalSlides) % totalSlides);
  };

  const nextSlide = () => goToSlide(current + 1);
  const prevSlide = () => goToSlide(current - 1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(interval);
  }, [current, totalSlides]);

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    setTouchStartX(null);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") nextSlide();
    else if (e.key === "ArrowLeft") prevSlide();
  };

  return (
    <main>
      {/* ── HERO SLIDER ── */}
      <section
        aria-roledescription="carousel"
        aria-label="Featured Laser Machines"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full min-h-[calc(100svh-61px)] sm:min-h-[calc(100svh-65px)] lg:h-[calc(100vh-65px)] xl:h-[calc(100vh-73px)] lg:min-h-[560px] overflow-hidden bg-[#020d22] outline-none select-none"
      >
        {/* Sliding Track */}
        <div
          className="flex h-full w-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {heroSlides.map((slide, index) => {
            const HeadingTag = index === 0 ? "h1" : "h2";
            return (
              <div
                key={slide.id}
                aria-hidden={current !== index}
                className="relative w-full min-h-[calc(100svh-61px)] sm:min-h-[calc(100svh-65px)] lg:h-full flex-shrink-0 flex items-center"
              >
                {/* Background Image */}
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="object-cover object-[65%_center] lg:object-center"
                />

                {/* Layered Gradient Overlay: keeps left copy & right feature rail dark/crisp while sparks & machine glow */}
                <div
                  className="absolute inset-0 lg:hidden"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(2,14,38,0.82) 0%, rgba(2,14,38,0.68) 55%, rgba(2,14,38,0.88) 100%)",
                  }}
                />
                <div
                  className="hidden lg:block absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(2,14,38,0.92) 0%, rgba(3,18,48,0.78) 38%, rgba(3,18,48,0.12) 64%, rgba(2,14,38,0.78) 100%)",
                  }}
                />

                {/* Slide Content Grid */}
                <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-16 py-12 sm:py-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                  {/* Left Copy & Action Buttons */}
                  <div className="w-full lg:max-w-[540px] xl:max-w-[580px] flex flex-col gap-4 sm:gap-5">
                    <div className="inline-flex items-center self-start rounded-full px-3.5 sm:px-4 py-1.5 text-[10px] sm:text-xs font-semibold tracking-[0.12em] uppercase text-sky-100 border border-sky-400/55 bg-[#041b3d]/75 shadow-[0_0_18px_rgba(56,189,248,0.22)] backdrop-blur-sm">
                      {slide.badge}
                    </div>

                    <div>
                      <HeadingTag className="text-white text-[1.95rem] sm:text-4xl lg:text-[2.9rem] xl:text-[3.25rem] font-extrabold leading-[1.08] tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                        {slide.headingStart}{" "}
                        <span className="text-[#44c2ff]">{slide.headingHighlight}</span>
                      </HeadingTag>
                      <div className="mt-3 w-20 h-[3px] rounded-full bg-gradient-to-r from-[#44c2ff] to-[#1d6ff2] shadow-[0_0_10px_rgba(68,194,255,0.7)]" />
                    </div>

                    <p className="text-slate-200/90 text-xs sm:text-sm md:text-[15px] leading-relaxed max-w-[490px]">
                      {slide.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
                      <button
                        type="button"
                        onClick={() => setShowPopup(true)}
                        className="group inline-flex items-center gap-2.5 rounded-lg px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#0066ff] via-[#0d78ff] to-[#1d9bf0] border border-sky-300/35 shadow-[0_4px_20px_rgba(0,115,255,0.45)] hover:shadow-[0_6px_26px_rgba(29,155,240,0.68)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
                      >
                        <span>{slide.primaryCtaLabel}</span>
                        <svg
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <line x1="4" y1="10" x2="16" y2="10" />
                          <polyline points="11 5 16 10 11 15" />
                        </svg>
                      </button>

                      <Link
                        href={slide.secondaryCtaHref}
                        className="group inline-flex items-center gap-2.5 rounded-lg px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white bg-[#041838]/70 hover:bg-[#0a2a5c]/85 border border-sky-400/55 hover:border-sky-300 backdrop-blur-sm hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
                      >
                        <span>{slide.secondaryCtaLabel}</span>
                        <svg
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <line x1="4" y1="10" x2="16" y2="10" />
                          <polyline points="11 5 16 10 11 15" />
                        </svg>
                      </Link>
                    </div>

                    {/* Compact Mobile/Tablet Feature Strip */}
                    <div className="grid grid-cols-2 gap-2.5 pt-2 lg:hidden max-w-md">
                      {slide.features.map((feat, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-center gap-2.5 rounded-lg border border-sky-400/30 bg-[#051d42]/75 px-2.5 py-2 backdrop-blur-sm"
                        >
                          <span className="text-[#5ccbff] flex-shrink-0">
                            <FeatureIcon name={feat.icon} />
                          </span>
                          <span className="text-[11px] font-medium text-slate-100 leading-tight">
                            {feat.line1} {feat.line2}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Vertical Feature Rail (Desktop) */}
                  <div className="hidden lg:flex flex-col justify-center gap-4 pl-6 pr-2 border-l border-sky-400/25 flex-shrink-0">
                    {slide.features.map((feat, fIdx) => (
                      <div key={fIdx} className="group flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-xl border border-sky-400/45 bg-[#051d42]/80 group-hover:border-sky-300 group-hover:bg-[#082b60]/90 flex items-center justify-center text-[#5ccbff] shadow-[0_0_12px_rgba(56,189,248,0.18)] transition-all duration-200 flex-shrink-0">
                          <FeatureIcon name={feat.icon} />
                        </div>
                        <div className="text-[13px] font-medium text-slate-100 leading-tight whitespace-nowrap">
                          <div>{feat.line1}</div>
                          <div>{feat.line2}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Previous / Next Navigation Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="hidden sm:flex items-center justify-center absolute left-3 xl:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#041838]/65 hover:bg-[#0a2d66]/90 border border-sky-400/40 hover:border-sky-300 text-white backdrop-blur-sm shadow-lg transition-all duration-200"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="hidden sm:flex items-center justify-center absolute right-3 xl:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#041838]/65 hover:bg-[#0a2d66]/90 border border-sky-400/40 hover:border-sky-300 text-white backdrop-blur-sm shadow-lg transition-all duration-200"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        {/* Bottom Controls: Pagination Dots & Mobile Arrows */}
        <div className="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-[#03122b]/70 border border-sky-400/25 backdrop-blur-sm">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="sm:hidden text-slate-200 hover:text-white p-0.5"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={current === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  current === index
                    ? "w-8 bg-[#38bdf8] shadow-[0_0_10px_rgba(56,189,248,0.8)]"
                    : "w-2.5 bg-white/40 hover:bg-white/75"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="sm:hidden text-slate-200 hover:text-white p-0.5"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </section>

      {/* ── ABOUT US CARD ── */}
      <section className="bg-gray-50 py-10 px-6 md:px-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-blue-600 text-xs font-bold tracking-widest uppercase">
              Who We Are
            </span>
            <h2 className="text-3xl font-extrabold mt-2 mb-6 leading-tight">
              India's Leading Laser Machine <br />
              Manufacturer & Supplier
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Indialaser specializes in advanced laser machines including fiber laser marking machines,
              CO₂ laser cutting machines, laser engraving machines, and laser soldering systems. With
              8+ years of experience, our mission is to deliver precision, innovation, and high-quality
              laser technology to industries across India — from jewellery to heavy engineering.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Trusted by 1,000+ clients across 28+ cities, we provide reliable laser machines designed
              to enhance productivity and efficiency — backed by end-to-end after-sales support
              including installation, AMC, and spare parts supply.
            </p>
            <div className="flex gap-4 flex-wrap">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">
                  ✓
                </span>
                Pan-India Laser Machine Support
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">
                  ✓
                </span>
                Custom Laser Solutions
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute -inset-4 bg-blue-100 rounded-3xl rotate-3" />
            <div className="relative bg-white rounded-2xl shadow-xl p-10 flex items-center justify-center">
              <Image
                src="/images/logoo.png"
                alt="Indialaser - laser machine manufacturer and supplier India"
                width={200}
                height={200}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUCT CATEGORIES ── */}
      <section className="bg-gray-50 px-4 py-10">
        {/* Section heading */}
        <div className="text-center mb-14">
          <span className="text-blue-600 text-xs font-bold tracking-widest uppercase">
            What We Offer
          </span>
          <h2 className="text-3xl font-bold text-gray-900 mt-2 tracking-wide uppercase">
            Our Products
          </h2>
          <div className="mt-3 mx-auto w-14 h-1 bg-blue-600 rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto space-y-10">
          {productCategories.map((item, index) => (
            <div
              key={item.id}
              className={`flex flex-col ${
                item.imageFirst ? "md:flex-row" : "md:flex-row-reverse"
              } bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100`}
            >
              {/* Image panel */}
              <div className="md:w-[42%] bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center p-10 min-h-[300px]">
                <img
                  src={item.img.src}
                  alt={item.img.alt}
                  className="w-full max-w-[300px] max-h-[260px] object-contain"
                />
              </div>

              {/* Vertical divider (desktop only) */}
              <div className="hidden md:block w-px bg-gray-100 self-stretch" />

              {/* Text panel */}
              <div className="md:w-[58%] p-8 md:p-10 flex flex-col justify-center">
                <span
                  className="inline-block self-start text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wider border"
                  style={{
                    background: "#eff6ff",
                    color: "#1d4ed8",
                    borderColor: "#bfdbfe",
                  }}
                >
                  {item.badge}
                </span>

                <h3 className="text-xl font-bold text-gray-900 mb-4 leading-snug">
                  {item.heading}
                </h3>

                <div className="space-y-3">
                  {item.body.map((para, i) => (
                    <p key={i} className="text-sm text-gray-600 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>

                <div className="mt-7 flex items-center gap-3">
                  <Link href="/contact-us">
                    <button
                      className="text-sm font-semibold text-white px-6 py-2.5 rounded-lg transition-all"
                      style={{ background: NAV }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = NAV_DARK)}
                      onMouseLeave={(e) => (e.currentTarget.style.background = NAV)}
                    >
                      Enquire Now →
                    </button>
                  </Link>
                  <Link href="/laser-machines">
                    <button
                      className="text-sm font-semibold px-6 py-2.5 rounded-lg border transition-all text-blue-700 hover:bg-blue-50"
                      style={{ borderColor: "#93c5fd" }}
                    >
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="cta-section relative w-full overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#1d4ed8]">
        <div className="cta-grid absolute inset-0 pointer-events-none" />
        <div className="orb-1 absolute top-[-80px] left-[-60px] w-[320px] h-[320px] rounded-full bg-blue-400 blur-[90px] pointer-events-none" />
        <div className="orb-2 absolute bottom-[-60px] right-[-40px] w-[280px] h-[280px] rounded-full bg-blue-300 blur-[80px] pointer-events-none" />
        <div className="orb-3 absolute top-[35%] left-[58%] w-[180px] h-[180px] rounded-full bg-indigo-400 blur-[60px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto py-12 sm:py-16 flex flex-col items-center text-center">
          <div className="badge-shimmer inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-300 inline-block" />
            <span className="text-blue-100 text-xs font-medium tracking-[0.14em] uppercase">
              Trusted by 1,000+ Manufacturers Across India
            </span>
          </div>

          <h2 className="cta-display text-white text-[clamp(2.2rem,4vw,3rem)] mb-4 max-w-5xl">
            Buy Smarter.&nbsp; Cut <span className="word-accent">Faster.</span>
            &nbsp; Mark Better.
          </h2>

          <p className="text-blue-100/80 text-sm sm:text-base max-w-2xl leading-relaxed mb-7">
            India's most trusted laser machine manufacturer — offering fiber laser marking machines,
            CO₂ laser cutting machines, laser engraving machines, and laser soldering systems backed
            by pan-India installation, AMC, and after-sales support.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 items-center mb-8">
            <Link href="/contact-us">
              <button className="btn-primary bg-white text-blue-800 font-semibold text-sm px-7 py-3 rounded-lg shadow-xl">
                Get a Free Quote →
              </button>
            </Link>
            <Link href="/laser-machines">
              <button className="btn-outline border border-white/30 text-white font-medium text-sm px-7 py-3 rounded-lg">
                Browse Laser Machines
              </button>
            </Link>
          </div>

          <div className="w-full max-w-7xl grid grid-cols-3 gap-0 rounded-xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm">
            {[
              { value: "1,000+", label: "Clients Across India" },
              { value: "8+", label: "Years Experience" },
              { value: "500+", label: "Laser Machines Installed" },
            ].map((s, i) => (
              <div
                key={i}
                className={`flex flex-col items-center justify-center py-4 px-3 ${
                  i < 2 ? "border-r border-white/10" : ""
                }`}
              >
                <span className="cta-display text-white text-2xl sm:text-3xl">{s.value}</span>
                <span className="text-blue-200/70 text-[10px] sm:text-[11px] mt-0.5 tracking-wide uppercase">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-gray-100/10 to-transparent pointer-events-none" />
      </section>

      {/* ── CLIENT REVIEWS SLIDER ── */}
      <section className="bg-gray-100 py-12 px-4 overflow-hidden">
        <h2 className="text-2xl md:text-3xl font-semibold text-center mb-10">
          What Our Laser Machine Clients Say
        </h2>

        <div className="relative w-full overflow-hidden">
          <div className="flex gap-6 animate-scroll">
            <div className="min-w-[300px] bg-white p-6 rounded-lg shadow-md">
              <p className="text-gray-600 text-sm mb-4">
                "Excellent laser marking machine quality! Our production efficiency increased
                significantly after switching to Indialaser's fiber laser system."
              </p>
              <h4 className="font-semibold">Rahul Sharma</h4>
              <span className="text-xs text-gray-500">Manufacturing Industry</span>
            </div>

            <div className="min-w-[300px] bg-white p-6 rounded-lg shadow-md">
              <p className="text-gray-600 text-sm mb-4">
                "Very reliable and precise laser engraving machines. The after-sales support team is
                outstanding — quick response and genuine spare parts."
              </p>
              <h4 className="font-semibold">Neha Verma</h4>
              <span className="text-xs text-gray-500">Jewellery Business</span>
            </div>

            <div className="min-w-[300px] bg-white p-6 rounded-lg shadow-md">
              <p className="text-gray-600 text-sm mb-4">
                "Highly recommended for industrial laser solutions. Their laser cutting machine ROI is
                excellent — worth every penny for sheet metal fabrication."
              </p>
              <h4 className="font-semibold">Amit Gupta</h4>
              <span className="text-xs text-gray-500">Engineering Firm</span>
            </div>

            {/* Duplicates for smooth loop */}
            <div className="min-w-[300px] bg-white p-6 rounded-lg shadow-md">
              <p className="text-gray-600 text-sm mb-4">
                "Excellent laser marking machine quality! Our production efficiency increased
                significantly after switching to Indialaser's fiber laser system."
              </p>
              <h4 className="font-semibold">Rahul Sharma</h4>
            </div>

            <div className="min-w-[300px] bg-white p-6 rounded-lg shadow-md">
              <p className="text-gray-600 text-sm mb-4">
                "Very reliable and precise laser engraving machines. The after-sales support team is
                outstanding — quick response and genuine spare parts."
              </p>
              <h4 className="font-semibold">Neha Verma</h4>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="bg-gray-400 px-10 py-14">
        <div className="text-center">
          <h2 className="text-3xl font-semibold text-black tracking-wide pb-10">
            HOW TO BUY A LASER MACHINE FROM INDIALASER
          </h2>
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Enquire",
                body: "Reach out via our enquiry form or call us. Describe your laser marking, cutting, or engraving application and production volume requirements.",
              },
              {
                step: "02",
                title: "Consult",
                body: "Our laser machine engineers assess your requirements and recommend the most suitable fiber laser or CO₂ laser system for your industry.",
              },
              {
                step: "03",
                title: "Configure",
                body: "We customise laser machine specifications — power, field size, software settings, rotary attachments, and accessories — to match your exact workflow.",
              },
              {
                step: "04",
                title: "Install & Train",
                body: "On-site laser machine delivery, full installation, commissioning, and hands-on operator training are included with every purchase across India.",
              },
            ].map((s, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl hover:-translate-y-2 hover:bg-blue-50 transition duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-blue-500 text-white font-bold text-lg flex items-center justify-center mx-auto mb-4">
                  {s.step}
                </div>
                <h3 className="text-base font-semibold mb-2">{s.title}</h3>
                <p className="text-gray-700 text-[14px] leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="bg-gray-100 py-10">
        <div className="bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#1d4ed8] py-4 text-center">
          <h2 className="text-3xl font-semibold text-white tracking-wide">
            WHY CHOOSE INDIALASER FOR LASER MACHINES
          </h2>
        </div>
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              {
                title: "8+ Years as Laser Machine Manufacturer",
                body: "Over 8 years of delivering precision fiber laser and CO₂ laser solutions to industries across India — automotive, electronics, jewellery, pharma, and heavy engineering.",
              },
              {
                title: "Custom Laser Machine Configurations",
                body: "Every laser machine can be tailored to your production requirements — power output, field size, conveyor integration, rotary attachments, and software API access.",
              },
              {
                title: "Fast Delivery & On-Site Setup",
                body: "Quick turnaround from order to laser machine installation — with on-site commissioning and operator training included for every purchase across India.",
              },
              {
                title: "Pan-India Laser Machine Support",
                body: "Dedicated service engineers available across 28+ cities in India for prompt technical assistance, AMC servicing, and genuine spare parts supply.",
              },
              {
                title: "Sub-Micron Laser Precision",
                body: "Sub-micron accuracy on every laser marking, cutting, and engraving machine — ensuring your output consistently meets the strictest industrial quality standards.",
              },
              {
                title: "High ROI on Laser Machines",
                body: "Reduce waste, lower rework costs, and improve cycle times — most clients recover their laser machine investment within 12 months of installation.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-2 hover:bg-blue-50 transition duration-300"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-base font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-700 text-[14px] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-14 px-6">
        <div className="text-center mb-10">
          <h2 className="font-semibold text-[#003B7E] text-2xl tracking-wide">
            FREQUENTLY ASKED QUESTIONS — LASER MACHINES
          </h2>
        </div>
        <div className="max-w-3xl mx-auto">
          {faqItems.map((f, i) => (
            <FAQItem
              key={i}
              q={f.q}
              a={f.a}
              isOpen={openFaq === i}
              onToggle={() => setOpenFaq((prev) => (prev === i ? null : i))}
            />
          ))}
        </div>
      </section>

      {showPopup && <EnquiryPopup onClose={() => setShowPopup(false)} />}
    </main>
  );
}