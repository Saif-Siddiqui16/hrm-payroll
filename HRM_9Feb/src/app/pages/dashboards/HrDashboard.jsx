import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Users, Calendar, Clock, DollarSign, BarChart3,
    FileText, Plus, ArrowRight, Wallet, ShieldCheck,
    Mail, CreditCard, Activity, Landmark
} from 'lucide-react';

const HrDashboard = () => {
    const navigate = useNavigate();

    const stats = [
        { label: 'Total Employees', value: '42', icon: null, sub: '3 Pending Onboarding' },
        { label: 'Payroll Status', value: 'Pending', icon: null, sub: 'Jan 2026 Cycle' },
        { label: 'Gross This Month', value: '$1.2M', icon: null, sub: '+5% from Dec' },
        { label: 'Tax Compliance', value: 'Active', icon: null, sub: 'TRN Verified' },
        { label: 'Average Overtime', value: '18.5h', icon: null, sub: 'MIS Department' },
        { label: 'S01 Prepared', value: 'Ready', icon: null, sub: 'Filing Due: Feb 15' },
    ];

    const quickActions = [
        { label: 'Process Payroll', icon: <Activity size={18} />, path: '/processing/payroll-calculation', desc: 'Run Jamaica Tax Engine' },
        { label: 'New Employee', icon: <Plus size={18} />, path: '/employees', desc: 'Add Staff to Registry' },
        { label: 'Electronic Transfer', icon: <Landmark size={18} />, path: '/banking/bns', desc: 'Bank Advice Files' },
        { label: 'Payslip Manager', icon: <FileText size={18} />, path: '/payslips/manage', desc: 'Generate & Email' },
        { label: 'Statutory Returns', icon: <FileText size={18} />, path: '/statutory/s01', desc: 'P45, NIS, NHT, S01' },
        { label: 'Cheque Printing', icon: <CreditCard size={18} />, path: '/processing/cheque-printing', desc: 'Physical Payment Slips' },
    ];

    return (
        <div className="flex flex-col h-full w-full bg-[#F5F5F7] font-sans p-4 md:p-6 overflow-y-auto">
            {/* Header / Welcome */}
            <div className="border-b border-gray-300 pb-4 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-lg font-bold text-gray-800 uppercase tracking-tight">
                        Human Capital & Payroll Command
                    </h1>
                    <p className="text-[10px] font-medium text-gray-500 uppercase tracking-widest mt-1">Enterprise Management Dashboard — Jamaica Region</p>
                </div>
                <div className="bg-white px-3 py-1.5 border border-gray-300 rounded shadow-sm flex items-center gap-2">
                    <Calendar className="text-gray-400" size={14} />
                    <span className="text-[10px] font-bold text-gray-700 uppercase">{new Date().toLocaleDateString('en-JM', { dateStyle: 'long' })}</span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-3 border border-gray-300 rounded shadow-sm">
                        <div className="flex flex-col">
                            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider leading-none truncate">{stat.label}</span>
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
                        Operational Control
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
                                <div className="flex flex-col truncate">
                                    <span className="text-xs font-bold text-gray-700 uppercase tracking-tight truncate">{action.label}</span>
                                    <span className="text-[9px] text-gray-400 font-medium truncate">{action.desc}</span>
                                </div>
                                <ArrowRight className="ml-auto text-gray-300 transition-colors" size={14} />
                            </button>
                        ))}
                    </div>

                    {/* Pending Tasks / Alerts */}
                    <div className="mt-4 bg-gray-100 border border-gray-300 p-4 rounded flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="text-gray-500">
                                <ShieldCheck size={16} />
                            </div>
                            <div>
                                <h4 className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Compliance Status</h4>
                                <p className="text-xs font-medium text-gray-700">5 Employee Tax Exemption certificates expired.</p>
                            </div>
                        </div>
                        <button onClick={() => navigate('/employees')} className="bg-gray-700 text-white px-4 py-1.5 rounded text-[10px] font-bold uppercase hover:bg-gray-800 transition-colors">Manage</button>
                    </div>
                </div>

                {/* Right: Activity & Analytics */}
                <div className="flex flex-col gap-4">
                    <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2 border-b border-gray-200 pb-1">
                        Recent Activity
                    </h3>
                    <div className="bg-white border border-gray-300 rounded p-4 flex-1 shadow-sm">
                        <div className="flex flex-col gap-4">
                            {[
                                { user: 'Admin', act: 'Processed Payroll Batch', time: '10 mins ago', type: 'PAYROLL' },
                                { user: 'System', act: 'Auto-Emailed Payslips (EMP001-042)', time: '1 hour ago', type: 'EMAIL' },
                                { user: 'Finance', act: 'Updated Tax Thresholds', time: 'Yesterday', type: 'CONFIG' },
                                { user: 'HR', act: 'Added 2 New Employees', time: '2 days ago', type: 'HRM' },
                            ].map((log, i) => (
                                <div key={i} className="flex gap-4 items-start border-l-2 border-gray-200 pl-4 py-1">
                                    <div className="flex flex-col">
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] font-bold text-gray-800 tracking-tighter">{log.user}</span>
                                            <span className={`text-[8px] px-1.5 py-0.5 rounded font-bold bg-gray-100 text-gray-600 tracking-widest`}>{log.type}</span>
                                        </div>
                                        <p className="text-[11px] text-gray-500 font-medium leading-tight mt-0.5">{log.act}</p>
                                        <span className="text-[8px] text-gray-400 font-bold uppercase mt-1">{log.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-8 py-2 border border-gray-200 text-gray-400 text-[9px] font-bold uppercase hover:bg-gray-50 transition-all">Audit Explorer</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HrDashboard;
