import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-left">
        © {year} Placement Management System
      </div>

      <div className="footer-center">
        React • Spring Boot • PostgreSQL
      </div>

      <div className="footer-right">
        Version 1.0
      </div>
    </footer>
  );
}

export default Footer;