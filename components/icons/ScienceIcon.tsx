
import React from 'react';

const ScienceIcon: React.FC<{ className?: string }> = ({ className }) => (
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
    <path d="M6 21h12" />
    <path d="M7 21a1 1 0 0 0 1 -1v-14a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v14a1 1 0 0 0 1 1" />
    <path d="M8 12h8" />
  </svg>
);

export default ScienceIcon;
