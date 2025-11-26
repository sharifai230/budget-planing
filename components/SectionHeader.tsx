import React from 'react';

interface Props {
  number: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const SectionHeader: React.FC<Props> = ({ number, title, subtitle, action }) => {
  return (
    <div className="mb-6 print-break-inside-avoid">
      <div className="flex items-center justify-between border-b pb-2 mb-2 border-gray-200">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">
            {number}
          </span>
          {title}
        </h2>
        {action && <div className="no-print">{action}</div>}
      </div>
      {subtitle && <p className="text-gray-500 text-sm ml-10 italic">{subtitle}</p>}
    </div>
  );
};
