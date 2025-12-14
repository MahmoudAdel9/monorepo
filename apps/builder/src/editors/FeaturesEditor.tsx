import React from "react";
import type { FeaturesContent } from "@landing/ui/server";

interface FeaturesEditorProps {
  content: FeaturesContent;
  onChange: (data: Partial<FeaturesContent>) => void;
}

export const FeaturesEditor: React.FC<FeaturesEditorProps> = ({
  content,
  onChange,
}) => {
  const updateFeature = (
    index: number,
    field: string,
    value: string
  ) => {
    const newFeatures = [...content.features];
    newFeatures[index] = { ...newFeatures[index], [field]: value };
    onChange({ features: newFeatures });
  };

  return (
    <div className="editor-section">
      <h3 style={{ marginBottom: "1rem", color: "#ccc" }}>Features Section</h3>

      <div className="form-group">
        <label>Section Title</label>
        <input
          type="text"
          value={content.title}
          onChange={(e) => onChange({ title: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label>Section Subtitle</label>
        <textarea
          value={content.subtitle}
          onChange={(e) => onChange({ subtitle: e.target.value })}
        />
      </div>

      <h4 style={{ margin: "1.5rem 0 1rem", color: "#9d9d9d", fontSize: "0.875rem" }}>
        Features
      </h4>

      {content.features.map((feature, index) => (
        <div
          key={feature.id}
          style={{
            padding: "1rem",
            backgroundColor: "#2d2d2d",
            borderRadius: "8px",
            marginBottom: "1rem",
          }}
        >
          <div className="form-group">
            <label>Icon (emoji)</label>
            <input
              type="text"
              value={feature.icon}
              onChange={(e) => updateFeature(index, "icon", e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={feature.title}
              onChange={(e) => updateFeature(index, "title", e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={feature.description}
              onChange={(e) =>
                updateFeature(index, "description", e.target.value)
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
};
