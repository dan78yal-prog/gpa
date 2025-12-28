import React, { useState } from 'react';
import { Sparkles, Loader2, ChevronRight, BrainCircuit } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { Course, ScaleType } from '../types';
import { GRADE_OPTIONS } from '../constants';

interface AiFeedbackProps {
  courses: Course[];
  gpa: number;
  scale: ScaleType;
}

const AiFeedback: React.FC<AiFeedbackProps> = ({ courses, gpa, scale }) => {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleAnalyze = async () => {
    if (courses.length === 0) return;
    
    setLoading(true);
    setError(null);

    try {
      const apiKey = process.env.API_KEY;
      if (!apiKey) {
        throw new Error("API Key not found");
      }

      const ai = new GoogleGenAI({ apiKey });
      
      // Prepare the prompt
      const coursesList = courses.map(c => 
        `- ${c.name}: ${GRADE_OPTIONS[c.gradeIndex].label} (${c.credits} hours)`
      ).join('\n');

      const prompt = `
        أنا طالب جامعي، هذه درجاتي لهذا الفصل:
        ${coursesList}
        
        معدلي الحالي هو: ${gpa.toFixed(2)} من ${scale}.
        
        قم بتحليل أدائي الأكاديمي بشكل مختصر جداً (لا يتجاوز 100 كلمة).
        كن مشجعاً وإيجابياً ولكن واقعياً.
        اعطني 3 نصائح عملية ومحددة بالنقاط لتحسين معدلي بناءً على المواد التي قد أكون ضعيفاً فيها.
        تحدث بصيغة المخاطب.
        لا تستخدم تنسيق Markdown، فقط نص عادي ونقاط.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setAnalysis(response.text || "لم أتمكن من استخراج النص من الاستجابة.");
      
    } catch (err) {
      console.error(err);
      setError("عذراً، حدث خطأ أثناء الاتصال بالمساعد الذكي.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => { setIsOpen(true); }}
        className="fixed bottom-6 left-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:scale-105 transition-transform z-50 flex items-center gap-2"
      >
        <Sparkles size={20} />
        <span className="font-bold text-sm">حلل درجاتي</span>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl relative animate-in slide-in-from-bottom-10 duration-300">
        
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 bg-gray-100 p-2 rounded-full"
        >
          <ChevronRight size={20} className="rtl:rotate-180" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600">
            <BrainCircuit size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">المحلل الأكاديمي</h3>
            <p className="text-xs text-gray-500">مدعوم بواسطة Gemini AI</p>
          </div>
        </div>

        {!analysis && !loading && !error && (
          <div className="text-center py-8">
            <p className="text-gray-600 mb-6">
              سأقوم بقراءة درجاتك وتقديم نصائح مخصصة لك لمساعدتك في رفع معدلك القادم.
            </p>
            <button 
              onClick={handleAnalyze}
              className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-black transition-colors flex justify-center items-center gap-2"
            >
              <Sparkles size={18} />
              ابدأ التحليل
            </button>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-10 text-purple-600">
            <Loader2 size={40} className="animate-spin mb-4" />
            <p className="text-sm font-medium animate-pulse">جاري تحليل الأداء الأكاديمي...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-center mb-4">
            {error}
            <button onClick={handleAnalyze} className="block w-full mt-2 text-sm font-bold underline">
              حاول مرة أخرى
            </button>
          </div>
        )}

        {analysis && !loading && (
          <div className="bg-gray-50 rounded-xl p-5 text-gray-700 leading-relaxed text-sm max-h-[60vh] overflow-y-auto no-scrollbar">
            {analysis.split('\n').map((line, idx) => (
              <p key={idx} className="mb-2">{line}</p>
            ))}
             <button 
              onClick={() => setAnalysis(null)} // Reset to analyze again if data changes
              className="mt-4 w-full text-indigo-600 font-bold text-sm py-2"
            >
              تحليل جديد
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AiFeedback;
