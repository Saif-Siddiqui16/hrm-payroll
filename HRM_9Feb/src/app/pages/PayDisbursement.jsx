import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Landmark, Printer, LogOut, CheckCircle, Search, Filter, Mail, FileText } from 'lucide-react';

const PayDisbursement = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');
    const [showFilterOptions, setShowFilterOptions] = useState(false);
    const [isDisbursing, setIsDisbursing] = useState(false);
    const [isOpeningQueue, setIsOpeningQueue] = useState(false);

    const transactions = [
        { id: 'BANK001', name: 'National Commercial Bank', employees: 42, total: '1,240,500.00', value: 1240500 },
        { id: 'BANK002', name: 'Scotiabank Jamaica', employees: 18, total: '580,200.00', value: 580200 },
        { id: 'BANK003', name: 'Jamaica National', employees: 12, total: '310,000.00', value: 310000 },
    ];

    const filteredTransactions = transactions.filter(t => {
        const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase());
        let matchesFilter = true;

        if (filterType === 'High Value (>1M)') matchesFilter = t.value > 1000000;
        else if (filterType === 'Regular Value') matchesFilter = t.value <= 1000000;
        else if (filterType === 'NCB Only') matchesFilter = t.name.includes('National Commercial');
        else if (filterType === 'Scotiabank Only') matchesFilter = t.name.includes('Scotiabank');

        return matchesSearch && matchesFilter;
    });

    const handleGenerateDBF = (bankName) => {
        alert(`GENERATING DBF FILE for ${bankName}...\nFormat: Standard Bank Interchange (DBF)\nStatus: Checksum Verified.`);
        setTimeout(() => {
            alert(`SUCCESS: DBF File for ${bankName} downloaded to local station.`);
        }, 1000);
    };

    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans text-xs">
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-2 sm:px-3 py-1 flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                    <Landmark size={14} className="text-blue-800 shrink-0" />
                    <span className="font-bold text-gray-700 uppercase italic text-[10px] sm:text-xs truncate">Bank Pay Disbursement — Upload uses DBF file format</span>
                </div>
            </div>

            <div className="flex-1 p-3 sm:p-6 flex flex-col gap-4 sm:gap-6 overflow-auto min-w-0">
                <div className="flex flex-col lg:flex-row gap-4 min-w-0">
                    <div className="flex-1 bg-white border-2 border-gray-500 p-3 sm:p-6 shadow-md min-w-0">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-4 sm:mb-6">
                            <h2 className="text-base sm:text-xl font-black text-blue-900 uppercase italic tracking-tighter truncate">Pending Bank Files</h2>
                            <div className="flex gap-2 shrink-0 relative">
                                <div className="relative">
                                    <button
                                        onClick={() => setShowFilterOptions(!showFilterOptions)}
                                        className={`p-2 border border-gray-400 font-bold flex items-center gap-2 hover:bg-blue-50 text-[10px] sm:text-xs ${filterType !== 'All' ? 'bg-blue-100 text-blue-900 border-blue-500' : 'bg-gray-100'}`}
                                    >
                                        <Filter size={14} /> FILTER: {filterType.toUpperCase()}
                                    </button>

                                    {showFilterOptions && (
                                        <div className="absolute top-full left-0 mt-1 w-48 bg-white border-2 border-gray-500 shadow-xl z-50 py-1">
                                            {['All', 'High Value (>1M)', 'Regular Value', 'NCB Only', 'Scotiabank Only'].map((opt) => (
                                                <button
                                                    key={opt}
                                                    onClick={() => {
                                                        setFilterType(opt);
                                                        setShowFilterOptions(false);
                                                    }}
                                                    className="w-full text-left px-4 py-2 hover:bg-blue-600 hover:text-white font-bold text-[10px] uppercase border-b border-gray-100 last:border-0"
                                                >
                                                    {opt}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <button
                                    onClick={() => {
                                        const term = prompt('Enter Bank Name to Search:', searchTerm);
                                        if (term !== null) setSearchTerm(term);
                                    }}
                                    className={`p-2 border border-gray-400 font-bold flex items-center gap-2 hover:bg-blue-50 text-[10px] sm:text-xs ${searchTerm ? 'bg-blue-100 text-blue-900 border-blue-500' : 'bg-gray-100'}`}
                                >
                                    <Search size={14} /> {searchTerm ? `SEARCH: ${searchTerm.toUpperCase()}` : 'SEARCH'}
                                </button>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse min-w-[400px]">
                                <thead className="bg-gray-100 border-b border-gray-400 italic">
                                    <tr>
                                        <th className="p-3 font-black text-gray-700">BANK / INSTITUTION</th>
                                        <th className="p-3 font-black text-gray-700">EMPLOYEES</th>
                                        <th className="p-3 font-black text-gray-700">TOTAL JMD</th>
                                        <th className="p-3 font-black text-gray-700 text-right">ACTIONS</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredTransactions.map((t, i) => (
                                        <tr key={i} className="border-b border-gray-100 hover:bg-blue-50">
                                            <td className="p-3 font-black text-blue-900 italic">{t.name}</td>
                                            <td className="p-3 font-bold">{t.employees}</td>
                                            <td className="p-3 font-black text-green-700 italic">{t.total}</td>
                                            <td className="p-3 text-right">
                                                <button
                                                    onClick={() => handleGenerateDBF(t.name)}
                                                    className="px-3 py-1 bg-blue-600 text-white font-bold hover:bg-blue-700 italic uppercase text-[10px] shadow-sm active:translate-y-0.5"
                                                    title="Bank upload file format: DBF"
                                                >
                                                    GENERATE DBF FILE
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredTransactions.length === 0 && (
                                        <tr>
                                            <td colSpan="4" className="p-10 text-center font-bold text-gray-400 italic">No bank files matching the search/filter criteria.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="w-full lg:w-80 shrink-0 space-y-4">
                        <div className="bg-blue-900 text-white p-6 shadow-xl border-4 border-white">
                            <h3 className="font-black italic text-sm mb-4 uppercase tracking-widest flex items-center gap-2">
                                <CheckCircle size={16} /> Batch Summary
                            </h3>
                            <div className="space-y-4 text-[10px]">
                                <div className="flex justify-between border-b border-blue-800 pb-2">
                                    <span className="font-bold opacity-70">PAYROLL PERIOD</span>
                                    <span className="font-black italic">WEEK 4 / 2026</span>
                                </div>
                                <div className="flex justify-between border-b border-blue-800 pb-2">
                                    <span className="font-bold opacity-70">TOTAL NET PAY</span>
                                    <span className="font-black italic">$2,130,700.00</span>
                                </div>
                                <div className="flex justify-between border-b border-blue-800 pb-2">
                                    <span className="font-bold opacity-70">TRANSFERS READY</span>
                                    <span className="font-black italic text-green-400">3 OF 3</span>
                                </div>
                                <div className="flex justify-between border-b border-blue-800 pb-2">
                                    <span className="font-bold opacity-70">PAYSLIPS READY</span>
                                    <span className="font-black italic text-yellow-400">72</span>
                                </div>
                            </div>
                            <button
                                onClick={() => {
                                    if (window.confirm('CONFIRM DISBURSEMENT: Are you sure you want to release payments for all pending bank files?')) {
                                        setIsDisbursing(true);
                                        setTimeout(() => {
                                            setIsDisbursing(false);
                                            alert('SUCCESS: All payments have been disbursed/queued for bank processing.');
                                        }, 2000);
                                    }
                                }}
                                disabled={isDisbursing}
                                className={`w-full mt-6 p-3 font-black italic transition-all uppercase tracking-widest shadow-lg active:translate-y-1 flex items-center justify-center gap-2 ${isDisbursing ? 'bg-gray-400 text-white cursor-not-allowed' : 'bg-white text-blue-900 hover:bg-gray-100'
                                    }`}
                            >
                                {isDisbursing ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        PROCESSING BATCH...
                                    </>
                                ) : (
                                    'DISBURSE ALL NOW'
                                )}
                            </button>
                        </div>

                        <div className="bg-green-50 border-2 border-green-300 p-4 shadow-sm">
                            <h3 className="font-black italic text-xs mb-3 uppercase tracking-widest flex items-center gap-2 text-green-800">
                                <Mail size={14} /> Payslip Status
                            </h3>
                            <div className="space-y-2 text-[10px]">
                                <div className="flex justify-between">
                                    <span className="font-bold text-gray-600">Encrypted Payslips</span>
                                    <span className="font-black text-green-700">72 Generated</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-bold text-gray-600">TRN Protected</span>
                                    <span className="font-black text-blue-700">✓ Active</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-bold text-gray-600">Email Status</span>
                                    <span className="font-black text-orange-700">Pending Send</span>
                                </div>
                            </div>
                            <button
                                onClick={() => {
                                    setIsOpeningQueue(true);
                                    setTimeout(() => {
                                        setIsOpeningQueue(false);
                                        alert('OPENING PAYSLIP QUEUE: 72 slips pending electronic delivery.');
                                    }, 1000);
                                }}
                                disabled={isOpeningQueue}
                                className={`w-full mt-3 p-2 font-black italic transition-all uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 shadow-md active:translate-y-0.5 ${isOpeningQueue ? 'bg-green-800 text-white cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700'
                                    }`}
                            >
                                {isOpeningQueue ? (
                                    <>
                                        <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        LOADING QUEUE...
                                    </>
                                ) : (
                                    <>
                                        <FileText size={12} /> View Payslips Queue
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white border-t border-gray-400 p-2 flex justify-between items-center px-6 no-print">
                <div className="flex gap-4">
                    <button
                        onClick={() => {
                            alert('PREPARING DISBURSEMENT LOG: Fetching transaction hashes...');
                            window.print();
                        }}
                        className="flex items-center gap-2 p-2 border border-gray-400 bg-gray-50 font-bold hover:bg-white active:translate-y-0.5 shadow-sm"
                    >
                        <Printer size={16} className="text-gray-600" /> PRINT DISBURSEMENT LOG
                    </button>
                </div>
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 px-10 py-1 bg-white border-2 border-gray-400 text-[11px] font-black text-gray-800 hover:bg-gray-50 transition-all shadow-sm active:translate-y-0.5 group"
                >
                    <LogOut size={14} className="text-gray-600 group-hover:text-red-600" />
                    <span>Close</span>
                </button>
            </div>
        </div>
    );
};

export default PayDisbursement;
