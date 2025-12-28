import React, { useState } from 'react';
import { Plus, BookOpen, GraduationCap } from 'lucide-react';
import { GRADE_OPTIONS } from '../constants';
import { Course } from '../types';

interface CourseFormProps {
  onAddCourse: (course: Course) => void;
}

const CourseForm: React.FC<CourseFormProps> = ({ onAddCourse }) => {
  const [name, setName] = useState('');
  const [credits, setCredits] = useState<string>('3');
  const [gradeIndex, setGradeIndex] = useState<number>(0);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newCourse: Course = {
      id: Date.now().toString(),
      name: name,
      credits: parseInt(credits) || 0,
      gradeIndex: gradeIndex,
    };

    onAddCourse(newCourse);
    setName('');
    // Keep credits and grade as previous for easier batch entry, or reset? Let's reset grade to A+
    setGradeIndex(0);
    // Don't close expanded view to allow rapid entry
  };

  if (!isExpanded) {
    return (
      <button 
        onClick={() => setIsExpanded(true)}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95 mb-6"
      >
        <Plus size={24} />
        <span className="font-bold">إضافة مادة جديدة</span>
      </button>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-lg p-5 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-gray-700 flex items-center gap-2">
          <BookOpen size={20} className="text-indigo-500" />
          بيانات المادة
        </h3>
        <button 
          onClick={() => setIsExpanded(false)}
          className="text-gray-400 hover:text-red-500 text-sm"
        >
          إلغاء
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs text-gray-500 mb-1">اسم المادة</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثال: رياضيات 101"
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-right"
            autoFocus
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">الساعات</label>
            <select
              value={credits}
              onChange={(e) => setCredits(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-center font-bold"
            >
              {[1, 2, 3, 4, 5, 6].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs text-gray-500 mb-1">الدرجة</label>
            <div className="relative">
              <select
                value={gradeIndex}
                onChange={(e) => setGradeIndex(parseInt(e.target.value))}
                className={`w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-center font-bold appearance-none ${GRADE_OPTIONS[gradeIndex].color}`}
              >
                {GRADE_OPTIONS.map((option, index) => (
                  <option key={index} value={index} className="text-gray-800">
                    {option.label}
                  </option>
                ))}
              </select>
              <GraduationCap size={18} className="absolute left-3 top-3.5 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-indigo-600 text-white rounded-xl py-3 font-bold shadow-md hover:bg-indigo-700 active:bg-indigo-800 transition-colors flex justify-center items-center gap-2"
        >
          <Plus size={20} />
          إضافة للقائمة
        </button>
      </form>
    </div>
  );
};

export default CourseForm;
