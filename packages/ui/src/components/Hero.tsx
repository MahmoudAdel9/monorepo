"use client";

import React from "react";
import { useAdapter } from "../adapter-context";
import type { HeroContent } from "../types";

export interface HeroProps {
  content: HeroContent;
  className?: string;
}

export const Hero: React.FC<HeroProps> = ({ content, className = "" }) => {
  const { Image, fontClassName } = useAdapter();

  return (
    <section
      className={`hero-section ${fontClassName || ""} ${className}`}
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Background Image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
        }}
      >
        <Image
          src={content.backgroundImage}
          alt="Hero background"
          fill
          priority
          style={{ objectFit: "cover" }}
        />
        {/* Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
          }}
        />
      </div>

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          padding: "2rem",
          maxWidth: "800px",
          color: "white",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: 700,
            marginBottom: "1.5rem",
            lineHeight: 1.2,
          }}
        >
          {content.title}
        </h1>
        <p
          style={{
            fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
            marginBottom: "2rem",
            opacity: 0.9,
            lineHeight: 1.6,
          }}
        >
          {content.description}
        </p>
        {content.ctaText && (
          <a
            href={content.ctaLink || "#"}
            style={{
              display: "inline-block",
              padding: "1rem 2.5rem",
              backgroundColor: "#3b82f6",
              color: "white",
              textDecoration: "none",
              borderRadius: "8px",
              fontWeight: 600,
              fontSize: "1.1rem",
              transition: "background-color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#2563eb";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#3b82f6";
            }}
          >
            {content.ctaText}
          </a>
        )}
      </div>
    </section>
  );
};
