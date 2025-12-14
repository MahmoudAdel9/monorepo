"use client";

import React from "react";
import { useAdapter } from "../adapter-context";
import type { FeaturesContent } from "../types";

export interface FeaturesProps {
  content: FeaturesContent;
  className?: string;
}

export const Features: React.FC<FeaturesProps> = ({
  content,
  className = "",
}) => {
  const { fontClassName } = useAdapter();

  return (
    <section
      className={`features-section ${fontClassName || ""} ${className}`}
      style={{
        padding: "5rem 2rem",
        backgroundColor: "#f8fafc",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              marginBottom: "1rem",
              color: "#1e293b",
            }}
          >
            {content.title}
          </h2>
          <p
            style={{
              fontSize: "1.2rem",
              color: "#64748b",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            {content.subtitle}
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
          }}
        >
          {content.features.map((feature) => (
            <div
              key={feature.id}
              style={{
                padding: "2rem",
                backgroundColor: "white",
                borderRadius: "12px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow =
                  "0 10px 25px -5px rgba(0, 0, 0, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 6px -1px rgba(0, 0, 0, 0.1)";
              }}
            >
              <div
                style={{
                  fontSize: "2.5rem",
                  marginBottom: "1rem",
                }}
              >
                {feature.icon}
              </div>
              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 600,
                  marginBottom: "0.75rem",
                  color: "#1e293b",
                }}
              >
                {feature.title}
              </h3>
              <p style={{ color: "#64748b", lineHeight: 1.6 }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
