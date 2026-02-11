import React from 'react';
import { FileText, Download, Filter } from 'lucide-react';

const NISReport = () => {
    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans">
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-3 py-2 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-blue-700 text-white rounded-sm flex items-center justify-center shadow-sm">
                        <FileText size={14} />
                    </div>
                    <span className="font-black text-gray-700 text-xs sm:text-sm uppercase italic tracking-tighter">National Insurance Scheme (NIS) Report</span>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-1 bg-white border border-gray-400 px-2 py-1 rounded-sm text-xs font-bold shadow-sm hover:bg-gray-50">
                        <Filter size={12} /> Filter
                    </button>
                    <button className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1 rounded-sm text-xs font-bold hover:bg-blue-700 shadow-sm border border-blue-800">
                        <Download size={12} /> Export
                    </button>
                </div>
            </div>

            <div className="p-4 flex-1 overflow-auto">
                <div className="bg-white border border-gray-400 p-4 shadow-sm min-h-[400px]">
                    <div className="flex justify-between items-end mb-4 border-b pb-2">
                        <div>
                            <h2 className="font-bold text-gray-800">Monthly Remittance - NIS</h2>
                            <p className="text-xs text-gray-500">Period: March 2026</p>
                        </div>
                        <div className="text-right">
                            <div className="text-xs font-bold text-gray-600">Total Contribution</div>
                            <div className="text-lg font-black text-blue-800">$45,200.00</div>
                        </div>
                    </div>

                    <table className="w-full text-xs text-left border-collapse">
                        <thead className="bg-gray-100 border-b border-gray-300">
                            <tr>
                                <th className="p-2 font-bold text-gray-700">NIS Number</th>
                                <th className="p-2 font-bold text-gray-700">Employee Name</th>
                                <th className="p-2 font-bold text-py-700 text-right">Gross Salary</th>
                                <th className="p-2 font-bold text-gray-700 text-right">Employee (2.5%)</th>
                                <th className="p-2 font-bold text-gray-700 text-right">Employer (2.5%)</th>
                                <th className="p-2 font-bold text-gray-700 text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[1, 2, 3, 4, 5].map(i => (
                                <tr key={i} className="border-b border-gray-100 hover:bg-blue-50">
                                    <td className="p-2">NIS-884-29{i}</td>
                                    <td className="p-2">Employee Name {i}</td>
                                    <td className="p-2 text-right">$150,000.00</td>
                                    <td className="p-2 text-right">$3,750.00</td>
                                    <td className="p-2 text-right">$3,750.00</td>
                                    <td className="p-2 text-right font-bold">$7,500.00</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default NISReport;
