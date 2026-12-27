import { Link } from "react-router-dom";
import logo from "../assets/Urban_Threads_Logo.png";

const footerLinks = [
  { label: "customer service", path: "/customer-service" },
  { label: "our social media", path: "/social-media" },
  { label: "policies & returns", path: "/policies" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <nav className="footer-links">
        <button type="button" onClick={scrollToTop}>
          move to top
        </button>
        {footerLinks.map((l) => (
          <Link key={l.path} to={l.path}>
            {l.label}
          </Link>
        ))}
      </nav>

      <Link to="/" className="footer-logo">
        <img src={logo} alt="Urban Threads home" />
      </Link>
    </footer>
  );
}
