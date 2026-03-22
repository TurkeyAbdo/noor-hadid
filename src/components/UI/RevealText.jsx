import { useInView } from '../../hooks/useInView';
import './RevealText.css';

export default function RevealText({ children, tag: Tag = 'div', className = '', delay = 0 }) {
  const [ref, inView] = useInView({ threshold: 0.2 });

  return (
    <Tag
      ref={ref}
      className={`reveal-text ${inView ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <span className="reveal-text-inner">{children}</span>
    </Tag>
  );
}

export function RevealWords({ text, className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.2 });
  const words = text.split(' ');

  return (
    <span ref={ref} className={`reveal-words ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="reveal-word-wrap">
          <span
            className={`reveal-word ${inView ? 'visible' : ''}`}
            style={{ transitionDelay: `${i * 0.06}s` }}
          >
            {word}
          </span>
          {i < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </span>
  );
}
