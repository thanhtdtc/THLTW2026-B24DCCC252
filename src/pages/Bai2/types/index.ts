export type Difficulty = "Dễ" | "Trung bình" | "Khó" | "Rất khó";

export interface Block {
  id: string;
  name: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  credit: number;
}

export interface Question {
  id: string;
  subjectId: string;
  blockId: string;
  content: string;
  difficulty: Difficulty;
}

export interface ExamStructure {
  difficulty: Difficulty;
  quantity: number;
}