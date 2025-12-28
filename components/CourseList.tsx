import React from 'react';
import { Trash2 } from 'lucide-react';
import { Course, ScaleType } from '../types';
import { GRADE_OPTIONS } from '../constants';

interface CourseListProps {
  courses: Course[];
  scale: ScaleType;
  onRemoveCourse: (id: string) => void;
}

const CourseList: React.FC<CourseListProps> = ({ courses, scale, onRemoveCourse }) => {
  if (courses.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-3xl border-2 border-dashed border-gray-200 hover:border-indigo-200 transition-colors">
        <div className="w-16 h-16 bg-indigo-50 text-indigo-300 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl font-bold">+</span>
        </div>
        <p className="text-gray-500 font-bold text-lg">لا توجد مواد مضافة</p>
        <p className="text-sm text-gray-400 mt-2">أضف موادك الآن لتبدأ في حساب معدلك</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-24 lg:pb-0">
      {courses.map((course) => {
        const gradeInfo = GRADE_OPTIONS[course.gradeIndex];
        const gradeValue = scale === ScaleType.OUT_OF_4 ? gradeInfo.value4 : gradeInfo.value5;
        
        return (
          <div key={course.id} className="bg-white rounded-2xl p-5 shadow-sm border border-transparent hover:border-indigo-100 hover:shadow-md transition-all group relative overflow-hidden">
            
            <div className="flex justify-between items-start">
              <div className="flex-1 pl-4">
                <h4 className="font-bold text-gray-800 text-lg mb-2 line-clamp-1" title={course.name}>{course.name}</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg">
                    {course.credits} ساعات
                  </span>
                  <span className="text-xs font-medium bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-lg">
                     {gradeValue} نقاط
                  </span>
                </div>
              </div>
              
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gray-50 ${gradeInfo.color} shrink-0`}>
                <span className="text-xl font-black">{gradeInfo.label}</span>
              </div>
            </div>

            <button 
              onClick={() => onRemoveCourse(course.id)}
              className="absolute bottom-4 left-4 text-gray-300 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
              aria-label="حذف المادة"
              title="حذف"
            >
              <Trash2 size={18} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default CourseList;