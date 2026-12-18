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
    heading: "XRF Gold Testing Machine",
    detailsHref: "/other-products/gold-testing-equiments/xrf-machine",
    body: [
      "XRF Gold Testing Machines are advanced analytical instruments designed for accurate, non-destructive gold purity analysis and precious metal composition testing in modern jewellery, trading, and refinery industries. These machines use X-Ray Fluorescence (XRF) technology to deliver fast and precise measurement of gold karat value and alloying element content without damaging the sample.",
      "XRF gold testing technology provides excellent accuracy, reliable results, and consistent performance, making it ideal for hallmarking centres, jewellery manufacturers, gold traders, pawn shops, and quality control laboratories — eliminating the need for acid testing, fire assay, or destructive methods.",
      "Suitable for testing gold jewellery, gold bars, coins, dental gold, electronic scrap, plated items, and precious metal alloys with full traceability and compliance with BIS and international purity standards.",
    ],
    img: {
      src: "/laser-machines/xrf-gold file.png",
      alt: "XRF gold testing machine for jewellery and precious metal purity analysis",
    },
    imageFirst: true,
  },
  {
    id: "cutting",
    badge: "Laser cutting & soldering",
    heading: "Fiber Laser Cutting & Soldering Systems",
    detailsHref: "/laser-machines/laser-soldering-machine",
    body: [
      "Our laser soldering machines use a precision fiber laser beam for contactless soldering of PCBs, SMD components, and micro-electronic assemblies. Laser soldering eliminates mechanical stress and thermal damage, making it the preferred soldering solution for sensitive electronics manufacturing where traditional soldering methods fall short.",
      "Indialaser's laser cutting and soldering systems process a wide range of materials including steel, aluminium, stainless steel, polymers, and rubber components. Each system supports 2D barcode integration, serial number tracking, and seamless connectivity with your existing production line — delivering consistent, audit-ready results.",
    ],
    img: {
      src: "/laser-machines/laser soldering(2).png",
      alt: "Fiber laser cutting and soldering machine for industrial production in India",
    },
    imageFirst: false,
  },
  {
    id: "cupellation",
    badge: "fire assay & gold refining",
    heading: "Cupellation Furnace Machine",
    detailsHref: "/other-products/gold-testing-equiments/cupellation-furnace",
    body: [
      "Our Cupellation Furnace Machine is a high-temperature muffle furnace engineered specifically for the fire assay cupellation process — separating gold and silver from lead buttons with ±2°C PID temperature accuracy up to 1100°C.",
      "Built with high-alumina refractory lining, Silicon Carbide (SiC) heating elements, and an oxidizing air circulation port, it accommodates up to 18 cupels per batch for consistent, high-purity prill recovery across BIS hallmarking centres, refineries, and mining assay laboratories.",
    ],
    img: {
      src: "/other-products/CUPELLATION FURNACE.png",
      alt: "Cupellation Furnace Machine for BIS hallmarking and fire assay gold testing",
    },
    imageFirst: true,
  },
];

