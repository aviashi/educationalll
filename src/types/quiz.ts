export interface QuizQuestion {
  id: string;
  equipmentId: string;
  equipmentName: string;
  question: string;
  options: [string, string, string, string];
  correctAnswer: string;
  explanation: string;
}

export interface RandomizedQuizQuestion {
  id: string;
  equipmentId: string;
  equipmentName: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface StudentIdentity {
  nama: string;
  nim: string;
  kelas: string;
}

export interface QuizSubmissionPayload {
  sessionId: string;
  submittedAt: string;
  nama: string;
  nim: string;
  kelas: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  questionIds: string[];
}
