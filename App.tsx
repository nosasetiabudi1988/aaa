
import React, { useState, useCallback } from 'react';
import { LessonInputForm } from './components/LessonInputForm';
import { LessonPlanDisplay } from './components/LessonPlanDisplay';
import { SparklesIcon } from './components/icons/SparklesIcon';
import { generateLessonPlan as generateLessonPlanService } from './services/geminiService';
import { type LessonPlan } from './types';

const App: React.FC = () => {
  const [lessonPlan, setLessonPlan] = useState<LessonPlan | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateLessonPlan = useCallback(async (topic: string, gradeLevel: string, objectives: string) => {
    setIsLoading(true);
    setError(null);
    setLessonPlan(null);

    try {
      const plan = await generateLessonPlanService(topic, gradeLevel, objectives);
      setLessonPlan(plan);
    } catch (err) {
      console.error(err);
      setError('Failed to generate lesson plan. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <SparklesIcon className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              Interactive Lesson Planner
            </h1>
          </div>
          <p className="text-sm text-gray-500 hidden md:block">Powered by Gemini</p>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 xl:col-span-3">
            <div className="sticky top-8">
               <LessonInputForm onGenerate={handleGenerateLessonPlan} isLoading={isLoading} />
            </div>
          </div>

          <div className="lg:col-span-8 xl:col-span-9">
            <LessonPlanDisplay lessonPlan={lessonPlan} isLoading={isLoading} error={error} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
