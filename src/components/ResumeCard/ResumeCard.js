import React, { useState } from 'react';
import './ResumeCard.css';

const ResumeCard = ({ resume }) => {
  const [showAI, setShowAI] = useState(false);
  const [aiState, setAIState] = useState('prompt');

  const handleY = (e) => {
    e.stopPropagation();
    if (resume.download) {
      const a = document.createElement('a');
      a.href = resume.link;
      a.download = resume.link.split('/').pop();
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
    setShowAI(false);
    setAIState('prompt');
  };

  const handleN = (e) => {
    e.stopPropagation();
    setAIState('thankyou');
    setTimeout(() => {
      setShowAI(false);
      setAIState('prompt');
    }, 1200);
  };

  return (
    <div
      className="resume-card"
      onMouseEnter={() => resume.download && setShowAI(true)}
      onMouseLeave={() => {
        setShowAI(false);
        setAIState('prompt');
      }}
    >
      <div className="resume-header">
        <span className="resume-tag">{resume.type}</span>
        <span className="resume-title">{resume.title}</span>
      </div>
      <div className="resume-desc">
        {resume.description.split('\n').map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
      {resume.tags && (
        <div className="resume-tags">
          {resume.tags.map((tag, i) => (
            <span key={i} className="resume-tag-badge">{tag}</span>
          ))}
        </div>
      )}

      {showAI && (
        <div className="ai-hover-box">
          {aiState === 'prompt' ? (
            <>
              <span className="ai-emoji">📄</span>
              <span>Download resume?</span>
              <button className="ai-btn" onClick={handleY}>Y</button>
              <button className="ai-btn" onClick={handleN}>N</button>
            </>
          ) : (
            <span className="ai-thankyou">Understood!</span>
          )}
        </div>
      )}
    </div>
  );
};

export default ResumeCard;
