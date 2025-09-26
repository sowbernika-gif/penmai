export interface Option {
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface Question {
  topic: string;
  scenario: string;
  question: string;
  options: Option[];
}

export type PlayerPerformance = {
  topic: string;
  correct: boolean;
}[];
