import { GitPullRequest, Code2, Award } from 'lucide-react';
import './WorkflowSteps.css';

const steps = [
  {
    icon: <Code2 size={32} />,
    title: 'Fork & Code',
    description: 'Find an open bounty, fork the repository, and start building. Write clean, well-tested code.',
  },
  {
    icon: <GitPullRequest size={32} />,
    title: 'Open a Pull Request',
    description: 'Submit your PR. GASS protocol listens to your submission automatically.',
  },
  {
    icon: <Award size={32} />,
    title: 'Auto-Scored by Actions',
    description: 'GitHub Actions evaluate your code quality, coverage, and impact. Based on the score, you earn GASS tokens on Base Sepolia.',
  }
];

export default function WorkflowSteps() {
  return (
    <section id="how-it-works" className="steps-section">
      <div className="container">
        <div className="steps-header text-center">
          <h2 className="display-text">How the Protocol Works</h2>
          <p className="text-secondary">Fully decentralized and automated evaluation of your open-source contributions.</p>
        </div>

        <div className="steps-grid">
          {steps.map((step, index) => (
            <div key={index} className="step-card glass-panel glass-card">
              <div className="step-number text-gradient-accent">0{index + 1}</div>
              <div className="step-icon">
                {step.icon}
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
