import React from 'react';

const ReligionIcon: React.FC<{ className?: string }> = ({ className }) => (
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
        strokeLinejoin="round">
       <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
       <path d="M12 3l-2 4l-4 2l4 2l2 4l2 -4l4 -2l-4 -2z"></path>
       <path d="M12 12v9"></path>
       <path d="M9 21h6"></path>
    </svg>
);

export default ReligionIcon;
