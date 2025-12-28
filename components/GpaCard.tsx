import React from 'react';
import { ScaleType } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface GpaCardProps {
  gpa: number;
  scale: ScaleType;
  totalCredits: number;
}

const GpaCard: React.FC<GpaCardProps> = ({ gpa, scale, totalCredits }) => {
  const percentage = (gpa / scale) * 100;
  
  // Data for the semi-circle gauge
  const data = [
    { name: 'Score', value: gpa },
    { name: 'Remaining', value: scale - gpa },
  ];

  let statusColor = '#3b82f6'; // Blue
  let statusText = 'جيد';

  if (percentage >= 90) { statusColor = '#10b981'; statusText = 'ممتاز'; } // Emerald
  else if (percentage >= 80) { statusColor = '#3b82f6'; statusText = 'جيد جداً'; } // Blue
  else if (percentage >= 70) { statusColor = '#f59e0b'; statusText = 'جيد'; } // Amber
  else if (percentage >= 60) { statusColor = '#f97316'; statusText = 'مقبول'; } // Orange
  else { statusColor = '#ef4444'; statusText = 'بحاجة لتحسين'; } // Red

  return (
    <div className="bg-white rounded-3xl shadow-xl p-6 mb-6 relative overflow-hidden">
      <div className={`absolute top-0 left-0 w-full h-2 bg-${statusColor.replace('#', '')}`}></div>
      
      <div className="flex justify-between items-start mb-2">
        <div>
          <h2 className="text-gray-500 text-sm font-semibold">المعدل التراكمي</h2>
          <div className="flex items-baseline gap-1">
             <span className="text-5xl font-bold text-gray-800" style={{ color: statusColor }}>
              {gpa.toFixed(2)}
            </span>
            <span className="text-gray-400 text-lg">/ {scale}</span>
          </div>
        </div>
        <div className="text-left">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-1`} style={{ backgroundColor: statusColor }}>
            {statusText}
          </span>
          <p className="text-xs text-gray-400 mt-1">{totalCredits} ساعة معتمدة</p>
        </div>
      </div>

      {/* Mini Visual Gauge */}
      <div className="h-4 w-full bg-gray-100 rounded-full mt-4 overflow-hidden">
        <div 
          className="h-full transition-all duration-1000 ease-out rounded-full"
          style={{ width: `${percentage}%`, backgroundColor: statusColor }}
        ></div>
      </div>
    </div>
  );
};

export default GpaCard;
