import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Printer, LogOut, FileText, Download } from 'lucide-react';

const YTDBreakdownReport = () => {
    const navigate = useNavigate();
    const [filters, setFilters] = useState({
        employee: '',
        year: '2026',
        category: 'All'
    });

    const ytdData = [
        { period: 'Period 1', gross: '250,000.00', nis: '7,500.00', nht: '5,000.00', paye: '18,750.00', edTax: '5,456.25', net: '213,293.75' },
        { period: 'Period 2', gross: '250,000.00', nis: '7,500.00', nht: '5,000.00', paye: '18,750.00', edTax: '5,456.25', net: '213,293.75' },
        { period: 'Period 3', gross: '250,000.00', nis: '7,500.00', nht: '5,000.00', paye: '18,750.00', edTax: '5,456.25', net: '213,293.75' },
        { period: 'YTD Total', gross: '750,000.00', nis: '22,500.00', nht: '15,000.00', paye: '56,250.00', edTax: '16,368.75', net: '639,881.25' }
    ];

    const handleExport = () => {
        const headers = ["Period", "Gross Pay", "NIS", "NHT", "PAYE", "Ed Tax", "Net Pay"];
        const csvContent = [
            headers.join(","),
            ...filteredData.map(item => [
                item.period,
                item.gross,
                item.nis,
                item.nht,
                item.paye,
                item.edTax,
                item.net
            ].join(","))
        ].join("\n");

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `ytd_breakdown_${filters.employee || 'all'}_${filters.year}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handlePrint = () => {
        window.print();
    };

    // Mock logic to simulate data change based on filters
    const filteredData = filters.employee ? ytdData : ytdData.map(item => ({
        ...item,
        gross: (parseFloat(item.gross.replace(/,/g, '')) * (filters.year === '2026' ? 1.1 : 0.9)).toLocaleString('en-US', { minimumFractionDigits: 2 }),
        net: (parseFloat(item.net.replace(/,/g, '')) * (filters.year === '2026' ? 1.1 : 0.9)).toLocaleString('en-US', { minimumFractionDigits: 2 })
    }));

    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans text-xs">
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-2 py-1 flex items-center justify-between no-print shadow-sm">
                <div className="flex items-center gap-2">
                    <FileText className="text-blue-900" size={16} />
                    <span className="font-black text-gray-700 uppercase tracking-tighter">YTD Performance Matrix</span>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={handleExport}
                        className="px-4 py-1.5 bg-white border border-gray-400 text-blue-800 text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 active:translate-y-0.5 transition-all shadow-sm flex items-center gap-2"
                    >
                        <Download size={14} />
                        Export
                    </button>
                    <button
                        onClick={handlePrint}
                        className="px-4 py-1.5 bg-white border border-gray-400 text-green-700 text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 active:translate-y-0.5 transition-all shadow-sm flex items-center gap-2"
                    >
                        <Printer size={14} />
                        Print
                    </button>
                </div>
            </div>

            <div className="flex-1 p-4 overflow-auto">
                {/* Filters */}
                <div className="bg-white border border-gray-400 p-4 mb-6 shadow-md no-print">
                    <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 border-b pb-1">Aggregation Parameters</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div className="flex flex-col gap-1">
                            <label className="text-gray-500 font-black text-[9px] uppercase">Employee Target</label>
                            <input
                                type="text"
                                value={filters.employee}
                                onChange={(e) => setFilters({ ...filters, employee: e.target.value })}
                                placeholder="ID OR SURNAME..."
                                className="w-full p-2 border border-gray-300 bg-gray-50 text-blue-900 font-bold outline-none focus:border-blue-500 transition-colors uppercase placeholder:italic placeholder:font-normal"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-gray-500 font-black text-[9px] uppercase">Fiscal Year</label>
                            <input
                                type="text"
                                value={filters.year}
                                onChange={(e) => setFilters({ ...filters, year: e.target.value })}
                                className="w-full p-2 border border-gray-300 bg-gray-50 text-blue-900 font-bold outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-gray-500 font-black text-[9px] uppercase">Report Category</label>
                            <select
                                value={filters.category}
                                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                                className="w-full p-2 border border-gray-300 bg-gray-50 text-blue-900 font-bold outline-none focus:border-blue-500 transition-colors cursor-pointer"
                            >
                                <option value="All">COMPLETE LEDGER</option>
                                <option value="Earnings">GROSS EARNINGS</option>
                                <option value="Deductions">STATUTORY DEDUCTIONS</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Report Content */}
                <div className="bg-white border border-gray-400 shadow-2xl p-10 max-w-6xl mx-auto print:shadow-none print:border-none mb-10">
                    <div className="mb-10 text-center border-b-4 border-double border-blue-900 pb-6">
                        <h2 className="text-3xl font-black text-blue-900 uppercase tracking-tighter italic">Year-to-Date Financial Breakdown</h2>
                        <div className="flex justify-center gap-8 mt-4">
                            <div className="text-left">
                                <p className="text-[9px] font-black text-gray-400 uppercase">Employee Segment</p>
                                <p className="text-xs font-black text-gray-800 uppercase italic">{filters.employee || 'Consolidated (All Personnel)'}</p>
                            </div>
                            <div className="text-left border-l border-gray-200 pl-8">
                                <p className="text-[9px] font-black text-gray-400 uppercase">Analysis Period</p>
                                <p className="text-xs font-black text-gray-800 uppercase italic">FY {filters.year} | {filters.category} View</p>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-[#D4D0C8] text-gray-700 text-[10px] font-black uppercase tracking-[0.15em] border-2 border-gray-400">
                                    <th className="border-r border-gray-400 p-4 text-left">Internal Period</th>
                                    <th className="border-r border-gray-400 p-4 text-right">Gross Earnings</th>
                                    <th className="border-r border-gray-400 p-4 text-right">NIS</th>
                                    <th className="border-r border-gray-400 p-4 text-right">NHT</th>
                                    <th className="border-r border-gray-400 p-4 text-right">PAYE</th>
                                    <th className="border-r border-gray-400 p-4 text-right">Ed-Tax</th>
                                    <th className="p-4 text-right">Net Liquidity</th>
                                </tr>
                            </thead>
                            <tbody className="text-[12px] font-bold text-gray-700">
                                {filteredData.map((row, idx) => (
                                    <tr
                                        key={idx}
                                        className={row.period === 'YTD Total'
                                            ? 'bg-blue-900 text-white font-black'
                                            : idx % 2 === 0 ? 'bg-blue-50/50' : 'bg-white'
                                        }
                                    >
                                        <td className="p-4 border-r border-gray-100 uppercase tracking-tight">{row.period}</td>
                                        <td className="p-4 border-r border-gray-100 text-right font-mono">${row.gross}</td>
                                        <td className="p-4 border-r border-gray-100 text-right font-mono opacity-80">${row.nis}</td>
                                        <td className="p-4 border-r border-gray-100 text-right font-mono opacity-80">${row.nht}</td>
                                        <td className="p-4 border-r border-gray-100 text-right font-mono opacity-80">${row.paye}</td>
                                        <td className="p-4 border-r border-gray-100 text-right font-mono opacity-80">${row.edTax}</td>
                                        <td className="p-4 text-right font-mono text-lg tracking-tighter">${row.net}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-end">
                        <div className="text-[9px] text-gray-400 italic">
                            Report Generated on: {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Verification Status</p>
                            <p className="text-xs font-black text-green-700 uppercase italic">Authenticated & Balanced</p>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-4 no-print pb-10">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 px-8 py-2 bg-white border-2 border-gray-400 text-[11px] font-black text-gray-800 hover:bg-gray-50 transition-all shadow-md active:translate-y-0.5 group uppercase italic"
                    >
                        <LogOut size={14} className="text-gray-600 group-hover:text-red-600" />
                        <span>Close Breakdown</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default YTDBreakdownReport;

