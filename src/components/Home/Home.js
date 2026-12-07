import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

import {
  FaLaptopCode,
  FaGraduationCap,
  FaRobot,
  FaChartBar,
  FaFlask,
  FaArrowRight,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

import banner from "../../images/banner.webp";
import header from "../../images/header.webp";
import { ConsultCta } from "../shared/PageParts";
import { SITE } from "../../seo/site";

const BANNER = { image: banner, width: 867, height: 676 };
const HEADER = { image: header, width: 645, height: 387 };

const SLIDE_DURATION = 5000;

function Home() {
  const shouldReduceMotion = useReducedMotion();

  const slides = [
    {
      ...BANNER,
      icon: <FaLaptopCode />,
      category: "Software Development",
      title: "Build. Automate. Scale.",
      description: "We design and develop modern, secure, and scalable software solutions that turn complex business processes into simple digital experiences.",
      cta: "Explore Software Solutions",
      href: "/services/software-development",
    },

    {
      ...HEADER,
      icon: <FaGraduationCap />,
      category: "Software Development Training",
      title: "Learn. Build. Innovate.",
      description: "Practical software development training designed to equip students, professionals, and teams with real world skills for today’s technology landscape.",
      cta: "Explore Training",
      href: "/training",
    },

    {
      ...BANNER,
      icon: <FaFlask />,
      category: "Research & Innovation",
      title: "Turning Ideas Into Solutions.",
      description: "We combine technology research, experimentation, and innovation to develop practical solutions for real world challenges.",
      cta: "Discover Our Research",
      href: "/research",
    },

    {
      ...HEADER,
      icon: <FaRobot />,
      category: "Artificial Intelligence",
      title: "Intelligence That Drives Progress.",
      description: "Harness AI to automate processes, improve decision making, uncover insights, and create smarter digital solutions.",
      cta: "Explore AI Solutions",
      href: "/research",
    },

    {
      ...BANNER,
      icon: <FaChartBar />,
      category: "Data Analytics",
      title: "Turn Data Into Decisions.",
      description: "Transform complex data into meaningful insights through analytics, dashboards, visualization, and intelligent reporting.",
      cta: "Explore Data Analytics",
      href: "/services/business-intelligence",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  // With motion enabled, the active dot's progress animation drives the
  // autoplay (so pausing on hover/focus freezes both in sync). With reduced
  // motion, fall back to a plain timer.
  useEffect(() => {
    if (!shouldReduceMotion || isPaused) return undefined;

    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, SLIDE_DURATION);

    return () => clearInterval(interval);
  }, [slides.length, isPaused, shouldReduceMotion]);

  const slide = slides[currentSlide];

  return (
    <>
      <section
        className="hero-section"
        id="home"
        aria-label="Introduction"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        <div className="hero-overlay"></div>

        {/* Decorative Glow */}
        <div className="glow glow-1"></div>
        <div className="glow glow-2"></div>

        <div className="hero-container">
          <div className="hero-card">
            {/* LEFT CONTENT — static so the H1 and copy are in the prerendered HTML */}
            <div className="hero-content">
              <div className="hero-badge">
                <span className="badge-icon"><FaMapMarkerAlt /></span>
                <span>Nairobi, Kenya · Serving East Africa</span>
              </div>

              <h1 className="hero-title">
                Leading IT Consultancy &amp; Software Development Company in Kenya
              </h1>

              <p className="hero-description">
                We deliver innovative IT consulting, custom software development, enterprise applications,
                ERP solutions, cloud technologies, and digital transformation services that help businesses
                improve efficiency, streamline operations, and accelerate growth.
              </p>

              <div className="hero-buttons">
                <ConsultCta className="ix-btn ix-btn--primary hero-btn" cta="home-hero">
                  Request IT Consultation
                  <FaArrowRight aria-hidden="true" />
                </ConsultCta>

                <a href="/services" className="ix-btn ix-btn--ghost hero-btn">
                  Explore Our Solutions
                </a>
              </div>

              <a className="hero-phone" href={`tel:${SITE.phone}`}>
                <FaPhoneAlt aria-hidden="true" /> Call {SITE.phoneDisplay}
              </a>
            </div>

            {/* RIGHT: rotating showcase of what we do */}
            <div className="hero-image-wrapper">
              <AnimatePresence mode="wait" initial={false}>
                <motion.a
                  key={currentSlide}
                  href={slide.href}
                  className="hero-image-frame"
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -12 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  aria-live={isPaused ? "polite" : "off"}
                >
                  <img
                    src={slide.image}
                    alt={`${slide.category} — IKONEX Systems`}
                    className="hero-image"
                    width={slide.width}
                    height={slide.height}
                    fetchpriority={currentSlide === 0 ? "high" : undefined}
                  />
                  <span className="hero-slide-caption">
                    <span className="badge-icon">{slide.icon}</span>
                    <span>
                      <strong>{slide.category}</strong>
                      <span>{slide.title}</span>
                    </span>
                    <FaArrowRight aria-hidden="true" />
                  </span>
                </motion.a>
              </AnimatePresence>

              {/* Dots */}
              <div className="slider-dots" role="group" aria-label="Choose highlight">
                {slides.map((s, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`dot ${currentSlide === index ? "active-dot" : ""} ${
                      isPaused ? "is-paused" : ""
                    }`}
                    aria-label={`Highlight ${index + 1}: ${s.category}`}
                    aria-current={currentSlide === index ? "true" : undefined}
                    onClick={() => setCurrentSlide(index)}
                    onAnimationEnd={
                      !shouldReduceMotion && currentSlide === index
                        ? nextSlide
                        : undefined
                    }
                    style={{ "--slide-duration": `${SLIDE_DURATION}ms` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <style dangerouslySetInnerHTML={{ __html: `
          .hero-section {
            position: relative;
            min-height: 88vh;
            display: flex;
            align-items: center;
            overflow: hidden;
            isolation: isolate;
            background: var(--bg);
            padding: 128px 24px 72px;
          }

          .hero-overlay {
            position: absolute;
            inset: 0;
            z-index: -1;
            background:
              linear-gradient(180deg, var(--bg-alt), var(--bg) 70%);
          }

          .hero-container {
            position: relative;
            z-index: 2;
            width: 100%;
            max-width: 1280px;
            margin: 0 auto;
          }

          .hero-card {
            display: grid;
            grid-template-columns: 1.05fr 1fr;
            align-items: center;
            gap: clamp(28px, 4vw, 56px);
            background: var(--surface);
            border: 1px solid var(--border);
            -webkit-backdrop-filter: blur(14px);
            backdrop-filter: blur(14px);
            border-radius: var(--radius-xl);
            padding: clamp(28px, 4vw, 52px);
            overflow: hidden;
            box-shadow: var(--shadow-lg);
          }

          .hero-badge {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            max-width: 100%;
            padding: 6px 16px 6px 6px;
            border-radius: 999px;
            background: var(--surface-solid);
            border: 1px solid var(--border);
            margin-bottom: 22px;
            color: var(--text);
            font-size: .8rem;
            font-weight: 700;
            letter-spacing: .04em;
          }

          .badge-icon {
            width: 30px;
            height: 30px;
            flex-shrink: 0;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            background: var(--gradient-brand);
            color: var(--on-brand);
            font-size: .85rem;
          }

          .hero-title {
            color: var(--heading);
            font-size: clamp(2rem, 4vw, 3.3rem);
            font-weight: 800;
            line-height: 1.06;
            letter-spacing: -0.04em;
            margin-bottom: 20px;
          }

          .hero-description {
            color: var(--text-muted);
            font-size: clamp(1rem, 1.3vw, 1.1rem);
            line-height: 1.85;
            margin-bottom: 32px;
            max-width: 560px;
          }

          .hero-buttons {
            display: flex;
            align-items: center;
            gap: 12px;
            flex-wrap: wrap;
          }

          .hero-btn {
            min-height: 52px;
            padding: 14px 26px;
          }

          .hero-btn:hover .hero-btn__lead {
            transform: rotate(-12deg);
          }

          .hero-image-wrapper {
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .hero-phone {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            margin-top: 22px;
            color: var(--text-muted);
            font-weight: 600;
            text-decoration: none;
          }

          .hero-phone:hover { color: var(--brand-text); }

          .hero-image-wrapper {
            flex-direction: column;
          }

          .hero-slide-caption {
            display: flex;
            align-items: center;
            gap: 12px;
            margin: 10px 6px 4px;
            color: var(--text-muted);
            font-size: .9rem;
            text-align: left;
          }

          .hero-slide-caption > span:nth-child(2) { display: grid; flex: 1; }
          .hero-slide-caption strong { color: var(--heading); }
          .hero-image-frame { display: block; text-decoration: none; }

          .hero-image-frame {
            position: relative;
            width: 100%;
            max-width: 600px;
            border-radius: 26px;
            padding: 8px;
            background: var(--bg-alt);
            border: 1px solid var(--border);
          }

          .hero-image {
            display: block;
            width: 100%;
            height: auto;
            aspect-ratio: 4 / 3;
            object-fit: contain;
            border-radius: 20px;
            box-shadow: var(--shadow-lg);
          }

          .slider-dots {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-top: 40px;
          }

          .dot {
            position: relative;
            width: 10px;
            height: 10px;
            padding: 0;
            border-radius: 999px;
            border: none;
            overflow: hidden;
            background: var(--border-strong);
            cursor: pointer;
            transition: width .4s var(--ease), background-color .3s var(--ease);
          }

          .dot:hover {
            background: var(--brand-border);
          }

          .active-dot {
            width: 42px;
            background: var(--brand-soft-2);
          }

          .active-dot::after {
            content: "";
            position: absolute;
            inset: 0;
            border-radius: inherit;
            background: var(--gradient-brand);
            transform-origin: left;
            animation: dot-progress var(--slide-duration, 5s) linear forwards;
          }

          .active-dot.is-paused::after {
            animation-play-state: paused;
          }

          @keyframes dot-progress {
            from { transform: scaleX(0); }
            to { transform: scaleX(1); }
          }

          .slide-count {
            margin-left: 10px;
            font-size: .85rem;
            font-weight: 700;
            color: var(--heading);
            font-variant-numeric: tabular-nums;
          }

          .slide-count span {
            color: var(--text-subtle);
            font-weight: 600;
          }

          .glow {
            position: absolute;
            z-index: -1;
            border-radius: 50%;
            filter: blur(120px);
            opacity: var(--glow-opacity);
            pointer-events: none;
          }

          .glow-1 {
            width: 380px;
            height: 380px;
            background: var(--brand);
            top: 10%;
            left: -120px;
          }

          .glow-2 {
            width: 420px;
            height: 420px;
            background: var(--brand-2);
            bottom: -140px;
            right: -120px;
          }

          @media (max-width: 991px) {
            .hero-card {
              grid-template-columns: 1fr;
              text-align: center;
            }

            .hero-description {
              margin-left: auto;
              margin-right: auto;
            }

            .hero-buttons,
            .slider-dots {
              justify-content: center;
            }

            .hero-image-wrapper {
              margin-top: 4px;
            }
          }

          @media (max-width: 768px) {
            .hero-section {
              min-height: auto;
              padding: 108px 14px 48px;
            }

            .hero-card {
              border-radius: 24px;
            }

            .hero-badge {
              font-size: .74rem;
            }

            .hero-image-frame {
              border-radius: 20px;
              padding: 6px;
            }

            .hero-image {
              border-radius: 16px;
            }
          }

          @media (max-width: 420px) {
            .hero-buttons .ix-btn {
              width: 100%;
            }
          }
        ` }} />
      </section>

    </>
  );
}

export default Home;
