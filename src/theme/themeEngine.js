import { generateThemeFromPrompt } from "./themeEngineRule";
import { generateThemeWithAI } from "./aiThemeService";

export async function generateTheme(prompt, useAI) {
  if (!useAI) {
    return generateThemeFromPrompt(prompt);
  }

  try {
    return await generateThemeWithAI(prompt);
  } catch {
    return generateThemeFromPrompt(prompt); // fallback
  }
}
