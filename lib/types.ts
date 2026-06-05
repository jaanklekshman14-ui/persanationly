export type Category =
  | "Personality"
  | "Career"
  | "Entrepreneur"
  | "Leadership"
  | "Relationships"
  | "Creativity"
  | "Productivity"
  | "Fun & Entertainment";

export type Answer = {
  id: string;
  questionId: string;
  answerText: string;
  personalityType: string;
  score: number;
};

export type Question = {
  id: string;
  testId: string;
  question: string;
  answers: Answer[];
};

export type ResultProfile = {
  personalityType: string;
  title: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  careers: string[];
  famousPeople: string[];
  recommendations: string[];
};

export type Test = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: Category;
  image: string;
  duration: string;
  trending?: boolean;
  popular?: boolean;
  featured?: boolean;
  sharedCount: number;
  questions: Question[];
  results: ResultProfile[];
};

export type AnalyticsEvent = {
  type: "test_started" | "test_completed" | "result_shared" | "ai_report_requested";
  testId?: string;
  resultType?: string;
  createdAt: string;
};
