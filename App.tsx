import React, { useState, useEffect } from 'react';
import { Subject, Term } from './types';
import { SUBJECTS } from './constants';
import SubjectCard from './components/SubjectCard';
import LessonView from './components/LessonView';
import Header from './components/Header';

const App: React.FC = () => {
  const [selectedTermIndex, setSelectedTermIndex] = useState<number | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('completedLessons');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch (error) {
      console.error("Failed to parse completed lessons from localStorage", error);
      return new Set();
    }
  });

  useEffect(() => {
    localStorage.setItem('completedLessons', JSON.stringify(Array.from(completedLessons)));
  }, [completedLessons]);

  const toggleLessonCompletion = (lessonId: string) => {
    setCompletedLessons(prev => {
      const newSet = new Set(prev);
      if (newSet.has(lessonId)) {
        newSet.delete(lessonId);
      } else {
        newSet.add(lessonId);
      }
      return newSet;
    });
  };

  const handleSelectSubject = (subject: Subject) => {
    setSelectedSubject(subject);
  };

  const handleBackToSubjects = () => {
    setSelectedSubject(null);
  };
  
  const handleBackToTermSelection = () => {
    setSelectedTermIndex(null);
  };

  const totalLessons = SUBJECTS.reduce((total, subject) => {
    const subjectLessons = subject.terms.reduce((termTotal, term) => termTotal + term.lessons.length, 0);
    return total + subjectLessons;
  }, 0);

  const isLessonViewActive = selectedTermIndex !== null && selectedSubject !== null;

  const renderContent = () => {
    if (isLessonViewActive) {
      const term = selectedSubject!.terms[selectedTermIndex!];
      return (
        <LessonView
          subject={selectedSubject!}
          term={term}
          onBack={handleBackToSubjects}
          completedLessons={completedLessons}
          toggleLessonCompletion={toggleLessonCompletion}
        />
      );
    }

    if (selectedTermIndex !== null) {
      return (
        <div>
          <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
            <h1 className="text-3xl md:text-4xl font-bold text-indigo-700">
              {SUBJECTS[0].terms[selectedTermIndex].name}
            </h1>
            <button
              onClick={handleBackToTermSelection}
              className="bg-gray-200 text-gray-700 hover:bg-gray-300 font-bold py-2 px-4 rounded-lg transition-colors"
            >
              → تغيير الترم
            </button>
          </div>
          <p className="text-lg text-gray-600 mb-8">
            اختر المادة التي تود دراستها
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {SUBJECTS.map((subject, index) => (
              <div
                key={subject.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <SubjectCard
                  subject={subject}
                  onClick={() => handleSelectSubject(subject)}
                />
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-center text-indigo-700 mb-4 animate-fade-in-down">
          مرحباً بك في منصة نتعلم
        </h1>
        <p className="text-center text-lg text-gray-600 mb-8 animate-fade-in-up">
          اختر الفصل الدراسي للبدء
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <button 
            onClick={() => setSelectedTermIndex(0)}
            className="text-center p-12 bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:bg-indigo-50 transition-all duration-300 transform hover:-translate-y-2 focus:outline-none focus:ring-4 focus:ring-indigo-300 animate-fade-in-up"
          >
            <h2 className="text-4xl font-bold text-indigo-700">{SUBJECTS[0].terms[0].name}</h2>
          </button>
          <button 
            onClick={() => setSelectedTermIndex(1)}
            className="text-center p-12 bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:bg-green-50 transition-all duration-300 transform hover:-translate-y-2 focus:outline-none focus:ring-4 focus:ring-green-300 animate-fade-in-up"
            style={{ animationDelay: '100ms' }}
          >
            <h2 className="text-4xl font-bold text-green-700">{SUBJECTS[0].terms[1].name}</h2>
          </button>
        </div>
      </div>
    );
  };


  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 text-gray-800 flex flex-col">
      <Header completedCount={completedLessons.size} totalCount={totalLessons} />
      <main className={`flex-grow ${isLessonViewActive ? '' : 'container mx-auto p-4 sm:p-6 md:p-8'}`}>
        {renderContent()}
      </main>
      <footer className="text-center py-4 text-gray-500 text-sm mt-auto">
        تم تطويرها من قبل{' '}
        <a 
          href="https://www.facebook.com/briefdesign1?locale=ar_AR" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-indigo-600 hover:underline font-semibold"
        >
          Ahmed Abo Al Ezz
        </a>
      </footer>
    </div>
  );
};

export default App;