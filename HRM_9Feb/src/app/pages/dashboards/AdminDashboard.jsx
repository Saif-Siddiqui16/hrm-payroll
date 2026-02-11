import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Shield, Server, Users, Activity, Settings,
    Database, Lock, AlertTriangle, FileText, Globe, ArrowRight
} from 'lucide-react';

const AdminDashboard = () => {
    const navigate = useNavigate();

    const stats = [
        { label: 'System Status', value: 'Healthy', icon: null, sub: 'Uptime: 99.9%' },
        { label: 'Active Users', value: '128', icon: null, sub: '12 currently online' },
        { label: 'Database Size', value: '4.2 GB', icon: null, sub: 'Last Backup: 2h ago' },
        { label: 'Security Alerts', value: '0', icon: null, sub: 'No threats detected' },
        { label: 'License Status', value: 'Valid', icon: null, sub: 'Expires: Dec 2026' },
        { label: 'Audit Logs', value: '2.4k', icon: null, sub: 'Entries today' },
    ];

    const quickActions = [
        { label: 'Company Setup', icon: <Settings size={18} />, path: '/company/setup', desc: 'Master Organization Details' },
        { label: 'User Provisioning', icon: <Users size={18} />, path: '/tools', desc: 'Create/Edit System Users' },
        { label: 'Backup & Restore', icon: <Database size={18} />, path: '/files', desc: 'Data Management' },
        { label: 'System Logs', icon: <FileText size={18} />, path: '/tools', desc: 'View Audit Trails' },
        { label: 'System Configuration', icon: <Globe size={18} />, path: '/company/system-settings', desc: 'Regional & Security Prefs' },
        { label: 'Preference Config', icon: <Lock size={18} />, path: '/company/settings', desc: 'Payroll & UI Preferences' },
    ];

    return (
        <div className="flex flex-col h-full w-full bg-[#F5F5F7] font-sans p-4 md:p-6 overflow-y-auto">
            {/* Header */}
            <div className="border-b border-gray-300 pb-4 mb-6">
                <h1 className="text-lg font-bold text-gray-800 uppercase tracking-tight">
                    System Administration Console
                </h1>
                <p className="text-[10px] font-medium text-gray-500 uppercase tracking-widest mt-1">Status: Restricted Administrative Access</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-3 border border-gray-300 rounded shadow-sm">
                        <div className="flex flex-col">
                            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{stat.label}</span>
                            <span className="text-lg font-bold text-gray-800 tracking-tight">{stat.value}</span>
                            <span className="text-[8px] font-medium text-gray-400 uppercase">{stat.sub}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: Quick Action Desk */}
                <div className="lg:col-span-2 flex flex-col gap-4">
                    <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2 border-b border-gray-200 pb-1">
                        Control Operations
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
                                <AlertTriangle size={16} />
                            </div>
                            <div>
                                <h4 className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">System Advisory</h4>
                                <p className="text-xs font-medium text-gray-700">Database maintenance scheduled for 02:00 AM.</p>
                            </div>
                        </div>
                        <button className="bg-gray-700 text-white px-4 py-1.5 rounded text-[10px] font-bold uppercase hover:bg-gray-800 transition-colors">Acknowledge</button>
                    </div>
                </div>

                {/* Right: Activity & Analytics */}
                <div className="flex flex-col gap-4">
                    <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2 border-b border-gray-200 pb-1">
                        System Logs
                    </h3>
                    <div className="bg-white border border-gray-300 rounded p-4 flex-1 shadow-sm">
                        <div className="flex flex-col gap-4">
                            {[
                                { user: 'System', act: 'Backup Completed Details', time: '10 mins ago', type: 'SYSTEM' },
                                { user: 'hr_manager', act: 'Failed Login Attempt (3)', time: '45 mins ago', type: 'AUTH' },
                                { user: 'admin', act: 'Modified Payroll Config', time: '2 hours ago', type: 'CONFIG' },
                                { user: 'finance', act: 'Exported Bank File', time: '5 hours ago', type: 'DATA' },
                            ].map((log, i) => (
                                <div key={i} className="flex gap-4 items-start border-l-2 border-gray-200 pl-4 py-1">
                                    <div className="flex flex-col">
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] font-bold text-gray-800">{log.user}</span>
                                            <span className={`text-[8px] px-1.5 py-0.5 rounded font-bold bg-gray-100 text-gray-600`}>{log.type}</span>
                                        </div>
                                        <p className="text-[11px] text-gray-500 font-medium">{log.act}</p>
                                        <span className="text-[8px] text-gray-400 font-bold uppercase">{log.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-6 py-2 border border-gray-200 text-gray-400 text-[9px] font-bold uppercase hover:bg-gray-50 transition-all">Full Audit Trail</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
