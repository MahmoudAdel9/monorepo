"use client";

import React from "react";
import { useAdapter } from "../adapter-context";
import type { FooterContent } from "../types";

export interface FooterProps {
  content: FooterContent;
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({ content, className = "" }) => {
  const { fontClassName } = useAdapter();

  return (
    <footer
      className={`footer-section ${fontClassName || ""} ${className}`}
      style={{
        padding: "4rem 2rem 2rem",
        backgroundColor: "#0f172a",
        color: "white",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "3rem",
            marginBottom: "3rem",
          }}
        >
          {/* Company Info */}
          <div>
            <h3
              style={{
                fontSize: "1.5rem",
                fontWeight: 700,
                marginBottom: "1rem",
              }}
            >
              {content.companyName}
            </h3>
            <p style={{ opacity: 0.7, lineHeight: 1.6 }}>
              {content.description}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4
              style={{
                fontSize: "1rem",
                fontWeight: 600,
                marginBottom: "1rem",
                opacity: 0.9,
              }}
            >
              Quick Links
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {content.links.map((link) => (
                <li key={link.id} style={{ marginBottom: "0.75rem" }}>
                  <a
                    href={link.url}
                    style={{
                      color: "white",
                      opacity: 0.7,
                      textDecoration: "none",
                      transition: "opacity 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = "1";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = "0.7";
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4
              style={{
                fontSize: "1rem",
                fontWeight: 600,
                marginBottom: "1rem",
                opacity: 0.9,
              }}
            >
              Follow Us
            </h4>
            <div style={{ display: "flex", gap: "1rem" }}>
              {content.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    textDecoration: "none",
                    transition: "background-color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      "rgba(255, 255, 255, 0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor =
                      "rgba(255, 255, 255, 0.1)";
                  }}
                >
                  {social.platform[0].toUpperCase()}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            paddingTop: "2rem",
            textAlign: "center",
            opacity: 0.6,
            fontSize: "0.9rem",
          }}
        >
          © {new Date().getFullYear()} {content.companyName}. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
};
