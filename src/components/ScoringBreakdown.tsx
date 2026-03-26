import { CheckCircle, FlaskConical, BookOpen, Zap } from 'lucide-react';
import './ScoringBreakdown.css';

interface ScoringMetric {
  icon: React.ReactNode;
  title: string;
  weight: number;
  description: string;
}

const metrics: ScoringMetric[] = [
  {
    icon: <CheckCircle size={28} />,
    title: 'Code Quality',
    weight: 35,
    description: 'Readability, structure, and adherence to best practices. Clean diffs with no linting errors score highest.',
  },
  {
    icon: <FlaskConical size={28} />,
    title: 'Test Coverage',
    weight: 25,
    description: 'Presence of unit or integration tests that validate the change. Untested logic scores lower.',
  },
  {
    icon: <BookOpen size={28} />,
    title: 'Documentation',
    weight: 20,
    description: 'Inline comments, updated README, and clear PR descriptions help the AI understand your intent.',
  },
  {
    icon: <Zap size={28} />,
    title: 'Contribution Impact',
    weight: 20,
    description: 'Scope and significance of the change relative to its complexity. Bug fixes and features both qualify.',
  },
];

export default function ScoringBreakdown() {
  return (
    <section id="scoring" className="scoring-section">
      <div className="container">
        <div className="scoring-header text-center">
          <h2 className="display-text">What GASS Evaluates</h2>
          <p className="text-secondary">
            Every PR is analyzed by an AI model via OpenRouter. Here's how your score is weighted.
          </p>
        </div>

        <div className="scoring-grid">
          {metrics.map((metric) => (
            <div key={metric.title} className="scoring-card glass-panel glass-card">
              <div className="scoring-card-top">
                <div className="scoring-icon">{metric.icon}</div>
                <span className="scoring-weight text-gradient-accent">{metric.weight}%</span>
              </div>
              <h3 className="scoring-title">{metric.title}</h3>
              <p className="scoring-desc">{metric.description}</p>
              <div className="scoring-bar-track">
                <div
                  className="scoring-bar-fill"
                  style={{ width: `${metric.weight}%` }}
                  role="progressbar"
                  aria-valuenow={metric.weight}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${metric.title} weight: ${metric.weight}%`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
