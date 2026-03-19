import { Hexagon, Wallet } from 'lucide-react';
import './Navbar.css'; // We'll add some specific nav styles

export default function Navbar() {
  return (
    <nav className="navbar glass-panel">
      <div className="container flex justify-between items-center navbar-content">
        <div className="flex items-center gap-2 logo">
          <Hexagon className="logo-icon" size={28} />
          <span className="display-text logo-text">GASS</span>
        </div>
        <button className="btn btn-secondary flex items-center gap-2">
          <Wallet size={18} />
          Connect Wallet
        </button>
      </div>
    </nav>
  );
}
