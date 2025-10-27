import React, { useState } from 'react';
import { Subject, Lesson, AiContent, QuizItem, Term } from '../types';
import { GoogleGenAI, Type, Modality } from "@google/genai";
import SparkleIcon from './icons/SparkleIcon';
import CheckIcon from './icons/CheckIcon';
import LightbulbIcon from './icons/LightbulbIcon';

// This component is defined inside LessonView to keep it self-contained for this update.
const Quiz: React.FC<{ quiz: QuizItem[] }> = ({ quiz }) => {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleAnswerChange = (questionIndex: number, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionIndex]: answer }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const getResultColor = (index: number, option: string) => {
    if (!submitted) return 'border-gray-300 hover:border-indigo-500';
    const isCorrect = option === quiz[index].correctAnswer;
    const isSelected = answers[index] === option;

    if (isCorrect) return 'border-green-500 bg-green-100';
    if (isSelected && !isCorrect) return 'border-red-500 bg-red-100';
    return 'border-gray-300';
  };
  
  const score = quiz.reduce((acc, item, index) => {
      return answers[index] === item.correctAnswer ? acc + 1 : acc;
  }, 0);

  return (
    <div className="mt-6">
      <h3 className="text-xl font-bold text-indigo-700 mb-4">اختبر فهمك!</h3>
      <div className="space-y-6">
        {quiz.map((item, index) => (
          <div key={index}>
            <p className="font-semibold text-gray-800 mb-2">{index + 1}. {item.question}</p>
            <div className="space-y-2">
              {item.options.map((option) => (
                <button
                  key={option}
                  onClick={() => !submitted && handleAnswerChange(index, option)}
                  disabled={submitted}
                  className={`w-full text-right p-3 border-2 rounded-lg transition-colors ${getResultColor(index, option)} ${!submitted ? 'cursor-pointer' : 'cursor-default'} ${answers[index] === option && !submitted ? 'bg-indigo-100 border-indigo-500' : ''}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      {!submitted ? (
        <button onClick={handleSubmit} className="mt-6 w-full bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors">
          تأكيد الإجابات
        </button>
      ) : (
        <div className="mt-6 text-center p-4 bg-yellow-100 border-2 border-yellow-300 rounded-lg">
            <p className="text-xl font-bold text-yellow-800">نتيجتك: {score} / {quiz.length}</p>
        </div>
      )}
    </div>
  );
};


interface LessonViewProps {
  subject: Subject;
  term: Term;
  onBack: () => void;
  completedLessons: Set<string>;
  toggleLessonCompletion: (lessonId: string) => void;
}

const colorVariants: { [key: string]: string } = {
  blue: 'bg-blue-600 text-blue-50 border-blue-700',
  green: 'bg-green-600 text-green-50 border-green-700',
  purple: 'bg-purple-600 text-purple-50 border-purple-700',
  orange: 'bg-orange-600 text-orange-50 border-orange-700',
  red: 'bg-red-600 text-red-50 border-red-700',
  pink: 'bg-pink-600 text-pink-50 border-pink-700',
  yellow: 'bg-yellow-600 text-yellow-50 border-yellow-700',
  teal: 'bg-teal-600 text-teal-50 border-teal-700',
};

const LessonView: React.FC<LessonViewProps> = ({ subject, term, onBack, completedLessons, toggleLessonCompletion }) => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [aiContent, setAiContent] = useState<AiContent | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [challenge, setChallenge] = useState<string | null>(null);
  const [isChallengeLoading, setIsChallengeLoading] = useState(false);
  const [challengeError, setChallengeError] = useState<string | null>(null);
  
  const [challengeResponse, setChallengeResponse] = useState('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);

  const headerClasses = colorVariants[subject.color] || 'bg-gray-600';

  const handleGenerateContent = async (lesson: Lesson) => {
    setIsLoading(true);
    setError(null);
    setAiContent(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `أنت معلم ودود ومشجع لطالب في الصف الخامس الابتدائي في مصر. الطالب يدرس مادة "${subject.name}" ويشاهد درس فيديو بعنوان "${lesson.title}". مهمتك هي: 1. قدم ملخصًا بسيطًا وسهل الفهم للنقاط الرئيسية المحتملة في هذا الدرس على شكل نقاط. 2. أنشئ اختبارًا ممتعًا من 3 أسئلة متعددة الخيارات بناءً على الملخص للتحقق من فهم الطالب. 3. لكل سؤال، قدم 3 خيارات خاطئة وخيارًا واحدًا صحيحًا. يجب أن تكون الإجابة بأكملها باللغة العربية وبتنسيق JSON يطابق المخطط المقدم.`;

      const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
          config: {
              responseMimeType: "application/json",
              responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                      summary: { type: Type.STRING, description: 'ملخص بسيط للدرس في نقاط.' },
                      quiz: {
                          type: Type.ARRAY,
                          description: 'مجموعة من 3 أسئلة اختبار.',
                          items: {
                              type: Type.OBJECT,
                              properties: {
                                  question: { type: Type.STRING, description: 'نص السؤال.' },
                                  options: { type: Type.ARRAY, description: 'مجموعة من 4 خيارات، واحد منها صحيح.', items: { type: Type.STRING } },
                                  correctAnswer: { type: Type.STRING, description: 'الإجابة الصحيحة من بين الخيارات.' }
                              },
                              required: ['question', 'options', 'correctAnswer']
                          }
                      }
                  },
                  required: ['summary', 'quiz']
              },
          },
      });

      const parsedContent = JSON.parse(response.text);
      setAiContent(parsedContent);

    } catch (e) {
        console.error(e);
        setError('عذراً، حدث خطأ أثناء تحضير الملخص. يرجى المحاولة مرة أخرى.');
    } finally {
        setIsLoading(false);
    }
  };

  const handleGenerateChallenge = async () => {
    setIsChallengeLoading(true);
    setChallengeError(null);
    setChallenge(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `ابتكر تحديًا إبداعيًا وممتعًا من جملة واحدة لطالب في الصف الخامس الابتدائي أكمل للتو دراسة مادة "${subject.name}" (${term.name}). يجب أن يكون التحدي بسيطًا ومناسبًا لعمره ويشجعه على التفكير الإبداعي. أمثلة: لمادة العلوم، "اخترع حيوانًا جديدًا يعيش في الماء ويستطيع الطيران، وصفه في جملة". لمادة اللغة العربية، "اكتب جملة جميلة تصف فيها شعورك عند رؤية قوس قزح".`;
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      setChallenge(response.text);
    } catch (e) {
      console.error(e);
      setChallengeError('عذراً، حدث خطأ ما. حاول مرة أخرى!');
    } finally {
      setIsChallengeLoading(false);
    }
  };
  
  const handleGenerateImage = async () => {
    if (!challenge || !challengeResponse) return;
    setIsImageLoading(true);
    setImageError(null);
    setGeneratedImage(null);

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const imagePrompt = `بناءً على التحدي الإبداعي: "${challenge}"، كتب طالب في الصف الخامس هذه الاستجابة: "${challengeResponse}". قم بإنشاء صورة ملونة وخيالية وصديقة للأطفال تجسد هذه الفكرة. يجب أن يكون النمط مثل لوحة رقمية أو رسم توضيحي لكتاب قصص.`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: imagePrompt }],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                setGeneratedImage(part.inlineData.data);
                break;
            }
        }

    } catch (e) {
        console.error(e);
        setImageError('عذراً، لم نتمكن من تحويل فكرتك إلى صورة. حاول مرة أخرى!');
    } finally {
        setIsImageLoading(false);
    }
  };


  if (selectedLesson) {
    const isCompleted = completedLessons.has(selectedLesson.id);
    return (
      <div className="animate-fade-in w-full">
        {/* Video Player Section - Full Width */}
        <div className="bg-black">
          <div className="aspect-w-16 aspect-h-9 w-full">
            <iframe
              src={`https://www.youtube.com/embed/${selectedLesson.videoId}`}
              title={selectedLesson.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
        
        {/* Content Section - Padded and Centered */}
        <div className="container mx-auto p-4 sm:p-6 md:p-8">
          <div className="bg-white p-6 rounded-lg shadow-xl">
            {/* Header with Title and Back Buttons */}
            <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
              <h2 className="text-2xl font-bold text-gray-800">{selectedLesson.title}</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setSelectedLesson(null);
                    setAiContent(null);
                    setError(null);
                  }}
                  className="bg-gray-200 text-gray-700 hover:bg-gray-300 font-bold py-2 px-4 rounded-lg transition-colors"
                >
                  → العودة للدروس
                </button>
                <button
                  onClick={onBack}
                  className="bg-indigo-500 text-white hover:bg-indigo-600 font-bold py-2 px-4 rounded-lg transition-colors"
                >
                  → العودة للمواد
                </button>
              </div>
            </div>

            {/* Mark as Complete Button */}
            <div className="py-4 border-t border-b border-gray-200">
              <button
                onClick={() => toggleLessonCompletion(selectedLesson.id)}
                className={`w-full md:w-auto font-bold py-2 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 mx-auto ${isCompleted ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
              >
                <CheckIcon className="w-5 h-5" />
                {isCompleted ? 'تم إكمال الدرس' : 'تمييز الدرس كمكتمل'}
              </button>
            </div>

            {/* AI Interaction Section */}
            <div className="mt-6">
              {!aiContent && !isLoading && !error && (
                <button onClick={() => handleGenerateContent(selectedLesson)} className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-transform transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg">
                  <SparkleIcon className="w-6 h-6" />
                  لخص الدرس واختبرني مع المعلم الذكي
                </button>
              )}
              {isLoading && (
                <div className="text-center p-4">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
                  <p className="mt-2 text-gray-600">المعلم الذكي يجهز لك الملخص...</p>
                </div>
              )}
              {error && (
                <div className="text-center p-4 bg-red-100 text-red-700 rounded-lg">
                  <p>{error}</p>
                  <button onClick={() => handleGenerateContent(selectedLesson)} className="mt-2 bg-red-500 text-white font-bold py-1 px-3 rounded-lg hover:bg-red-600 text-sm">
                    حاول مرة أخرى
                  </button>
                </div>
              )}
              {aiContent && (
                <div className="p-4 bg-gray-50 rounded-lg animate-fade-in">
                  <h3 className="text-xl font-bold text-indigo-700 mb-2">ملخص الدرس</h3>
                  <div className="prose prose-sm max-w-none whitespace-pre-wrap text-gray-700" dangerouslySetInnerHTML={{ __html: aiContent.summary.replace(/•/g, '<br/>• ') }}></div>
                  <Quiz quiz={aiContent.quiz} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const termLessonIds = new Set(term.lessons.map(l => l.id));
  const completedTermLessonsCount = Array.from(completedLessons).filter(id => termLessonIds.has(id)).length;
  const allTermLessonsCompleted = completedTermLessonsCount === term.lessons.length && term.lessons.length > 0;


  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-xl animate-fade-in">
       <div className={`flex justify-between items-center mb-6 p-4 rounded-lg ${headerClasses}`}>
        <div className="flex items-center gap-4">
            <subject.icon className="w-8 h-8" />
            <h2 className="text-3xl font-bold">{subject.name}</h2>
        </div>
         <button
          onClick={onBack}
          className="bg-white/20 hover:bg-white/40 font-bold py-2 px-4 rounded-lg transition-colors"
        >
          → العودة للمواد
        </button>
      </div>

        <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">{term.name}</h3>
            <div className="space-y-4">
            {term.lessons.map((lesson, index) => {
            const isCompleted = completedLessons.has(lesson.id);
            return (
                <button
                    key={lesson.id}
                    onClick={() => setSelectedLesson(lesson)}
                    className={`w-full text-right p-4 rounded-lg shadow-sm transition-all duration-200 transform hover:scale-105 flex items-center justify-between ${isCompleted ? 'bg-green-50' : 'bg-gray-50 hover:bg-indigo-100'}`}
                    style={{ animation: `fade-in-up 0.5s ease-out ${index * 100}ms forwards`, opacity: 0 }}
                >
                    <div className="flex items-center gap-3">
                        {isCompleted && <CheckIcon className="w-6 h-6 text-green-500" />}
                        <span className={`text-lg font-semibold ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-700'}`}>{lesson.title}</span>
                    </div>
                    <span className={`text-sm font-bold py-1 px-3 rounded-full ${isCompleted ? 'bg-green-500 text-white' : 'bg-indigo-500 text-white'}`}>
                        {isCompleted ? 'مكتمل' : 'ابدأ الدرس'}
                    </span>
                </button>
            )
            })}
        </div>
        </div>

        {allTermLessonsCompleted && (
            <div className="mt-8 pt-6 border-t-2 border-dashed border-gray-300 text-center">
                <h3 className="text-2xl font-bold text-yellow-600 mb-2">🎉 أحسنت! لقد أكملت كل الدروس 🎉</h3>
                <p className="text-gray-600 mb-4">أنت الآن جاهز للتحدي الإبداعي. هل أنت مستعد؟</p>
                {!challenge && !isChallengeLoading && !challengeError && (
                    <button onClick={handleGenerateChallenge} className="bg-gradient-to-r from-orange-400 to-yellow-500 text-white font-bold py-3 px-6 rounded-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2 mx-auto">
                        <LightbulbIcon className="w-6 h-6"/>
                        ابدأ التحدي الإبداعي!
                    </button>
                )}
                {isChallengeLoading && (
                    <div className="p-4">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-yellow-500 mx-auto"></div>
                        <p className="mt-2 text-gray-600">جاري ابتكار تحدٍ فريد لك...</p>
                    </div>
                )}
                {challengeError && (
                    <div className="p-4 bg-red-100 text-red-700 rounded-lg">
                        <p>{challengeError}</p>
                        <button onClick={handleGenerateChallenge} className="mt-2 bg-red-500 text-white font-bold py-1 px-3 rounded-lg hover:bg-red-600 text-sm">
                            حاول مرة أخرى
                        </button>
                    </div>
                )}
                {challenge && (
                    <div className="mt-4 p-6 bg-yellow-50 border-2 border-yellow-300 rounded-2xl animate-fade-in">
                        <h4 className="text-xl font-bold text-yellow-800 mb-2">التحدي هو...</h4>
                        <p className="text-2xl font-semibold text-gray-800 mb-4">"{challenge}"</p>
                        
                        {!generatedImage && (
                            <div className="mt-4">
                                <textarea
                                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                                    rows={3}
                                    placeholder="اكتب إجابتك الإبداعية هنا..."
                                    value={challengeResponse}
                                    onChange={(e) => setChallengeResponse(e.target.value)}
                                />
                                <button
                                    onClick={handleGenerateImage}
                                    disabled={!challengeResponse || isImageLoading}
                                    className="mt-2 w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:shadow-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <SparkleIcon className="w-6 h-6"/>
                                    {isImageLoading ? 'جاري تحويل فكرتك...' : 'حوّل فكرتي إلى صورة!'}
                                </button>
                            </div>
                        )}
                        
                        {isImageLoading && (
                            <div className="mt-4 p-4">
                                <div className="animate-pulse flex flex-col items-center">
                                    <div className="w-full h-48 bg-gray-300 rounded-lg"></div>
                                    <p className="mt-2 text-gray-600">الذكاء الاصطناعي يرسم إبداعك...</p>
                                </div>
                            </div>
                        )}
                        {imageError && (
                            <div className="mt-4 p-4 bg-red-100 text-red-700 rounded-lg">
                                <p>{imageError}</p>
                                <button onClick={handleGenerateImage} className="mt-2 bg-red-500 text-white font-bold py-1 px-3 rounded-lg hover:bg-red-600 text-sm">
                                    حاول مرة أخرى
                                </button>
                            </div>
                        )}
                        {generatedImage && (
                             <div className="mt-6 p-4 bg-white rounded-xl shadow-inner">
                                <h4 className="text-2xl font-bold text-green-600 mb-3">🎨 شهادة إبداعك! 🎨</h4>
                                <img 
                                    src={`data:image/png;base64,${generatedImage}`} 
                                    alt="صورة تم إنشاؤها بواسطة الذكاء الاصطناعي بناءً على إجابة الطالب"
                                    className="rounded-lg shadow-lg mx-auto w-full max-w-md"
                                />
                             </div>
                        )}
                    </div>
                )}
            </div>
        )}
      
      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .prose {
          direction: rtl;
        }
      `}</style>
    </div>
  );
};

export default LessonView;