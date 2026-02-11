import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Printer, LogOut, FileText, Download, Search, Calendar, User } from 'lucide-react';

const NHTReport = () => {
    const navigate = useNavigate();
    const [filters, setFilters] = useState({
        employee: '',
        year: '2025',
        format: 'Crystal Report'
    });

    // Sample NHT Contribution Data - 52 weeks per year
    const nhtContributions = Array.from({ length: 52 }, (_, i) => ({
        week: i + 1,
        period: `Week ${i + 1}`,
        grossPay: '57,692.31',
        nhtAmount: '1,153.85',
        date: `2025-${String(Math.floor(i / 4) + 1).padStart(2, '0')}-${String((i % 4) * 7 + 1).padStart(2, '0')}`
    }));

    const employeeData = {
        employeeName: 'John Doe',
        employeeId: 'EMP001',
        trn: '123-456-789',
        nhtRegNo: 'NHT-123456789',
        nisNumber: 'A-1234567',
        year: '2025',
        totalContributions: 52,
        totalAmount: '60,000.00',
        averageWeekly: '1,153.85'
    };

    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans text-xs">
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-2 py-1 flex items-center justify-between">
                <span className="font-bold text-gray-700">NHT Contribution Report - National Housing Trust (Tax Administration Jamaica)</span>
                <div className="flex gap-2">
                    <button className="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold flex items-center gap-1">
                        <Download size={12} />
                        Export PDF
                    </button>
                    <button className="px-3 py-1 bg-green-600 text-white text-[10px] font-bold flex items-center gap-1">
                        <Printer size={12} />
                        Print
                    </button>
                </div>
            </div>

            <div className="flex-1 p-2 sm:p-4 overflow-auto">
                {/* Filters */}
                <div className="bg-white border border-gray-400 p-2 sm:p-3 mb-4 shadow-inner">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                        <div>
                            <label className="text-gray-700 font-bold text-[10px] uppercase">Employee</label>
                            <div className="relative">
                                <Search className="absolute left-2 top-2 text-gray-400" size={12} />
                                <input
                                    type="text"
                                    value={filters.employee}
                                    onChange={(e) => setFilters({ ...filters, employee: e.target.value })}
                                    placeholder="Search by ID, Name or NIS"
                                    className="w-full pl-8 p-1.5 sm:p-1 border border-gray-400 bg-white text-blue-800 font-bold shadow-inner mt-1 text-xs"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="text-gray-700 font-bold text-[10px] uppercase">Year</label>
                            <div className="relative">
                                <Calendar className="absolute left-2 top-2 text-gray-400" size={12} />
                                <input
                                    type="text"
                                    value={filters.year}
                                    onChange={(e) => setFilters({ ...filters, year: e.target.value })}
                                    placeholder="Select Year"
                                    className="w-full pl-8 p-1.5 sm:p-1 border border-gray-400 bg-white text-blue-800 font-bold shadow-inner mt-1 text-xs"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="text-gray-700 font-bold text-[10px] uppercase">Report Format</label>
                            <select
                                value={filters.format}
                                onChange={(e) => setFilters({ ...filters, format: e.target.value })}
                                className="w-full p-1.5 sm:p-1 border border-gray-400 bg-white text-blue-800 font-bold shadow-inner mt-1 text-xs"
                            >
                                <option>Crystal Report</option>
                                <option>PDF</option>
                                <option>Excel</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* NHT Report - Crystal Report Format */}
                <div className="bg-white border border-gray-400 shadow-inner p-4 sm:p-8">
                    <div className="max-w-5xl mx-auto">
                        {/* Header */}
                        <div className="text-center mb-6 sm:mb-8 border-b-2 border-green-900 pb-4">
                            <h1 className="text-xl sm:text-2xl font-black text-green-900 uppercase tracking-widest">National Housing Trust</h1>
                            <h2 className="text-lg sm:text-xl font-black text-green-900 uppercase mt-2">Employee Contribution Report</h2>
                            <p className="text-[10px] font-bold text-gray-500 mt-2">Government of Jamaica</p>
                            <p className="text-[9px] text-gray-400 mt-1">Tax Year: {employeeData.year}</p>
                        </div>

                        {/* Employee Information */}
                        <div className="mb-6 bg-green-50 border border-green-200 p-3 sm:p-4">
                            <h3 className="text-xs sm:text-sm font-black text-green-900 uppercase mb-4 border-l-4 border-green-900 pl-2">Employee Details</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-[10px] sm:text-xs">
                                <div>
                                    <label className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase">Employee Name</label>
                                    <div className="text-xs sm:text-sm font-black text-gray-800 mt-1 flex items-center gap-2">
                                        <User size={14} />
                                        {employeeData.employeeName}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase">Employee ID</label>
                                    <div className="text-xs sm:text-sm font-black text-gray-800 mt-1">{employeeData.employeeId}</div>
                                </div>
                                <div>
                                    <label className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase">NIS Number</label>
                                    <div className="text-xs sm:text-sm font-black text-gray-800 mt-1">{employeeData.nisNumber}</div>
                                </div>
                                <div>
                                    <label className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase">TRN</label>
                                    <div className="text-xs sm:text-sm font-black text-gray-800 mt-1">{employeeData.trn}</div>
                                </div>
                                <div>
                                    <label className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase">NHT Reg. No.</label>
                                    <div className="text-xs sm:text-sm font-black text-gray-800 mt-1">{employeeData.nhtRegNo || employeeData.trn}</div>
                                </div>
                            </div>
                            <p className="text-[8px] sm:text-[9px] text-gray-500 mt-3 opacity-70">Select year above to view contributions for prior years. Tax Administration Jamaica.</p>
                        </div>

                        {/* Summary */}
                        <div className="mb-6 bg-blue-50 border border-blue-200 p-3 sm:p-4">
                            <h3 className="text-xs sm:text-sm font-black text-blue-900 uppercase mb-3">Annual Summary - {employeeData.year}</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                <div className="border-b sm:border-b-0 pb-2 sm:pb-0 border-blue-100">
                                    <label className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase block mb-1">Total Contributions</label>
                                    <div className="text-sm sm:text-lg font-black text-blue-900">{employeeData.totalContributions} weeks</div>
                                </div>
                                <div className="border-b sm:border-b-0 pb-2 sm:pb-0 border-blue-100">
                                    <label className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase block mb-1">Total Amount</label>
                                    <div className="text-sm sm:text-lg font-black text-green-700">${employeeData.totalAmount}</div>
                                </div>
                                <div>
                                    <label className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase block mb-1">Average Weekly</label>
                                    <div className="text-sm sm:text-lg font-black text-blue-900">${employeeData.averageWeekly}</div>
                                </div>
                                <div>
                                    <label className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase block mb-1">Contribution Rate</label>
                                    <div className="text-sm sm:text-lg font-black text-blue-900">2% of Gross</div>
                                </div>
                            </div>
                        </div>

                        {/* Weekly Contributions Table */}
                        <div className="mb-6">
                            <h3 className="text-xs sm:text-sm font-black text-green-900 uppercase mb-4 border-l-4 border-green-900 pl-2">
                                Weekly Contributions Breakdown (52 Weeks)
                            </h3>
                            <div className="border border-gray-300 max-h-96 overflow-auto">
                                <table className="w-full text-[9px] sm:text-[10px] min-w-[500px]">
                                    <thead className="bg-green-900 text-white sticky top-0">
                                        <tr>
                                            <th className="p-2 text-left font-black">Week</th>
                                            <th className="p-2 text-left font-black">Period</th>
                                            <th className="p-2 text-left font-black">Date</th>
                                            <th className="p-2 text-right font-black">Gross Pay</th>
                                            <th className="p-2 text-right font-black">NHT Amount (2%)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {nhtContributions.map((contrib, idx) => (
                                            <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-green-50'}>
                                                <td className="p-2 font-bold">{contrib.week}</td>
                                                <td className="p-2">{contrib.period}</td>
                                                <td className="p-2">{contrib.date}</td>
                                                <td className="p-2 text-right">${contrib.grossPay}</td>
                                                <td className="p-2 text-right font-black text-green-700">${contrib.nhtAmount}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    <tfoot className="bg-green-900 text-white font-black">
                                        <tr>
                                            <td colSpan="3" className="p-2 text-right uppercase">Total</td>
                                            <td className="p-2 text-right">$3,000,000.00</td>
                                            <td className="p-2 text-right">${employeeData.totalAmount}</td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </div>

                        {/* Footer Note */}
                        <div className="mt-6 p-4 border border-gray-300 bg-yellow-50">
                            <p className="text-[10px] font-bold text-gray-700 italic">
                                <strong>Note:</strong> This report shows all NHT contributions made during the tax year {employeeData.year}.
                                Contributions are calculated at 2% of gross pay for each pay period. This document can be used for
                                NHT benefit claims and mortgage applications.
                            </p>
                        </div>

                        {/* Footer */}
                        <div className="mt-6 text-center text-[9px] text-gray-400 italic">
                            <p>Generated by HRM Payroll Pro - Crystal Reports Format</p>
                            <p className="mt-1">National Housing Trust - Official Contribution Record</p>
                        </div>
                    </div>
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

export default NHTReport;