const machineCatalogue = [
  {
    name: "Fiber Laser Marking Machine",
    category: "Laser Machines",
    tag: "20W – 100W Fiber",
    image: "/laser-machines/fiber-laser(2).png",
    href: "/laser-machines/laser-marking-machine/fiber-laser-marking-machine",
    desc: "High-speed permanent metal marking, deep engraving, QR codes, and serial numbers for automotive, tools, and jewellery.",
  },
  {
    name: "CO₂ Laser Marking Machine",
    category: "Laser Machines",
    tag: "Non-Metal & Packaging",
    image: "/laser-machines/co2 laser machine(1).png",
    href: "/laser-machines/laser-marking-machine/co2-laser-marking-machine",
    desc: "Clean, high-contrast marking and batch coding on wood, acrylic, leather, glass, paperboard, and pharma packaging.",
  },
  {
    name: "UV Laser Marking Machine",
    category: "Laser Machines",
    tag: "355nm Cold Laser",
    image: "/laser-machines/uv-laser.png",
    href: "/laser-machines/laser-marking-machine/uv-laser-marking-machine",
    desc: "Ultra-fine cold laser marking with zero thermal burn on delicate plastics, PCBs, glass, and medical devices.",
  },
  {
    name: "Laser Cutting Machine",
    category: "Laser Machines",
    tag: "Sheet Metal Precision",
    image: "/laser-machines/laser-cutting.png",
    href: "/laser-machines/laser-cutting-machine",
    desc: "High-accuracy fiber laser cutting for stainless steel, mild steel, brass, and aluminium sheets with burr-free edges.",
  },
  {
    name: "Laser Welding Machine",
    category: "Laser Machines",
    tag: "Low Heat Distortion",
    image: "/laser-machines/laser welding.jpeg",
    href: "/laser-machines/laser-welding-machine",
    desc: "Strong, clean precision metal joining with minimal heat-affected zone for fabrication, jewellery, and EV assemblies.",
  },
  {
    name: "Laser Soldering Machine",
    category: "Laser Machines",
    tag: "PCB & Micro-Joints",
    image: "/laser-machines/laser soldering(2).png",
    href: "/laser-machines/laser-soldering-machine",
    desc: "Contactless localized fiber laser soldering for sensitive electronic boards, connectors, and SMD components.",
  },
  {
    name: "XRF Gold Testing Machine",
    category: "Gold Testing & Furnaces",
    tag: "99.99% Accuracy",
    image: "/laser-machines/xrf-gold file.png",
    href: "/other-products/gold-testing-equiments/xrf-machine",
    desc: "Non-destructive karat purity and multi-element precious metal testing in seconds for showrooms and hallmarking centres.",
  },
  {
    name: "Cupellation Furnace",
    category: "Gold Testing & Furnaces",
    tag: "Up to 1100°C PID",
    image: "/other-products/CUPELLATION FURNACE.png",
    href: "/other-products/gold-testing-equiments/cupellation-furnace",
    desc: "Heavy-duty 18-cupel oxidizing furnace built for accurate fire assay gold and silver prill recovery.",
  },
  {
    name: "Fire Assay Furnace",
    category: "Gold Testing & Furnaces",
    tag: "Refinery & Assay Lab",
    image: "/laser-machines/assay-furnace.png",
    href: "/other-products/gold-testing-equiments/fire-assay-furnace",
    desc: "High-capacity smelting and fusion furnace designed for reliable gold ore and bullion assay laboratories.",
  },
];

const industrySectors = [
  {
    title: "Jewellery & Hallmarking",
    desc: "Non-destructive XRF purity testing, hallmark laser engraving, and precision gold soldering & welding.",
    machines: "XRF Analyzer • Fiber Laser • Cupellation Furnace",
    href: "/other-products/gold-testing-equiments",
    icon: "gem",
  },
  {
    title: "Automotive & EV Parts",
    desc: "Permanent VIN, QR, DataMatrix traceability marking on engine blocks, gears, and EV battery packs.",
    machines: "Fiber Laser Marking • Laser Welding",
    href: "/laser-machines/laser-marking-machine/fiber-laser-marking-machine",
    icon: "cog",
  },
  {
    title: "Electronics & PCB",
    desc: "Contactless laser soldering and 355nm UV cold marking on delicate microchips, PCBs, and connectors.",
    machines: "UV Laser • Laser Soldering System",
    href: "/laser-machines/laser-soldering-machine",
    icon: "chip",
  },
  {
    title: "Sheet Metal Fabrication",
    desc: "High-speed CNC fiber laser cutting and structural welding for SS, MS, brass, copper, and aluminium.",
    machines: "Laser Cutting • Fiber Laser Welding",
    href: "/laser-machines/laser-cutting-machine",
    icon: "layers",
  },
  {
    title: "Pharma & Packaging",
    desc: "Smudge-proof high-speed batch numbers, expiry dates, and barcodes on blisters, HDPE, glass, and cartons.",
    machines: "CO₂ Laser • UV Laser Marking",
    href: "/laser-machines/laser-marking-machine/co2-laser-marking-machine",
    icon: "shield",
  },
  {
    title: "Refineries & Assay Labs",
    desc: "End-to-end fire assay workflow from fusion smelting and cupellation to multi-element XRF verification.",
    machines: "Fire Assay • Cupellation • Muffle Furnace",
    href: "/other-products/gold-testing-equiments/cupellation-furnace",
    icon: "flame",
  },
];

