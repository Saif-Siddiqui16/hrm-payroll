import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, LogOut, Tags, Edit3, RotateCcw, HelpCircle, Info } from 'lucide-react';

const UserLabels = () => {
    const navigate = useNavigate();

    // Default labels used throughout the system
    const defaultLabels = {
        segment1: 'Analysis Segment 1',
        segment2: 'Analysis Segment 2',
        segment3: 'Analysis Segment 3',
        customField1: 'Custom Field 1',
        customField2: 'Custom Field 2',
        customField3: 'Custom Field 3',
        bankRefLabel: 'Bank Reference',
        taxRefLabel: 'Tax Reference',
        employeeGroup: 'Employee Group',
        costCenter: 'Cost Center'
    };

    const [labels, setLabels] = useState(() => {
        const saved = localStorage.getItem('user_custom_labels');
        return saved ? { ...defaultLabels, ...JSON.parse(saved) } : defaultLabels;
    });

    const [isEditing, setIsEditing] = useState(false);

    const handleLabelChange = (id, value) => {
        setLabels(prev => ({ ...prev, [id]: value }));
    };

    const handleSave = () => {
        localStorage.setItem('user_custom_labels', JSON.stringify(labels));
        setIsEditing(false);
        alert('Custom labels updated across system buffers. Changes will take effect immediately.');
    };

    const handleReset = () => {
        if (confirm('Reset all custom labels to system defaults?')) {
            setLabels(defaultLabels);
        }
    };

    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans text-xs">
            {/* Header */}
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-3 py-2 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                    <Tags size={16} className="text-blue-700" />
                    <span className="font-black text-gray-700 uppercase italic">User Interface Label Customization</span>
                </div>
                <div className="flex items-center gap-1">
                    <HelpCircle size={14} className="text-gray-500 cursor-help" />
                </div>
            </div>

            {/* Instruction Banner */}
            <div className="bg-blue-900 text-white p-3 flex items-center gap-4 border-b border-blue-950">
                <div className="bg-white/20 p-2 rounded shadow-inner">
                    <Info size={20} />
                </div>
                <div>
                    <h3 className="font-bold uppercase tracking-widest text-[10px]">Station Configuration Mode</h3>
                    <p className="opacity-80 text-[9px] font-bold">Modify system labels to match your organization's terminology (e.g., Rename "Segment 1" to "Project Location").</p>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto p-4 md:p-8 flex flex-col items-center">
                <div className="w-full max-w-4xl bg-white border border-gray-400 shadow-[4px_4px_0_rgba(0,0,0,0.1)] overflow-hidden">
                    <div className="bg-gray-100 p-3 border-b border-gray-300 flex justify-between items-center">
                        <span className="font-black text-blue-900 uppercase">Field Mapping Table</span>
                        {!isEditing && (
                            <button onClick={() => setIsEditing(true)} className="flex items-center gap-1.5 px-3 py-1 bg-white border border-gray-400 hover:bg-blue-50 text-[10px] font-bold uppercase transition-all">
                                <Edit3 size={12} /> Unlock Mapping
                            </button>
                        )}
                    </div>

                    <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                            {/* Analysis Segments */}
                            <section>
                                <h4 className="text-[10px] font-black text-gray-400 uppercase border-b border-gray-100 pb-2 mb-4 tracking-tighter italic">Analysis Segments (GL Mapping)</h4>
                                <div className="space-y-4">
                                    <LabelRow id="segment1" label="Segment 1 Default" value={labels.segment1} onChange={handleLabelChange} disabled={!isEditing} />
                                    <LabelRow id="segment2" label="Segment 2 Default" value={labels.segment2} onChange={handleLabelChange} disabled={!isEditing} />
                                    <LabelRow id="segment3" label="Segment 3 Default" value={labels.segment3} onChange={handleLabelChange} disabled={!isEditing} />
                                    <LabelRow id="costCenter" label="Cost Center" value={labels.costCenter} onChange={handleLabelChange} disabled={!isEditing} />
                                </div>
                            </section>

                            {/* Personnel Custom Fields */}
                            <section>
                                <h4 className="text-[10px] font-black text-gray-400 uppercase border-b border-gray-100 pb-2 mb-4 tracking-tighter italic">Personnel Record Custom Fields</h4>
                                <div className="space-y-4">
                                    <LabelRow id="customField1" label="Generic field 1" value={labels.customField1} onChange={handleLabelChange} disabled={!isEditing} />
                                    <LabelRow id="customField2" label="Generic field 2" value={labels.customField2} onChange={handleLabelChange} disabled={!isEditing} />
                                    <LabelRow id="employeeGroup" label="Employee Group" value={labels.employeeGroup} onChange={handleLabelChange} disabled={!isEditing} />
                                </div>
                            </section>

                            {/* Reference Labels */}
                            <section>
                                <h4 className="text-[10px] font-black text-gray-400 uppercase border-b border-gray-100 pb-2 mb-4 tracking-tighter italic">External References</h4>
                                <div className="space-y-4">
                                    <LabelRow id="bankRefLabel" label="Bank Reference" value={labels.bankRefLabel} onChange={handleLabelChange} disabled={!isEditing} />
                                    <LabelRow id="taxRefLabel" label="Tax Reference" value={labels.taxRefLabel} onChange={handleLabelChange} disabled={!isEditing} />
                                </div>
                            </section>
                        </div>

                        {isEditing && (
                            <div className="mt-8 sm:mt-12 p-3 sm:p-4 bg-yellow-50 border border-yellow-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse shrink-0"></div>
                                    <span className="text-[10px] font-bold text-yellow-800 uppercase italic">Changes are currently buffered in station memory</span>
                                </div>
                                <button onClick={handleReset} className="flex items-center gap-1.5 text-red-600 hover:text-red-800 font-bold uppercase text-[10px] whitespace-nowrap">
                                    <RotateCcw size={14} /> Clear Buffers
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Action Bar */}
            <div className="bg-[#D4D0C8] border-t border-gray-400 px-4 sm:px-6 py-3 flex flex-col sm:flex-row gap-3 sm:gap-4 shrink-0 shadow-lg relative z-10">
                <button
                    onClick={handleSave}
                    disabled={!isEditing}
                    className={`flex items-center justify-center gap-2 px-8 py-3 sm:py-2 font-black text-[11px] uppercase tracking-widest transition-all shadow-md active:translate-y-0.5 ${isEditing ? 'bg-blue-600 text-white border-2 border-white hover:bg-blue-700' : 'bg-gray-200 text-gray-400 border border-gray-300 cursor-not-allowed'}`}
                >
                    <Save size={16} /> Update Labels
                </button>
                <div className="hidden sm:block sm:flex-1"></div>
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center justify-center gap-2 px-8 py-3 sm:py-2 bg-white border-2 border-white border-b-gray-600 border-r-gray-600 font-black text-[11px] uppercase tracking-widest text-red-600 hover:bg-red-50 transition-all shadow-md active:translate-y-0.5"
                >
                    <LogOut size={16} /> Exit Editor
                </button>
            </div>
        </div>
    );
};

const LabelRow = ({ id, label, value, onChange, disabled }) => (
    <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] items-start sm:items-center gap-1 sm:gap-4">
        <label className="text-[10px] font-black text-gray-500 uppercase leading-tight">{label}:</label>
        <input
            type="text"
            value={value}
            onChange={(e) => onChange(id, e.target.value)}
            disabled={disabled}
            className={`w-full p-2 sm:p-1.5 border font-bold shadow-inner focus:outline-blue-500 transition-all ${disabled ? 'bg-gray-50 text-gray-400 border-gray-200' : 'bg-white text-blue-900 border-blue-300 ring-2 ring-blue-50'}`}
        />
    </div>
);

export default UserLabels;
