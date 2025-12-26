// src/components/PromptInput.jsx
export default function PromptInput() {
  return (
    <div className="card">
      <h2>🎨 Theme Prompt</h2>
      <input
        type="text"
        placeholder="e.g. Calm dark theme inspired by night sky"
        style={{
          width: "100%",
          padding: "0.8rem",
          borderRadius: "8px",
          border: "1px solid #ddd",
          marginTop: "0.8rem",
        }}
      />
      <button style={{ marginTop: "1rem" }}>
        Generate Theme
      </button>
    </div>
  );
}
