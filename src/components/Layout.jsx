// Created: 2026-06-17 11:49:48
export default function Layout({ children }) {
  return (
    <div className="layout">
      <header className="header">
        <h1 className="title">🐱 Dancing Cat</h1>
        <p className="subtitle">고양이의 신나는 댄스 타임!</p>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <p>Made with 💖 and lots of cat energy</p>
      </footer>
    </div>
  );
}
