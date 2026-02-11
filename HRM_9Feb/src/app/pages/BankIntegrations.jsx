import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building, Send, FileText, CheckCircle, Download, Landmark, Save, LogOut, Printer } from 'lucide-react';

const BankIntegrations = ({ bank = 'BNS' }) => {
    const navigate = useNavigate();

    const bankConfig = {
        'BNS': { name: 'Scotiabank (BNS)', color: 'text-red-700', bg: 'bg-red-50' },
        'NCB': { name: 'National Commercial Bank Limited (NCB)', color: 'text-yellow-700', bg: 'bg-yellow-50' },
        'JN': { name: 'JN Bank', color: 'text-blue-800', bg: 'bg-blue-50' },
        'JMMB': { name: 'JMMB', color: 'text-purple-700', bg: 'bg-purple-50' },
        'SAGICOR': { name: 'Sagicor Bank (Jamaica) Limited', color: 'text-green-700', bg: 'bg-green-50' },
        'CITIBANK': { name: 'CitiBank N.A.', color: 'text-indigo-700', bg: 'bg-indigo-50' }
    };

    const currentBank = bankConfig[bank] || bankConfig['BNS'];

    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans">
            {/* Header */}
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-3 sm:px-4 py-2 flex flex-col sm:flex-row items-center justify-between gap-2 shadow-sm no-print">
                <div className="flex items-center gap-2 min-w-0">
                    <Landmark className={currentBank.color} size={18} />
                    <span className="font-bold text-gray-700 text-xs sm:text-sm uppercase italic truncate">Salary Transfer - {currentBank.name}</span>
                </div>
                <div className="bg-green-600 text-white text-[9px] sm:text-[10px] font-black px-2 py-0.5 rounded-full animate-pulse whitespace-nowrap">
                    CONNECTION ACTIVE
                </div>
            </div>

            <div className="flex-1 p-4 md:p-8 overflow-auto">
                <div className="max-w-5xl mx-auto flex flex-col gap-6">
                    {/* Main Transfer UI */}
                    <div className="bg-white border-b-4 border-r-4 border-gray-400 p-4 sm:p-8">
                        <div className="flex flex-col md:flex-row justify-between mb-6 sm:mb-8 gap-4 border-b border-gray-100 pb-6 items-center md:items-start text-center md:text-left">
                            <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start text-center sm:text-left">
                                <div className={`${currentBank.bg} p-4 rounded-lg shrink-0`}>
                                    <Building className={currentBank.color} size={32} />
                                </div>
                                <div className="min-w-0">
                                    <h2 className="text-xl sm:text-2xl font-black text-gray-800 italic break-words">{currentBank.name} Portal</h2>
                                    <p className="text-gray-500 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest mt-1 sm:mt-0">Electronic Beneficiary Transfer Module</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-center md:items-end w-full md:w-auto">
                                <span className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-tighter">Transfer Balance</span>
                                <span className="text-2xl sm:text-3xl font-black text-gray-800 italic break-all">$2,450,000.00 JMD</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Left: Transfer Config */}
                            <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-gray-100 pb-8 lg:pb-0 lg:pr-8">
                                <h3 className="text-sm font-black text-blue-900 italic mb-4 uppercase text-center lg:text-left">Batch Settings</h3>
                                <div className="flex flex-col gap-4">
                                    <div className="flex flex-col gap-1">
                                        <label className="text-[10px] font-black text-gray-500 uppercase">Batch Reference</label>
                                        <input type="text" value={`SALARY-JAN-2024-${bank}`} readOnly className="p-2.5 border border-gray-300 bg-gray-50 text-xs font-bold font-mono outline-none w-full" />
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <label className="text-[10px] font-black text-gray-500 uppercase">Effective Date</label>
                                        <input type="date" className="p-2.5 border border-gray-300 bg-gray-50 text-xs font-bold w-full" />
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <label className="text-[10px] font-black text-gray-500 uppercase">Format</label>
                                        <select className="p-2.5 border border-gray-300 bg-gray-50 text-xs font-bold w-full">
                                            <option>BNS Beneficiary Listing (TXT)</option>
                                            <option>ISO 20022 XML</option>
                                            <option>Fixed Length ACH</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Right: Beneficiary List */}
                            <div className="lg:col-span-2">
                                <h3 className="text-sm font-black text-blue-900 italic mb-4 uppercase text-center lg:text-left">Beneficiary Summary</h3>
                                <div className="border border-gray-200 shadow-inner max-h-64 overflow-auto rounded">
                                    <table className="w-full text-[10px] sm:text-[11px] min-w-[400px]">
                                        <thead className="bg-gray-50 sticky top-0 border-b border-gray-200 z-10">
                                            <tr className="text-left font-black text-gray-500 uppercase">
                                                <th className="p-2.5">Employee</th>
                                                <th className="p-2.5">Account #</th>
                                                <th className="p-2.5">Transit</th>
                                                <th className="p-2.5 text-right">Amount</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                                                <tr key={i} className="border-b border-gray-50 hover:bg-blue-50 transition-colors">
                                                    <td className="p-2.5 font-bold truncate max-w-[120px] sm:max-w-none">Employee Name {i}</td>
                                                    <td className="p-2.5 font-mono">00349583{i}</td>
                                                    <td className="p-2.5">9002{i}</td>
                                                    <td className="p-2.5 text-right font-black">$ 45,000.00</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                        <tfoot className="bg-blue-900 text-white sticky bottom-0">
                                            <tr className="font-black italic">
                                                <td colSpan="3" className="p-2.5 text-right uppercase text-[9px]">Total Batch Value</td>
                                                <td className="p-2.5 text-right">$ 360,000.00</td>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Security Info */}
                    <div className="bg-blue-900 text-white p-4 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 border border-white/20 flex items-center justify-center rounded">
                                <CheckCircle size={20} className="text-green-400" />
                            </div>
                            <div>
                                <div className="text-[10px] font-black uppercase text-blue-300">Encryption Active</div>
                                <p className="text-xs font-bold italic">Files are formatted using Bank of Jamaica Standard ACH-612 Protocol.</p>
                            </div>
                        </div>
                        <button
                            onClick={() => alert(`SECURITY AUTHORIZATION: Initiating bank upload to ${currentBank.name}. Encrypting ACH payload using Station Key SHA-384...`)}
                            className="bg-white text-blue-900 border-2 border-white hover:bg-gray-100 px-6 py-2 text-xs font-black uppercase italic transition-all flex items-center gap-2 shadow-[4px_4px_0_rgba(0,0,0,0.3)] active:translate-y-1 active:shadow-none"
                        >
                            <Send size={16} /> Authorize & Upload Batch
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="bg-[#D4D0C8] border-t border-gray-400 p-3 sm:p-2 flex flex-col sm:flex-row justify-end gap-3 sm:gap-2 no-print shadow-inner">
                <button
                    onClick={() => {
                        alert(`REQUISITION PRINT: Generating ${currentBank.name} batch summary and bank advice...`);
                        window.print();
                    }}
                    className="w-full sm:w-auto px-6 py-2 sm:py-1.5 flex items-center justify-center gap-2 text-[10px] sm:text-xs font-black text-blue-900 border-2 border-blue-900 shadow-md hover:bg-blue-50 transition-all active:translate-y-0.5"
                >
                    <Printer size={16} /> PRINT ADVICE
                </button>
                <button
                    onClick={() => navigate(-1)}
                    className="w-full sm:w-auto px-6 py-2 sm:py-1.5 flex items-center justify-center gap-2 text-[10px] sm:text-xs font-black text-red-700 hover:bg-red-50 transition-all border-b-2 border-transparent active:translate-y-0.5"
                >
                    <LogOut size={16} /> CLOSE MODULE
                </button>
                <button
                    onClick={() => {
                        alert(`FILE DISPATCH: Preparing ${currentBank.name} Beneficiary Listing (.txt). formatting for payroll period Jan-2024...`);
                        const content = `BNS-ACH-EXPORT-BATCH\nREFERENCE: SALARY-JAN-2024\nDATE: ${new Date().toLocaleDateString()}\nBANK: ${currentBank.name}\nTOTAL: 360,000.00`;
                        const blob = new Blob([content], { type: 'text/plain' });
                        const url = URL.createObjectURL(blob);
                        const link = document.createElement("a");
                        link.href = url;
                        link.download = `${bank}_Payroll_Transfer_${new Date().toISOString().slice(0, 10)}.txt`;
                        link.click();
                        alert("SUCCESS: Bank dispatch file has been saved to your local workstation.");
                    }}
                    className="w-full sm:w-auto px-8 py-2.5 sm:py-1.5 bg-[#004a99] text-[#ffd700] border-2 border-[#003366] flex items-center justify-center gap-2 text-[10px] sm:text-xs font-black shadow-lg hover:bg-[#003366] transition-all active:translate-y-0.5"
                >
                    <Download size={16} /> DOWNLOAD FILE
                </button>
            </div>
        </div>
    );
};

export default BankIntegrations;
