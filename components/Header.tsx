import React from 'react';

interface HeaderProps {
    completedCount: number;
    totalCount: number;
}

const Header: React.FC<HeaderProps> = ({ completedCount, totalCount }) => {
  const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-3">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                ٥
                </div>
                <h1 className="text-xl sm:text-2xl font-bold text-indigo-700">
                نتعلم
                </h1>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-40 md:w-56">
                    <p className="text-sm text-gray-600 mb-1 text-center">
                        تقدمك: {completedCount} / {totalCount}
                    </p>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div 
                            className="bg-green-500 h-2.5 rounded-full transition-all duration-500" 
                            style={{ width: `${progressPercentage}%`}}
                        ></div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;