import { Github, Twitter, Disc as Discord } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container flex justify-between items-center footer-content">
        <div className="footer-left">
          <span className="display-text logo-text">GASS</span>
          <p className="text-secondary mt-2">© 2026 GASS Protocol. Built on Base Sepolia.</p>
          <p className="disclaimer mt-2">
            <strong>Disclaimer:</strong> This project is for demonstration purposes only. 
            GASS tokens have no real-world value and do not constitute an investment. 
            This is not financial advice.
          </p>
        </div>
        <div className="footer-links flex gap-4">
          <a href="#" className="social-link"><Github size={24} /></a>
          <a href="#" className="social-link"><Twitter size={24} /></a>
          <a href="#" className="social-link"><Discord size={24} /></a>
        </div>
      </div>
    </footer>
  );
}
