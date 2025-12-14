import React, { useState } from "react";
import type { SectionName } from "@landing/ui/server";
import { useContentStore } from "./hooks/useContentStore";
import { Preview } from "./components/Preview";
import {
  HeroEditor,
  FeaturesEditor,
  AboutEditor,
  ContactEditor,
} from "./editors";

const SECTIONS: { id: SectionName; label: string }[] = [
  { id: "hero", label: "Hero" },
  { id: "features", label: "Features" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "testimonials", label: "Testimonials" },
  { id: "pricing", label: "Pricing" },
  { id: "contact", label: "Contact" },
  { id: "footer", label: "Footer" },
];

function App() {
  const { content, updateSection, resetContent, exportContent, lastSaved } =
    useContentStore();
  const [activeSection, setActiveSection] = useState<SectionName>("hero");

  const renderEditor = () => {
    switch (activeSection) {
      case "hero":
        return (
          <HeroEditor
            content={content.hero}
            onChange={(data) => updateSection("hero", data)}
          />
        );
      case "features":
        return (
          <FeaturesEditor
            content={content.features}
            onChange={(data) => updateSection("features", data)}
          />
        );
      case "about":
        return (
          <AboutEditor
            content={content.about}
            onChange={(data) => updateSection("about", data)}
          />
        );
      case "contact":
        return (
          <ContactEditor
            content={content.contact}
            onChange={(data) => updateSection("contact", data)}
          />
        );
      default:
        return (
          <div style={{ color: "#9d9d9d", padding: "1rem" }}>
            <p>Editor for "{activeSection}" section coming soon.</p>
            <p style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>
              The preview still updates with the default content.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="builder-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>Landing Page Builder</h1>
        </div>
        <div className="sidebar-content">
          {/* Section Tabs */}
          <div className="section-tabs">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                className={`section-tab ${activeSection === section.id ? "active" : ""}`}
                onClick={() => setActiveSection(section.id)}
              >
                {section.label}
              </button>
            ))}
          </div>

          {/* Active Section Editor */}
          {renderEditor()}
        </div>
      </aside>

      {/* Preview */}
      <div className="preview-container">
        <div className="preview-header">
          <h2>Live Preview</h2>
          <div className="preview-actions">
            {lastSaved && (
              <span className="save-indicator">
                Saved {lastSaved.toLocaleTimeString()}
              </span>
            )}
            <button className="btn btn-secondary" onClick={resetContent}>
              Reset
            </button>
            <button className="btn btn-primary" onClick={exportContent}>
              Export JSON
            </button>
          </div>
        </div>
        <div className="preview-frame">
          <Preview content={content} activeSection={activeSection} />
        </div>
      </div>
    </div>
  );
}

export default App;
