import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Printer, FileText, CheckCircle, Save, LogOut, Search } from 'lucide-react';

const ChequePrinting = () => {
    const navigate = useNavigate();

    const handlePrint = () => {
        alert("PREPARING CHEQUE QUEUE: Initializing printer communication for 5 items...");
        window.print();
    };

    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans text-xs">
            {/* Header */}
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-4 py-2 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                    <Printer className="text-gray-700" size={18} />
                    <span className="font-bold text-gray-700 text-sm uppercase italic">Cheque Printing Facility</span>
                </div>
            </div>

            <div className="flex-1 p-4 md:p-8 overflow-auto">
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Left: Cheque Config */}
                    <div className="md:col-span-1 bg-white border border-gray-400 p-4 flex flex-col gap-4 shadow-sm">
                        <h3 className="text-sm font-black text-blue-900 italic border-b pb-2 uppercase">Print Settings</h3>

                        <div className="flex flex-col gap-3">
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] font-black text-gray-500 uppercase">Bank Account</label>
                                <select className="p-2 border border-gray-300 bg-gray-50 text-[11px] font-bold outline-none focus:border-blue-500">
                                    <option>BNS - MAIN OPERATING (****8932)</option>
                                    <option>NCB - PAYROLL ACCT (****1122)</option>
                                </select>
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] font-black text-gray-500 uppercase">Starting Cheque #</label>
                                <input type="number" defaultValue="104012" className="p-2 border border-gray-300 bg-white text-[11px] font-bold outline-none focus:ring-1 focus:ring-blue-500" />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] font-black text-gray-500 uppercase">Template</label>
                                <select className="p-2 border border-gray-300 bg-gray-50 text-[11px] font-bold outline-none focus:border-blue-500">
                                    <option>Standard 3-per-page (Voucher)</option>
                                    <option>Single Cheque (Personal)</option>
                                    <option>Continuous Form</option>
                                </select>
                            </div>
                        </div>

                        <div className="mt-auto pt-4 border-t border-gray-100 italic text-[10px] text-gray-400 font-bold">
                            Printer: HP LaserJet Pro (Network)
                        </div>
                    </div>

                    {/* Right: Preview & Queue */}
                    <div className="md:col-span-2 flex flex-col gap-4">
                        {/* Visual Preview */}
                        <div className="bg-yellow-50 border-2 border-dashed border-yellow-300 p-4 md:p-8 flex items-center justify-center relative min-h-[150px] overflow-x-auto">
                            <div className="absolute top-2 left-4 text-[8px] font-mono text-gray-400">SAMPLE CHEQUE PREVIEW</div>
                            <div className="w-full min-w-[320px] max-w-md bg-white border border-gray-200 p-6 shadow-sm flex flex-col gap-4 font-serif relative">
                                <div className="absolute inset-0 bg-blue-50/5 pointer-events-none"></div>
                                <div className="flex justify-between relative z-10">
                                    <span className="text-[10px] font-bold uppercase">ISLAND HR SOLUTIONS LIMITED</span>
                                    <span className="text-[10px] font-bold">NO. 104012</span>
                                </div>
                                <div className="flex justify-between items-end border-b border-gray-200 pb-1 relative z-10">
                                    <span className="text-[8px] italic">Pay to the order of:</span>
                                    <span className="text-xs font-bold border-b border-black/10 flex-1 mx-2 text-center uppercase tracking-widest text-blue-900">John Doe</span>
                                    <span className="text-xs font-black border-2 border-black px-2 bg-gray-50">$ 45,000.00</span>
                                </div>
                                <div className="text-[14px] font-black italic tracking-wider mt-4 font-mono text-gray-600 relative z-10 text-center">
                                    ⑆000104012⑆ ⑈0090029⑈ ⑉003495832⑉
                                </div>
                            </div>
                        </div>

                        {/* Print Queue */}
                        <div className="bg-white border border-gray-400 flex flex-col flex-1 shadow-sm overflow-hidden rounded-sm">
                            <div className="bg-[#316AC5] text-white p-2 text-[10px] font-black uppercase flex justify-between items-center shadow-inner">
                                <span className="flex items-center gap-2"><FileText size={12} /> CHEQUE PRINT QUEUE (5 ITEMS)</span>
                                <Search size={14} className="cursor-pointer hover:scale-110 transition-transform" />
                            </div>
                            <div className="flex-1 max-h-48 overflow-y-auto scrollbar-thin">
                                <table className="w-full text-[10px] border-collapse">
                                    <thead className="bg-[#F0F0F0] sticky top-0 border-b border-gray-300 z-10">
                                        <tr className="text-left font-black text-gray-500 uppercase">
                                            <th className="p-2 border-r border-gray-200">Name</th>
                                            <th className="p-2 border-r border-gray-200">TRN</th>
                                            <th className="p-2 text-right">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[1, 2, 3, 4, 5].map(i => (
                                            <tr key={i} className="border-b border-gray-100 font-bold hover:bg-yellow-50 transition-colors">
                                                <td className="p-2 border-r border-gray-100 text-blue-900 uppercase">Employee Name {i}</td>
                                                <td className="p-2 border-r border-gray-100 font-mono text-gray-500 tracking-tighter">123-456-78{i}</td>
                                                <td className="p-2 text-right text-green-700">$45,000.00</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="bg-[#D4D0C8] border-t border-gray-400 p-2 flex flex-col sm:flex-row justify-end gap-3 no-print px-4">
                <button
                    onClick={() => navigate(-1)}
                    className="px-6 py-2.5 flex items-center justify-center gap-2 text-[10px] font-black text-red-700 bg-[#E0DCCF] border-2 border-white border-b-gray-600 border-r-gray-600 hover:bg-red-50 active:translate-y-0.5 transition-all w-full sm:w-auto uppercase italic"
                >
                    <LogOut size={16} /> EXIT FACILITY
                </button>
                <button
                    onClick={handlePrint}
                    className="px-10 py-2.5 bg-green-700 text-white border-2 border-green-500 border-b-green-900 border-r-green-900 flex items-center justify-center gap-2 text-[10px] font-black w-full sm:w-auto uppercase italic hover:bg-green-800 active:translate-y-0.5 transition-all shadow-lg"
                >
                    <Printer size={16} /> PRINT ALL QUEUED
                </button>
            </div>
        </div>
    );
};

export default ChequePrinting;
