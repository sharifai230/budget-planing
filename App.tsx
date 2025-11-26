import React, { useState, useEffect } from 'react';
import { BudgetData, LineItem, CapitalItem, AIAnalysisResult } from './types';
import { FinancialTable } from './components/FinancialTable';
import { SectionHeader } from './components/SectionHeader';
import { Dashboard } from './components/Dashboard';
import { analyzeBudget } from './services/gemini';
import { Printer, Save, BrainCircuit, Loader2, Download } from 'lucide-react';

const initialBudget: BudgetData = {
  businessInfo: {
    name: '',
    industry: '',
    year: new Date().getFullYear().toString(),
    preparedBy: '',
    date: new Date().toISOString().split('T')[0],
  },
  revenue: [
    { id: '1', name: 'Product Sales', monthly: 0, yearly: 0 },
    { id: '2', name: 'Service Revenue', monthly: 0, yearly: 0 },
  ],
  operatingExpenses: [
    { id: '1', name: 'Staff Salaries', monthly: 0, yearly: 0 },
    { id: '2', name: 'Rent', monthly: 0, yearly: 0 },
    { id: '3', name: 'Utilities', monthly: 0, yearly: 0 },
  ],
  productionExpenses: [
    { id: '1', name: 'Raw Materials', monthly: 0, yearly: 0 },
  ],
  capitalExpenditures: [
    { id: '1', name: 'Company Vehicle', cost: 0, lifetime: '5 years' },
  ],
  risks: {
    risingMaterialCost: '',
    unexpectedExpenses: '',
    cashFlowProblems: '',
    currencyFluctuations: '',
    contingencyFund: 0,
  },
  goals: {
    revenueIncreasePercent: 0,
    expenseReductionPercent: 0,
    newMarket: '',
    newEquipment: '',
  },
  monitoring: {
    reviewFrequency: 'Monthly',
    responsibleOfficer: 'Finance Manager',
  },
};

