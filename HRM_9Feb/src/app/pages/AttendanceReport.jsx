import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Printer, LogOut } from 'lucide-react';

const AttendanceReport = () => {
    const navigate = useNavigate();
    const [filters, setFilters] = useState({
        employeeId: '',
        dateFrom: '',
        dateTo: ''
    });

    const attendanceData = [
        { id: 1, employeeId: 'EMP001', name: 'John Doe', date: '2026-01-23', checkIn: '09:00', checkOut: '18:00', hours: '9', status: 'Present' },
        { id: 2, employeeId: 'EMP002', name: 'Jane Smith', date: '2026-01-23', checkIn: '09:15', checkOut: '18:30', hours: '9.25', status: 'Present' }
    ];

    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans">
            {/* Header Section */}
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-2 sm:px-4 py-2.5 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                    <Printer className="text-blue-800" size={18} />
                    <span className="font-black text-gray-700 text-xs sm:text-sm uppercase italic tracking-tighter">Attendance Performance Report</span>
                </div>
                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest hidden sm:block">
                    Station: <span className="text-blue-800 bg-blue-50 px-2 py-0.5 rounded shadow-inner">Active Terminal</span>
                </div>
            </div>

            <div className="flex-1 p-2 sm:p-6 overflow-auto bg-[#333333]/5">
                {/* Responsive Table Container */}
                <div className="bg-white border border-gray-400 shadow-[4px_4px_0_rgba(0,0,0,0.1)] rounded-sm overflow-hidden flex flex-col">
                    <div className="overflow-x-auto overscroll-contain no-scrollbar">
                        <table className="w-full border-collapse text-left min-w-[700px]">
                            <thead className="bg-[#D4D0C8] sticky top-0 border-b border-gray-400 z-10">
                                <tr>
                                    <th className="px-4 py-3 border-r border-gray-300 font-black text-[10px] text-gray-600 uppercase tracking-widest whitespace-nowrap">Employee ID</th>
                                    <th className="px-4 py-3 border-r border-gray-300 font-black text-[10px] text-gray-600 uppercase tracking-widest whitespace-nowrap">Full Name</th>
                                    <th className="px-4 py-3 border-r border-gray-300 font-black text-[10px] text-gray-600 uppercase tracking-widest text-center whitespace-nowrap">Report Date</th>
                                    <th className="px-4 py-3 border-r border-gray-300 font-black text-[10px] text-gray-600 uppercase tracking-widest text-center whitespace-nowrap">Time In</th>
                                    <th className="px-4 py-3 border-r border-gray-300 font-black text-[10px] text-gray-600 uppercase tracking-widest text-center whitespace-nowrap">Time Out</th>
                                    <th className="px-4 py-3 border-r border-gray-300 font-black text-[10px] text-gray-600 uppercase tracking-widest text-center whitespace-nowrap">Total Hrs</th>
                                    <th className="px-4 py-3 font-black text-[10px] text-gray-600 uppercase tracking-widest text-center whitespace-nowrap">Status</th>
                                </tr>
                            </thead>
                            <tbody className="text-[11px] font-bold text-gray-700">
                                {attendanceData.map(record => (
                                    <tr key={record.id} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                                        <td className="px-4 py-3 border-r border-gray-100 font-mono text-blue-800 tracking-tighter whitespace-nowrap uppercase">{record.employeeId}</td>
                                        <td className="px-4 py-3 border-r border-gray-100 uppercase tracking-tight whitespace-nowrap">{record.name}</td>
                                        <td className="px-4 py-3 border-r border-gray-100 text-center font-mono whitespace-nowrap">{record.date}</td>
                                        <td className="px-4 py-3 border-r border-gray-100 text-center text-green-700 whitespace-nowrap">{record.checkIn}</td>
                                        <td className="px-4 py-3 border-r border-gray-100 text-center text-red-600 whitespace-nowrap">{record.checkOut}</td>
                                        <td className="px-4 py-3 border-r border-gray-100 text-center font-black whitespace-nowrap">{record.hours}</td>
                                        <td className="px-4 py-3 text-center whitespace-nowrap">
                                            <span className="px-2 py-0.5 bg-green-100 text-green-800 rounded-full text-[9px] uppercase font-black border border-green-200 shadow-sm">
                                                {record.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Footer Controls */}
                <div className="flex flex-col sm:flex-row gap-3 mt-6">
                    <button
                        onClick={() => window.print()}
                        className="flex-1 sm:flex-none flex items-center justify-center gap-3 px-8 py-3 bg-[#0055E5] text-white font-black text-[11px] uppercase tracking-[0.2em] shadow-lg border-b-4 border-r-4 border-blue-900 active:border-b-0 active:border-r-0 active:translate-y-1 transition-all"
                    >
                        <Printer size={16} />
                        Run Print Batch
                    </button>
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 px-8 py-1 bg-white border-2 border-gray-400 text-[11px] font-black text-gray-800 hover:bg-gray-50 transition-all shadow-sm active:translate-y-0.5 group"
                    >
                        <LogOut size={16} className="text-gray-600 group-hover:text-red-600" />
                        <span>Close</span>
                    </button>
                    <div className="flex-1"></div>
                    <div className="bg-white border border-gray-400 px-4 py-3 flex flex-col justify-center rounded-sm shadow-inner sm:w-48">
                        <span className="text-[9px] font-black text-gray-400 uppercase tracking-tighter">Total Capacity</span>
                        <span className="text-xl font-black text-gray-800 tracking-tighter leading-none mt-1">100% Verified</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AttendanceReport;

