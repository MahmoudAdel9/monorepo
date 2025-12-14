"use client";

import React from "react";
import { useAdapter } from "../adapter-context";
import type { ContactContent } from "../types";

export interface ContactProps {
  content: ContactContent;
  className?: string;
}

export const Contact: React.FC<ContactProps> = ({
  content,
  className = "",
}) => {
  const { fontClassName } = useAdapter();

  return (
    <section
      className={`contact-section ${fontClassName || ""} ${className}`}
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
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "3rem",
          }}
        >
          {/* Contact Info */}
          <div>
            <div style={{ marginBottom: "2rem" }}>
              <h3
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  color: "#1e293b",
                  marginBottom: "0.5rem",
                }}
              >
                Email
              </h3>
              <p style={{ color: "#3b82f6" }}>{content.email}</p>
            </div>
            <div style={{ marginBottom: "2rem" }}>
              <h3
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  color: "#1e293b",
                  marginBottom: "0.5rem",
                }}
              >
                Phone
              </h3>
              <p style={{ color: "#64748b" }}>{content.phone}</p>
            </div>
            <div>
              <h3
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  color: "#1e293b",
                  marginBottom: "0.5rem",
                }}
              >
                Address
              </h3>
              <p style={{ color: "#64748b" }}>{content.address}</p>
            </div>
          </div>

          {/* Contact Form (static for PoC) */}
          <div
            style={{
              padding: "2rem",
              backgroundColor: "white",
              borderRadius: "12px",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            }}
          >
            <form>
              <div style={{ marginBottom: "1.5rem" }}>
                <input
                  type="text"
                  placeholder="Your Name"
                  style={{
                    width: "100%",
                    padding: "0.875rem 1rem",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    fontSize: "1rem",
                    boxSizing: "border-box",
                  }}
                />
              </div>
              <div style={{ marginBottom: "1.5rem" }}>
                <input
                  type="email"
                  placeholder="Your Email"
                  style={{
                    width: "100%",
                    padding: "0.875rem 1rem",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    fontSize: "1rem",
                    boxSizing: "border-box",
                  }}
                />
              </div>
              <div style={{ marginBottom: "1.5rem" }}>
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  style={{
                    width: "100%",
                    padding: "0.875rem 1rem",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    fontSize: "1rem",
                    resize: "vertical",
                    boxSizing: "border-box",
                  }}
                />
              </div>
              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "1rem",
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: 600,
                  fontSize: "1rem",
                  cursor: "pointer",
                }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
