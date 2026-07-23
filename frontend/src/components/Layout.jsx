export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">TM</div>
          <div>
            <h1>Team Matrix</h1>
            <p>Contact Manager</p>
          </div>
        </div>
      </header>
      <main className="main-content">{children}</main>
    </div>
  );
}