const App: React.FC = () => {
  const [budget, setBudget] = useState<BudgetData>(initialBudget);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<AIAnalysisResult | null>(null);

  // Totals Calculation
  const totalRevenue = budget.revenue.reduce((acc, item) => acc + item.yearly, 0);
  const totalOperating = budget.operatingExpenses.reduce((acc, item) => acc + item.yearly, 0);
  const totalProduction = budget.productionExpenses.reduce((acc, item) => acc + item.yearly, 0);
  const totalCapital = budget.capitalExpenditures.reduce((acc, item) => acc + item.cost, 0);
  const totalExpenses = totalOperating + totalProduction;
  const netProfit = totalRevenue - totalExpenses;

  // Handlers
  const handleInfoChange = (field: keyof typeof budget.businessInfo, value: string) => {
    setBudget(prev => ({ ...prev, businessInfo: { ...prev.businessInfo, [field]: value } }));
  };

  const handleRiskChange = (field: keyof typeof budget.risks, value: string | number) => {
    setBudget(prev => ({ ...prev, risks: { ...prev.risks, [field]: value } }));
  };

  const handleGoalChange = (field: keyof typeof budget.goals, value: string | number) => {
    setBudget(prev => ({ ...prev, goals: { ...prev.goals, [field]: value } }));
  };
  
  const handleCapitalChange = (id: string, field: keyof CapitalItem, value: string | number) => {
    setBudget(prev => ({
        ...prev,
        capitalExpenditures: prev.capitalExpenditures.map(item => 
            item.id === id ? { ...item, [field]: value } : item
        )
    }));
  };

  const addCapitalItem = () => {
      setBudget(prev => ({
          ...prev,
          capitalExpenditures: [...prev.capitalExpenditures, { id: crypto.randomUUID(), name: '', cost: 0, lifetime: '' }]
      }));
  };

  const removeCapitalItem = (id: string) => {
      setBudget(prev => ({
          ...prev,
          capitalExpenditures: prev.capitalExpenditures.filter(item => item.id !== id)
      }));
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setAiResult(null);
    try {
      const result = await analyzeBudget(budget);
      setAiResult(result);
    } catch (e) {
      alert("Failed to analyze budget. Please check your API Key and internet connection.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10 no-print shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 3.659c0 3.074-1.8 6-6 6a4.402 4.402 0 01-2.169-.572L3 17v.012l6.8-6.8a2 2 0 000-2.828L9 7z"></path></svg>
            </div>
            <h1 className="text-xl font-bold text-gray-900">SmartBiz Planner</h1>
          </div>
          <div className="flex items-center gap-3">
            <button 
                onClick={handleAnalyze} 
                disabled={isAnalyzing}
                className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
            >
              {isAnalyzing ? <Loader2 className="animate-spin" size={18} /> : <BrainCircuit size={18} />}
              AI Analyze
            </button>
            <button onClick={handlePrint} className="flex items-center gap-2 bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              <Printer size={18} />
              Print / PDF
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Business Info Header */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8 print:shadow-none print:border-none">
          <SectionHeader number="1" title="Business Information" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
              <input 
                type="text" 
                value={budget.businessInfo.name} 
                onChange={(e) => handleInfoChange('name', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                placeholder="Enter business name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
              <input 
                type="text" 
                value={budget.businessInfo.industry} 
                onChange={(e) => handleInfoChange('industry', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                placeholder="e.g. Retail, Tech, Agriculture"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Budget Year</label>
                <input 
                    type="number" 
                    value={budget.businessInfo.year} 
                    onChange={(e) => handleInfoChange('year', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md" 
                />
               </div>
               <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input 
                    type="date" 
                    value={budget.businessInfo.date} 
                    onChange={(e) => handleInfoChange('date', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md" 
                />
               </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Prepared By</label>
              <input 
                type="text" 
                value={budget.businessInfo.preparedBy} 
                onChange={(e) => handleInfoChange('preparedBy', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md" 
              />
            </div>
          </div>
        </div>

        {/* Dashboard Visuals */}
        <Dashboard 
          totalRevenue={totalRevenue} 
          totalOperating={totalOperating} 
          totalProduction={totalProduction} 
          netProfit={netProfit} 
        />

        {/* AI Analysis Result (Collapsible or Conditionally Rendered) */}
        {aiResult && (
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 mb-8 print-break-inside-avoid">
            <h2 className="text-lg font-bold text-purple-900 flex items-center gap-2 mb-4">
              <BrainCircuit className="text-purple-600" /> AI Financial Assessment
            </h2>
            <div className="space-y-4 text-purple-900">
              <div>
                <h4 className="font-semibold text-sm uppercase tracking-wide opacity-75">Risk Analysis</h4>
                <p className="mt-1 bg-white p-3 rounded-md shadow-sm text-sm border border-purple-100">{aiResult.riskAssessment}</p>
              </div>
              <div>
                <h4 className="font-semibold text-sm uppercase tracking-wide opacity-75">Strategic Advice</h4>
                <p className="mt-1 bg-white p-3 rounded-md shadow-sm text-sm border border-purple-100">{aiResult.strategicAdvice}</p>
              </div>
              <div>
                <h4 className="font-semibold text-sm uppercase tracking-wide opacity-75">Suggestions</h4>
                <ul className="mt-1 bg-white p-3 rounded-md shadow-sm text-sm list-disc pl-5 border border-purple-100">
                  {aiResult.suggestions.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 print:block">
            {/* Revenue Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 print:shadow-none print:border-none print:break-inside-avoid">
            <SectionHeader number="2" title="Income (Revenue)" subtitle="Estimate all business income." />
            <FinancialTable 
                items={budget.revenue} 
                setItems={(items) => setBudget(prev => ({ ...prev, revenue: items }))} 
            />
            </div>

            {/* Operating Expenses Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 print:shadow-none print:border-none print:break-inside-avoid">
            <SectionHeader number="3" title="Operating Expenses" subtitle="Daily operational costs." />
            <FinancialTable 
                items={budget.operatingExpenses} 
                setItems={(items) => setBudget(prev => ({ ...prev, operatingExpenses: items }))} 
            />
            </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 print:block">
            {/* Production Expenses Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 print:shadow-none print:border-none print:break-inside-avoid">
                <SectionHeader number="4" title="Production Expenses" subtitle="Costs for goods/projects." />
                <FinancialTable 
                    items={budget.productionExpenses} 
                    setItems={(items) => setBudget(prev => ({ ...prev, productionExpenses: items }))} 
                />
            </div>

            {/* Capital Expenditures */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 print:shadow-none print:border-none print:break-inside-avoid">
                <SectionHeader number="5" title="Capital Expenditures" subtitle="Long-term investments." />
                <table className="w-full text-sm text-left text-gray-700 mb-4">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th className="px-4 py-3">Asset</th>
                            <th className="px-4 py-3 text-right">Cost (₦)</th>
                            <th className="px-4 py-3 text-right">Lifetime</th>
                            <th className="px-4 py-3 w-10 no-print"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {budget.capitalExpenditures.map(item => (
                            <tr key={item.id} className="border-b">
                                <td className="px-4 py-2">
                                    <input type="text" value={item.name} onChange={(e) => handleCapitalChange(item.id, 'name', e.target.value)} className="w-full bg-transparent outline-none border-b border-transparent focus:border-blue-500" placeholder="Item name" />
                                </td>
                                <td className="px-4 py-2">
                                    <input type="number" value={item.cost || ''} onChange={(e) => handleCapitalChange(item.id, 'cost', parseFloat(e.target.value) || 0)} className="w-full text-right bg-transparent outline-none border-b border-transparent focus:border-blue-500" />
                                </td>
                                <td className="px-4 py-2">
                                    <input type="text" value={item.lifetime} onChange={(e) => handleCapitalChange(item.id, 'lifetime', e.target.value)} className="w-full text-right bg-transparent outline-none border-b border-transparent focus:border-blue-500" />
                                </td>
                                <td className="px-4 py-2 text-center no-print">
                                    <button onClick={() => removeCapitalItem(item.id)} className="text-red-500 hover:text-red-700"><Loader2 className="opacity-0" size={0} /><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button>
                                </td>
                            </tr>
                        ))}
                        <tr className="bg-gray-100 font-bold">
                            <td className="px-4 py-3 text-right">TOTAL CAPEX</td>
                            <td className="px-4 py-3 text-right text-blue-700">₦{totalCapital.toLocaleString()}</td>
                            <td colSpan={2}></td>
                        </tr>
                    </tbody>
                </table>
                <button onClick={addCapitalItem} className="text-sm text-blue-600 hover:text-blue-800 font-medium px-4 no-print">+ Add Asset</button>
            </div>
        </div>

        {/* Profitability Summary */}
        <div className="mt-8 bg-gradient-to-r from-gray-900 to-gray-800 text-white p-6 rounded-xl shadow-lg print:break-inside-avoid print:bg-none print:text-black print:border print:border-gray-900">
          <SectionHeader number="6" title="Profitability Calculation" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
                <p className="text-gray-400 text-sm mb-1">Total Revenue</p>
                <p className="text-2xl font-bold text-green-400">₦{totalRevenue.toLocaleString()}</p>
            </div>
            <div>
                <p className="text-gray-400 text-sm mb-1">Total Expenses (Ops + Prod)</p>
                <p className="text-2xl font-bold text-red-400">₦{totalExpenses.toLocaleString()}</p>
            </div>
            <div className="md:text-right border-t md:border-t-0 md:border-l border-gray-700 pt-4 md:pt-0 md:pl-8">
                <p className="text-gray-400 text-sm mb-1">NET PROFIT / LOSS</p>
                <p className={`text-4xl font-extrabold ${netProfit >= 0 ? 'text-green-400' : 'text-red-500'}`}>
                    ₦{netProfit.toLocaleString()}
                </p>
            </div>
          </div>
        </div>

        {/* Risk & Goals Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 print:block">
            {/* Risk Assessment */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 print:break-inside-avoid">
                <SectionHeader number="7" title="Risk Assessment" subtitle="Identify threats and plans." />
                <div className="space-y-4">
                    {[
                        { key: 'risingMaterialCost', label: 'Rising Cost of Materials' },
                        { key: 'unexpectedExpenses', label: 'Unexpected Expenses' },
                        { key: 'cashFlowProblems', label: 'Cash Flow Problems' },
                    ].map((risk) => (
                        <div key={risk.key}>
                            <label className="text-xs font-semibold text-gray-500 uppercase">{risk.label}</label>
                            <textarea 
                                rows={2}
                                className="w-full mt-1 p-2 bg-gray-50 border border-gray-200 rounded text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                                value={(budget.risks as any)[risk.key]}
                                onChange={(e) => handleRiskChange(risk.key as keyof typeof budget.risks, e.target.value)}
                            />
                        </div>
                    ))}
                     <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase">Recommended Contingency Fund (10%)</label>
                        <div className="w-full mt-1 p-3 bg-blue-50 border border-blue-100 rounded text-blue-800 font-bold">
                            ₦{Math.round(totalExpenses * 0.1).toLocaleString()}
                        </div>
                    </div>
                </div>
            </div>

             {/* Goals & Monitoring */}
             <div className="space-y-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 print:break-inside-avoid">
                    <SectionHeader number="8" title="Financial Goals" />
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-700 w-1/3">Increase Revenue by</span>
                            <div className="flex items-center w-2/3">
                                <input type="number" value={budget.goals.revenueIncreasePercent || ''} onChange={e => handleGoalChange('revenueIncreasePercent', parseFloat(e.target.value))} className="w-20 p-1 border-b border-gray-300 text-center outline-none" />
                                <span className="ml-2">%</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-700 w-1/3">Reduce Expenses by</span>
                            <div className="flex items-center w-2/3">
                                <input type="number" value={budget.goals.expenseReductionPercent || ''} onChange={e => handleGoalChange('expenseReductionPercent', parseFloat(e.target.value))} className="w-20 p-1 border-b border-gray-300 text-center outline-none" />
                                <span className="ml-2">%</span>
                            </div>
                        </div>
                        <div>
                            <label className="text-sm text-gray-700 block mb-1">Expand to New Market</label>
                            <input type="text" value={budget.goals.newMarket} onChange={e => handleGoalChange('newMarket', e.target.value)} className="w-full p-2 bg-gray-50 border-b border-gray-300 outline-none text-sm" placeholder="Target location..." />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 print:break-inside-avoid">
                    <SectionHeader number="9" title="Monitoring & Review" />
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Review Frequency</label>
                            <select 
                                value={budget.monitoring.reviewFrequency}
                                onChange={(e) => setBudget(prev => ({...prev, monitoring: {...prev.monitoring, reviewFrequency: e.target.value as any}}))}
                                className="w-full p-2 border border-gray-300 rounded bg-white text-sm"
                            >
                                <option>Weekly</option>
                                <option>Monthly</option>
                                <option>Quarterly</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Responsible Officer</label>
                             <select 
                                value={budget.monitoring.responsibleOfficer}
                                onChange={(e) => setBudget(prev => ({...prev, monitoring: {...prev.monitoring, responsibleOfficer: e.target.value}}))}
                                className="w-full p-2 border border-gray-300 rounded bg-white text-sm"
                            >
                                <option>Finance Manager</option>
                                <option>Accountant</option>
                                <option>Admin Officer</option>
                            </select>
                        </div>
                    </div>
                </div>
             </div>
        </div>

      </main>
    </div>
  );
};

export default App;
