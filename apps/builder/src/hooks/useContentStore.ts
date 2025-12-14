import { useState, useCallback } from "react";
import {
  LandingPageContent,
  SectionName,
  defaultContent,
} from "@landing/ui/server";

const STORAGE_KEY = "landing-builder-content";

// Load content from localStorage
function loadContent(): LandingPageContent {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error("Failed to load content from localStorage:", e);
  }
  return defaultContent;
}

// Save content to localStorage
function saveContent(content: LandingPageContent) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  } catch (e) {
    console.error("Failed to save content to localStorage:", e);
  }
}

export function useContentStore() {
  const [content, setContent] = useState<LandingPageContent>(loadContent);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  const updateSection = useCallback(
    <K extends SectionName>(section: K, data: Partial<LandingPageContent[K]>) => {
      setContent((prev) => {
        const newContent = {
          ...prev,
          [section]: {
            ...prev[section],
            ...data,
          },
        };
        saveContent(newContent);
        setLastSaved(new Date());
        return newContent;
      });
    },
    []
  );

  const resetContent = useCallback(() => {
    setContent(defaultContent);
    saveContent(defaultContent);
    setLastSaved(new Date());
  }, []);

  const exportContent = useCallback(() => {
    const json = JSON.stringify(content, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "landing-content.json";
    a.click();
    URL.revokeObjectURL(url);
  }, [content]);

  return {
    content,
    updateSection,
    resetContent,
    exportContent,
    lastSaved,
  };
}
