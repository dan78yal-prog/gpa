import { GradeOption } from './types';

export const GRADE_OPTIONS: GradeOption[] = [
  { label: 'A+', value4: 4.0, value5: 5.0, color: 'text-green-600' },
  { label: 'A',  value4: 3.75, value5: 4.75, color: 'text-green-500' },
  { label: 'B+', value4: 3.5, value5: 4.5, color: 'text-blue-600' },
  { label: 'B',  value4: 3.0, value5: 4.0, color: 'text-blue-500' },
  { label: 'C+', value4: 2.5, value5: 3.5, color: 'text-yellow-600' },
  { label: 'C',  value4: 2.0, value5: 3.0, color: 'text-yellow-500' },
  { label: 'D+', value4: 1.5, value5: 2.5, color: 'text-orange-600' },
  { label: 'D',  value4: 1.0, value5: 2.0, color: 'text-orange-500' },
  { label: 'F',  value4: 0.0, value5: 1.0, color: 'text-red-600' },
];

export const MOCK_API_DELAY = 1500;
