import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    DollarSign, TrendingUp, CreditCard, Landmark,
    FileText, ArrowRight, PieChart, Download, Wallet
} from 'lucide-react';

const FinanceDashboard = () => {
    const navigate = useNavigate();

    const stats = [
        { label: 'Net Payroll Liability', value: '$2.4M', icon: null, sub: 'Due: Jan 28' },
        { label: 'Cash Required', value: '$3.1M', icon: null, sub: 'Incl. Taxes' },
        { label: 'Pending Cheques', value: '14', icon: null, sub: 'To Print' },
        { label: 'Bank Files', value: 'Generated', icon: null, sub: 'BNS, NCB Ready' },
        { label: 'YTD Spending', value: '$14.2M', icon: null, sub: 'vs Budget' },
        { label: 'Statutory Payable', value: '$450k', icon: null, sub: 'S01 Total' },
    ];

    const quickActions = [
        { label: 'Bank Transfer Advice', icon: <Landmark size={18} />, path: '/reports/bank-transfer-advice', desc: 'Generate ACH Files' },
        { label: 'Cheque Printing', icon: <CreditCard size={18} />, path: '/processing/cheque-printing', desc: 'Batch Print Queue' },
        { label: 'S01 Return', icon: <FileText size={18} />, path: '/statutory/s01', desc: 'Tax Compliance' },
        { label: 'GL Interface', icon: <PieChart size={18} />, path: '/reports/ledger', desc: 'General Ledger Export' },
        { label: 'Payroll Register', icon: <FileText size={18} />, path: '/payroll/register', desc: 'Detailed Breakdown' },
        { label: 'Disbursement', icon: <DollarSign size={18} />, path: '/processing/disbursement', desc: 'Confirm Payments' },
    ];

    const handleExportFinancials = () => {
        const csvContent = "data:text/csv;charset=utf-8,"
            + "Category,Value,Status\n"
            + stats.map(e => `${e.label},${e.value},${e.sub}`).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "financial_summary.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleDownloadBankFiles = () => {
        alert("Downloading bank transfer files...");
    };

    return (
        <div className="flex flex-col h-full w-full bg-[#F5F5F7] font-sans p-4 md:p-6 overflow-y-auto">
            {/* Header */}
            <div className="border-b border-gray-300 pb-4 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-lg font-bold text-gray-800 uppercase tracking-tight">
                        Financial Controller Center
                    </h1>
                    <p className="text-[10px] font-medium text-gray-500 uppercase tracking-widest mt-1">Treasury & Disbursement Operations</p>
                </div>
                <button
                    onClick={handleExportFinancials}
                    className="bg-gray-700 text-white px-4 py-1.5 rounded shadow-sm flex items-center gap-2 hover:bg-gray-800 transition-colors uppercase text-[10px] font-bold"
                >
                    <Download size={14} /> Export Data
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-3 border border-gray-300 rounded shadow-sm">
                        <div className="flex flex-col">
                            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{stat.label}</span>
                            <span className="text-lg font-bold text-gray-800 tracking-tight">{stat.value}</span>
                            <span className="text-[8px] font-medium text-gray-400 uppercase italic truncate">{stat.sub}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: Quick Action Desk */}
                <div className="lg:col-span-2 flex flex-col gap-4">
                    <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2 border-b border-gray-200 pb-1">
                        Treasury Management
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {quickActions.map((action, idx) => (
                            <button
                                key={idx}
                                onClick={() => navigate(action.path)}
                                className="bg-white p-3 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-left flex items-center gap-3 group"
                            >
                                <div className="text-gray-400 group-hover:text-gray-600 transition-colors">
                                    {action.icon}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xs font-bold text-gray-700 uppercase tracking-tight">{action.label}</span>
                                    <span className="text-[9px] text-gray-400 font-medium">{action.desc}</span>
                                </div>
                                <ArrowRight className="ml-auto text-gray-300 transition-colors" size={14} />
                            </button>
                        ))}
                    </div>

                    {/* Pending Tasks / Alerts */}
                    <div className="mt-4 bg-gray-100 border border-gray-300 p-4 rounded flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="text-gray-500">
                                <Landmark size={16} />
                            </div>
                            <div>
                                <h4 className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Banking Files Ready</h4>
                                <p className="text-xs font-medium text-gray-700">ACH transfer files for the current period have been generated.</p>
                            </div>
                        </div>
                        <button
                            onClick={handleDownloadBankFiles}
                            className="bg-gray-700 text-white px-4 py-1.5 rounded text-[10px] font-bold uppercase hover:bg-gray-800 transition-colors"
                        >
                            Download
                        </button>
                    </div>
                </div>

                {/* Right: Activity & Analytics */}
                <div className="flex flex-col gap-4">
                    <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2 border-b border-gray-200 pb-1">
                        Ledger Activity
                    </h3>
                    <div className="bg-white border border-gray-300 rounded p-4 flex-1 shadow-sm">
                        <div className="flex flex-col gap-4">
                            {[
                                { user: 'System', act: 'Generated GL Export #4401', time: '10 mins ago', type: 'GL' },
                                { user: 'finance', act: 'Printed Cheque #20241', time: '30 mins ago', type: 'CHQ' },
                                { user: 'finance', act: 'Approved Variance Report', time: 'Yesterday', type: 'AUDIT' },
                                { user: 'HR', act: 'Requested Advance (EMP-09)', time: '2 days ago', type: 'REQ' },
                            ].map((log, i) => (
                                <div key={i} className="flex gap-4 items-start border-l-2 border-gray-200 pl-4 py-1">
                                    <div className="flex flex-col">
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] font-bold text-gray-800 tracking-tighter">{log.user}</span>
                                            <span className={`text-[8px] px-1.5 py-0.5 rounded font-bold bg-gray-100 text-gray-600`}>{log.type}</span>
                                        </div>
                                        <p className="text-[11px] text-gray-500 font-medium leading-tight mt-0.5">{log.act}</p>
                                        <span className="text-[8px] text-gray-400 font-bold uppercase mt-1">{log.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FinanceDashboard;
