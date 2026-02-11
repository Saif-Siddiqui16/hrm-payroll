import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wand2, ChevronLeft, ChevronRight, CheckCircle, Users, Calculator, FileCheck, LogOut } from 'lucide-react';

const PayrollWizard = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [selection, setSelection] = useState('full');

    const steps = [
        { id: 1, title: 'Employee Selection', icon: <Users size={20} /> },
        { id: 2, title: 'Earnings & Deductions', icon: <Calculator size={20} /> },
        { id: 3, title: 'Validation Audit', icon: <FileCheck size={20} /> },
        { id: 4, title: 'Final Submission', icon: <CheckCircle size={20} /> },
    ];

    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans text-xs">
            <div className="bg-[#0055E5] text-white px-4 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Wand2 size={18} />
                    <span className="font-black italic uppercase tracking-widest text-[11px]">IntelliPay Setup Wizard - Station Guided Mode</span>
                </div>
            </div>

            <div className="flex-1 p-2 md:p-10 flex flex-col items-center overflow-y-auto">
                <div className="w-full max-w-4xl bg-white border-2 border-gray-500 shadow-2xl flex flex-col min-h-[500px] sm:min-h-[600px] lg:h-[700px]">
                    {/* Stepper Header */}
                    <div className="flex border-b-2 border-gray-200 overflow-x-auto">
                        {steps.map((s, i) => (
                            <div
                                key={s.id}
                                className={`flex-1 min-w-[80px] p-2 md:p-4 flex flex-col items-center gap-1 border-r last:border-0 transition-colors ${step === s.id ? 'bg-blue-50 border-b-4 border-b-blue-600' :
                                    step > s.id ? 'bg-green-50' : 'bg-gray-50 opacity-40'
                                    }`}
                            >
                                <div className={`${step >= s.id ? 'text-blue-600' : 'text-gray-400'}`}>
                                    {s.icon}
                                </div>
                                <span className={`text-[9px] font-black uppercase tracking-tighter text-center ${step >= s.id ? 'text-blue-900' : 'text-gray-400'}`}>
                                    {s.title}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 p-4 md:p-12 overflow-auto flex flex-col items-center justify-center">
                        {step === 1 && (
                            <div className="text-center space-y-6 max-w-lg">
                                <Users size={64} className="text-blue-600 mx-auto opacity-20" />
                                <h2 className="text-2xl font-black text-gray-800 italic uppercase">Identify Target Group</h2>
                                <p className="font-bold text-gray-500 uppercase text-[10px] tracking-widest leading-relaxed">
                                    Select the employee category or department you wish to process for the current active period.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 w-full">
                                    <button
                                        onClick={() => setSelection('full')}
                                        className={`p-4 md:p-6 border-2 transition-all font-black italic uppercase shadow-sm flex flex-col items-center gap-2 ${selection === 'full' ? 'border-blue-600 bg-blue-50 text-blue-900 scale-105 shadow-md z-10' : 'border-gray-200 bg-white text-gray-400 opacity-60'}`}
                                    >
                                        <Users size={24} />
                                        <span>FULL STAFF (All Active)</span>
                                    </button>
                                    <button
                                        onClick={() => setSelection('dept')}
                                        className={`p-4 md:p-6 border-2 transition-all font-black italic uppercase shadow-sm flex flex-col items-center gap-2 ${selection === 'dept' ? 'border-blue-600 bg-blue-50 text-blue-900 scale-105 shadow-md z-10' : 'border-gray-200 bg-white text-gray-400 opacity-60'}`}
                                    >
                                        <Calculator size={24} />
                                        <span>DEPARTMENTAL FILTER</span>
                                    </button>
                                </div>

                                {selection === 'dept' && (
                                    <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-2 w-full animate-in fade-in slide-in-from-top-4 duration-500">
                                        {['Accounting', 'IT / MIS', 'Operations', 'Sales', 'HR', 'Logistics'].map(dept => (
                                            <label key={dept} className="flex items-center gap-2 p-3 border border-gray-200 bg-gray-50 rounded cursor-pointer hover:bg-blue-50 transition-colors">
                                                <input type="checkbox" defaultChecked className="accent-blue-600 h-4 w-4" />
                                                <span className="text-[10px] font-black uppercase text-gray-700">{dept}</span>
                                            </label>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {step === 2 && (
                            <div className="w-full max-w-2xl space-y-8 animate-in slide-in-from-right duration-500">
                                <div className="text-center space-y-2">
                                    <Calculator size={48} className="text-blue-600 mx-auto opacity-30" />
                                    <h2 className="text-2xl font-black text-gray-800 italic uppercase">Earnings & Deductions</h2>
                                    <p className="font-bold text-gray-500 uppercase text-[10px] tracking-widest">Configure override parameters for the current dispatch cycle.</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <h4 className="text-[10px] font-black text-blue-900 border-b pb-1 uppercase italic tracking-widest">Standard Earnings</h4>
                                        <div className="space-y-2">
                                            {['Basic Salary', 'Overtime (1.5x)', 'Holiday Pay', 'Commission'].map(item => (
                                                <label key={item} className="flex items-center justify-between p-3 border border-gray-100 bg-white shadow-sm rounded-lg hover:border-blue-300 transition-all cursor-pointer">
                                                    <span className="font-bold text-gray-700">{item}</span>
                                                    <input type="checkbox" defaultChecked className="w-5 h-5 accent-emerald-500" />
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <h4 className="text-[10px] font-black text-red-900 border-b pb-1 uppercase italic tracking-widest">Cycle Deductions</h4>
                                        <div className="space-y-2">
                                            {['PAYE Tax', 'NIS Contribution', 'NHT Deduction', 'Education Tax'].map(item => (
                                                <label key={item} className="flex items-center justify-between p-3 border border-gray-100 bg-white shadow-sm rounded-lg hover:border-red-300 transition-all cursor-pointer">
                                                    <span className="font-bold text-gray-700">{item}</span>
                                                    <input type="checkbox" defaultChecked className="w-5 h-5 accent-red-500" />
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="w-full max-w-2xl space-y-8 animate-in zoom-in duration-500">
                                <div className="text-center space-y-2">
                                    <FileCheck size={48} className="text-amber-600 mx-auto opacity-30" />
                                    <h2 className="text-2xl font-black text-gray-800 italic uppercase">Validation & Audit</h2>
                                    <p className="font-bold text-gray-500 uppercase text-[10px] tracking-widest">Automated scan of data integrity and statutory compliance.</p>
                                </div>

                                <div className="bg-white border-2 border-gray-100 rounded-2xl overflow-hidden shadow-inner">
                                    <div className="divide-y divide-gray-100">
                                        {[
                                            { label: 'TRN / Tax Profile Verification', status: 'PASS', detail: 'All selected employees have valid profiles.' },
                                            { label: 'Bank Account Integrity Check', status: 'PASS', detail: 'Branch codes and account numbers validated.' },
                                            { label: 'Statutory Threshold Analysis', status: 'PASS', detail: 'Calculations aligned with current tax tables.' },
                                            { label: 'Anomaly Detection (Outliers)', status: 'WARN', detail: '3 employees show >50% variance from last month.' }
                                        ].map(check => (
                                            <div key={check.label} className="p-4 flex items-start gap-4">
                                                <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${check.status === 'PASS' ? 'bg-green-500 shadow-[0_0_8px_green]' : 'bg-amber-500 animate-pulse'}`}></div>
                                                <div className="flex-1">
                                                    <div className="flex justify-between">
                                                        <span className="font-bold text-gray-800 uppercase text-[11px]">{check.label}</span>
                                                        <span className={`text-[9px] font-black ${check.status === 'PASS' ? 'text-green-600' : 'text-amber-600'}`}>{check.status}</span>
                                                    </div>
                                                    <p className="text-[10px] text-gray-400 mt-1">{check.detail}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 4 && (
                            <div className="w-full max-w-lg space-y-8 animate-in fade-in duration-700">
                                <div className="text-center space-y-2">
                                    <CheckCircle size={64} className="text-green-600 mx-auto" />
                                    <h2 className="text-2xl font-black text-gray-800 italic uppercase">Final Submission</h2>
                                    <p className="font-bold text-gray-500 uppercase text-[10px] tracking-widest">Review summary and release to banking module.</p>
                                </div>

                                <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-[10px] space-y-2 border-l-4 border-green-600 shadow-xl">
                                    <div className="border-b border-gray-800 pb-2 mb-2 flex justify-between uppercase">
                                        <span>Dispatch Cycle Summary</span>
                                        <span>JAN-2026-B1</span>
                                    </div>
                                    <div className="flex justify-between"><span>TOTAL RECIPIENTS:</span> <span>184 EMPLOYEES</span></div>
                                    <div className="flex justify-between"><span>NET DISBURSEMENT:</span> <span>$14,285,100.42</span></div>
                                    <div className="flex justify-between"><span>STATUTORY LIABILITIES:</span> <span>$3,921,050.18</span></div>
                                    <div className="flex justify-between text-white font-black pt-4 mt-2 border-t border-gray-800 tracking-widest">
                                        <span>TOTAL BATCH COST:</span>
                                        <span>$18,206,150.60</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-200 rounded text-blue-900 font-bold text-[10px] italic">
                                    <Wand2 size={16} />
                                    Warning: Clicking 'Finish' will lock this pay period and trigger ACH file generation.
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Navigation Footer */}
                    <div className="p-4 md:p-6 bg-gray-50 border-t-2 border-gray-200 flex flex-col-reverse md:flex-row justify-between items-center gap-4">
                        <button
                            disabled={step === 1}
                            onClick={() => setStep(s => s - 1)}
                            className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 font-black italic uppercase text-gray-500 hover:border-gray-500 disabled:opacity-0 transition-all w-full md:w-auto justify-center"
                        >
                            <ChevronLeft size={20} /> PREVIOUS STAGE
                        </button>

                        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                            <button
                                onClick={() => navigate(-1)}
                                className="px-4 py-3 font-black italic uppercase text-gray-400 hover:text-red-600 transition-none text-center"
                            >
                                CANCEL WIZARD
                            </button>
                            <button
                                onClick={() => step < 4 ? setStep(s => s + 1) : navigate('/')}
                                className="flex items-center gap-2 px-6 sm:px-10 py-3 bg-blue-600 text-white font-black italic uppercase shadow-xl hover:bg-blue-700 active:translate-y-1 transition-all w-full md:w-auto justify-center"
                            >
                                {step === 4 ? 'FINISH & RELEASE' : 'CONTINUE NEXT'}
                                {step < 4 && <ChevronRight size={20} />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-[#D4D0C8] border-t border-gray-400 p-3 px-12 flex justify-between items-center text-[9px] font-black italic text-gray-500 uppercase tracking-widest">
                <span>Wizard Version 6.0</span>
                <span>Session Secured: 256-bit Key</span>
            </div>
        </div>
    );
};

export default PayrollWizard;
