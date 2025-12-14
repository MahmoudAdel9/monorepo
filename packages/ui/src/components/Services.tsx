"use client";

import React from "react";
import { useAdapter } from "../adapter-context";
import type { ServicesContent } from "../types";

export interface ServicesProps {
  content: ServicesContent;
  className?: string;
}

export const Services: React.FC<ServicesProps> = ({
  content,
  className = "",
}) => {
  const { fontClassName } = useAdapter();

  return (
    <section
      className={`services-section ${fontClassName || ""} ${className}`}
      style={{
        padding: "5rem 2rem",
        backgroundColor: "#1e293b",
        color: "white",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              marginBottom: "1rem",
            }}
          >
            {content.title}
          </h2>
          <p
            style={{
              fontSize: "1.2rem",
              opacity: 0.8,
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
          {content.services.map((service) => (
            <div
              key={service.id}
              style={{
                padding: "2rem",
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                borderRadius: "12px",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                transition: "background-color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  "rgba(255, 255, 255, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor =
                  "rgba(255, 255, 255, 0.05)";
              }}
            >
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
                {service.icon}
              </div>
              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 600,
                  marginBottom: "0.75rem",
                }}
              >
                {service.title}
              </h3>
              <p style={{ opacity: 0.8, lineHeight: 1.6 }}>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
