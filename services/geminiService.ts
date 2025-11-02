
import { GoogleGenAI, Type } from '@google/genai';
import { type LessonPlan } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const lessonPlanSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: 'A creative and engaging title for the lesson plan.' },
    gradeLevel: { type: Type.STRING, description: 'The target grade level for this lesson.' },
    subject: { type: Type.STRING, description: 'The subject of the lesson (e.g., Science, History).' },
    learningObjectives: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'A list of 2-4 key learning objectives. Each objective should be a clear, concise statement.'
    },
    introduction: {
      type: Type.OBJECT,
      properties: {
        hook: { type: Type.STRING, description: 'An engaging opening activity or question to capture student interest.' },
        duration: { type: Type.STRING, description: 'Estimated time for the introduction (e.g., "5-10 minutes").' }
      },
      required: ['hook', 'duration']
    },
    activities: {
      type: Type.ARRAY,
      description: 'A list of 2-3 main learning activities, including direct instruction, guided practice, and independent work.',
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: 'The name of the activity.' },
          description: { type: Type.STRING, description: 'A detailed description of the activity, including steps for the teacher and students.' },
          duration: { type: Type.STRING, description: 'Estimated time for the activity.' }
        },
        required: ['title', 'description', 'duration']
      }
    },
    assessment: {
      type: Type.OBJECT,
      properties: {
        method: { type: Type.STRING, description: 'The method of assessment (e.g., "Exit Ticket", "Quiz", "Group Presentation").' },
        description: { type: Type.STRING, description: 'A description of how student understanding will be assessed.' }
      },
      required: ['method', 'description']
    },
    multimediaResources: {
      type: Type.ARRAY,
      description: 'A list of suggested multimedia resources to enhance the lesson.',
      items: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING, enum: ['Video', 'Article', 'Interactive', 'Image', 'Other'], description: 'The type of the resource.' },
          title: { type: Type.STRING, description: 'The title of the resource.' },
          description: { type: Type.STRING, description: 'A brief description of how the resource can be used in the lesson.' }
        },
        required: ['type', 'title', 'description']
      }
    },
    differentiation: {
      type: Type.STRING,
      description: 'Strategies to support diverse learners, including students who need extra support and those who need an extension.'
    }
  },
  required: ['title', 'gradeLevel', 'subject', 'learningObjectives', 'introduction', 'activities', 'assessment', 'multimediaResources', 'differentiation']
};

export const generateLessonPlan = async (topic: string, gradeLevel: string, objectives: string): Promise<LessonPlan> => {
  const prompt = `
    As an expert instructional designer, create a comprehensive and engaging lesson plan for a teacher.
    
    Lesson Topic: ${topic}
    Grade Level: ${gradeLevel}
    Key Learning Objectives: ${objectives}

    Please generate a detailed lesson plan in the specified JSON format. The plan should be creative, practical for a classroom setting, and pedagogically sound. Ensure all fields in the JSON schema are populated with high-quality, relevant content. The descriptions should be clear and actionable for a teacher.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: lessonPlanSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    const lessonPlan = JSON.parse(jsonText);
    return lessonPlan as LessonPlan;
  } catch (error) {
    console.error("Error generating lesson plan from Gemini:", error);
    throw new Error("Failed to parse or receive lesson plan from AI service.");
  }
};
