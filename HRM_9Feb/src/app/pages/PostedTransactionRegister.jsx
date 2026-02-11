import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RefreshCw, Download, Filter, FileText, Search, RotateCcw } from 'lucide-react';

const PostedTransactionRegister = () => {
    const navigate = useNavigate();

    // Filters
    const [filters, setFilters] = useState({
        payCycle: 'Feb-2025-Wk02',
        department: '',
        search: ''
    });

    const [isRefreshing, setIsRefreshing] = useState(false);

    // Mock Database of Posted Transactions
    const [transactions, setTransactions] = useState([
        { id: 'TRX-9001', date: '2025-02-05', empId: 'EMP001', name: 'JOHN BROWN', type: 'Basic Salary', amount: 100000.00, status: 'Posted', postedBy: 'Admin', department: 'Sales' },
        { id: 'TRX-9002', date: '2025-02-05', empId: 'EMP002', name: 'SARAH SMITH', type: 'Overtime', amount: 5600.00, status: 'Posted', postedBy: 'Admin', department: 'IT' },
        { id: 'TRX-9003', date: '2025-02-05', empId: 'EMP004', name: 'LISA WHITE', type: 'Commission', amount: 12500.00, status: 'Posted', postedBy: 'Manager', department: 'Sales' },
        { id: 'TRX-9004', date: '2025-02-04', empId: 'EMP001', name: 'JOHN BROWN', type: 'Travel Allowance', amount: 15000.00, status: 'Posted', postedBy: 'Admin', department: 'Sales' },
        { id: 'TRX-9005', date: '2025-02-04', empId: 'EMP009', name: 'DAVID MILLER', type: 'Basic Salary', amount: 95000.00, status: 'Posted', postedBy: 'System', department: 'Operations' },
        { id: 'TRX-9006', date: '2025-02-03', empId: 'EMP015', name: 'PETER PARKER', type: 'Sick Leave Pay', amount: 4500.00, status: 'Posted', postedBy: 'HR', department: 'Operations' },
        { id: 'TRX-9007', date: '2025-02-03', empId: 'EMP002', name: 'SARAH SMITH', type: 'Bonus', amount: 20000.00, status: 'Posted', postedBy: 'Manager', department: 'IT' },
    ]);

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('en-JM', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(val);
    };

    const handleReverse = (id) => {
        const confirm = window.confirm(`Are you sure you want to REVERSE transaction ${id}? This action cannot be undone.`);
        if (confirm) {
            setTransactions(prev => prev.map(t =>
                t.id === id ? { ...t, status: 'Reversed', amount: 0 } : t
            ));
        }
    };

    const handleExport = () => {
        alert("Exporting Posted Transaction Register to PDF...");
    };

    const handleRefresh = () => {
        setIsRefreshing(true);
        // Simulate data synchronization with the server
        setTimeout(() => {
            setIsRefreshing(false);
            alert("SYSTEM: Posted Transaction Register synchronization complete. 7 records verified.");
        }, 1200);
    };

    const filteredTransactions = transactions.filter(t => {
        const matchesDept = !filters.department || t.department === filters.department;
        const matchesSearch = t.name.toLowerCase().includes(filters.search.toLowerCase()) || t.empId.toLowerCase().includes(filters.search.toLowerCase());
        return matchesDept && matchesSearch;
    });

    const totalAmount = filteredTransactions.reduce((sum, t) => t.status === 'Posted' ? sum + t.amount : sum, 0);

    return (
        <div className="h-[calc(100vh-70px)] flex flex-col bg-[#EBE9D8] font-sans overflow-hidden">

            {/* 1. Header & Filters */}
            <div className="bg-[#EBE9D8] border-b border-white p-2 shadow-sm shrink-0">
                <div className="flex items-center justify-between mb-3 border-b border-gray-400 pb-2">
                    <h1 className="text-[#0B4FD7] font-black text-lg uppercase tracking-wider flex items-center gap-2">
                        <FileText size={18} /> Posted Transaction Register
                    </h1>
                    <div className="text-xs font-bold text-gray-500">
                        TOTAL: <span className="text-black text-sm">${formatCurrency(totalAmount)}</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs items-end">
                    <div className="flex flex-col gap-1">
                        <label className="font-bold text-gray-700">Filter Pay Cycle</label>
                        <select
                            value={filters.payCycle}
                            onChange={(e) => setFilters({ ...filters, payCycle: e.target.value })}
                            className="border border-gray-400 h-8 px-1 bg-white shadow-inner font-semibold outline-none focus:border-[#0B4FD7]"
                        >
                            <option>Feb-2025-Wk02</option>
                            <option>Feb-2025-Wk01</option>
                            <option>Jan-2025-Wk04</option>
                        </select>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="font-bold text-gray-700">Department</label>
                        <select
                            value={filters.department}
                            onChange={(e) => setFilters({ ...filters, department: e.target.value })}
                            className="border border-gray-400 h-8 px-1 bg-white shadow-inner font-semibold outline-none focus:border-[#0B4FD7]"
                        >
                            <option value="">-- All Departments --</option>
                            <option value="Sales">Sales</option>
                            <option value="IT">IT</option>
                        </select>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="font-bold text-gray-700">Search Employee</label>
                        <div className="flex items-center border border-gray-400 bg-white h-8 px-2 focus-within:border-[#0B4FD7]">
                            <Search size={14} className="text-gray-500 mr-2 shrink-0 pointer-events-none" />
                            <input
                                type="text"
                                value={filters.search}
                                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                                placeholder="NAME OR ID..."
                                className="w-full h-full outline-none font-bold uppercase text-[10px]"
                            />
                        </div>
                    </div>

                    <div className="flex items-end">
                        <button
                            onClick={handleRefresh}
                            disabled={isRefreshing}
                            className={`w-full h-8 border border-gray-400 shadow-[1px_1px_0_rgba(0,0,0,0.2)] px-4 active:translate-y-0.5 active:shadow-inner text-[10px] font-black transition-all flex items-center justify-center gap-2 ${isRefreshing ? 'bg-gray-100 text-gray-400' : 'bg-[#EBE9D8] hover:bg-white text-blue-800 uppercase'}`}
                        >
                            <RefreshCw size={12} className={isRefreshing ? 'animate-spin' : ''} />
                            {isRefreshing ? 'REFRESHING...' : 'REFRESH LIST'}
                        </button>
                    </div>
                </div>
            </div>

            {/* 2. Data Grid */}
            <div className="flex-1 p-3 overflow-hidden flex flex-col min-h-0">
                <div className="bg-white border border-gray-500 shadow-inner flex-1 overflow-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
                    <table className="w-full text-xs border-collapse relative">
                        <thead className="sticky top-0 bg-[#D4D0C8] z-10 shadow-sm">
                            <tr>
                                <th className="border-r border-b border-gray-400 px-2 py-2 w-24 text-left">Trx ID</th>
                                <th className="border-r border-b border-gray-400 px-2 py-2 w-24 text-left">Date</th>
                                <th className="border-r border-b border-gray-400 px-2 py-2 w-24 text-left">Emp ID</th>
                                <th className="border-r border-b border-gray-400 px-2 py-2 text-left">Employee Name</th>
                                <th className="border-r border-b border-gray-400 px-2 py-2 text-left w-40">Transaction Type</th>
                                <th className="border-r border-b border-gray-400 px-2 py-2 text-right w-32">Amount</th>
                                <th className="border-r border-b border-gray-400 px-2 py-2 text-left w-24">Posted By</th>
                                <th className="border-b border-gray-400 px-2 py-2 w-24 text-center">Status</th>
                                <th className="border-b border-gray-400 px-2 py-2 w-10 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.map((trx, index) => (
                                <tr key={trx.id} className={`hover:bg-blue-50 group transition-colors ${trx.status === 'Reversed' ? 'opacity-60 bg-gray-50' : ''}`}>
                                    <td className="border-r border-b border-gray-200 px-2 py-1 font-mono font-bold text-gray-500">{trx.id}</td>
                                    <td className="border-r border-b border-gray-200 px-2 py-1 text-gray-600">{trx.date}</td>
                                    <td className="border-r border-b border-gray-200 px-2 py-1 font-mono font-bold text-gray-700">{trx.empId}</td>
                                    <td className="border-r border-b border-gray-200 px-2 py-1 font-bold">{trx.name}</td>
                                    <td className="border-r border-b border-gray-200 px-2 py-1 text-blue-700 font-bold">{trx.type}</td>
                                    <td className={`border-r border-b border-gray-200 px-2 py-1 text-right font-mono font-bold ${trx.status === 'Reversed' ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                                        {formatCurrency(trx.amount)}
                                    </td>
                                    <td className="border-r border-b border-gray-200 px-2 py-1 text-gray-500 italic">{trx.postedBy}</td>
                                    <td className={`border-r border-b border-gray-200 px-2 py-1 text-center font-bold text-[10px] uppercase ${trx.status === 'Posted' ? 'text-green-600' : 'text-red-500'}`}>
                                        {trx.status}
                                    </td>
                                    <td className="border-b border-gray-200 px-1 py-1 text-center">
                                        {trx.status === 'Posted' && (
                                            <button
                                                onClick={() => handleReverse(trx.id)}
                                                className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded"
                                                title="Reverse Transaction"
                                            >
                                                <RotateCcw size={14} />
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {/* Empty Filler Rows */}
                            {[...Array(Math.max(0, 15 - filteredTransactions.length))].map((_, i) => (
                                <tr key={`empty-${i}`}>
                                    <td className="border-r border-b border-gray-100 px-2 py-4 text-center bg-gray-50 text-gray-300"></td>
                                    <td className="border-r border-b border-gray-100 px-2 py-4"></td>
                                    <td className="border-r border-b border-gray-100 px-2 py-4"></td>
                                    <td className="border-r border-b border-gray-100 px-2 py-4"></td>
                                    <td className="border-r border-b border-gray-100 px-2 py-4"></td>
                                    <td className="border-r border-b border-gray-100 px-2 py-4"></td>
                                    <td className="border-r border-b border-gray-100 px-2 py-4"></td>
                                    <td className="border-r border-b border-gray-100 px-2 py-4 text-center text-[10px] text-gray-300"></td>
                                    <td className="border-b border-gray-100 px-2 py-4 bg-gray-50/20"></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 3. Footer Actions */}
            <div className="bg-[#EBE9D8] border-t border-white p-2 flex justify-between items-center shadow-[0_-2px_4px_rgba(0,0,0,0.05)] shrink-0 z-20">
                <div className="text-xs text-gray-500 italic">
                    Showing {filteredTransactions.length} records
                </div>
                <button
                    onClick={handleExport}
                    className="flex items-center gap-1.5 px-6 py-2 bg-[#0B4FD7] text-white border-2 border-blue-400 border-r-blue-800 border-b-blue-800 shadow-sm active:border-t-blue-800 active:border-l-blue-800 active:border-r-blue-400 active:border-b-blue-400 text-xs font-bold hover:bg-[#003CB3] active:translate-y-0.5 uppercase"
                >
                    <Download size={14} /> Download Register
                </button>
            </div>
        </div>
    );
};

export default PostedTransactionRegister;
