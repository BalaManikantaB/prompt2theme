// src/App.jsx
import PromptInput from "./components/PromptInput";
import ThemeControls from "./components/ThemeControls";

export default function App() {
  return (
    <div className="app-container">
      <h1>Prompt2Theme ✨</h1>
      <p>Switch UI themes dynamically using design tokens.</p>

      <ThemeControls />

      <div className="card">
        <h3>Preview Card</h3>
        <p>
          This card updates automatically when the theme changes.
        </p>
        <button>Primary Action</button>
      </div>
    </div>
  );
}
