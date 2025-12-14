"use client";

import React from "react";
import { useAdapter } from "../adapter-context";
import type { TestimonialsContent } from "../types";

export interface TestimonialsProps {
  content: TestimonialsContent;
  className?: string;
}

export const Testimonials: React.FC<TestimonialsProps> = ({
  content,
  className = "",
}) => {
  const { Image, fontClassName } = useAdapter();

  return (
    <section
      className={`testimonials-section ${fontClassName || ""} ${className}`}
      style={{
        padding: "5rem 2rem",
        backgroundColor: "#f8fafc",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700,
            marginBottom: "3rem",
            textAlign: "center",
            color: "#1e293b",
          }}
        >
          {content.title}
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "2rem",
          }}
        >
          {content.testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              style={{
                padding: "2rem",
                backgroundColor: "white",
                borderRadius: "12px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
            >
              <p
                style={{
                  fontSize: "1.1rem",
                  color: "#475569",
                  lineHeight: 1.8,
                  marginBottom: "1.5rem",
                  fontStyle: "italic",
                }}
              >
                "{testimonial.quote}"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 600,
                      color: "#1e293b",
                    }}
                  >
                    {testimonial.author}
                  </div>
                  <div style={{ fontSize: "0.9rem", color: "#64748b" }}>
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
