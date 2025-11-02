
export interface Activity {
  title: string;
  description: string;
  duration: string;
}

export interface MultimediaResource {
  type: 'Video' | 'Article' | 'Interactive' | 'Image' | 'Other';
  title: string;
  description: string;
}

export interface LessonPlan {
  title: string;
  gradeLevel: string;
  subject: string;
  learningObjectives: string[];
  introduction: {
    hook: string;
    duration: string;
  };
  activities: Activity[];
  assessment: {
    method: string;
    description: string;
  };
  multimediaResources: MultimediaResource[];
  differentiation: string;
}
