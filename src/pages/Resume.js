import React from 'react';
import ResumeCard from '../components/ResumeCard/ResumeCard';
import TypewriterTerminal from '../components/TypewriterTerminal/TypewriterTerminal';
import './Resume.css';

const resumeLines = [
  { type: 'text', text: "Welcome to Abhishek's Resume / Experience section." },
  { type: 'text', text: "You can download my resume or review my internship below 👇" },
  { type: 'menu', text: 'Home', path: '/' },
  { type: 'menu', text: 'Projects', path: '/projects' },
  { type: 'menu', text: 'Skills', path: '/skills' },
  { type: 'menu', text: 'Research / Patent', path: '/research' },
  { type: 'menu', text: 'Resume / Experience', path: '/resume' },
  { type: 'menu', text: 'Contacts', path: '/contacts' },
];

const resumeData = [
  {
    type: 'Resume',
    title: 'Download Resume (PDF)',
    description: 'Click to download my complete resume.',
    link: `${process.env.PUBLIC_URL}/assets/resume/Resume_Abhishek.pdf`,
    download: true
  }
];

const experienceData = [
  {
    type: 'Internship',
    title: 'GenAI/ML Intern at TCS',
    description: `• Developed a web-based system for automated survey question generation using Generative AI.  
• Integrated GPT-4o for cloud-based inference.  
• Deployed Qwen 2.5 1.5B Instruct model locally to reduce costs.  
• Built a Flask RESTful API backend and lightweight HTML/CSS frontend.  
• Optimized model coherence, creativity, and efficiency.`,
    tags: ['Flask', 'GPT-4o', 'Qwen 2.5', 'GenAI', 'REST API'],
    download: false
  }
];

const Resume = () => (
  <div className="resume-page">
    <TypewriterTerminal lines={resumeLines} prompt="$" />

    <section className="resume-section">
      <h2 className="resume-subtitle">Resume</h2>
      <div className="resume-grid">
        {resumeData.map((item, i) => (
          <ResumeCard key={i} resume={item} />
        ))}
      </div>
    </section>

    <section className="resume-section">
      <h2 className="resume-subtitle">Experience</h2>
      <div className="resume-grid">
        {experienceData.map((item, i) => (
          <ResumeCard key={i} resume={item} />
        ))}
      </div>
    </section>
  </div>
);

export default Resume;
