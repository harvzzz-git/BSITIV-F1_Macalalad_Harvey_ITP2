export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="social-links">
          <a href="https://github.com/username" target="_blank" rel="noopener noreferrer">🐙</a>
          <a href="https://linkedin.com/in/username" target="_blank" rel="noopener noreferrer">🔗</a>
          <a href="mailto:email@example.com">✉️</a>
        </div>
        <p>&copy; {new Date().getFullYear()} Friend's Name. Built with Next.js</p>
      </div>
    </footer>
  );
}