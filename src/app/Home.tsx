"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { Button } from "antd";
import { ApiSlide } from "./service";
import styles from "./Home.module.css";

interface HomeProps {
  initialSlides?: ApiSlide[];
}

const FALLBACK_SLIDES: ApiSlide[] = [
  {
    id: 1,
    title: "Virtual Realms of Tomorrow",
    created_at: "2025",
    prompt: "Virtual Realms",
    short_description: "Explore the immersive world of 3D virtual workspace designs that enhance remote team alignment.",
    content: "Virtual reality is reshaping the landscape of modern businesses. Remote workers can now convene in virtual boardrooms, interact with digital whiteboards, and engage in simulated brainstorming sessions.",
    image_url: "/assets/Images/photo-1534236161823-3897f68b00b8.avif",
  },
];

export default function Home({ initialSlides = [] }: HomeProps) {
  const slides = Array.isArray(initialSlides) && initialSlides.length > 0 ? initialSlides : FALLBACK_SLIDES;
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverPosition, setHoverPosition] = useState({ x: 0, y: 0 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [showDetailedPage, setShowDetailedPage] = useState(false);
  const [mounted, setMounted] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  // Handle keyboard ArrowLeft and ArrowRight
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showDetailedPage) return;
      if (e.key === "ArrowRight") {
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        prevSlide();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide, showDetailedPage]);

  // Mouse move handler for interactive gallery parallax pan
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // range -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // range -0.5 to 0.5
    setHoverPosition({ x, y });
  };

  // Touch handlers for horizontal swiping
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const currentX = e.touches[0].clientX;
    const diffX = touchStartX.current - currentX;

    if (Math.abs(diffX) > 50) {
      if (diffX > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
      touchStartX.current = null;
    }
  };

  if (!mounted) {
    return null;
  }

  const activeSlide = slides[activeIndex] || FALLBACK_SLIDES[0];

  const LOCAL_IMAGES = [
    "/assets/Images/photo-1534236161823-3897f68b00b8.avif",
    "/assets/Images/photo-1504751999194-ef177d837cfe.avif",
    "/assets/Images/photo-1542549300-f44fe5ea9d82.avif",
    "/assets/Images/photo-1713190193924-8bd93c729b6b.avif",
  ];

  const activeImageSrc = activeSlide.image_url && typeof activeSlide.image_url === "string" && activeSlide.image_url.trim() !== ""
    ? activeSlide.image_url
    : LOCAL_IMAGES[activeIndex % LOCAL_IMAGES.length];

  // Render Detailed One Page view mode
  if (showDetailedPage) {
    return (
      <div className={styles.detailedPageWrapper}>
        <div className={styles.detailedPageContainer}>
          <Button
            type="text"
            className={styles.backBtn}
            onClick={() => setShowDetailedPage(false)}
          >
            ← Back
          </Button>

          {/* Image on top */}
          <Image
            src={activeImageSrc}
            alt={activeSlide.title || "Detail View Image"}
            width={850}
            height={478}
            className={styles.detailedPageImg}
            priority
          />

          {/* Heading */}
          <h2 className={styles.detailedPageHeading}>
            {activeSlide.title || "UNTITLED"}
          </h2>

          {/* Paragraph */}
          <p className={styles.detailedPageParagraph}>
            {activeSlide.content || activeSlide.short_description || "No description content body found for this photo."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.pageWrapper}>
      {/* Top Center Branding Header */}
      <header className={styles.brandingHeader}>
        <Image
          src="/assets/Logos/Logo.svg"
          alt="Alkye Logo"
          width={80}
          height={24}
          className={`${styles.brandLogo} animate-fade-in`}
          priority
        />
        <h1 className={`${styles.brandTitle} animate-fade-in delay-100`}>alkye</h1>
        <p className={`${styles.brandSubtitle} animate-fade-in delay-200`}>The easiest way you will ever do</p>
      </header>

      {/* Main Rectangular Viewport */}
      <div
        className={styles.viewport}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
      >
        {/* Horizontal Slides Deck */}
        <div className={styles.slidesWrapper}>
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            const offset = (index - activeIndex) * 104;
            
            // Interactive panning calculations
            const isSlideHovered = hoveredIndex === index;
            const panX = isSlideHovered && isActive ? hoverPosition.x * -30 : 0;
            const panY = isSlideHovered && isActive ? hoverPosition.y * -30 : 0;
            const scale = isSlideHovered && isActive ? 1.08 : 1.02;

            const defaultImageSrc = slide.image_url && typeof slide.image_url === "string" && slide.image_url.trim() !== ""
              ? slide.image_url
              : LOCAL_IMAGES[index % LOCAL_IMAGES.length];

            const firstSlide = slides[0] || FALLBACK_SLIDES[0];
            const firstImageSrc = firstSlide.image_url && typeof firstSlide.image_url === "string" && firstSlide.image_url.trim() !== ""
              ? firstSlide.image_url
              : LOCAL_IMAGES[0];

            const imageSrc = isSlideHovered
              ? firstImageSrc
              : defaultImageSrc;

            return (
              <div
                key={slide.id || index}
                className={`${styles.slide} ${isActive ? styles.slideActive : ""}`}
                style={{
                  transform: `translateX(${offset}%)`,
                  visibility: index >= activeIndex - 1 && index <= activeIndex + 2 ? "visible" : "hidden",
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => {
                  setHoveredIndex(null);
                  setHoverPosition({ x: 0, y: 0 });
                }}
              >
                {/* Image Background */}
                <div className={styles.imageContainer}>
                  <Image
                    src={imageSrc}
                    alt={slide.title || "Slide Image"}
                    fill
                    sizes="(max-width: 1200px) 100vw, 1080px"
                    priority={index === 0}
                    className={styles.image}
                    style={{
                      transform: `scale(${scale}) translate(${panX}px, ${panY}px)`,
                      transition: isSlideHovered
                        ? "transform 0.2s cubic-bezier(0.25, 1, 0.5, 1)"
                        : "transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  />
                </div>

                {/* Shading Vignette */}
                <div className={styles.overlay} />

                {/* Left aligned button and summary overlay text */}
                <div className={styles.contentCard}>
                  <Button
                    type="text"
                    className={styles.photographyBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowDetailedPage(true);
                    }}
                  >
                    Photography
                  </Button>
                  <p className={styles.description}>{slide.short_description || ""}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
