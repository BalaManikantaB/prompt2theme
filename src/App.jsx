import PromptInput from "./components/PromptInput";
import ThemeControls from "./components/ThemeControls";
import Preview from "./components/Preview";

export default function App() {
  return (
    <div className="app-container">
      <h1>Prompt2Theme ✨</h1>
      <p>
        Describe a theme and watch the UI transform instantly.
      </p>

      <PromptInput />
      <ThemeControls />
      <Preview />
    </div>
  );
}
