import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

interface Props {
  totalRevenue: number;
  totalOperating: number;
  totalProduction: number;
  netProfit: number;
}

const COLORS = ['#10B981', '#F59E0B', '#EF4444', '#3B82F6'];

export const Dashboard: React.FC<Props> = ({
  totalRevenue,
  totalOperating,
  totalProduction,
  netProfit,
}) => {
  const totalExpenses = totalOperating + totalProduction;

  const barData = [
    { name: 'Revenue', amount: totalRevenue },
    { name: 'Expenses', amount: totalExpenses },
    { name: 'Profit', amount: netProfit },
  ];

  const pieData = [
    { name: 'Operating', value: totalOperating },
    { name: 'Production', value: totalProduction },
    { name: 'Profit Margin', value: Math.max(0, netProfit) },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 print-break-inside-avoid">
      <div className="bg-white p-4 rounded-lg shadow border border-gray-100 h-[300px]">
        <h3 className="text-sm font-semibold text-gray-500 mb-4 text-center">Financial Overview</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={barData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip 
                formatter={(value: number) => `₦${value.toLocaleString()}`}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Bar dataKey="amount" fill="#3B82F6" radius={[4, 4, 0, 0]}>
              {barData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === 2 && entry.amount < 0 ? '#EF4444' : COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-4 rounded-lg shadow border border-gray-100 h-[300px]">
        <h3 className="text-sm font-semibold text-gray-500 mb-4 text-center">Cost & Profit Breakdown</h3>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => `₦${value.toLocaleString()}`} />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
