import React from 'react';
import { FileText, Download } from 'lucide-react';

const P45Report = () => {
    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans">
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-3 py-2 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-blue-700 text-white rounded-sm flex items-center justify-center shadow-sm">
                        <FileText size={14} />
                    </div>
                    <span className="font-black text-gray-700 text-xs sm:text-sm uppercase italic tracking-tighter">P45 Termination Certificate</span>
                </div>
            </div>

            <div className="p-4 flex-1 flex flex-col items-center justify-center">
                <div className="text-center p-8 bg-white border border-gray-300 shadow-md rounded-sm max-w-lg w-full">
                    <h2 className="text-lg font-bold text-gray-800 mb-2">Generate P45</h2>
                    <p className="text-sm text-gray-500 mb-6">Select an employee to generate their termination certificate.</p>

                    <select className="w-full p-2 border border-gray-300 mb-4 rounded-sm text-sm">
                        <option>Select Ex-Employee...</option>
                    </select>

                    <button className="w-full bg-blue-600 text-white py-2 rounded-sm font-bold flex items-center justify-center gap-2 hover:bg-blue-700">
                        <Download size={16} /> Generate & Download
                    </button>
                </div>
            </div>
        </div>
    );
};

export default P45Report;
