import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, RefreshCw, CheckSquare, Square, Filter, Send, AlertTriangle } from 'lucide-react';

const PostTransactions = () => {
    const navigate = useNavigate();

    const [filters, setFilters] = useState({
        payCycle: 'Feb-2025-Wk02',
        type: 'All'
    });

    // Mock Pending Transactions
    const [pendingTransactions, setPendingTransactions] = useState([
        { id: 1, empId: 'EMP001', name: 'JOHN BROWN', type: 'Overtime', amount: 5000.00, date: '2025-02-06', status: 'Pending' },
        { id: 2, empId: 'EMP003', name: 'MIKE JONES', type: 'Travel Allowance', amount: 12000.00, date: '2025-02-06', status: 'Pending' },
        { id: 3, empId: 'EMP005', name: 'ROBERT KING', type: 'Bonus', amount: 25000.00, date: '2025-02-05', status: 'Pending' },
        { id: 4, empId: 'EMP002', name: 'SARAH SMITH', type: 'Overtime', amount: 3500.00, date: '2025-02-05', status: 'Pending' },
        { id: 5, empId: 'EMP009', name: 'DAVID MILLER', type: 'Commission', amount: 8000.00, date: '2025-02-04', status: 'Pending' },
    ]);

    const [selectedIds, setSelectedIds] = useState([]);

    const handleSelectAll = () => {
        // Only select from visible/filtered transactions
        // Note: Filtered logic will be defined below, but we can access state here if we move filter logic or duplicate it.
        // Better to memoize filtered list or move definition up. 
        // For simplicity in this functional component flow, let's redefine the filter here or assuming user only clicks this when looking at list.
        // Actually, to avoid "variable not defined" error, we need to move the filter definition UP before these handlers or replicate logic.
        // Let's rely on duplication for safety in this specific replace block context or just select ALL pending.
        // Standard UX: Select All usually selects all VISIBLE items. 
        // Let's fix the variable scope order in next step, but for now let's just use pendingTransactions to avoid breaking if filteredTransactions isn't hoisted.
        // WAIT: I can't reference filteredTransactions here if it's defined lower down. 
        // I will update the filtering logic block to be ABOVE the handlers in a separate edit if needed, OR just select all pending for now.
        // Let's implement robustly.
        const visibleIds = pendingTransactions
            .filter(t => filters.type === 'All' || t.type === filters.type)
            .map(t => t.id);

        if (selectedIds.length === visibleIds.length && visibleIds.length > 0) { // extensive check simplification
            setSelectedIds([]);
        } else {
            setSelectedIds(visibleIds);
        }
    };

    const handleSelectOne = (id) => {
        if (selectedIds.includes(id)) {
            setSelectedIds(selectedIds.filter(sid => sid !== id));
        } else {
            setSelectedIds([...selectedIds, id]);
        }
    };

    const handlePostSelected = () => {
        if (selectedIds.length === 0) {
            alert("No transactions selected.");
            return;
        }
        const confirm = window.confirm(`Are you sure you want to POST ${selectedIds.length} transactions? This will lock them into the register.`);
        if (confirm) {
            // Remove posted items from list (simulating moving to Posted Register)
            setPendingTransactions(prev => prev.filter(t => !selectedIds.includes(t.id)));
            setSelectedIds([]);
            alert("Transactions successfully posted!");
        }
    };

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('en-JM', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(val);
    };

    const filteredTransactions = pendingTransactions.filter(t => {
        const matchesType = filters.type === 'All' || t.type === filters.type;
        // Mock Pay Cycle check - normally would filter by date range or specific field
        const matchesCycle = true;
        return matchesType && matchesCycle;
    });

    const totalSelected = filteredTransactions
        .filter(t => selectedIds.includes(t.id))
        .reduce((sum, t) => sum + t.amount, 0);

    return (
        <div className="h-[calc(100vh-70px)] flex flex-col bg-[#EBE9D8] font-sans overflow-hidden">

            {/* 1. Header & Filters */}
            <div className="bg-[#EBE9D8] border-b border-white p-2 shadow-sm shrink-0">
                <div className="flex items-center justify-between mb-3 border-b border-gray-400 pb-2">
                    <h1 className="text-[#0B4FD7] font-black text-lg uppercase tracking-wider flex items-center gap-2">
                        <Send size={18} /> Post Pending Transactions
                    </h1>
                    <div className="text-xs font-bold text-gray-500">
                        Select Pending Items to Finalize
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div className="flex flex-col gap-1">
                        <label className="font-bold text-gray-700">Pay Cycle</label>
                        <select
                            value={filters.payCycle}
                            onChange={(e) => setFilters({ ...filters, payCycle: e.target.value })}
                            className="border border-gray-400 p-1 bg-white shadow-inner font-semibold outline-none focus:border-[#0B4FD7]"
                        >
                            <option>Feb-2025-Wk02</option>
                            <option>Feb-2025-Wk01</option>
                        </select>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="font-bold text-gray-700">Transaction Type</label>
                        <select
                            value={filters.type}
                            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                            className="border border-gray-400 p-1 bg-white shadow-inner font-semibold outline-none focus:border-[#0B4FD7]"
                        >
                            <option>All</option>
                            <option>Overtime</option>
                            <option>Bonus</option>
                            <option>Travel Allowance</option>
                        </select>
                    </div>

                    <div className="flex items-end">
                        <div className="bg-yellow-100 border border-yellow-300 p-1.5 text-[10px] text-yellow-800 flex items-center gap-2 w-full">
                            <AlertTriangle size={14} />
                            <span><strong>Note:</strong> Posted transactions cannot be edited.</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. Data Grid */}
            <div className="flex-1 p-3 overflow-hidden flex flex-col min-h-0">
                <div className="bg-white border border-gray-500 shadow-inner flex-1 overflow-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
                    <table className="w-full text-xs border-collapse relative">
                        <thead className="sticky top-0 bg-[#D4D0C8] z-10 shadow-sm">
                            <tr>
                                <th className="border-r border-b border-gray-400 px-2 py-2 w-10 text-center cursor-pointer hover:bg-gray-300" onClick={handleSelectAll}>
                                    {selectedIds.length === pendingTransactions.length && pendingTransactions.length > 0 ? <CheckSquare size={14} className="mx-auto text-blue-700" /> : <Square size={14} className="mx-auto text-gray-500" />}
                                </th>
                                <th className="border-r border-b border-gray-400 px-2 py-2 w-24 text-left">Date</th>
                                <th className="border-r border-b border-gray-400 px-2 py-2 w-24 text-left">Emp ID</th>
                                <th className="border-r border-b border-gray-400 px-2 py-2 text-left">Employee Name</th>
                                <th className="border-r border-b border-gray-400 px-2 py-2 text-left w-32">Type</th>
                                <th className="border-r border-b border-gray-400 px-2 py-2 w-32 text-right">Amount</th>
                                <th className="border-b border-gray-400 px-2 py-2 w-24 text-center">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pendingTransactions.length > 0 ? (
                                pendingTransactions.map((t, index) => (
                                    <tr
                                        key={t.id}
                                        className={`hover:bg-blue-50 group cursor-pointer ${selectedIds.includes(t.id) ? 'bg-blue-100' : ''}`}
                                        onClick={() => handleSelectOne(t.id)}
                                    >
                                        <td className="border-r border-b border-gray-200 px-2 py-1 text-center">
                                            {selectedIds.includes(t.id) ? <CheckSquare size={14} className="mx-auto text-blue-700" /> : <Square size={14} className="mx-auto text-gray-400" />}
                                        </td>
                                        <td className="border-r border-b border-gray-200 px-2 py-1 font-mono text-gray-600">{t.date}</td>
                                        <td className="border-r border-b border-gray-200 px-2 py-1 font-mono font-bold text-gray-700">{t.empId}</td>
                                        <td className="border-r border-b border-gray-200 px-2 py-1 font-bold">{t.name}</td>
                                        <td className="border-r border-b border-gray-200 px-2 py-1 text-gray-600">{t.type}</td>
                                        <td className="border-r border-b border-gray-200 px-2 py-1 text-right font-mono font-bold text-gray-800">
                                            {formatCurrency(t.amount)}
                                        </td>
                                        <td className="border-b border-gray-200 px-2 py-1 text-center italic text-gray-400 text-[10px] uppercase">
                                            {t.status}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="text-center py-10 text-gray-500 font-bold italic bg-gray-50">
                                        No pending transactions to post.
                                    </td>
                                </tr>
                            )}
                            {/* Empty Filler Rows */}
                            {[...Array(Math.max(0, 15 - pendingTransactions.length))].map((_, i) => (
                                <tr key={`empty-${i}`}>
                                    <td className="border-r border-b border-gray-100 px-2 py-4 text-center bg-gray-50 text-gray-300"></td>
                                    <td className="border-r border-b border-gray-100 px-2 py-4"></td>
                                    <td className="border-r border-b border-gray-100 px-2 py-4"></td>
                                    <td className="border-r border-b border-gray-100 px-2 py-4"></td>
                                    <td className="border-r border-b border-gray-100 px-2 py-4"></td>
                                    <td className="border-r border-b border-gray-100 px-2 py-4"></td>
                                    <td className="border-b border-gray-100 px-2 py-4 bg-gray-50/20"></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 3. Footer Actions */}
            <div className="bg-[#EBE9D8] border-t border-white p-2 flex justify-between items-center shadow-[0_-2px_4px_rgba(0,0,0,0.05)] shrink-0 z-20">
                <div className="flex items-center gap-4">
                    <span className="text-xs font-bold text-gray-600">Selected: {selectedIds.length}</span>
                    <span className="text-sm font-black text-blue-800">Total: ${formatCurrency(totalSelected)}</span>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={() => setSelectedIds([])}
                        className="flex items-center gap-1.5 px-4 py-2 bg-[#EBE9D8] border-2 border-white border-r-gray-400 border-b-gray-400 shadow-sm active:border-t-gray-400 active:border-l-gray-400 active:border-r-white active:border-b-white text-xs font-bold hover:bg-gray-50 text-gray-600 active:translate-y-0.5 uppercase"
                    >
                        Uncheck All
                    </button>
                    <button
                        onClick={handlePostSelected}
                        disabled={selectedIds.length === 0}
                        className={`flex items-center gap-1.5 px-6 py-2 border-2 shadow-sm text-xs font-bold uppercase transition-colors ml-2 ${selectedIds.length > 0 ? 'bg-green-700 text-white border-green-500 border-r-green-900 border-b-green-900 hover:bg-green-600 active:border-t-green-900 active:translate-y-0.5' : 'bg-gray-300 text-gray-500 border-gray-400 cursor-not-allowed'}`}
                    >
                        <Send size={14} /> Post Transactions
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PostTransactions;
