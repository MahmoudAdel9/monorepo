import React from "react";
import type { AboutContent } from "@landing/ui/server";

interface AboutEditorProps {
  content: AboutContent;
  onChange: (data: Partial<AboutContent>) => void;
}

export const AboutEditor: React.FC<AboutEditorProps> = ({
  content,
  onChange,
}) => {
  const updateStat = (index: number, field: string, value: string) => {
    const newStats = [...content.stats];
    newStats[index] = { ...newStats[index], [field]: value };
    onChange({ stats: newStats });
  };

  return (
    <div className="editor-section">
      <h3 style={{ marginBottom: "1rem", color: "#ccc" }}>About Section</h3>

      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          value={content.title}
          onChange={(e) => onChange({ title: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          value={content.description}
          onChange={(e) => onChange({ description: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label>Image URL</label>
        <input
          type="text"
          value={content.image}
          onChange={(e) => onChange({ image: e.target.value })}
        />
      </div>

      <h4 style={{ margin: "1.5rem 0 1rem", color: "#9d9d9d", fontSize: "0.875rem" }}>
        Stats
      </h4>

      {content.stats.map((stat, index) => (
        <div
          key={stat.id}
          style={{
            padding: "1rem",
            backgroundColor: "#2d2d2d",
            borderRadius: "8px",
            marginBottom: "1rem",
          }}
        >
          <div className="form-group">
            <label>Value</label>
            <input
              type="text"
              value={stat.value}
              onChange={(e) => updateStat(index, "value", e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Label</label>
            <input
              type="text"
              value={stat.label}
              onChange={(e) => updateStat(index, "label", e.target.value)}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
