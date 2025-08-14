export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-default footer-links">
        <a
          href="https://github.com/lisaj5472"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline hover:opacity-90 transition-opacity"
        >
          GitHub
        </a>
        <span className="hidden sm:inline">|</span>
        <a
          href="https://linkedin.com/in/lisaj5472"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline hover:opacity-90 transition-opacity"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
