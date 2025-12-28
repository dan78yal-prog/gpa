export interface GradeOption {
  label: string;
  value4: number; // Value out of 4.0
  value5: number; // Value out of 5.0
  color: string;
}

export interface Course {
  id: string;
  name: string;
  credits: number;
  gradeIndex: number; // Index in the GRADE_OPTIONS array
}

export enum ScaleType {
  OUT_OF_4 = 4,
  OUT_OF_5 = 5
}

export interface AnalysisResult {
  message: string;
  tips: string[];
}
