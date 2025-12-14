import React from "react";
import type { ContactContent } from "@landing/ui/server";

interface ContactEditorProps {
  content: ContactContent;
  onChange: (data: Partial<ContactContent>) => void;
}

export const ContactEditor: React.FC<ContactEditorProps> = ({
  content,
  onChange,
}) => {
  return (
    <div className="editor-section">
      <h3 style={{ marginBottom: "1rem", color: "#ccc" }}>Contact Section</h3>

      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          value={content.title}
          onChange={(e) => onChange({ title: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label>Subtitle</label>
        <textarea
          value={content.subtitle}
          onChange={(e) => onChange({ subtitle: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          value={content.email}
          onChange={(e) => onChange({ email: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label>Phone</label>
        <input
          type="tel"
          value={content.phone}
          onChange={(e) => onChange({ phone: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label>Address</label>
        <textarea
          value={content.address}
          onChange={(e) => onChange({ address: e.target.value })}
        />
      </div>
    </div>
  );
};
