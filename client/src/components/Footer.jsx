import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <h3>JCS YACHTING</h3>
          <p>
            Premium yacht services delivering excellence,
            safety, and comfort at sea.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Services</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a
              href="https://www.instagram.com/jcsyachting.mc?igsh=YzQ1aXhpb3o4MDk1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm8.75 2.5a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Zm-4.25 1.25a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5Zm0 1.5a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5Z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/jcs-yachting/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4.98 3.5A2.5 2.5 0 1 0 4.98 8.5 2.5 2.5 0 0 0 4.98 3.5ZM3.5 9.88h3v10.62h-3V9.88Zm6.25 0h2.88v1.45h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.6v5.1h-3V14.3c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.42v5.28h-3V9.88Z" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/share/17gNdbiYCG/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2.4v-2.9h2.4v-2.2c0-2.4 1.4-3.8 3.6-3.8 1 0 2 .08 2 .08v2.2h-1.1c-1.1 0-1.5.73-1.5 1.5v1.8h2.5l-.4 2.9h-2.1v7A10 10 0 0 0 22 12Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Email: operations@jcsyachting.mc</p>
          <p>Phone:+377 6 07 93 62 77 </p>
          <p>Address: 17 Avenue Albert II, 98000 Monaco</p>
          <p>Available 24/7</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} YP Yachting. All rights reserved.
      </div>
    </footer>
  );
}
