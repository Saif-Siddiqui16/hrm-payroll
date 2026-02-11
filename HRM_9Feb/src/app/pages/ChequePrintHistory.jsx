import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Printer, Filter, Download, ArrowLeft, RefreshCw, FileText, CheckCircle2, RotateCcw, LogOut } from 'lucide-react';

const ChequePrintHistory = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterBank, setFilterBank] = useState('All');
    const [isSyncing, setIsSyncing] = useState(false);

    // Mock History Data
    const [history, setHistory] = useState([
        { id: 1, chequeNum: '104001', date: '2025-02-01', payee: 'JOHN DOE', amount: 45000.00, bank: 'BNS Main', status: 'Printed', type: 'Single' },
        { id: 2, chequeNum: '104002', date: '2025-02-01', payee: 'SARAH SMITH', amount: 56000.00, bank: 'BNS Main', status: 'Printed', type: 'Batch' },
        { id: 3, chequeNum: '104003', date: '2025-02-02', payee: 'JAMAICA PUBLIC SERVICE', amount: 12500.00, bank: 'NCB Payroll', status: 'Voided', type: 'Single' },
        { id: 4, chequeNum: '104004', date: '2025-02-03', payee: 'CARIBBEAN CEMENT', amount: 85000.00, bank: 'BNS Main', status: 'Printed', type: 'Single' },
        { id: 5, chequeNum: '104005', date: '2025-02-04', payee: 'PETROJAM LTD', amount: 250000.00, bank: 'BNS Main', status: 'Printed', type: 'Single' },
        { id: 6, chequeNum: '104006', date: '2025-02-05', payee: 'NATIONAL WATER COMMISSION', amount: 15400.00, bank: 'NCB Payroll', status: 'Printed', type: 'Batch' },
        { id: 7, chequeNum: '104007', date: '2025-02-05', payee: 'G4S SECURE SOLUTIONS', amount: 32000.00, bank: 'BNS Main', status: 'Printed', type: 'Single' },
    ]);

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('en-JM', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(val);
    };

    const handleSync = () => {
        setIsSyncing(true);
        setTimeout(() => {
            setIsSyncing(false);
            alert("HISTORY SYNC: Database logs synchronized with local ledger.");
        }, 1000);
    };

    const handleExportCSV = () => {
        const headers = ["Date", "Cheque #", "Payee", "Amount", "Bank", "Type", "Status"];
        const csvContent = [
            headers.join(","),
            ...filteredHistory.map(item => [
                item.date,
                item.chequeNum,
                `"${item.payee}"`,
                item.amount,
                `"${item.bank}"`,
                item.type,
                item.status
            ].join(","))
        ].join("\n");

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `cheque_history_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handlePrintRegister = () => {
        window.print();
    };

    const handleReprint = (item) => {
        if (window.confirm(`SPOOLING SYSTEM: Re-queue Cheque #${item.chequeNum} for ${item.payee}?`)) {
            alert(`PRINTER COMMAND SENT: Outputting duplicate for Cheque #${item.chequeNum}.`);
        }
    };

    const filteredHistory = history.filter(item => {
        const matchesSearch = item.payee.toLowerCase().includes(searchTerm.toLowerCase()) || item.chequeNum.includes(searchTerm);
        const matchesBank = filterBank === 'All' || item.bank === filterBank;
        return matchesSearch && matchesBank;
    });

    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans text-xs">
            {/* Header */}
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-4 py-2 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                    <FileText className="text-gray-700" size={18} />
                    <span className="font-bold text-gray-700 text-sm uppercase italic">Cheque Issuance Register</span>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={handleSync}
                        disabled={isSyncing}
                        className="flex items-center gap-1.5 px-3 py-1 bg-gray-100 border border-gray-400 text-[10px] font-bold hover:bg-white active:translate-y-0.5 transition-all text-blue-700 uppercase"
                    >
                        <RefreshCw size={14} className={isSyncing ? 'animate-spin' : ''} /> {isSyncing ? 'Syncing...' : 'Sync Logs'}
                    </button>
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 px-3 py-1 bg-white border-2 border-gray-400 text-[11px] font-black text-gray-800 hover:bg-gray-50 transition-all shadow-sm active:translate-y-0.5 group"
                    >
                        <LogOut size={14} className="text-gray-600 group-hover:text-red-600" />
                        <span>Close</span>
                    </button>
                </div>
            </div>

            {/* Filters Bar */}
            <div className="bg-[#EBE9D8] border-b border-gray-400 p-2.5 flex flex-col md:flex-row gap-3 items-center shadow-inner no-print">
                {/* Search Group */}
                <div className="flex items-center bg-white border border-gray-400 px-3 py-1 shadow-sm group hover:border-blue-500 transition-all w-full md:w-80 h-9">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-tighter shrink-0 border-r border-gray-200 pr-3 h-4 flex items-center gap-2">
                        <Search size={12} /> Search
                    </label>
                    <input
                        type="text"
                        placeholder="NAME OR CHEQUE #"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-transparent outline-none flex-1 text-[11px] font-black text-blue-900 border-none focus:ring-0 p-0 pl-3 uppercase placeholder:text-gray-300 placeholder:font-normal"
                    />
                </div>

                {/* Bank Group */}
                <div className="flex items-center bg-white border border-gray-400 px-3 py-1 shadow-sm group hover:border-blue-500 transition-all w-full md:w-64 h-9">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-tighter shrink-0 border-r border-gray-200 pr-3 h-4 flex items-center">
                        Bank
                    </label>
                    <select
                        value={filterBank}
                        onChange={(e) => setFilterBank(e.target.value)}
                        className="bg-transparent outline-none flex-1 text-[11px] font-black text-blue-900 border-none focus:ring-0 p-0 pl-3 appearance-none cursor-pointer"
                    >
                        <option value="All">All Banks</option>
                        <option value="BNS Main">BNS Main</option>
                        <option value="NCB Payroll">NCB Payroll</option>
                    </select>
                </div>

                <div className="flex-1"></div>

                {/* Actions Group */}
                <div className="flex gap-2 w-full md:w-auto mt-2 md:mt-0 items-center">
                    <button
                        onClick={handleExportCSV}
                        className="flex-1 md:flex-none h-9 px-5 bg-[#EBE9D8] border border-gray-400 text-[10px] font-black flex items-center justify-center gap-2 hover:bg-white active:translate-y-0.5 shadow-[1px_1px_0_rgba(0,0,0,0.2)] active:shadow-inner transition-colors text-blue-800"
                    >
                        <Download size={14} /> EXPORT CSV
                    </button>
                    <button
                        onClick={handlePrintRegister}
                        className="flex-1 md:flex-none h-9 px-5 bg-[#EBE9D8] border border-gray-400 text-[10px] font-black flex items-center justify-center gap-2 hover:bg-white active:translate-y-0.5 shadow-[1px_1px_0_rgba(0,0,0,0.2)] active:shadow-inner transition-colors text-blue-800"
                    >
                        <Printer size={14} /> PRINT REGISTER
                    </button>
                </div>
            </div>

            {/* Data Grid */}
            <div className="flex-1 p-3 overflow-hidden flex flex-col min-h-0">
                <div className="bg-white border border-gray-500 shadow-inner flex-1 overflow-auto">
                    <table className="w-full text-[10px] border-collapse min-w-[800px]">
                        <thead className="sticky top-0 bg-[#D4D0C8] z-10 shadow-sm">
                            <tr className="text-left font-black text-gray-600 uppercase border-b border-gray-400">
                                <th className="p-3 border-r border-gray-400 w-24">Date</th>
                                <th className="p-3 border-r border-gray-400 w-24 text-center">Cheque #</th>
                                <th className="p-3 border-r border-gray-400">Payee Name</th>
                                <th className="p-3 border-r border-gray-400 w-32 text-right">Amount (JMD)</th>
                                <th className="p-3 border-r border-gray-400 w-32">Bank Account</th>
                                <th className="p-3 border-r border-gray-400 w-20 text-center">Type</th>
                                <th className="p-3 border-r border-gray-400 w-24 text-center">Status</th>
                                <th className="p-3 w-16 text-center no-print">Action</th>
                            </tr>
                        </thead>
                        <tbody className="font-bold text-gray-700">
                            {filteredHistory.map((item, idx) => (
                                <tr key={item.id} className="border-b border-gray-200 hover:bg-blue-50 transition-colors group">
                                    <td className="p-2 border-r border-gray-100 font-mono text-gray-500">{item.date}</td>
                                    <td className="p-2 border-r border-gray-100 bg-gray-50/30 text-center">{item.chequeNum}</td>
                                    <td className="p-2 border-r border-gray-100 uppercase text-blue-900">{item.payee}</td>
                                    <td className="p-2 border-r border-gray-100 text-right font-mono text-gray-900">${formatCurrency(item.amount)}</td>
                                    <td className="p-2 border-r border-gray-100 text-gray-500 text-[9px] uppercase">{item.bank}</td>
                                    <td className="p-2 border-r border-gray-100 text-center">
                                        <span className={`px-1.5 py-0.5 text-[8px] rounded-full border ${item.type === 'Batch' ? 'bg-purple-50 text-purple-700 border-purple-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                                            {item.type}
                                        </span>
                                    </td>
                                    <td className="p-2 border-r border-gray-100 text-center">
                                        <div className={`flex items-center justify-center gap-1 text-[9px] uppercase ${item.status === 'Printed' ? 'text-green-600' : 'text-red-500'}`}>
                                            {item.status === 'Printed' ? <CheckCircle2 size={10} /> : <RotateCcw size={10} />}
                                            {item.status}
                                        </div>
                                    </td>
                                    <td className="p-2 text-center no-print">
                                        <button
                                            onClick={() => handleReprint(item)}
                                            title="Republish/Reprint"
                                            className="p-1 hover:bg-blue-100 text-blue-600 rounded active:scale-95 transition-all"
                                        >
                                            <Printer size={12} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {/* Filler Rows */}
                            {[...Array(Math.max(0, 12 - filteredHistory.length))].map((_, i) => (
                                <tr key={`empty-${i}`} className="border-b border-gray-50">
                                    <td className="p-4 border-r border-gray-50"></td>
                                    <td className="p-4 border-r border-gray-50 bg-gray-50/10"></td>
                                    <td className="p-4 border-r border-gray-50"></td>
                                    <td className="p-4 border-r border-gray-50"></td>
                                    <td className="p-4 border-r border-gray-50"></td>
                                    <td className="p-4 border-r border-gray-50"></td>
                                    <td className="p-4 border-r border-gray-50"></td>
                                    <td className="p-4"></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Footer Summary */}
            <div className="bg-[#D4D0C8] border-t border-gray-400 p-2 flex flex-col sm:flex-row justify-between items-center px-4 font-bold text-gray-600 text-[10px] uppercase gap-2">
                <div>Showing {filteredHistory.length} of {history.length} records</div>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 items-center">
                    <span className="flex items-center gap-2">Total Printed: <span className="text-green-700">$456,800.00</span></span>
                    <span className="flex items-center gap-2">Total Voided: <span className="text-red-700">$12,500.00</span></span>
                </div>
            </div>
        </div>
    );
};

export default ChequePrintHistory;
