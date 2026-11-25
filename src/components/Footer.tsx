import { site } from "../site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>Made with ❤ by {site.name.split(" ")[0]}</p>
        <ul className="social-icons">
          <li>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              aria-label="GitHub"
            >
              ⌨
            </a>
          </li>
          <li>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              🔗
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
