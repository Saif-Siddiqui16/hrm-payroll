import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FileText, Search, User, ArrowLeft, Printer, Download } from 'lucide-react';

const PayslipPreview = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchTerm, setSearchTerm] = useState('');

    // Mock Data (usually would come from a global state or API)
    const employees = [
        { id: 'EMP001', name: 'John Doe', period: 'January 2026', trn: '123-456-789', department: 'Sales' },
        { id: 'EMP002', name: 'Jane Smith', period: 'January 2026', trn: '987-654-321', department: 'Engineering' },
        { id: 'EMP003', name: 'Robert Brown', period: 'January 2026', trn: '456-789-123', department: 'HR' },
        { id: 'EMP004', name: 'Emily Davis', period: 'January 2026', trn: '321-654-987', department: 'Finance' },
    ];

    const [selectedEmp, setSelectedEmp] = useState(() => {
        return location.state?.employee || employees[0];
    });

    const filteredEmployees = employees.filter(e =>
        e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans">
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-3 py-2 flex items-center justify-between shadow-sm no-print">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-1 hover:bg-gray-200 rounded transition-colors"
                    >
                        <ArrowLeft size={18} className="text-gray-600" />
                    </button>
                    <div className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-blue-700 text-white rounded-sm flex items-center justify-center shadow-sm">
                            <FileText size={14} />
                        </div>
                        <span className="font-black text-gray-700 text-xs sm:text-sm uppercase italic tracking-tighter">Secure Payslip Viewer</span>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => window.print()} className="flex items-center gap-2 px-3 py-1 bg-white border border-gray-400 text-[10px] font-black uppercase hover:bg-gray-50 transition-all shadow-sm">
                        <Printer size={14} /> Print
                    </button>
                </div>
            </div>

            <div className="flex h-full overflow-hidden">
                {/* Sidebar List */}
                <div className="w-64 bg-white border-r border-gray-300 flex flex-col no-print shrink-0">
                    <div className="p-2 border-b border-gray-200">
                        <div className="relative">
                            <Search size={14} className="absolute left-2 top-2.5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="SEARCH LIST..."
                                className="w-full pl-8 pr-2 py-2 text-[10px] font-bold border border-gray-300 bg-gray-50 focus:bg-white outline-none focus:border-blue-400 uppercase"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        {filteredEmployees.map(emp => (
                            <div
                                key={emp.id}
                                onClick={() => setSelectedEmp(emp)}
                                className={`p-3 border-b border-gray-100 cursor-pointer flex items-center gap-3 transition-colors hover:bg-gray-50 ${selectedEmp.id === emp.id ? 'bg-blue-50 border-r-4 border-r-blue-600' : ''}`}
                            >
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedEmp.id === emp.id ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                                    <User size={16} />
                                </div>
                                <div className="truncate">
                                    <div className={`text-[11px] font-black uppercase ${selectedEmp.id === emp.id ? 'text-blue-900' : 'text-gray-800'}`}>{emp.name}</div>
                                    <div className="text-[9px] font-bold text-gray-400">{emp.id} • {emp.period}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Preview Area */}
                <div className="flex-1 bg-gray-200/50 p-4 sm:p-8 overflow-auto flex justify-center bg-[url('https://www.transparenttextures.com/patterns/graphy.png')]">
                    <div className="bg-white shadow-2xl w-full max-w-2xl min-h-[842px] border border-gray-300 p-8 sm:p-12 relative flex flex-col">
                        {/* Header Section */}
                        <div className="flex justify-between items-start border-b-2 border-gray-900 pb-6 mb-8">
                            <div>
                                <h2 className="text-2xl font-black text-gray-900 leading-none">ISLAND HR SOLUTIONS</h2>
                                <p className="text-[10px] font-bold text-gray-500 mt-1 uppercase tracking-widest">Kingston, Jamaica • Corporate Division</p>
                            </div>
                            <div className="text-right">
                                <span className="bg-gray-900 text-white px-3 py-1 text-[10px] font-black italic tracking-widest uppercase">Confidential</span>
                                <p className="text-[10px] font-bold text-gray-900 mt-2">PERIOD END: {selectedEmp.period.toUpperCase()}</p>
                            </div>
                        </div>

                        {/* Employee Details Grid */}
                        <div className="grid grid-cols-2 gap-8 mb-8 bg-gray-50 p-4 border border-gray-200">
                            <div>
                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Employee Identification</p>
                                <p className="font-black text-gray-900 uppercase">{selectedEmp.name}</p>
                                <p className="text-xs font-bold text-gray-500">{selectedEmp.id}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Cost Center / Dept</p>
                                <p className="font-black text-gray-900 uppercase">{selectedEmp.department || 'GENERAL'}</p>
                                <p className="text-xs font-bold text-gray-500">TRN: XXX-XX-{selectedEmp.trn.slice(-3)}</p>
                            </div>
                        </div>

                        {/* Earnings Section Skeleton */}
                        <div className="flex-1 space-y-8">
                            <div>
                                <h4 className="border-b border-gray-900 text-[11px] font-black uppercase mb-3 flex justify-between">
                                    <span>Description of Earnings</span>
                                    <span>Amount (JMD)</span>
                                </h4>
                                <div className="space-y-2 opacity-30">
                                    <div className="flex justify-between text-xs font-bold"><span>Basic Salary</span><span>85,000.00</span></div>
                                    <div className="flex justify-between text-xs font-bold"><span>Housing Allowance</span><span>15,000.00</span></div>
                                    <div className="flex justify-between text-xs font-bold"><span>Transport Subsidy</span><span>7,500.00</span></div>
                                </div>
                            </div>

                            <div>
                                <h4 className="border-b border-gray-900 text-[11px] font-black uppercase mb-3 flex justify-between">
                                    <span>Statutory & Vol. Deductions</span>
                                    <span>Amount (JMD)</span>
                                </h4>
                                <div className="space-y-2 opacity-30">
                                    <div className="flex justify-between text-xs font-bold"><span>Income Tax (PAYE)</span><span>(12,450.00)</span></div>
                                    <div className="flex justify-between text-xs font-bold"><span>NIS Contribution</span><span>(2,500.00)</span></div>
                                    <div className="flex justify-between text-xs font-bold"><span>NHT Contribution</span><span>(3,200.00)</span></div>
                                </div>
                            </div>
                        </div>

                        {/* Totals Section */}
                        <div className="mt-auto border-t-2 border-gray-900 pt-6">
                            <div className="flex justify-between items-center bg-gray-900 p-4 text-white">
                                <span className="text-xs font-black uppercase tracking-[0.2em] italic">Net Take Home Pay</span>
                                <span className="text-xl font-black">$ 89,350.00</span>
                            </div>
                            <p className="text-[9px] font-bold text-gray-500 italic mt-4 text-center uppercase tracking-tighter">
                                This is a system-generated document and remains the property of Island HR Solutions Limited.
                                <br />Decrypted session: {new Date().toLocaleString()}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PayslipPreview;
