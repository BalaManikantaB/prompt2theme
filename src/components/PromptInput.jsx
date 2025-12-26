import { useState } from "react";
import { useTheme } from "../theme/ThemeContext";
import { generateTheme } from "../theme/themeEngine";
import AIModeToggle from "./AIModeToggle";

export default function PromptInput() {
  const [prompt, setPrompt] = useState("");
  const [useAI, setUseAI] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setTheme } = useTheme();

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    const theme = await generateTheme(prompt, useAI);
    setTheme(theme);
    setLoading(false);
  };

  return (
    <div className="card">
      <h2>🪄 Describe your theme</h2>

      <input
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="calm dark ocean theme"
      />

      <div style={{ marginTop: "0.5rem" }}>
        <AIModeToggle enabled={useAI} onChange={setUseAI} />
      </div>

      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Generating..." : "Generate Theme"}
      </button>
    </div>
  );
}
