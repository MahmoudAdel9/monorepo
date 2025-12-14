import React from "react";
import type { HeroContent } from "@landing/ui/server";

interface HeroEditorProps {
  content: HeroContent;
  onChange: (data: Partial<HeroContent>) => void;
}

export const HeroEditor: React.FC<HeroEditorProps> = ({ content, onChange }) => {
  return (
    <div className="editor-section">
      <h3 style={{ marginBottom: "1rem", color: "#ccc" }}>Hero Section</h3>

      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          value={content.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Enter hero title"
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          value={content.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="Enter hero description"
        />
      </div>

      <div className="form-group">
        <label>Background Image URL</label>
        <input
          type="text"
          value={content.backgroundImage}
          onChange={(e) => onChange({ backgroundImage: e.target.value })}
          placeholder="https://..."
        />
      </div>

      <div className="form-group">
        <label>CTA Button Text</label>
        <input
          type="text"
          value={content.ctaText || ""}
          onChange={(e) => onChange({ ctaText: e.target.value })}
          placeholder="Get Started"
        />
      </div>

      <div className="form-group">
        <label>CTA Button Link</label>
        <input
          type="text"
          value={content.ctaLink || ""}
          onChange={(e) => onChange({ ctaLink: e.target.value })}
          placeholder="#contact"
        />
      </div>
    </div>
  );
};
