function App() {
  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="project-title">Placement Readiness Platform</div>
        <div className="progress-indicator">Step 1 / 9</div>
        <div className="status-badge">In Progress</div>
      </header>

      <section className="context-header">
        <h1>KodNest Premium Build System</h1>
        <p>
          A coherent, production-grade design system foundation for every step that follows.
        </p>
      </section>

      <main className="workspace-grid">
        <section className="primary-workspace card">
          <h2>Primary Workspace</h2>
          <p className="text-block">
            This area defines core product surfaces with predictable spacing, typography, and
            component behavior. It is intentionally calm to improve scanning and execution.
          </p>
          <div className="component-row">
            <button type="button" className="btn btn-primary">
              Primary Action
            </button>
            <button type="button" className="btn btn-secondary">
              Secondary Action
            </button>
          </div>
          <div className="form-row">
            <label htmlFor="system-note">Input System</label>
            <input id="system-note" type="text" placeholder="Clear borders, focused intent" />
          </div>
        </section>

        <aside className="secondary-panel card">
          <h3>Step Explanation</h3>
          <p>Set visual rules before feature development to eliminate visual drift.</p>
          <label htmlFor="prompt-box">Copyable Prompt</label>
          <textarea
            id="prompt-box"
            readOnly
            value="Create a premium SaaS design system called 'KodNest Premium Build System'."
          />
          <div className="panel-actions">
            <button type="button" className="btn btn-primary">
              Copy
            </button>
            <button type="button" className="btn btn-secondary">
              Build in Lovable
            </button>
            <button type="button" className="btn btn-secondary">
              It Worked
            </button>
            <button type="button" className="btn btn-secondary btn-warning">
              Error
            </button>
            <button type="button" className="btn btn-secondary">
              Add Screenshot
            </button>
          </div>
        </aside>
      </main>

      <footer className="proof-footer">
        <h4>Proof Footer</h4>
        <div className="checklist">
          <label>
            <input type="checkbox" />
            <span>UI Built</span>
          </label>
          <label>
            <input type="checkbox" />
            <span>Logic Working</span>
          </label>
          <label>
            <input type="checkbox" />
            <span>Test Passed</span>
          </label>
          <label>
            <input type="checkbox" />
            <span>Deployed</span>
          </label>
        </div>
        <p>Each check requires proof input before shipment.</p>
      </footer>

      <div className="confirmation-banner">
        Design system created. Product features are intentionally not added in Step 1.
      </div>
    </div>
  )
}

export default App
