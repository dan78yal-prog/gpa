import React, { useState, useEffect, useMemo } from 'react';
import { Settings, BarChart2, Book, AlertCircle, LayoutDashboard } from 'lucide-react';
import { Course, ScaleType } from './types';
import { GRADE_OPTIONS } from './constants';

// Components
import GpaCard from './components/GpaCard';
import CourseForm from './components/CourseForm';
import CourseList from './components/CourseList';
import AiFeedback from './components/AiFeedback';
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip } from 'recharts';

function App() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [scale, setScale] = useState<ScaleType>(ScaleType.OUT_OF_5);
  const [showSettings, setShowSettings] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    const savedCourses = localStorage.getItem('gpa_courses');
    const savedScale = localStorage.getItem('gpa_scale');
    
    if (savedCourses) {
      try {
        setCourses(JSON.parse(savedCourses));
      } catch (e) {
        console.error("Failed to parse courses", e);
      }
    }
    
    if (savedScale) {
      setScale(parseInt(savedScale) as ScaleType);
    }
    
    setIsLoaded(true);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('gpa_courses', JSON.stringify(courses));
      localStorage.setItem('gpa_scale', scale.toString());
    }
  }, [courses, scale, isLoaded]);

  // Calculate GPA
  const { gpa, totalCredits } = useMemo(() => {
    let totalPoints = 0;
    let creditsSum = 0;

    courses.forEach(course => {
      const gradeInfo = GRADE_OPTIONS[course.gradeIndex];
      const points = scale === ScaleType.OUT_OF_4 ? gradeInfo.value4 : gradeInfo.value5;
      
      totalPoints += points * course.credits;
      creditsSum += course.credits;
    });

    return {
      gpa: creditsSum > 0 ? totalPoints / creditsSum : 0,
      totalCredits: creditsSum
    };
  }, [courses, scale]);

  const addCourse = (course: Course) => {
    setCourses(prev => [course, ...prev]);
  };

  const removeCourse = (id: string) => {
    setCourses(prev => prev.filter(c => c.id !== id));
  };

  const clearAll = () => {
    if (window.confirm('هل أنت متأكد من حذف جميع المواد؟')) {
      setCourses([]);
    }
  };

  // Prepare chart data (Distribution of grades)
  const chartData = useMemo(() => {
    const counts = { 'A/A+': 0, 'B/B+': 0, 'C/C+': 0, 'D/D+': 0, 'F': 0 };
    courses.forEach(c => {
      const label = GRADE_OPTIONS[c.gradeIndex].label;
      if (label.includes('A')) counts['A/A+']++;
      else if (label.includes('B')) counts['B/B+']++;
      else if (label.includes('C')) counts['C/C+']++;
      else if (label.includes('D')) counts['D/D+']++;
      else counts['F']++;
    });
    return Object.entries(counts).map(([key, val]) => ({ name: key, count: val }));
  }, [courses]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 pb-12" dir="rtl">
      
      {/* Navbar / Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-xl text-white hidden sm:block">
                <LayoutDashboard size={20} />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-gray-900 leading-tight">معدلي</h1>
                <p className="text-xs text-gray-500 font-medium hidden sm:block">حاسب المعدل الذكي</p>
              </div>
            </div>
            
            <button 
              onClick={() => setShowSettings(!showSettings)}
              className={`p-2 rounded-xl transition-all duration-200 flex items-center gap-2 text-sm font-bold ${showSettings ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              <Settings size={20} />
              <span className="hidden sm:inline">الإعدادات</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Sidebar Area (GPA, Stats, Settings) - Order 1 on Mobile, Left Column on Desktop */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-6 lg:sticky lg:top-24">
            
            {/* Settings Panel */}
            {showSettings && (
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 animate-in fade-in slide-in-from-top-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-gray-700 text-sm">نظام الدرجات</h3>
                  <button onClick={() => setShowSettings(false)} className="text-xs text-gray-400 hover:text-red-500">إغلاق</button>
                </div>
                
                <div className="flex bg-gray-100 p-1.5 rounded-xl mb-4">
                  <button 
                    onClick={() => setScale(ScaleType.OUT_OF_5)}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all shadow-sm ${scale === ScaleType.OUT_OF_5 ? 'bg-white text-indigo-600' : 'bg-transparent text-gray-500 shadow-none'}`}
                  >
                    من 5.00
                  </button>
                  <button 
                    onClick={() => setScale(ScaleType.OUT_OF_4)}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all shadow-sm ${scale === ScaleType.OUT_OF_4 ? 'bg-white text-indigo-600' : 'bg-transparent text-gray-500 shadow-none'}`}
                  >
                    من 4.00
                  </button>
                </div>
                
                <button 
                  onClick={clearAll}
                  className="w-full bg-red-50 text-red-600 hover:bg-red-100 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <AlertCircle size={18} />
                  مسح جميع البيانات
                </button>
              </div>
            )}

            {/* GPA Card */}
            <GpaCard gpa={gpa} scale={scale} totalCredits={totalCredits} />

            {/* Stats Chart */}
            {courses.length > 2 && (
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 mb-4">
                  <BarChart2 size={18} className="text-indigo-500" />
                  <h3 className="font-bold text-gray-700 text-sm">تحليل الأداء</h3>
                </div>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <XAxis dataKey="name" tick={{fontSize: 11, fontFamily: 'Cairo'}} axisLine={false} tickLine={false} dy={5} />
                      <Tooltip 
                        cursor={{fill: '#f8fafc'}}
                        contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontFamily: 'Cairo'}} 
                      />
                      <Bar dataKey="count" fill="#6366f1" radius={[6, 6, 6, 6]} barSize={24} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>

          {/* Main Content Area (Course List) - Order 2 on Mobile, Right Column on Desktop */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            
            <CourseForm onAddCourse={addCourse} />

            <div className="flex items-center justify-between mt-8 mb-4 px-2">
              <div className="flex items-center gap-2">
                <Book size={20} className="text-indigo-500" />
                <h3 className="font-bold text-gray-800 text-lg">سجل المواد الدراسية</h3>
                <span className="bg-gray-200 text-gray-600 text-xs font-bold px-2 py-1 rounded-full">
                  {courses.length}
                </span>
              </div>
            </div>

            <CourseList courses={courses} scale={scale} onRemoveCourse={removeCourse} />
          </div>

        </div>
      </main>

      {/* AI Advisor Floating Action Button */}
      {courses.length > 0 && (
        <AiFeedback courses={courses} gpa={gpa} scale={scale} />
      )}

    </div>
  );
}

export default App;