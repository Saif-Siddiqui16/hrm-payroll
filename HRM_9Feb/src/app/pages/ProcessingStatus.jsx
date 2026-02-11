import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, CheckCircle2, AlertTriangle, Clock, RefreshCw, BarChart3, LogOut } from 'lucide-react';

const ProcessingStatus = () => {
    const navigate = useNavigate();

    const modules = [
        { name: 'Employee Data Sync', status: 'Completed', time: '10:30 AM', details: 'All 142 records synced', icon: <CheckCircle2 className="text-green-500" /> },
        { name: 'Payroll Calculation', status: 'In Progress', time: '11:15 AM', details: 'Calculating Week 4...', progress: 65, icon: <RefreshCw className="text-blue-500 animate-spin" /> },
        { name: 'Bank Disbursement', status: 'Pending', time: '-', details: 'Requires Manager Approval', icon: <Clock className="text-gray-400" /> },
        { name: 'Tax Filing (SO1)', status: 'Warning', time: '09:00 AM', details: 'Missing TRN for 2 employees', icon: <AlertTriangle className="text-yellow-600" /> },
    ];

    const [isRefreshing, setIsRefreshing] = React.useState(false);

    const handleRefresh = () => {
        setIsRefreshing(true);
        // Simulate telemetry pull from master station
        setTimeout(() => {
            setIsRefreshing(false);
            alert('SYSTEM STATUS REFRESHED: All station telemetry and processing logs updated.');
        }, 800);
    };

    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans text-xs min-w-0">
            {/* Header - responsive stacking on mobile */}
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-2 sm:px-4 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <Activity size={18} className="sm:w-5 sm:h-5 text-blue-700 shrink-0" />
                    <div className="min-w-0">
                        <h1 className="font-black text-blue-900 border-b-2 border-yellow-400 leading-tight italic uppercase text-sm sm:text-base truncate">System Processing Status</h1>
                        <p className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase italic truncate">Real-time Station Intelligence Monitor</p>
                    </div>
                </div>
                <div className="flex items-center shrink-0">
                    <button
                        onClick={handleRefresh}
                        disabled={isRefreshing}
                        className="btn-classic flex items-center gap-2 p-2 sm:px-4 text-blue-900 font-black hover:bg-blue-50 text-[10px] sm:text-xs tracking-tighter shadow-md active:translate-y-0.5"
                    >
                        <RefreshCw size={14} className={`text-blue-600 shrink-0 ${isRefreshing ? 'animate-spin' : ''}`} />
                        <span>{isRefreshing ? 'REFRESHING...' : 'FORCE REFRESH'}</span>
                    </button>
                </div>
            </div>

            <div className="flex-1 p-3 sm:p-6 overflow-auto min-w-0">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4 sm:gap-6 lg:gap-8">
                    {/* Left - Module Status Cards */}
                    <div className="space-y-3 sm:space-y-4 min-w-0">
                        {modules.map((module, idx) => (
                            <div key={idx} className="bg-white border-2 border-gray-500 p-3 sm:p-4 shadow-[4px_4px_0_rgba(0,0,0,0.1)] flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 group hover:border-blue-500 transition-all">
                                <div className="flex items-center gap-3 sm:gap-6">
                                    <div className="p-3 sm:p-4 bg-gray-50 border border-gray-200 group-hover:bg-blue-50 shrink-0">
                                        {module.icon}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap justify-between items-start sm:items-center gap-1 mb-1">
                                            <h3 className="text-base sm:text-lg font-black text-blue-900 italic uppercase break-words">{module.name}</h3>
                                            <span className={`text-[9px] sm:text-[10px] font-black italic uppercase px-2 py-0.5 rounded border shrink-0 ${module.status === 'Completed' ? 'bg-green-50 border-green-200 text-green-700' :
                                                module.status === 'In Progress' ? 'bg-blue-50 border-blue-200 text-blue-700' :
                                                    module.status === 'Warning' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' :
                                                        'bg-gray-50 border-gray-300 text-gray-500'
                                                }`}>
                                                STATUS: {module.status}
                                            </span>
                                        </div>
                                        <p className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase mb-2 sm:mb-3">{module.details}</p>

                                        {module.progress && (
                                            <div className="w-full h-1.5 bg-gray-100 border border-gray-200  overflow-hidden">
                                                <div
                                                    className="h-full bg-blue-600 animate-[pulse_2s_infinite]"
                                                    style={{ width: `${module.progress}%` }}
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="flex sm:flex-col justify-between sm:justify-start sm:text-right border-t sm:border-t-0 border-gray-200 pt-2 sm:pt-0 sm:border-l border-gray-200 sm:pl-4">
                                    <p className="text-[9px] font-black text-gray-400 uppercase">Last Activity</p>
                                    <p className="text-xs sm:text-sm font-black text-gray-700 italic">{module.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right - Global Analytics: full width on mobile, 300px sidebar on lg+ */}
                    <div className="space-y-4 sm:space-y-6 lg:max-w-[300px] lg:w-full">
                        <div className="bg-blue-900 text-white p-4 sm:p-6 shadow-xl border-4 border-white">
                            <h3 className="font-black italic text-xs sm:text-sm mb-3 sm:mb-4 border-b border-blue-700 pb-2 uppercase tracking-widest flex items-center gap-2">
                                <BarChart3 size={16} className="shrink-0" /> Global Station Load
                            </h3>
                            <div className="space-y-3 sm:space-y-4">
                                <div className="flex justify-between items-center text-[9px] sm:text-[10px]">
                                    <span className="font-bold opacity-70">CPU Utilization</span>
                                    <span className="font-black italic">14.2%</span>
                                </div>
                                <div className="flex justify-between items-center text-[9px] sm:text-[10px]">
                                    <span className="font-bold opacity-70">Database IO</span>
                                    <span className="font-black italic">Optimized</span>
                                </div>
                                <div className="flex justify-between items-center text-[9px] sm:text-[10px]">
                                    <span className="font-bold opacity-70">Network Latency</span>
                                    <span className="font-black italic">4ms</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[#EBE9D8] border-2 border-gray-500 p-3 sm:p-4 italic">
                            <p className="font-black text-blue-900 uppercase italic text-[9px] sm:text-[10px] mb-2">Notice for admin</p>
                            <p className="text-[9px] sm:text-[10px] text-gray-600 font-bold leading-tight">
                                Scheduled system maintenance will begin at 11:00 PM EST. All stations should be logged out by then.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar - responsive */}
            <div className="bg-[#D4D0C8] border-t border-gray-400 p-2 sm:p-3 px-3 sm:px-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 no-print">
                <div className="flex items-center gap-2 sm:gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500  animate-pulse shrink-0"></div>
                        <span className="font-bold text-green-800 italic uppercase text-[10px] sm:text-xs">System Healthy</span>
                    </div>
                </div>
                <button
                    onClick={() => navigate(-1)}
                    className="bg-[#E0DCCF] border-2 border-white border-b-gray-600 border-r-gray-600 px-4 sm:px-8 py-2 font-black italic hover:bg-gray-200 transition-all flex items-center justify-center gap-2 text-[10px] sm:text-xs touch-manipulation w-full sm:w-auto"
                >
                    <LogOut size={14} className="sm:w-4 sm:h-4 text-red-600 shrink-0" /> <span className="whitespace-nowrap">CLOSE STATUS MONITOR</span>
                </button>
            </div>
        </div>
    );
};

export default ProcessingStatus;
