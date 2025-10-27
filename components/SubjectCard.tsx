import React from 'react';
import { Subject } from '../types';

interface SubjectCardProps {
  subject: Subject;
  onClick: () => void;
}

const colorVariants: { [key: string]: string } = {
  blue: 'bg-blue-500 hover:bg-blue-600',
  green: 'bg-green-500 hover:bg-green-600',
  purple: 'bg-purple-500 hover:bg-purple-600',
  orange: 'bg-orange-500 hover:bg-orange-600',
  red: 'bg-red-500 hover:bg-red-600',
  pink: 'bg-pink-500 hover:bg-pink-600',
  yellow: 'bg-yellow-500 hover:bg-yellow-600',
  teal: 'bg-teal-500 hover:bg-teal-600',
};

const iconBgVariants: { [key: string]: string } = {
  blue: 'bg-blue-100',
  green: 'bg-green-100',
  purple: 'bg-purple-100',
  orange: 'bg-orange-100',
  red: 'bg-red-100',
  pink: 'bg-pink-100',
  yellow: 'bg-yellow-100',
  teal: 'bg-teal-100',
};

const iconTextVariants: { [key: string]: string } = {
  blue: 'text-blue-600',
  green: 'text-green-600',
  purple: 'text-purple-600',
  orange: 'text-orange-600',
  red: 'text-red-600',
  pink: 'text-pink-600',
  yellow: 'text-yellow-600',
  teal: 'text-teal-600',
};


const SubjectCard: React.FC<SubjectCardProps> = ({ subject, onClick }) => {
  const bgColor = colorVariants[subject.color] || 'bg-gray-500 hover:bg-gray-600';
  const iconBg = iconBgVariants[subject.color] || 'bg-gray-100';
  const iconText = iconTextVariants[subject.color] || 'text-gray-600';

  return (
    <button
      onClick={onClick}
      className="w-full text-right bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 focus:outline-none focus:ring-4 focus:ring-opacity-50"
    >
      <div className={`p-4 rounded-t-xl ${bgColor}`}>
        <div className={`w-16 h-16 rounded-full flex items-center justify-center ${iconBg}`}>
          <subject.icon className={`w-8 h-8 ${iconText}`} />
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800">{subject.name}</h3>
      </div>
    </button>
  );
};

export default SubjectCard;