const faqItems = [
  {
    q: "What materials can your laser marking machines mark?",
    a: "Our fiber laser, UV laser, and CO₂ laser marking machines permanently mark steel, aluminium, stainless steel, titanium, gold, silver, polymers, glass, wood, leather, and coated metals — with high-contrast, durable results.",
  },
  {
    q: "How accurate is your XRF Gold Testing Machine?",
    a: "Our XRF Gold Testing Machines deliver rapid, non-destructive karat purity and multi-element alloy analysis within seconds without damaging finished jewellery, bars, or coins — ideal for showrooms, refineries, and hallmarking centres.",
  },
  {
    q: "What is a Cupellation Furnace used for?",
    a: "A Cupellation Furnace operates at 850°C–1100°C with an oxidizing atmosphere to separate pure gold and silver from lead buttons in magnesia cupels, ensuring accurate BIS-compliant fire assay recovery.",
  },
  {
    q: "Do you provide machine installation and operator training?",
    a: "Yes — every laser machine and gold testing system includes on-site installation, full commissioning, and hands-on operator training so your team is productive from day one, anywhere in India.",
  },
  {
    q: "Can laser machines be customised for my production line?",
    a: "Absolutely. We offer custom laser machine configurations including field size, wattage, conveyor integration, rotary attachments, fume extractors, and software API access tailored to your workflow.",
  },
  {
    q: "Do you offer after-sales support across India?",
    a: "Yes. We have a pan-India network of trained service engineers across 28+ cities providing prompt on-site support, preventive maintenance under AMC, and genuine spare parts supply.",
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


function SectorIcon({ name }) {
  switch (name) {
    case "gem":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="6 3 18 3 22 9 12 21 2 9 6 3" />
          <line x1="2" y1="9" x2="22" y2="9" />
          <polyline points="12 21 8.5 9 12 3 15.5 9 12 21" />
        </svg>
      );
    case "cog":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3.5" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
    case "chip":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9" y="9" width="6" height="6" rx="1" />
          <line x1="9" y1="2" x2="9" y2="6" />
          <line x1="15" y1="2" x2="15" y2="6" />
          <line x1="9" y1="18" x2="9" y2="22" />
          <line x1="15" y1="18" x2="15" y2="22" />
          <line x1="2" y1="9" x2="6" y2="9" />
          <line x1="2" y1="15" x2="6" y2="15" />
          <line x1="18" y1="9" x2="22" y2="9" />
          <line x1="18" y1="15" x2="22" y2="15" />
        </svg>
      );
    case "layers":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 12 12 17 22 12" />
          <polyline points="2 17 12 22 22 17" />
        </svg>
      );
    case "shield":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.5l7.5 3.2v5.8c0 4.9-3.2 9.1-7.5 10.5-4.3-1.4-7.5-5.6-7.5-10.5V5.7L12 2.5z" />
          <path d="M9 12.2l2.1 2.1 4-4.2" />
        </svg>
      );
    case "flame":
    default:
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2c.5 4.2-3 6.2-3 10a5 5 0 0 0 10 0c0-3.3-2.3-5.8-3.8-7.4-.3 1.8-1.4 2.8-2.2 3.1C13 5.5 12.7 3.6 12 2z" />
        </svg>
      );
  }
}

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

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
      <section className="bg-white py-14 sm:py-16 px-6 md:px-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="inline-block text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
              Who We Are
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 mb-5 leading-tight">
              India&apos;s Leading Laser Machine <br />
              Manufacturer &amp; Supplier
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Indialaser specializes in advanced laser machines including fiber laser marking machines,
              CO₂ laser cutting machines, UV laser systems, laser welding &amp; soldering systems, and
              precision gold testing equipment like XRF analyzers and cupellation furnaces.
            </p>
            <p className="text-gray-600 leading-relaxed mb-7">
              Trusted by 1,000+ clients across 28+ cities, we provide reliable industrial machines
              designed to enhance productivity and accuracy — backed by end-to-end after-sales support
              including installation, AMC, and genuine spare parts supply.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7">
              {[
                { num: "1,000+", label: "Clients" },
                { num: "28+", label: "Cities Served" },
                { num: "8+ Yrs", label: "Experience" },
                { num: "500+", label: "Installations" },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-blue-100 bg-gradient-to-b from-blue-50/70 to-white px-3 py-3 text-center"
                >
                  <div className="text-lg font-extrabold text-[#003B7E]">{stat.num}</div>
                  <div className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-5 flex-wrap">
              <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">
                  ✓
                </span>
                Pan-India Laser Machine Support
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">
                  ✓
                </span>
                Custom Industrial Configurations
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-100 to-sky-50 rounded-3xl rotate-3" />
            <div className="relative bg-white rounded-2xl shadow-xl border border-gray-100 p-10 sm:p-12 flex flex-col items-center justify-center gap-4">
              <Image
                src="/images/logoo.png"
                alt="Indialaser - laser machine manufacturer and supplier India"
                width={210}
                height={210}
                className="object-contain"
              />
              <span className="text-xs font-semibold tracking-widest uppercase text-[#003B7E]/80">
                Precision • Reliability • Support
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCT CATEGORIES ── */}
      <section className="bg-gray-50 px-4 sm:px-6 py-14">
        <div className="text-center mb-12">
          <span className="text-blue-600 text-xs font-bold tracking-widest uppercase">
            Flagship Solutions
          </span>
          <h2 className="text-3xl font-bold text-gray-900 mt-2 tracking-wide uppercase">
            Featured Products
          </h2>
          <div className="mt-3 mx-auto w-14 h-1 bg-blue-600 rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto space-y-10">
          {productCategories.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col ${
                item.imageFirst ? "md:flex-row" : "md:flex-row-reverse"
              } bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:shadow-lg transition-shadow`}
            >
              {/* Image panel */}
              <div className="md:w-[42%] bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-10 min-h-[290px]">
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

                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 leading-snug">
                  {item.heading}
                </h3>

                <div className="space-y-3">
                  {item.body.map((para, i) => (
                    <p key={i} className="text-sm text-gray-600 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowPopup(true)}
                    className="text-sm font-semibold text-white px-6 py-2.5 rounded-lg transition-all"
                    style={{ background: NAV }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = NAV_DARK)}
                    onMouseLeave={(e) => (e.currentTarget.style.background = NAV)}
                  >
                    Enquire Now →
                  </button>
                  <Link
                    href={item.detailsHref}
                    className="text-sm font-semibold px-6 py-2.5 rounded-lg border transition-all text-blue-700 hover:bg-blue-50"
                    style={{ borderColor: "#93c5fd" }}
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── COMPLETE MACHINE PORTFOLIO (INTERACTIVE FILTER GRID) ── */}
      <section className="bg-white py-16 px-4 sm:px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <span className="text-blue-600 text-xs font-bold tracking-widest uppercase">
                Complete Range
              </span>
              <h2 className="text-3xl font-extrabold text-gray-900 mt-1.5">
                Explore Our Industrial Machines
              </h2>
              <p className="text-sm text-gray-600 mt-2 max-w-2xl">
                Browse our full lineup of fiber, CO₂, and UV laser machines alongside precision gold
                testing analyzers and high-temperature assay furnaces.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-2 bg-slate-100 p-1.5 rounded-xl self-start">
              {["All", "Laser Machines", "Gold Testing & Furnaces"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCategory(tab)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                    activeCategory === tab
                      ? "bg-[#003B7E] text-white shadow-sm"
                      : "text-gray-600 hover:text-gray-900 hover:bg-white/70"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {machineCatalogue
              .filter((m) => activeCategory === "All" || m.category === activeCategory)
              .map((machine) => (
                <div
                  key={machine.name}
                  className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-56 bg-gradient-to-br from-slate-50 to-blue-50/70 flex items-center justify-center p-6 border-b border-gray-100 overflow-hidden">
                    <span className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/90 text-[#003B7E] border border-blue-100 shadow-xs">
                      {machine.tag}
                    </span>
                    <img
                      src={machine.image}
                      alt={machine.name}
                      className="max-h-44 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                        {machine.category}
                      </span>
                      <h3 className="text-lg font-bold text-gray-900 mt-1 mb-2">
                        {machine.name}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {machine.desc}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                      <Link
                        href={machine.href}
                        className="text-sm font-semibold text-[#003B7E] hover:text-blue-600 inline-flex items-center gap-1 transition-colors"
                      >
                        View Specs <span aria-hidden="true">→</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => setShowPopup(true)}
                        className="text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-[#003B7E] hover:text-white transition-colors"
                      >
                        Get Quote
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES WE SERVE ── */}
      <section className="relative bg-gradient-to-br from-[#04122b] via-[#092047] to-[#0c2d63] py-16 px-4 sm:px-6 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(56,189,248,0.35) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sky-300 text-xs font-bold tracking-[0.16em] uppercase border border-sky-400/35 bg-sky-500/10 px-3.5 py-1 rounded-full">
              Built For Every Sector
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
              Industries We Serve Across India
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl mx-auto">
              Purpose-built laser systems and precious metal testing equipment engineered for
              high-throughput industrial environments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industrySectors.map((sector) => (
              <Link
                key={sector.title}
                href={sector.href}
                className="group rounded-2xl border border-sky-400/20 bg-white/[0.05] hover:bg-white/[0.09] hover:border-sky-300/50 p-6 backdrop-blur-sm transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl border border-sky-400/40 bg-[#051b40] text-sky-300 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <SectorIcon name={sector.icon} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-sky-300 transition-colors">
                    {sector.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-4">
                    {sector.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs text-sky-300 font-medium">
                  <span>{sector.machines}</span>
                  <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
                </div>
              </Link>
            ))}
          </div>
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
      <section className="bg-gray-50 py-14 px-4 overflow-hidden border-t border-gray-100">
        <div className="text-center mb-10">
          <span className="text-blue-600 text-xs font-bold tracking-widest uppercase">
            Client Testimonials
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1.5">
            What Our Clients Say
          </h2>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="flex gap-6 animate-scroll">
            {[
              {
                quote:
                  "Excellent laser marking machine quality! Our production efficiency increased significantly after switching to Indialaser's fiber laser system.",
                name: "Rahul Sharma",
                role: "Manufacturing Industry",
              },
              {
                quote:
                  "Very reliable and precise laser engraving machines & XRF testing support. The after-sales team is outstanding — quick response and genuine parts.",
                name: "Neha Verma",
                role: "Jewellery Business",
              },
              {
                quote:
                  "Highly recommended for industrial laser solutions. Their laser cutting machine ROI is excellent — worth every penny for sheet metal fabrication.",
                name: "Amit Gupta",
                role: "Engineering Firm",
              },
              {
                quote:
                  "Excellent laser marking machine quality! Our production efficiency increased significantly after switching to Indialaser's fiber laser system.",
                name: "Rahul Sharma",
                role: "Manufacturing Industry",
              },
              {
                quote:
                  "Very reliable and precise laser engraving machines & XRF testing support. The after-sales team is outstanding — quick response and genuine parts.",
                name: "Neha Verma",
                role: "Jewellery Business",
              },
              {
                quote:
                  "Highly recommended for industrial laser solutions. Their laser cutting machine ROI is excellent — worth every penny for sheet metal fabrication.",
                name: "Amit Gupta",
                role: "Engineering Firm",
              },
            ].map((review, i) => (
              <div
                key={i}
                className="min-w-[310px] max-w-[340px] bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between"
              >
                <div>
                  <div className="text-amber-400 text-sm mb-2 tracking-wider" aria-label="5 out of 5 stars">
                    ★★★★★
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{review.name}</h4>
                  <span className="text-xs text-gray-500">{review.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="bg-gradient-to-b from-slate-100 to-white px-6 sm:px-10 py-16 border-t border-gray-200/70">
        <div className="text-center mb-12">
          <span className="text-blue-600 text-xs font-bold tracking-widest uppercase">
            Simple 4-Step Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-wide mt-1.5">
            HOW TO BUY A MACHINE FROM INDIALASER
          </h2>
        </div>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Enquire",
                body: "Reach out via our enquiry form or call us. Describe your laser marking, cutting, XRF, or furnace application and production volume.",
              },
              {
                step: "02",
                title: "Consult",
                body: "Our engineers assess your material and accuracy requirements and recommend the ideal fiber laser, CO₂, or gold testing system.",
              },
              {
                step: "03",
                title: "Configure",
                body: "We customise machine specifications — wattage, field size, software settings, rotary attachments, and accessories — to fit your workflow.",
              },
              {
                step: "04",
                title: "Install & Train",
                body: "On-site delivery, full installation, commissioning, and hands-on operator training are included with every purchase across India.",
              },
            ].map((s, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-xl hover:-translate-y-1.5 hover:border-blue-200 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#003B7E] to-blue-600 text-white font-bold text-lg flex items-center justify-center mx-auto mb-4 shadow-md">
                  {s.step}
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 text-[14px] leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="bg-gray-50 pb-14">
        <div className="bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#1d4ed8] py-7 px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-wide">
            WHY CHOOSE INDIALASER
          </h2>
          <p className="text-blue-100/80 text-sm mt-1">
            Engineered for precision, backed by pan-India engineering support
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              {
                icon: "cog",
                title: "8+ Years Industrial Expertise",
                body: "Over 8 years of delivering precision fiber laser, CO₂ laser, and gold testing solutions to automotive, electronics, jewellery, pharma, and refineries.",
              },
              {
                icon: "layers",
                title: "Custom Machine Configurations",
                body: "Every system can be tailored to your requirements — power output, scan field size, conveyor integration, rotary attachments, and software API access.",
              },
              {
                icon: "flame",
                title: "Fast Delivery & On-Site Setup",
                body: "Quick turnaround from order to machine installation — with on-site commissioning and operator training included for every purchase across India.",
              },
              {
                icon: "shield",
                title: "Pan-India Service Support",
                body: "Dedicated service engineers available across 28+ cities in India for prompt technical assistance, AMC servicing, and genuine spare parts supply.",
              },
              {
                icon: "chip",
                title: "Sub-Micron & Lab Precision",
                body: "Sub-micron accuracy on every laser marking, cutting, and engraving system alongside BIS-grade XRF and fire assay reliability.",
              },
              {
                icon: "gem",
                title: "High ROI & Long Lifespan",
                body: "Reduce waste, lower rework costs, and improve cycle times — most clients recover their machine investment within 12 months of installation.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1.5 hover:border-blue-200 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#003B7E] border border-blue-100 flex items-center justify-center mb-4">
                  <SectorIcon name={item.icon} />
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-[14px] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-white py-16 px-6 border-t border-gray-100">
        <div className="text-center mb-10">
          <span className="text-blue-600 text-xs font-bold tracking-widest uppercase">
            Got Questions?
          </span>
          <h2 className="font-bold text-[#003B7E] text-2xl sm:text-3xl tracking-wide mt-1.5">
            FREQUENTLY ASKED QUESTIONS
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