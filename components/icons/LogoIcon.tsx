import React from 'react';

export const LogoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M5.507 4.026A2.25 2.25 0 0 1 7.25 3h9.5A2.25 2.25 0 0 1 18.5 4.75v14.5a2.25 2.25 0 0 1-2.25 2.25h-9.5A2.25 2.25 0 0 1 5.5 19.25V4.75c0-.98.626-1.813 1.507-2.131Z" clipRule="evenodd" fillOpacity=".2" />
    <path d="M3.75 4.75A2.25 2.25 0 0 1 6 2.5h9.5A2.25 2.25 0 0 1 17.75 4.5v14.5a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 19V4.75ZM6 4a.75.75 0 0 0-.75.75v14.5c0 .414.336.75.75.75h9.5a.75.75 0 0 0 .75-.75V4.75a.75.75 0 0 0-.75-.75H6Z" />
    <path d="M8.25 7a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75Zm0 4a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75Zm.75 3.25a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5H9Z" />
  </svg>
);
