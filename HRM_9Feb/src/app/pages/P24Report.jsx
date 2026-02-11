import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Printer, LogOut, FileText, Download, Search, User } from 'lucide-react';

const P24Report = () => {
    const navigate = useNavigate();
    const [filters, setFilters] = useState({
        employee: '',
        year: '2025',
        format: 'Crystal Report'
    });

    // Sample P24 data - Year End Certificate
    const p24Data = {
        employeeName: 'John Doe',
        employeeId: 'EMP001',
        trn: '123-456-789',
        nisNumber: 'A-1234567',
        year: '2025',
        grossPay: '3,000,000.00',
        nisDeductions: '90,000.00',
        nhtDeductions: '60,000.00',
        payeDeductions: '450,000.00',
        educationTax: '65,475.00',
        pensionContributions: '150,000.00',
        netPay: '2,184,525.00',
        periods: 12
    };

    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans text-xs">
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-2 py-1 flex items-center justify-between">
                <span className="font-bold text-gray-700">P24 - Year End Certificate (Tax Administration Jamaica)</span>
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
                                    placeholder="Search by ID or Name"
                                    className="w-full pl-8 p-1.5 sm:p-1 border border-gray-400 bg-white text-blue-800 font-bold shadow-inner mt-1 text-xs"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="text-gray-700 font-bold text-[10px] uppercase">Tax Year</label>
                            <input
                                type="text"
                                value={filters.year}
                                onChange={(e) => setFilters({ ...filters, year: e.target.value })}
                                className="w-full p-1.5 sm:p-1 border border-gray-400 bg-white text-blue-800 font-bold shadow-inner mt-1 text-xs"
                            />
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

                {/* P24 Certificate - Crystal Report Format */}
                <div className="bg-white border border-gray-400 shadow-inner p-4 sm:p-8">
                    <div className="max-w-4xl mx-auto">
                        {/* Header */}
                        <div className="text-center mb-6 sm:mb-8 border-b-2 border-blue-900 pb-4">
                            <h1 className="text-xl sm:text-2xl font-black text-blue-900 uppercase tracking-widest">Government of Jamaica</h1>
                            <h2 className="text-lg sm:text-xl font-black text-blue-900 uppercase mt-2">P24 - Year End Certificate</h2>
                            <p className="text-[10px] font-bold text-gray-500 mt-2">Tax Administration Jamaica (TAJ)</p>
                            <p className="text-[9px] text-gray-400 mt-1">Form Code: GOJ-P24-V2</p>
                        </div>

                        {/* Employee Information */}
                        <div className="mb-6">
                            <h3 className="text-xs sm:text-sm font-black text-blue-900 uppercase mb-4 border-l-4 border-blue-900 pl-2">Employee Information</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                <div>
                                    <label className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase">Full Name</label>
                                    <div className="text-xs sm:text-sm font-black text-gray-800 mt-1">{p24Data.employeeName}</div>
                                </div>
                                <div>
                                    <label className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase">Employee ID</label>
                                    <div className="text-xs sm:text-sm font-black text-gray-800 mt-1">{p24Data.employeeId}</div>
                                </div>
                                <div>
                                    <label className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase">TRN (Tax Registration Number)</label>
                                    <div className="text-xs sm:text-sm font-black text-gray-800 mt-1">{p24Data.trn}</div>
                                </div>
                                <div>
                                    <label className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase">NIS Number</label>
                                    <div className="text-xs sm:text-sm font-black text-gray-800 mt-1">{p24Data.nisNumber}</div>
                                </div>
                            </div>
                        </div>

                        {/* Year End Summary */}
                        <div className="mb-6">
                            <h3 className="text-sm font-black text-blue-900 uppercase mb-4 border-l-4 border-blue-900 pl-2">Year End Summary - {p24Data.year}</h3>
                            <div className="bg-gray-50 border border-gray-300 p-4">
                                <table className="w-full">
                                    <thead className="bg-blue-900 text-white">
                                        <tr>
                                            <th className="p-2 text-left font-black text-[10px] uppercase">Description</th>
                                            <th className="p-2 text-right font-black text-[10px] uppercase">Amount (JMD)</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-xs font-bold">
                                        <tr className="border-b border-gray-200">
                                            <td className="p-2">Gross Pay ({p24Data.periods} periods)</td>
                                            <td className="p-2 text-right">${p24Data.grossPay}</td>
                                        </tr>
                                        <tr className="border-b border-gray-200 bg-blue-50">
                                            <td className="p-2">Less: NIS Deductions (3%)</td>
                                            <td className="p-2 text-right">(${p24Data.nisDeductions})</td>
                                        </tr>
                                        <tr className="border-b border-gray-200 bg-blue-50">
                                            <td className="p-2">Less: NHT Deductions (2%)</td>
                                            <td className="p-2 text-right">(${p24Data.nhtDeductions})</td>
                                        </tr>
                                        <tr className="border-b border-gray-200 bg-red-50">
                                            <td className="p-2">Less: PAYE Deductions</td>
                                            <td className="p-2 text-right">(${p24Data.payeDeductions})</td>
                                        </tr>
                                        <tr className="border-b border-gray-200 bg-red-50">
                                            <td className="p-2">Less: Education Tax (2.25%)</td>
                                            <td className="p-2 text-right">(${p24Data.educationTax})</td>
                                        </tr>
                                        <tr className="border-b border-gray-200 bg-yellow-50">
                                            <td className="p-2">Less: Pension Contributions</td>
                                            <td className="p-2 text-right">(${p24Data.pensionContributions})</td>
                                        </tr>
                                        <tr className="bg-green-100 font-black">
                                            <td className="p-2">Net Pay</td>
                                            <td className="p-2 text-right text-green-800">${p24Data.netPay}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Certification */}
                        <div className="mt-8 p-3 sm:p-4 border-2 border-dashed border-gray-300 bg-gray-50">
                            <p className="text-[9px] sm:text-[10px] font-black text-gray-500 uppercase mb-2">Certification Statement</p>
                            <p className="text-[10px] sm:text-[11px] text-gray-700 leading-relaxed font-bold italic">
                                I hereby certify that the information contained in this P24 Certificate is true and correct to the best of my knowledge,
                                and has been computed in accordance with the Tax Administration Act of Jamaica.
                            </p>
                            <div className="mt-6 flex flex-col sm:flex-row justify-between items-center sm:items-end border-t border-gray-300 pt-4 gap-4 sm:gap-0">
                                <div className="w-full sm:w-48 border-b-2 border-gray-400 h-8 flex items-end justify-center text-[8px] sm:text-[9px] font-black text-gray-400 uppercase italic">
                                    Authorized Signature
                                </div>
                                <div className="text-[9px] sm:text-[10px] font-black text-gray-400 uppercase">
                                    Date: {new Date().toLocaleDateString()}
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="mt-6 text-center text-[9px] text-gray-400 italic">
                            <p>Generated by HRM Payroll Pro - Crystal Reports Format</p>
                            <p className="mt-1">Confidential Document - For Employee Records Only</p>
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

export default P24Report;

