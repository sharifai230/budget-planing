import React from 'react';
import { LineItem } from '../types';
import { Plus, Trash2 } from 'lucide-react';

interface Props {
  items: LineItem[];
  setItems: (items: LineItem[]) => void;
  currencySymbol?: string;
}

export const FinancialTable: React.FC<Props> = ({ items, setItems, currencySymbol = '₦' }) => {
  const handleAddRow = () => {
    const newItem: LineItem = {
      id: crypto.randomUUID(),
      name: '',
      monthly: 0,
      yearly: 0,
    };
    setItems([...items, newItem]);
  };

  const handleChange = (id: string, field: keyof LineItem, value: string | number) => {
    setItems(items.map(item => {
      if (item.id !== id) return item;
      
      const updates: Partial<LineItem> = { [field]: value };
      
      // Auto-calculate yearly if monthly changes (convenience)
      if (field === 'monthly') {
        updates.yearly = Number(value) * 12;
      }
      
      return { ...item, ...updates };
    }));
  };

  const handleDelete = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  const totalMonthly = items.reduce((sum, item) => sum + item.monthly, 0);
  const totalYearly = items.reduce((sum, item) => sum + item.yearly, 0);

  return (
    <div className="overflow-x-auto print-break-inside-avoid">
      <table className="w-full text-sm text-left text-gray-700">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
          <tr>
            <th className="px-4 py-3 w-1/2">Item / Source</th>
            <th className="px-4 py-3 text-right">Monthly ({currencySymbol})</th>
            <th className="px-4 py-3 text-right">Yearly ({currencySymbol})</th>
            <th className="px-4 py-3 w-10 text-center no-print">Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="bg-white border-b hover:bg-gray-50">
              <td className="px-4 py-2">
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => handleChange(item.id, 'name', e.target.value)}
                  placeholder="e.g. Sales, Rent"
                  className="w-full bg-transparent focus:outline-none border-b border-transparent focus:border-blue-500 transition-colors"
                />
              </td>
              <td className="px-4 py-2">
                <input
                  type="number"
                  value={item.monthly || ''}
                  onChange={(e) => handleChange(item.id, 'monthly', parseFloat(e.target.value) || 0)}
                  className="w-full text-right bg-transparent focus:outline-none border-b border-transparent focus:border-blue-500"
                />
              </td>
              <td className="px-4 py-2">
                <input
                  type="number"
                  value={item.yearly || ''}
                  onChange={(e) => handleChange(item.id, 'yearly', parseFloat(e.target.value) || 0)}
                  className="w-full text-right bg-transparent focus:outline-none border-b border-transparent focus:border-blue-500"
                />
              </td>
              <td className="px-4 py-2 text-center no-print">
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-red-500 hover:text-red-700 p-1"
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
          <tr className="bg-gray-100 font-bold">
            <td className="px-4 py-3 text-right">TOTAL</td>
            <td className="px-4 py-3 text-right text-blue-700">{currencySymbol}{totalMonthly.toLocaleString()}</td>
            <td className="px-4 py-3 text-right text-blue-700">{currencySymbol}{totalYearly.toLocaleString()}</td>
            <td className="no-print"></td>
          </tr>
        </tbody>
      </table>
      <button
        onClick={handleAddRow}
        className="mt-2 flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium px-4 py-2 no-print"
      >
        <Plus size={16} /> Add Row
      </button>
    </div>
  );
};
