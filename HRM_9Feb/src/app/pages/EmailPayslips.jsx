import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Mail, ShieldCheck, Send, Search, CheckCircle2,
    Clock, AlertTriangle, FileText, Download, LogOut,
    Eye, Trash2
} from 'lucide-react';

const EmailPayslips = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('queue'); // 'queue' or 'history'
    const [isSending, setIsSending] = useState(false);
    const [progress, setProgress] = useState(0);
    const [statusMessage, setStatusMessage] = useState('System Idle');
    const [history, setHistory] = useState(() => {
        const saved = localStorage.getItem('payslip_batch_history');
        return saved ? JSON.parse(saved) : [
            { id: 'BATCH-2026-001', date: '2026-01-25 09:15', cycle: 'January 2026', count: 128, status: 'Success' },
            { id: 'BATCH-2025-012', date: '2025-12-25 10:30', cycle: 'December 2025', count: 125, status: 'Success' },
        ];
    });

    const [disbursements, setDisbursements] = useState([
        { id: 'EMP001', name: 'John Doe', email: 'john.doe@company.com', trn: '123-456-789', status: 'Ready' },
        { id: 'EMP002', name: 'Jane Smith', email: 'jane.smith@company.com', trn: '987-654-321', status: 'Ready' },
        { id: 'EMP003', name: 'Robert Brown', email: 'r.brown@mail.com', trn: '456-789-123', status: 'Ready' },
        { id: 'EMP004', name: 'Emily Davis', email: 'emily.d@web.com', trn: '321-654-987', status: 'Pending' },
    ]);

    const handleDelete = (id) => {
        if (window.confirm(`Are you sure you want to remove ${id} from the dispatch queue?`)) {
            setDisbursements(prev => prev.filter(d => d.id !== id));
        }
    };

    const handleView = (id) => {
        alert(`DOCUMENT PREVIEW: Opening secure PDF viewer for ${id}. Authenticating AES-256 session...`);
    };

    const handleBatchEmail = () => {
        setIsSending(true);
        setProgress(0);
        setStatusMessage('Initializing Secure SMTP...');

        const steps = disbursements.length;
        let current = 0;

        const interval = setInterval(() => {
            if (current < steps) {
                const emp = disbursements[current];
                setStatusMessage(`Encrypting PDF for ${emp.id} (TRN: ${emp.trn})...`);

                setDisbursements(prev => prev.map((d, i) =>
                    i === current ? { ...d, status: 'Sent' } : d
                ));

                current++;
                setProgress((current / steps) * 100);
            } else {
                clearInterval(interval);
                setIsSending(false);
                setStatusMessage('All Payslips Dispatched Successfully.');

                // Add to history
                const newBatch = {
                    id: `BATCH-${new Date().getFullYear()}-${String(history.length + 1).padStart(3, '0')}`,
                    date: new Date().toLocaleString(),
                    cycle: 'January 2026',
                    count: disbursements.length,
                    status: 'Success'
                };
                const updatedHistory = [newBatch, ...history];
                setHistory(updatedHistory);
                localStorage.setItem('payslip_batch_history', JSON.stringify(updatedHistory));

                alert('Batch dispatch completed and archived to history log.');
            }
        }, 800);
    };

    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans">
            {/* Header */}
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-2 sm:px-4 py-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                    <Mail className="text-blue-700 shrink-0" size={18} />
                    <span className="font-black text-gray-700 text-xs sm:text-sm uppercase italic text-blue-900 border-l-4 border-blue-900 pl-2 truncate">Payslip Dispatch Module (Encrypted)</span>
                </div>
                <div className="text-[10px] font-bold text-gray-500 uppercase flex items-center gap-2">
                    <span className="hidden sm:inline">Active Tab:</span>
                    <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded italic">{activeTab.toUpperCase()}</span>
                </div>
            </div>

            <div className="flex-1 p-4 md:p-8 overflow-y-auto flex flex-col gap-6">

                {/* Security Advisory */}
                <div className="bg-blue-900 text-white p-3 sm:p-4 rounded shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between border-l-8 border-blue-400 gap-4">
                    <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                        <ShieldCheck size={32} className="text-blue-300 shrink-0" />
                        <div>
                            <h3 className="text-xs sm:text-sm font-black uppercase italic tracking-widest leading-tight">Enhanced Identity Protection</h3>
                            <p className="text-[9px] sm:text-[10px] font-bold text-blue-200 mt-1 sm:mt-0">All PDF attachments are AES-256 encrypted using the employee's TRN as the decryption key.</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 h-full">

                    {/* Left: Queue or History List */}
                    <div className="flex-1 bg-white border border-gray-400 shadow-inner overflow-hidden flex flex-col min-h-[400px]">
                        <div className="bg-gray-100 p-0 border-b border-gray-300 flex justify-between items-center pr-4">
                            <div className="flex">
                                <button
                                    onClick={() => setActiveTab('queue')}
                                    className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'queue' ? 'bg-white text-blue-900 border-r border-gray-300' : 'bg-transparent text-gray-400 hover:text-gray-600'}`}
                                >
                                    Current Queue
                                </button>
                                <button
                                    onClick={() => setActiveTab('history')}
                                    className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'history' ? 'bg-white text-blue-900 border-l border-r border-gray-300' : 'bg-transparent text-gray-400 hover:text-gray-600'}`}
                                >
                                    Batch History
                                </button>
                            </div>
                            <span className="text-[10px] font-black text-blue-900 italic">
                                {activeTab === 'queue' ? `${disbursements.length} Pending` : `${history.length} Batches Logged`}
                            </span>
                        </div>

                        <div className="flex-1 overflow-auto">
                            {activeTab === 'queue' ? (
                                <table className="w-full text-left border-collapse min-w-full lg:min-w-[800px]">
                                    <thead className="bg-gray-50 sticky top-0 border-b border-gray-200 text-[10px] font-black text-gray-400 uppercase italic">
                                        <tr>
                                            <th className="p-3 border-r border-gray-200">ID</th>
                                            <th className="p-3 border-r border-gray-200">Recipient Name</th>
                                            <th className="p-3 border-r border-gray-200 hidden sm:table-cell">Email Address</th>
                                            <th className="p-3 border-r border-gray-200 hidden md:table-cell">Password Hook</th>
                                            <th className="p-3 border-r border-gray-200">Status</th>
                                            <th className="p-3">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-[11px] font-bold text-gray-600">
                                        {disbursements.length > 0 ? disbursements.map(emp => (
                                            <tr key={emp.id} className="border-b border-gray-50 hover:bg-blue-50/50">
                                                <td className="p-3 border-r border-gray-200 font-mono tracking-tighter">{emp.id}</td>
                                                <td className="p-3 border-r border-gray-200 uppercase truncate max-w-[100px] sm:max-w-none">{emp.name}</td>
                                                <td className="p-3 border-r border-gray-200 text-blue-700 italic underline hidden sm:table-cell truncate max-w-[150px]">{emp.email}</td>
                                                <td className="p-3 border-r border-gray-200 hidden md:table-cell">
                                                    <div className="flex items-center gap-2">
                                                        <ShieldCheck size={12} className="text-gray-400" />
                                                        <span className="text-gray-400 text-[10px]">TRN: XXX-XX-{emp.trn.slice(-3)}</span>
                                                    </div>
                                                </td>
                                                <td className="p-3 border-r border-gray-200">
                                                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${emp.status === 'Sent' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                                                        {emp.status}
                                                    </span>
                                                </td>
                                                <td className="p-3">
                                                    <div className="flex gap-2 text-gray-400">
                                                        <button
                                                            onClick={() => handleView(emp.id)}
                                                            className="hover:text-blue-600 transition-colors"
                                                            title="View Encrypted PDF"
                                                        >
                                                            <Eye size={14} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(emp.id)}
                                                            className="hover:text-red-600 transition-colors"
                                                            title="Remove from Queue"
                                                        >
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        )) : (
                                            <tr>
                                                <td colSpan="6" className="p-20 text-center text-gray-300 italic uppercase font-black text-lg">No Items in Dispatch Queue</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            ) : (
                                <table className="w-full text-left border-collapse min-w-full lg:min-w-[800px]">
                                    <thead className="bg-gray-50 sticky top-0 border-b border-gray-200 text-[10px] font-black text-gray-400 uppercase italic">
                                        <tr>
                                            <th className="p-3 border-r border-gray-200">Batch ID</th>
                                            <th className="p-3 border-r border-gray-200 hidden sm:table-cell">Dispatch Time</th>
                                            <th className="p-3 border-r border-gray-200">Payroll Cycle</th>
                                            <th className="p-3 border-r border-gray-200">Records sent</th>
                                            <th className="p-3 border-r border-gray-200 hidden md:table-cell">Protocol Status</th>
                                            <th className="p-3">Details</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-[11px] font-bold text-gray-600 italic">
                                        {history.map(batch => (
                                            <tr key={batch.id} className="border-b border-gray-50 hover:bg-gray-50">
                                                <td className="p-3 border-r border-gray-200 font-black text-blue-900">{batch.id}</td>
                                                <td className="p-3 border-r border-gray-200 hidden sm:table-cell">{batch.date}</td>
                                                <td className="p-3 border-r border-gray-200 uppercase">{batch.cycle}</td>
                                                <td className="p-3 border-r border-gray-200 text-center font-black">{batch.count}</td>
                                                <td className="p-3 border-r border-gray-200 hidden md:table-cell">
                                                    <span className="flex items-center gap-1.5 text-green-600">
                                                        <CheckCircle2 size={12} /> {batch.status}
                                                    </span>
                                                </td>
                                                <td className="p-3">
                                                    <button className="text-[9px] font-black text-blue-600 hover:underline uppercase">View Audit</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>

                    {/* Right: Dispatch Controls */}
                    <div className={`w-full lg:w-80 flex flex-col gap-4 transition-all ${activeTab === 'history' ? 'opacity-30 pointer-events-none grayscale' : ''}`}>
                        <div className="bg-white border border-gray-400 p-6 flex flex-col gap-6 shadow-sm">
                            <h3 className="text-xs font-black text-blue-900 uppercase italic border-b border-gray-200 pb-2">Dispatch Control</h3>

                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Select Cycle</label>
                                <select className="p-2 border border-gray-300 bg-gray-50 font-black text-gray-700 text-xs">
                                    <option>January 2026 - Monthly</option>
                                    <option>December 2025 - Monthly</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Dispatch Preference</label>
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-[10px] font-bold text-gray-600 cursor-pointer">
                                        <input type="checkbox" defaultChecked className="cursor-pointer" /> Attach Employee Labels
                                    </label>
                                    <label className="flex items-center gap-2 text-[10px] font-bold text-gray-600 cursor-pointer">
                                        <input type="checkbox" defaultChecked className="cursor-pointer" /> CC Human Resources
                                    </label>
                                </div>
                            </div>

                            <button
                                disabled={isSending || disbursements.length === 0}
                                onClick={handleBatchEmail}
                                className={`w-full py-4 rounded font-black text-xs uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-3 ${isSending || disbursements.length === 0 ? 'bg-gray-200 text-gray-400' : 'bg-blue-600 hover:bg-blue-700 text-white active:scale-95'}`}
                            >
                                <Send size={18} /> {isSending ? 'Dispatched...' : 'Trigger Batch Send'}
                            </button>
                        </div>

                        {/* Visual Progress */}
                        {isSending && (
                            <div className="bg-white border border-gray-400 p-4 flex flex-col gap-2">
                                <div className="flex justify-between items-center text-[10px] font-black text-blue-900 uppercase">
                                    <span>Dispatch Progress</span>
                                    <span>{Math.round(progress)}%</span>
                                </div>
                                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
                                    <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${progress}%` }}></div>
                                </div>
                                <p className="text-[9px] font-bold text-gray-400 italic mt-1">{statusMessage}</p>
                            </div>
                        )}
                    </div>

                </div>
            </div>

            {/* Global Actions */}
            <div className="bg-[#D4D0C8] border-t border-gray-400 p-2 flex flex-col sm:flex-row justify-end gap-2 px-4 sm:px-8 shadow-inner">
                <button
                    onClick={() => navigate('/')}
                    className="w-full sm:w-auto px-8 py-2.5 sm:py-1.5 flex items-center justify-center gap-2 text-[11px] font-black text-red-700 hover:bg-red-50 transition-colors uppercase italic border border-transparent hover:border-red-200 rounded"
                >
                    <LogOut size={16} /> Close Dispatcher
                </button>
                <button
                    onClick={() => setActiveTab(activeTab === 'queue' ? 'history' : 'queue')}
                    className={`w-full sm:w-auto px-8 py-2.5 sm:py-1.5 border border-gray-400 flex items-center justify-center gap-2 text-[11px] font-black transition-all uppercase shadow-sm rounded ${activeTab === 'history' ? 'bg-[#316AC5] text-white border-blue-800' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                    <Clock size={16} /> {activeTab === 'history' ? 'Show Queue' : 'Batch History'}
                </button>
            </div>
        </div>
    );
};

export default EmailPayslips;
