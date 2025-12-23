export interface ConceptCard {
  title: string;
  text: string;
}

export interface Lesson {
  id: number;
  title: string;
  intro: string;
  topicTitle: string;
  conceptCards: ConceptCard[];
  analogy: string;
  codeExample: string;
  codeExplanationPoints: string[];
  challengeTitle: string;
  challengeInstructions: string;
  // Strings required in the user's answer to pass
  validationKeywords: string[];
  placeholderCode: string;
  heroImage: string;
}

export interface UserProgress {
  completedLessonIds: number[];
  currentLessonId: number;
}