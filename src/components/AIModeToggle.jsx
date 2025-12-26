export default function AIModeToggle({ enabled, onChange }) {
  return (
    <label style={{ display: "flex", gap: "0.5rem" }}>
      <input
        type="checkbox"
        checked={enabled}
        onChange={(e) => onChange(e.target.checked)}
      />
      AI Mode
    </label>
  );
}
