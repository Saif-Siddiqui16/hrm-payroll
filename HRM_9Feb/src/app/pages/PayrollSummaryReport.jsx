import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Printer, LogOut, FileText, Download } from 'lucide-react';

const PayrollSummaryReport = ({ individual = false }) => {
    const navigate = useNavigate();
    const [filters, setFilters] = useState({
        payPeriod: '3',
        ofYear: '2026',
        department: '',
        branch: '',
        employee: ''
    });
    const [isGenerating, setIsGenerating] = useState(false);
    const [reportGeneratedAt, setReportGeneratedAt] = useState(null);

    const handleGenerate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setIsGenerating(false);
            setReportGeneratedAt(new Date().toLocaleString());
            alert("SUCCESS: Master Payroll Summary generated for the selected criteria.");
        }, 1500);
    };

    const handleExport = () => {
        alert("PREPARING EXPORT: Formatting summary data for Excel (XLSX) / CSV...");
        const csvContent = "Category,Count,Amount\n" +
            summaryData.map(s => `${s.category},${s.count},${s.amount.replace(/,/g, '')}`).join("\n");

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `Payroll_Summary_${filters.ofYear}_P${filters.payPeriod}.csv`);
        link.click();
    };

    const handlePrint = () => {
        alert("PREPARING PRINT: Opening system print dialog for Master Summary report...");
        window.print();
    };

    const summaryData = [
        { category: 'Total Employees', count: 145, amount: '0.00' },
        { category: 'Gross Payroll', count: 0, amount: '8,450,000.00' },
        { category: 'NIS Deductions', count: 0, amount: '253,500.00' },
        { category: 'NHT Deductions', count: 0, amount: '169,000.00' },
        { category: 'PAYE Deductions', count: 0, amount: '1,245,600.00' },
        { category: 'Education Tax', count: 0, amount: '184,425.00' },
        { category: 'Pension Contributions', count: 0, amount: '422,500.00' },
        { category: 'Net Pay', count: 0, amount: '6,175,975.00' }
    ];

    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans text-xs">
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-2 py-1 flex items-center justify-between">
                <span className="font-bold text-gray-700">
                    {individual ? 'Individual Employee Payroll Summary' : 'Company Payroll Summary Report (Year-to-Date)'}
                </span>
                <div className="flex gap-2 no-print">
                    <button
                        onClick={handleExport}
                        className="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold flex items-center gap-1 hover:bg-blue-700 active:scale-95 transition-all shadow-sm"
                    >
                        <Download size={12} />
                        Export CSV
                    </button>
                    <button
                        onClick={handlePrint}
                        className="px-3 py-1 bg-green-600 text-white text-[10px] font-bold flex items-center gap-1 hover:bg-green-700 active:scale-95 transition-all shadow-sm"
                    >
                        <Printer size={12} />
                        Print PDF
                    </button>
                </div>
            </div>

            <div className="flex-1 p-4 overflow-auto">
                {/* Filters */}
                <div className="bg-white border border-gray-400 p-3 mb-4 shadow-inner">
                    <div className="grid grid-cols-4 gap-4">
                        <div>
                            <label className="text-gray-700 font-bold text-[10px] uppercase">Pay Period</label>
                            <select
                                value={filters.payPeriod}
                                onChange={(e) => setFilters({ ...filters, payPeriod: e.target.value })}
                                className="w-full p-1 border border-gray-400 bg-white text-blue-800 font-bold shadow-inner mt-1"
                            >
                                <option value="1">Period 1</option>
                                <option value="2">Period 2</option>
                                <option value="3">Period 3</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-gray-700 font-bold text-[10px] uppercase">Year</label>
                            <input
                                type="text"
                                value={filters.ofYear}
                                onChange={(e) => setFilters({ ...filters, ofYear: e.target.value })}
                                className="w-full p-1 border border-gray-400 bg-white text-blue-800 font-bold shadow-inner mt-1"
                            />
                        </div>
                        <div>
                            <label className="text-gray-700 font-bold text-[10px] uppercase">Department</label>
                            <select
                                value={filters.department}
                                onChange={(e) => setFilters({ ...filters, department: e.target.value })}
                                className="w-full p-1 border border-gray-400 bg-white text-blue-800 font-bold shadow-inner mt-1"
                            >
                                <option value="">All Departments</option>
                                <option value="IT">IT</option>
                                <option value="HR">HR</option>
                                <option value="Finance">Finance</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-gray-700 font-bold text-[10px] uppercase">Branch</label>
                            <select
                                value={filters.branch}
                                onChange={(e) => setFilters({ ...filters, branch: e.target.value })}
                                className="w-full p-1 border border-gray-400 bg-white text-blue-800 font-bold shadow-inner mt-1"
                            >
                                <option value="">All Branches</option>
                                <option value="Main">Main Branch</option>
                                <option value="West">West Branch</option>
                            </select>
                        </div>
                        {individual && (
                            <div>
                                <label className="text-gray-700 font-bold text-[10px] uppercase">Employee</label>
                                <input
                                    type="text"
                                    value={filters.employee}
                                    onChange={(e) => setFilters({ ...filters, employee: e.target.value })}
                                    placeholder="Employee ID or Name"
                                    className="w-full p-1 border border-gray-400 bg-white text-blue-800 font-bold shadow-inner mt-1 text-[10px]"
                                />
                            </div>
                        )}
                        <div className="flex items-end">
                            <button
                                onClick={handleGenerate}
                                disabled={isGenerating}
                                className={`w-full p-1.5 font-black uppercase text-[10px] flex items-center justify-center gap-2 shadow-md transition-all ${isGenerating ? 'bg-gray-200 text-gray-500' : 'bg-blue-900 text-white hover:bg-black active:translate-y-0.5'}`}
                            >
                                {isGenerating ? (
                                    <>
                                        <FileText size={14} className="animate-pulse" />
                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        <FileText size={14} />
                                        Generate Summary
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Report Content */}
                <div className="bg-white border border-gray-400 shadow-inner p-4">
                    <div className="mb-4 text-center relative">
                        <h2 className="text-lg font-black text-blue-900 uppercase">
                            {individual ? 'Individual Employee Summary' : 'Company Year-to-Date Summary'}
                        </h2>
                        <p className="text-[10px] text-gray-600">
                            {individual ? `Employee: ${filters.employee || 'All'}` : `Period ${filters.payPeriod} - ${filters.ofYear}`}
                        </p>
                        <p className="text-[9px] text-gray-500 italic mt-1">Crystal Reports Format</p>
                        {reportGeneratedAt && (
                            <span className="absolute top-0 right-0 text-[8px] font-bold text-green-600 uppercase italic">
                                Verified: {reportGeneratedAt}
                            </span>
                        )}
                    </div>

                    <table className="w-full border-collapse">
                        <thead className="bg-[#D4D0C8]">
                            <tr>
                                <th className="border p-2 text-left font-bold">Category</th>
                                <th className="border p-2 text-right font-bold">Count</th>
                                <th className="border p-2 text-right font-bold">Amount (JMD)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {summaryData.map((row, idx) => (
                                <tr key={idx} className={idx % 2 === 0 ? 'bg-blue-50' : 'bg-white'}>
                                    <td className="border p-2 font-bold">{row.category}</td>
                                    <td className="border p-2 text-right">{row.count}</td>
                                    <td className="border p-2 text-right font-black">${row.amount}</td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot className="bg-blue-900 text-white">
                            <tr>
                                <td className="border p-2 font-black uppercase" colSpan="2">Total Net Payroll</td>
                                <td className="border p-2 text-right font-black">$6,175,975.00</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>

                <div className="flex gap-2 mt-4">
                    <button onClick={() => navigate(-1)} className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white">
                        <LogOut size={16} />
                        Exit
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PayrollSummaryReport;

