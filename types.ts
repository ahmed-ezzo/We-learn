import React from 'react';

export interface Lesson {
  id: string;
  title: string;
  videoId: string; // YouTube video ID
}

export interface Term {
  id: string;
  name: string;
  lessons: Lesson[];
}

export interface Subject {
  id: string;
  name: string;
  icon: React.FC<{ className?: string }>;
  color: string;
  terms: Term[];
}

export interface QuizItem {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface AiContent {
  summary: string;
  quiz: QuizItem[];
}
