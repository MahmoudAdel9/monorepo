"use client";

import React from "react";
import { useAdapter } from "../adapter-context";
import type { PricingContent } from "../types";

export interface PricingProps {
  content: PricingContent;
  className?: string;
}

export const Pricing: React.FC<PricingProps> = ({
  content,
  className = "",
}) => {
  const { fontClassName } = useAdapter();

  return (
    <section
      className={`pricing-section ${fontClassName || ""} ${className}`}
      style={{
        padding: "5rem 2rem",
        backgroundColor: "white",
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
            gap: "2rem",
            alignItems: "start",
          }}
        >
          {content.plans.map((plan) => (
            <div
              key={plan.id}
              style={{
                padding: "2.5rem",
                backgroundColor: plan.highlighted ? "#3b82f6" : "#f8fafc",
                color: plan.highlighted ? "white" : "#1e293b",
                borderRadius: "16px",
                boxShadow: plan.highlighted
                  ? "0 20px 40px -10px rgba(59, 130, 246, 0.4)"
                  : "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                transform: plan.highlighted ? "scale(1.05)" : "scale(1)",
              }}
            >
              <h3
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  marginBottom: "1rem",
                }}
              >
                {plan.name}
              </h3>
              <div style={{ marginBottom: "1.5rem" }}>
                <span style={{ fontSize: "3rem", fontWeight: 700 }}>
                  {plan.price}
                </span>
                <span
                  style={{
                    opacity: plan.highlighted ? 0.9 : 0.6,
                    marginLeft: "0.5rem",
                  }}
                >
                  {plan.period}
                </span>
              </div>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "0 0 2rem 0",
                }}
              >
                {plan.features.map((feature, index) => (
                  <li
                    key={index}
                    style={{
                      padding: "0.75rem 0",
                      borderBottom: `1px solid ${plan.highlighted ? "rgba(255,255,255,0.2)" : "#e2e8f0"}`,
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                    }}
                  >
                    <span>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                style={{
                  width: "100%",
                  padding: "1rem",
                  backgroundColor: plan.highlighted ? "white" : "#3b82f6",
                  color: plan.highlighted ? "#3b82f6" : "white",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: 600,
                  fontSize: "1rem",
                  cursor: "pointer",
                }}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
