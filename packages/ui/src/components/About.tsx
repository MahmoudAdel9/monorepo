"use client";

import React from "react";
import { useAdapter } from "../adapter-context";
import type { AboutContent } from "../types";

export interface AboutProps {
  content: AboutContent;
  className?: string;
}

export const About: React.FC<AboutProps> = ({ content, className = "" }) => {
  const { Image, fontClassName } = useAdapter();

  return (
    <section
      className={`about-section ${fontClassName || ""} ${className}`}
      style={{
        padding: "5rem 2rem",
        backgroundColor: "white",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
          gap: "4rem",
          alignItems: "center",
        }}
      >
        {/* Image */}
        <div
          style={{
            position: "relative",
            height: "400px",
            borderRadius: "16px",
            overflow: "hidden",
          }}
        >
          <Image
            src={content.image}
            alt="About us"
            fill
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* Content */}
        <div>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 2.5rem)",
              fontWeight: 700,
              marginBottom: "1.5rem",
              color: "#1e293b",
            }}
          >
            {content.title}
          </h2>
          <p
            style={{
              fontSize: "1.1rem",
              color: "#64748b",
              lineHeight: 1.8,
              marginBottom: "2rem",
            }}
          >
            {content.description}
          </p>

          {/* Stats */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {content.stats.map((stat) => (
              <div key={stat.id}>
                <div
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: 700,
                    color: "#3b82f6",
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ color: "#64748b", fontSize: "0.9rem" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
