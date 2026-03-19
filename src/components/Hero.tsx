import { Github, ArrowRight } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-background">
        <div className="glow-orb primary"></div>
        <div className="glow-orb secondary"></div>
      </div>
      
      <div className="container flex-col items-center justify-center hero-content">
        <div className="badge glass-panel animate-float">
          <span className="badge-dot"></span>
          Live on Base Sepolia
        </div>
        
        <h1 className="hero-title text-center">
          Ship Code. Get Scored. <br/>
          <span className="text-gradient-accent">Earn GASS Tokens.</span>
        </h1>
        
        <p className="hero-subtitle text-center">
          The first decentralized reputation protocol powered by GitHub Actions. 
          Make high-quality pull requests, receive automated scoring, and claim your rewards.
        </p>
        
        <div className="flex gap-4 hero-ctas">
          <a href="#demo" className="btn btn-primary flex items-center gap-2">
            <Github size={20} />
            Start Contributing
          </a>
          <a href="#how-it-works" className="btn btn-secondary flex items-center gap-2">
            Learn More
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </header>
  );
}
