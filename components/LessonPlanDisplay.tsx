
import React from 'react';
import { type LessonPlan } from '../types';
import { LightbulbIcon } from './icons/LightbulbIcon';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { ClipboardCheckIcon } from './icons/ClipboardCheckIcon';
import { VideoCameraIcon } from './icons/VideoCameraIcon';

interface LessonPlanDisplayProps {
  lessonPlan: LessonPlan | null;
  isLoading: boolean;
  error: string | null;
}

const Placeholder: React.FC = () => (
  <div className="text-center p-12 bg-white rounded-xl shadow-lg border border-gray-200 h-full flex flex-col justify-center items-center">
    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
    </svg>
    <h3 className="mt-2 text-lg font-medium text-gray-900">Your Lesson Plan Awaits</h3>
    <p className="mt-1 text-sm text-gray-500">Fill out the form to generate a new lesson plan.</p>
  </div>
);

const LoadingSpinner: React.FC = () => (
    <div className="text-center p-12 bg-white rounded-xl shadow-lg border border-gray-200 h-full flex flex-col justify-center items-center">
        <svg className="animate-spin h-10 w-10 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="mt-4 text-md text-gray-600">Crafting your lesson plan...</p>
    </div>
);


const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
    <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-md">
        <div className="flex">
            <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
            </div>
            <div className="ml-3">
                <p className="text-sm text-red-700">{message}</p>
            </div>
        </div>
    </div>
);

const SectionCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
    <div className="p-5 bg-gray-50 border-b border-gray-200">
      <h3 className="flex items-center text-lg font-semibold text-gray-900">
        <span className="mr-3 text-blue-600">{icon}</span>
        {title}
      </h3>
    </div>
    <div className="p-5 text-gray-700 text-sm leading-relaxed">
      {children}
    </div>
  </div>
);

export const LessonPlanDisplay: React.FC<LessonPlanDisplayProps> = ({ lessonPlan, isLoading, error }) => {
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorDisplay message={error} />;
  if (!lessonPlan) return <Placeholder />;

  return (
    <div className="space-y-6">
      <header className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-900">{lessonPlan.title}</h1>
        <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
          <span>{lessonPlan.gradeLevel}</span>
          <span className="text-gray-300">|</span>
          <span>{lessonPlan.subject}</span>
        </div>
      </header>

      <SectionCard title="Learning Objectives" icon={<ClipboardCheckIcon className="w-6 h-6"/>}>
         <ul className="list-disc list-inside space-y-2">
            {lessonPlan.learningObjectives.map((obj, i) => <li key={i}>{obj}</li>)}
         </ul>
      </SectionCard>

      <SectionCard title="Introduction" icon={<LightbulbIcon className="w-6 h-6"/>}>
        <p className="font-semibold text-gray-800">Hook ({lessonPlan.introduction.duration}):</p>
        <p className="mt-1">{lessonPlan.introduction.hook}</p>
      </SectionCard>

      <SectionCard title="Learning Activities" icon={<BookOpenIcon className="w-6 h-6"/>}>
        <div className="space-y-4">
          {lessonPlan.activities.map((activity, i) => (
            <div key={i} className="border-t border-gray-200 pt-4 first:pt-0 first:border-none">
              <h4 className="font-semibold text-md text-gray-800">{activity.title} ({activity.duration})</h4>
              <p className="mt-1">{activity.description}</p>
            </div>
          ))}
        </div>
      </SectionCard>
      
      <SectionCard title="Assessment" icon={<ClipboardCheckIcon className="w-6 h-6"/>}>
        <h4 className="font-semibold text-md text-gray-800">{lessonPlan.assessment.method}</h4>
        <p className="mt-1">{lessonPlan.assessment.description}</p>
      </SectionCard>
      
      <SectionCard title="Multimedia Resources" icon={<VideoCameraIcon className="w-6 h-6"/>}>
         <div className="space-y-3">
            {lessonPlan.multimediaResources.map((res, i) => (
                <div key={i}>
                    <p className="font-semibold">{res.type}: {res.title}</p>
                    <p>{res.description}</p>
                </div>
            ))}
         </div>
      </SectionCard>
      
      <SectionCard title="Differentiation" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}>
        <p>{lessonPlan.differentiation}</p>
      </SectionCard>

    </div>
  );
};
