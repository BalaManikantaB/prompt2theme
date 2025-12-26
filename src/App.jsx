// src/App.jsx
import PromptInput from "./components/PromptInput";

export default function App() {
  return (
    <div className="app-container">
      <h1>Prompt2Theme ✨</h1>
      <p>Generate beautiful UI themes from natural language prompts.</p>

      <PromptInput />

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
