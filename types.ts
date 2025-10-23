
export interface Question {
  id: number;
  questionText: string;
  placeholder: string;
  type: 'text' | 'textarea';
}

export interface CaseAnswer {
  questionId: number;
  questionText: string;
  answer: string;
}

export interface Statute {
  id: string;
  title: string;
  content: string;
}

export interface SystemError {
  timestamp: string;
  message: string;
  details?: string;
}
