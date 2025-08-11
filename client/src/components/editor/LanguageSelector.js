import React from 'react';

const LanguageSelector = ({ language, onLanguageChange }) => {
  const languages = [
    { value: 'javascript', label: 'JavaScript', icon: '⚡' },
    { value: 'python', label: 'Python', icon: '🐍' },
    { value: 'java', label: 'Java', icon: '☕' },
    { value: 'cpp', label: 'C++', icon: '⚙️' },
    { value: 'c', label: 'C', icon: '🔧' },
    { value: 'csharp', label: 'C#', icon: '🎯' },
    { value: 'php', label: 'PHP', icon: '🐘' },
    { value: 'ruby', label: 'Ruby', icon: '💎' },
    { value: 'go', label: 'Go', icon: '🚀' },
    { value: 'rust', label: 'Rust', icon: '🦀' },
    { value: 'swift', label: 'Swift', icon: '🍎' },
    { value: 'kotlin', label: 'Kotlin', icon: '📱' },
    { value: 'typescript', label: 'TypeScript', icon: '📘' },
    { value: 'html', label: 'HTML', icon: '🌐' },
    { value: 'css', label: 'CSS', icon: '🎨' },
    { value: 'sql', label: 'SQL', icon: '🗄️' },
    { value: 'bash', label: 'Bash', icon: '💻' },
    { value: 'powershell', label: 'PowerShell', icon: '🔋' }
  ];

  return (
    <select
      value={language}
      onChange={(e) => onLanguageChange(e.target.value)}
      className="input bg-surface-light border-border-color text-text-primary px-3 py-2 rounded-md text-sm font-medium focus:border-primary-color focus:ring-2 focus:ring-primary-color focus:ring-opacity-20"
    >
      {languages.map((lang) => (
        <option key={lang.value} value={lang.value}>
          {lang.icon} {lang.label}
        </option>
      ))}
    </select>
  );
};

export default LanguageSelector; 