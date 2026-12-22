import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { site } from "../site";
import AnalyticsConsent from "./AnalyticsConsent";
import { analyticsAvailable } from "../analytics";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p>Made with ❤ by {site.name.split(" ")[0]}</p>
          {analyticsAvailable && <AnalyticsConsent />}
        </div>
        <ul className="social-icons">
          <li>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              aria-label="GitHub"
            >
              <FaGithub />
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
              <FaLinkedinIn />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
