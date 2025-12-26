export default function Preview() {
  return (
    <div className="preview-grid">
      <div className="card">
        <h3>Card Component</h3>
        <p>Theme updates affect spacing, colors, and fonts.</p>
        <button>Action</button>
      </div>

      <div className="card">
        <h3>Form Elements</h3>
        <input placeholder="Input field" />
        <button style={{ marginTop: "0.5rem" }}>Submit</button>
      </div>

      <div className="card">
        <h3>Status Message</h3>
        <p className="success">Success message preview</p>
        <p className="warning">Warning message preview</p>
      </div>
    </div>
  );
}
