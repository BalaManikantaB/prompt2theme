export async function generateThemeWithAI(prompt) {
  const res = await fetch("http://localhost:3001/api/theme", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  });

  if (!res.ok) throw new Error("AI failed");
  return res.json();
}
