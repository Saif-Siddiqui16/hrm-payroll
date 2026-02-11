import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ListFilter, Search, Printer, Download, LogOut, FileText, ChevronDown } from 'lucide-react';

const TransactionRegister = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [period, setPeriod] = useState('ALL'); // 'ALL' or 'CURRENT'
    const [showAudit, setShowAudit] = useState(false);

    const records = [
        { id: 'TX5091', date: '22/01/2026', employee: 'John Doe', type: 'SALARY', amount: '85,200.00', status: 'Posted', period: 'CURRENT' },
        { id: 'TX5092', date: '22/01/2026', employee: 'Jane Smith', type: 'ADVANCE', amount: '5,000.00', status: 'Pending', period: 'CURRENT' },
        { id: 'TX5093', date: '21/01/2026', employee: 'Mike Ross', type: 'BONUS', amount: '12,000.00', status: 'Posted', period: 'PREVIOUS' },
        { id: 'TX5094', date: '21/01/2026', employee: 'Harvey Specter', type: 'SALARY', amount: '120,000.00', status: 'Voided', period: 'PREVIOUS' },
    ];

    const handleViewAudit = () => {
        setShowAudit(true);
    };

    const handlePrint = () => {
        window.print();
    };

    const handleExport = () => {
        const filtered = records.filter(r =>
            (period === 'ALL' || r.period === period) &&
            (r.employee.toLowerCase().includes(searchTerm.toLowerCase()) || r.id.toLowerCase().includes(searchTerm.toLowerCase()))
        );

        const csvString = [
            ["TX ID", "DATE", "EMPLOYEE", "CATEGORY", "AMOUNT", "STATUS"],
            ...filtered.map(r => [r.id, r.date, r.employee, r.type, r.amount, r.status])
        ].map(e => e.join(",")).join("\n");

        const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `Transaction_Register_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const filteredRecords = records.filter(r => {
        const matchesSearch = r.employee.toLowerCase().includes(searchTerm.toLowerCase()) ||
            r.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesPeriod = period === 'ALL' || r.period === period;
        return matchesSearch && matchesPeriod;
    });

    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans text-xs">
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-3 py-1 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <ListFilter size={14} className="text-blue-800" />
                    <span className="font-bold text-gray-700 uppercase italic">Entered Transaction Register</span>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setPeriod(prev => prev === 'ALL' ? 'CURRENT' : 'ALL')}
                        className={`px-3 py-1 border border-gray-400 text-[10px] font-black italic transition-colors flex items-center gap-1 ${period === 'ALL' ? 'bg-[#316AC5] text-white' : 'bg-white text-black hover:bg-gray-100'}`}
                    >
                        {period === 'ALL' ? 'ALL PERIODS' : 'CURRENT PERIOD'} <ChevronDown size={10} />
                    </button>
                </div>
            </div>

            <div className="flex-1 p-4 flex flex-col gap-4 overflow-hidden">
                {/* Search & Tool Bar */}
                <div className="bg-white border border-gray-400 p-2 flex items-center gap-4 shadow-inner">
                    <div className="flex-1 flex items-center gap-2 px-2 bg-gray-50 border border-gray-300">
                        <Search size={16} className="text-gray-400" />
                        <input
                            type="text"
                            placeholder="FILTER BY ID, EMPLOYEE OR TYPE..."
                            className="bg-transparent outline-none p-2 font-bold w-full italic"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={handlePrint}
                            className="p-2 border border-gray-400 bg-[#E0DCCF] hover:bg-gray-200 shadow-sm active:translate-y-0.5"
                        >
                            <Printer size={16} title="Print Register" />
                        </button>
                        <button
                            onClick={handleExport}
                            className="p-2 border border-gray-400 bg-[#E0DCCF] hover:bg-gray-200 shadow-sm active:translate-y-0.5"
                        >
                            <Download size={16} title="Export CSV" />
                        </button>
                    </div>
                </div>

                {/* Table Container */}
                <div className="flex-1 bg-white border border-gray-400 shadow-inner overflow-hidden flex flex-col">
                    <div className="overflow-auto flex-1">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-gray-100 sticky top-0 border-b border-gray-400 font-black italic text-gray-600">
                                <tr>
                                    <th className="p-3 border-r border-gray-300">TX ID</th>
                                    <th className="p-3 border-r border-gray-300">DATE</th>
                                    <th className="p-3 border-r border-gray-300">EMPLOYEE</th>
                                    <th className="p-3 border-r border-gray-300">CATEGORY</th>
                                    <th className="p-3 border-r border-gray-300">AMOUNT</th>
                                    <th className="p-3">STATUS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredRecords.map((record, i) => (
                                    <tr key={i} className="border-b border-gray-100 hover:bg-blue-50 cursor-pointer group">
                                        <td className="p-3 font-black text-gray-500">#{record.id}</td>
                                        <td className="p-3 font-mono">{record.date}</td>
                                        <td className="p-3 font-black text-blue-900 italic group-hover:underline">{record.employee}</td>
                                        <td className="p-3">
                                            <span className="px-2 py-0.5 bg-gray-100 border border-gray-300 rounded font-bold text-[9px] uppercase tracking-tighter">
                                                {record.type}
                                            </span>
                                        </td>
                                        <td className="p-3 font-black text-blue-700 italic group-hover:scale-105 transition-transform origin-left">
                                            ${record.amount}
                                        </td>
                                        <td className="p-3">
                                            <span className={`px-2 py-0.5 rounded-full font-black italic uppercase text-[9px] ${record.status === 'Posted' ? 'bg-green-100 text-green-700' :
                                                record.status === 'Pending' ? 'bg-yellow-100 text-yellow-700 animate-pulse' :
                                                    'bg-red-100 text-red-700'
                                                }`}>
                                                {record.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Status Bar */}
                    <div className="bg-[#EBE9D8] border-t border-gray-400 p-2 flex justify-between px-4 text-[10px] font-black italic text-gray-500 uppercase tracking-widest">
                        <span>Total Records: {records.length}</span>
                        <span>Selection: None</span>
                        <span className="text-blue-800">Total Value: $222,200.00</span>
                    </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex justify-end gap-3 no-print">
                    <button
                        onClick={handleViewAudit}
                        className="flex items-center gap-2 px-6 py-3 bg-[#E0DCCF] border-2 border-white border-b-gray-600 border-r-gray-600 font-black italic hover:bg-gray-200 active:translate-y-1 active:border-b-0 active:border-r-0 transition-all text-blue-900"
                    >
                        <FileText size={18} className="text-blue-600" /> VIEW AUDIT LOG
                    </button>
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 px-6 py-3 bg-[#E0DCCF] border-2 border-white border-b-gray-600 border-r-gray-600 font-black italic hover:bg-gray-200"
                    >
                        <LogOut size={18} className="text-red-600" /> CLOSE REGISTER
                    </button>
                </div>

                {/* Audit Log Overlay */}
                {showAudit && (
                    <div className="absolute inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
                        <div className="w-full max-w-2xl bg-white border-4 border-[#D4D0C8] shadow-2xl flex flex-col h-[500px] animate-in zoom-in duration-300">
                            <div className="bg-[#0055E5] text-white px-4 py-2 flex items-center justify-between">
                                <span className="font-black italic uppercase tracking-widest text-[10px]">Secure Transaction Audit Log - Verified Access</span>
                                <button onClick={() => setShowAudit(false)} className="hover:bg-red-500 px-2 font-bold transition-colors">✕</button>
                            </div>
                            <div className="flex-1 bg-gray-900 text-green-400 p-6 font-mono text-[9px] overflow-auto space-y-2">
                                <div className="text-white border-b border-gray-700 pb-2 mb-4">ACCESS LOG: {new Date().toLocaleString()}</div>
                                <p>[SYSTEM] Initializing audit trail for Station 042...</p>
                                <p>[HASH] Root Block SHA-256: 8a4b2c...df01</p>
                                {filteredRecords.map(r => (
                                    <div key={r.id} className="pt-2 border-t border-gray-800">
                                        <p><span className="text-blue-400">Transaction:</span> {r.id}</p>
                                        <p><span className="text-blue-400">ModifiedBy:</span> Admin_User_01</p>
                                        <p><span className="text-blue-400">Timestamp:</span> {r.date} 09:14:22</p>
                                        <p><span className="text-blue-400">Validation:</span> STATUS_{r.status.toUpperCase()} :: COMPLIANCE_OK</p>
                                    </div>
                                ))}
                                <p className="pt-4 text-white">--- END OF AUDIT LOG ---</p>
                            </div>
                            <div className="bg-[#D4D0C8] p-3 flex justify-end">
                                <button onClick={() => setShowAudit(false)} className="px-6 py-1 bg-white border border-gray-600 font-bold uppercase text-[10px] hover:bg-gray-100">Dismiss</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TransactionRegister;
