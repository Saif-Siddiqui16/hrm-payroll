import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Save, X, Upload, Download, LogOut } from 'lucide-react';
import Table from '../../components/Table';

const TransactionEntry = () => {
    const navigate = useNavigate();
    const [selectedRow, setSelectedRow] = useState(null);

    // Form fields state
    const [formData, setFormData] = useState({
        employeeNo: '',
        code: '',
        type: '',
        department: '',
        branch: '',
        location: '',
        glAC: '',
        notes: '',
        transDate: '23/01/2026',
        amount: '0.00',
        rate: '0.000000'
    });

    // Transaction entries table data
    const [transactions, setTransactions] = useState([]);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleNew = () => {
        setFormData({
            employeeNo: '',
            code: '',
            type: '',
            department: '',
            branch: '',
            location: '',
            glAC: '',
            notes: '',
            transDate: '23/01/2026',
            amount: '0.00',
            rate: '0.000000'
        });
        setSelectedRow(null);
    };

    const handleEnter = () => {
        if (formData.employeeNo && formData.code) {
            const newTransaction = {
                id: Date.now(),
                rate: formData.rate,
                quantity: '1',
                duty: '',
                trans: formData.code,
                employee: formData.employeeNo,
                department: formData.department,
                branch: formData.branch,
                locationGL: formData.location,
                loc: ''
            };
            setTransactions(prev => [...prev, newTransaction]);
            handleNew();
        }
    };

    const handleDelete = () => {
        if (selectedRow) {
            setTransactions(prev => prev.filter(t => t.id !== selectedRow));
            setSelectedRow(null);
            handleNew();
        }
    };

    const handleRowClick = (id) => {
        setSelectedRow(id);
    };

    const handleImport = () => {
        navigate('/files/import');
    };

    const handleExport = () => {
        if (transactions.length === 0) {
            alert('Queue is empty. No data to export.');
            return;
        }

        const headers = ['Rate', 'Quantity', 'Duty', 'Trans', 'Employee', 'Department', 'Branch', 'LocationGL'];
        const csvContent = [
            headers.join(','),
            ...transactions.map(t => [
                t.rate,
                t.quantity,
                t.duty || '',
                t.trans,
                t.employee,
                t.department,
                t.branch,
                t.locationGL
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `transactions_export_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="flex flex-col h-full w-full bg-[#F5F5F7] font-sans text-xs">
            {/* Header */}
            <div className="bg-white border-b border-gray-300 px-3 py-2 flex items-center justify-between">
                <span className="font-bold text-gray-800 uppercase tracking-wider text-xs">Transaction Entry Terminal</span>
                <span className="text-[10px] font-bold text-gray-500 uppercase md:hidden">Mobile View</span>
            </div>

            {/* Content Area */}
            <div className="flex-1 p-3 overflow-auto min-w-0">
                <div className="grid grid-cols-1 lg:grid-cols-[180px_120px_1fr_80px] gap-4 h-full min-h-0">

                    {/* Left Side - Form Fields */}
                    <div className="flex flex-col gap-3 min-w-0">
                        <div className="space-y-3">
                            <div className="flex flex-col gap-1">
                                <label className="text-gray-700 font-bold uppercase text-[10px]">Employee No.</label>
                                <div className="flex gap-1">
                                    <input
                                        type="text"
                                        value={formData.employeeNo}
                                        onChange={(e) => handleInputChange('employeeNo', e.target.value)}
                                        className="flex-1 p-1.5 border border-gray-300 bg-white text-gray-800 font-medium outline-none focus:ring-1 focus:ring-gray-400"
                                    />
                                    <button className="px-2 border border-gray-300 bg-gray-100 hover:bg-gray-200 font-bold">...</button>
                                </div>
                            </div>

                            {[
                                { label: 'Code', field: 'code' },
                                { label: 'Type', field: 'type' }
                            ].map(item => (
                                <div key={item.field} className="flex flex-col gap-1">
                                    <label className="text-gray-700 font-bold uppercase text-[10px]">{item.label}</label>
                                    <input
                                        type="text"
                                        value={formData[item.field]}
                                        onChange={(e) => handleInputChange(item.field, e.target.value)}
                                        className="p-1.5 border border-gray-300 bg-white text-gray-800 font-medium outline-none"
                                    />
                                </div>
                            ))}

                            {[
                                { label: 'Department', field: 'department', options: ['Accounting', 'Operations', 'Sales', 'IT / MIS', 'Human Resources'] },
                                { label: 'Branch', field: 'branch', options: ['Kingston Head Office', 'Montego Bay Branch', 'St. Ann Bay', 'Mandeville Port'] },
                                { label: 'Location', field: 'location', options: ['Floor 1', 'Floor 2', 'Warehouse A', 'Remote/Offsite'] },
                                { label: 'GL A/C', field: 'glAC', options: ['7001-00 Salaries', '7002-00 Wages', '7003-00 Overtime', '2100-00 Statutory Payables'] }
                            ].map(item => (
                                <div key={item.field} className="flex flex-col gap-1">
                                    <label className="text-gray-700 font-bold uppercase text-[10px]">{item.label}</label>
                                    <select
                                        value={formData[item.field]}
                                        onChange={(e) => handleInputChange(item.field, e.target.value)}
                                        className="p-1.5 border border-gray-300 bg-white text-gray-800 font-medium outline-none appearance-none"
                                    >
                                        <option value="">SELECT...</option>
                                        {item.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                    </select>
                                </div>
                            ))}

                            <div className="flex flex-col gap-1">
                                <label className="text-gray-700 font-bold uppercase text-[10px]">Trans. Date</label>
                                <input
                                    type="text"
                                    value={formData.transDate}
                                    onChange={(e) => handleInputChange('transDate', e.target.value)}
                                    className="p-1.5 border border-gray-300 bg-white text-gray-800 font-medium outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Middle Section - Amount/Rate and Primary Action Buttons */}
                    <div className="flex flex-col gap-4 min-w-0">
                        <div className="space-y-3">
                            <div className="flex flex-col gap-1">
                                <label className="text-gray-700 font-bold uppercase text-[10px]">Amount</label>
                                <input
                                    type="text"
                                    value={formData.amount}
                                    onChange={(e) => handleInputChange('amount', e.target.value)}
                                    className="p-1.5 border border-gray-300 bg-white text-gray-800 font-bold text-right outline-none"
                                />
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-gray-700 font-bold uppercase text-[10px]">Rate</label>
                                <input
                                    type="text"
                                    value={formData.rate}
                                    onChange={(e) => handleInputChange('rate', e.target.value)}
                                    className="p-1.5 border border-gray-300 bg-white text-gray-800 font-bold text-right outline-none"
                                />
                            </div>
                        </div>

                        <div className="flex flex-row lg:flex-col gap-2 mt-2">
                            <button
                                onClick={handleNew}
                                className="flex-1 lg:w-full flex flex-col items-center justify-center p-2 border border-gray-300 bg-gray-100 hover:bg-gray-200 active:translate-y-0.5 transition-all"
                            >
                                <Plus size={16} className="text-gray-600 mb-1" />
                                <span className="font-bold uppercase text-[10px]">New</span>
                            </button>

                            <button
                                onClick={handleEnter}
                                className="flex-1 lg:w-full flex flex-col items-center justify-center p-2 border border-gray-300 bg-gray-800 hover:bg-gray-900 text-white active:translate-y-0.5 transition-all"
                            >
                                <Save size={16} className="text-white mb-1" />
                                <span className="font-bold uppercase text-[10px]">Enter</span>
                            </button>

                            <button
                                onClick={handleDelete}
                                className="flex-1 lg:w-full flex flex-col items-center justify-center p-2 border border-gray-300 bg-gray-100 hover:bg-gray-200 active:translate-y-0.5 transition-all"
                            >
                                <X size={16} className="text-gray-600 mb-1" />
                                <span className="font-bold uppercase text-[10px]">Del</span>
                            </button>
                        </div>
                    </div>

                    {/* Right Side - Table Container (Auto-expanding) */}
                    <div className="flex flex-col min-w-0 h-full border border-gray-300 bg-white overflow-hidden rounded">
                        <div className="bg-gray-100 px-3 py-2 border-b border-gray-300 flex justify-between items-center shrink-0">
                            <span className="font-bold text-gray-700 uppercase text-[10px] tracking-wider">Transaction Queue</span>
                            <span className="text-[9px] font-bold text-gray-700 bg-gray-200 px-2 py-0.5 border border-gray-300 rounded">{transactions.length} ITEMS</span>
                        </div>
                        <div className="flex-1 overflow-auto">
                            <Table
                                columns={[
                                    { header: 'Rate', accessor: 'rate', width: '64px' },
                                    { header: 'Qty', accessor: 'quantity', width: '64px' },
                                    { header: 'Duty', accessor: 'duty', width: '64px' },
                                    { header: 'Trans.', accessor: 'trans', width: '80px' },
                                    { header: 'Employee', accessor: 'employee', width: '96px', render: (val) => <span className="uppercase">{val}</span> },
                                    { header: 'Dept', accessor: 'department', width: '96px' },
                                    { header: 'Branch', accessor: 'branch', width: '96px' },
                                    { header: 'Location GL', accessor: 'locationGL' }
                                ]}
                                data={transactions.map(t => ({
                                    ...t,
                                    highlighted: t.id === selectedRow
                                }))}
                                rowKey="id"
                                onRowClick={(row) => handleRowClick(row.id)}
                                minRows={12}
                            />
                        </div>
                    </div>

                    {/* Far Right - Import/Export/Exit Buttons */}
                    <div className="flex flex-row lg:flex-col gap-2 min-w-0">
                        <button
                            onClick={handleImport}
                            className="flex-1 lg:flex-none flex flex-col items-center justify-center p-2 border border-gray-300 bg-gray-100 hover:bg-gray-200 active:translate-y-0.5 transition-all"
                        >
                            <Upload size={18} className="text-gray-600 mb-1" />
                            <span className="font-bold text-[9px] uppercase">Import</span>
                        </button>

                        <button
                            onClick={handleExport}
                            className="flex-1 lg:flex-none flex flex-col items-center justify-center p-2 border border-gray-300 bg-gray-100 hover:bg-gray-200 active:translate-y-0.5 transition-all"
                        >
                            <Download size={18} className="text-gray-600 mb-1" />
                            <span className="font-bold text-[9px] uppercase">Export</span>
                        </button>

                        <div className="hidden lg:block lg:flex-1"></div>

                        <button
                            onClick={() => navigate(-1)}
                            className="flex-1 lg:flex-none flex flex-col items-center justify-center p-2 border border-gray-300 bg-gray-100 hover:bg-gray-200 active:translate-y-1 transition-all"
                        >
                            <LogOut size={18} className="text-gray-600 mb-1" />
                            <span className="font-bold text-[9px] uppercase">Exit</span>
                        </button>
                    </div>

                </div>
            </div>

            {/* Status Bar */}
            <div className="bg-gray-100 border-t border-gray-300 px-3 py-1 flex justify-between items-center text-[10px] font-bold text-gray-600 shrink-0">
                <div className="flex gap-4">
                    <span>CAPS</span>
                    <span>NUM</span>
                    <span>SCRL</span>
                </div>
                <div className="flex gap-4">
                    <span>SERVER: ONLINE</span>
                    <span className="text-gray-800 font-bold">STATION 042</span>
                </div>
            </div>
        </div>
    );
};

export default TransactionEntry;
