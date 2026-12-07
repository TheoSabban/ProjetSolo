import { Link } from "react-router";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <Link to="/" className="footer-title">
        Fire Emblem
      </Link>
    </footer>
  );
}

export default Footer;
