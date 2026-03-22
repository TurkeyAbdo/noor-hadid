import { useEffect, useRef } from 'react';
import { useLang } from '../../context/LanguageContext';
import './BlogModal.css';

export default function BlogModal({ article, image, onClose }) {
  const overlayRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);

    // Animate in
    requestAnimationFrame(() => {
      if (overlayRef.current) overlayRef.current.classList.add('active');
      if (contentRef.current) contentRef.current.classList.add('active');
    });

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  if (!article) return null;

  return (
    <div className="blog-modal-overlay" ref={overlayRef} onClick={handleOverlayClick}>
      <div className="blog-modal" ref={contentRef}>
        <button className="blog-modal-close" onClick={onClose} aria-label="Close">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="blog-modal-hero">
          <img src={image} alt={article.title} />
          <div className="blog-modal-hero-overlay" />
          <div className="blog-modal-hero-content">
            <div className="blog-modal-meta">
              <span className="blog-modal-cat">{article.category}</span>
              <span className="blog-modal-dot">·</span>
              <span className="blog-modal-date">{article.date}</span>
              {article.readTime && (
                <>
                  <span className="blog-modal-dot">·</span>
                  <span className="blog-modal-read">{article.readTime}</span>
                </>
              )}
            </div>
            <h2 className="blog-modal-title">{article.title}</h2>
          </div>
        </div>

        <div className="blog-modal-body">
          <p className="blog-modal-lead">{article.excerpt}</p>
          <div className="blog-modal-divider" />
          {article.body && article.body.map((paragraph, i) => (
            <p key={i} className="blog-modal-paragraph">{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
