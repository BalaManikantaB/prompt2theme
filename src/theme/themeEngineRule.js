// src/theme/themeEngineRule.js

const COLOR_MAP = {
  dark: {
    backgroundColor: "#0f172a",
    textColor: "#e5e7eb",
    cardColor: "#020617",
  },
  light: {
    backgroundColor: "#ffffff",
    textColor: "#0f172a",
    cardColor: "#f8fafc",
  },
  ocean: {
    primaryColor: "#0284c7",
  },
  sunset: {
    primaryColor: "#f97316",
  },
  forest: {
    primaryColor: "#166534",
  },
  luxury: {
    primaryColor: "#7c3aed",
    fontFamily: "Playfair Display, serif",
  },
  playful: {
    primaryColor: "#ec4899",
    borderRadius: "16px",
  },
  minimal: {
    borderRadius: "4px",
  },
};

const DEFAULT_THEME = {
  primaryColor: "#2563eb",
  backgroundColor: "#ffffff",
  textColor: "#0f172a",
  cardColor: "#f8fafc",
  borderRadius: "8px",
  fontFamily: "Inter, system-ui, sans-serif",
};

export function generateThemeFromPrompt(prompt = "") {
  const words = prompt.toLowerCase().split(/\s+/);
  let theme = { ...DEFAULT_THEME };

  words.forEach((word) => {
    if (COLOR_MAP[word]) {
      theme = { ...theme, ...COLOR_MAP[word] };
    }
  });

  return theme;
}
