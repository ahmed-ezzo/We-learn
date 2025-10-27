
import React from 'react';

const MathIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    strokeWidth="2"
    stroke="currentColor"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M19 5h-7l-4 14l-3 -6h-2" />
    <path d="M14 13l6 6" />
    <path d="M14 19l6 -6" />
  </svg>
);

export default MathIcon;
