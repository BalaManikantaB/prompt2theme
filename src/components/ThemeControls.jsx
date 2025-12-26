import { useTheme } from "../theme/ThemeContext";
import { themePresets } from "../theme/themePresets";

export default function ThemeControls() {
  const { setTheme } = useTheme();

  return (
    <div className="card">
      <h2>🎛 Theme Presets</h2>

      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        {Object.values(themePresets).map((preset) => (
          <button
            key={preset.name}
            onClick={() => setTheme(preset)}
          >
            {preset.name}
          </button>
        ))}
      </div>
    </div>
  );
}
