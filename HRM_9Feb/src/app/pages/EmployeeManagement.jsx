import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Save, LogOut, Plus, Trash2, RefreshCw, Search,
    User, DollarSign, ShieldCheck, Phone, MapPin, Briefcase,
    CreditCard, FileText, Mail, Clock, Calendar, History
} from 'lucide-react';

const EmployeeManagement = () => {
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('Personal');

    // ... (rest of state logic remains identical to preserve functionality as per rules)
    const [formData, setFormData] = useState({
        employeeId: '', firstName: '', lastName: '', middleName: '', email: '', phone: '', dob: '', gender: 'Male', maritalStatus: 'Single',
        street: '', city: '', parish: '', country: 'Jamaica',
        trn: '', nisNumber: '', nhtNumber: '',
        emergencyName: '', emergencyRelationship: '', emergencyPhone: '',
        department: '', designation: '', joinDate: '', status: 'Active', employmentType: 'Full-Time',
        payFrequency: 'Monthly', currency: 'JMD', paymentMethod: 'Bank Transfer', bankName: '', bankAccount: '',
        salaryType: 'Salaried', baseSalary: '0', hourlyRate: '0',
        lunchAllowance: '0', travelAllowance: '0', healthInsurance: '0', pensionPercent: '0', unionDues: '0',
    });

    const [employees, setEmployees] = useState([
        { id: 1, employeeId: 'EMP001', firstName: 'John', lastName: 'Doe', department: 'IT', designation: 'Senior Developer', status: 'Active', email: 'john.doe@islandhr.com', phone: '876-555-0101', baseSalary: '350000', trn: '123-456-789', nisNumber: 'A123', nhtNumber: 'B456' },
        { id: 2, employeeId: 'EMP002', firstName: 'Sarah', lastName: 'Connor', department: 'Operations', designation: 'Logistics Manager', status: 'Active', email: 'sarah.c@islandhr.com', phone: '876-555-9988', baseSalary: '280000', trn: '987-654-321', nisNumber: 'C789', nhtNumber: 'D012' }
    ]);

    const handleInputChange = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));
    const handleNew = () => {
        setFormData({
            employeeId: '', firstName: '', lastName: '', middleName: '', email: '', phone: '', dob: '', gender: 'Male', maritalStatus: 'Single',
            street: '', city: '', parish: '', country: 'Jamaica',
            trn: '', nisNumber: '', nhtNumber: '',
            emergencyName: '', emergencyRelationship: '', emergencyPhone: '',
            department: '', designation: '', joinDate: '', status: 'Active', employmentType: 'Full-Time',
            payFrequency: 'Monthly', currency: 'JMD', paymentMethod: 'Bank Transfer', bankName: '', bankAccount: '',
            salaryType: 'Salaried', baseSalary: '0', hourlyRate: '0',
            lunchAllowance: '0', travelAllowance: '0', healthInsurance: '0', pensionPercent: '0', unionDues: '0',
        });
        setSelectedRow(null);
        setIsEditing(true);
    };
    const handleSave = () => {
        if (!formData.employeeId || !formData.firstName || !formData.lastName) { alert('Required fields mapping error.'); return; }
        if (selectedRow) { setEmployees(prev => prev.map(e => e.id === selectedRow ? { ...e, ...formData } : e)); }
        else { setEmployees(prev => [...prev, { id: Date.now(), ...formData }]); }
        setIsEditing(false);
    };
    const handleRowClick = (emp) => { setSelectedRow(emp.id); setFormData({ ...formData, ...emp }); setIsEditing(false); };
    const filteredEmployees = employees.filter(emp => emp.lastName.toLowerCase().includes(searchTerm.toLowerCase()) || emp.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || emp.employeeId.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="flex flex-col h-full w-full bg-[#F5F5F7] font-sans text-gray-900">
            {/* Action Bar */}
            <div className="bg-white border-b border-gray-300 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between sticky top-0 z-20">
                <div className="flex flex-col">
                    <h1 className="text-sm font-bold text-gray-800 uppercase tracking-tight">Personnel Directory</h1>
                    <p className="text-gray-400 text-[9px] uppercase font-bold tracking-widest">Master Employee Files</p>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={handleNew} className="px-4 py-2 bg-gray-800 text-white rounded text-[10px] font-bold uppercase tracking-widest hover:bg-gray-900 transition-colors">
                        Add Record
                    </button>
                    {isEditing ? (
                        <button onClick={handleSave} className="px-4 py-2 bg-gray-800 text-white rounded text-[10px] font-bold uppercase tracking-widest hover:bg-gray-900 transition-colors">
                            Commit Changes
                        </button>
                    ) : (
                        <button onClick={() => { if (!selectedRow) return; setIsEditing(true); }} className="px-4 py-2 border border-gray-300 text-gray-600 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-gray-50 transition-colors">
                            Modify Data
                        </button>
                    )}
                    <button
                        onClick={() => navigate('/')}
                        className="flex items-center gap-2 px-4 py-1 bg-white border-2 border-gray-400 text-[11px] font-black text-gray-800 hover:bg-gray-50 transition-all shadow-sm active:translate-y-0.5 group"
                    >
                        <LogOut size={14} className="text-gray-600 group-hover:text-red-600" />
                        <span>Close</span>
                    </button>
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
                {/* List Panel */}
                <div className="w-80 bg-white border-r border-gray-200 flex flex-col shrink-0">
                    <div className="p-4 border-b border-gray-100">
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 text-gray-300" size={12} />
                            <input
                                type="text"
                                placeholder="Search by ID or Name..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-8 pr-4 py-2 border border-gray-200 rounded text-[11px] focus:outline-none focus:border-gray-400 text-gray-700 font-medium"
                            />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        {filteredEmployees.map(emp => (
                            <div
                                key={emp.id}
                                onClick={() => handleRowClick(emp)}
                                className={`p-4 border-b border-gray-50 cursor-pointer transition-colors ${selectedRow === emp.id ? 'bg-gray-800 text-white' : 'hover:bg-gray-50'}`}
                            >
                                <div className="flex justify-between items-center mb-1">
                                    <span className="font-bold text-[11px] uppercase truncate">{emp.lastName}, {emp.firstName}</span>
                                    <span className={`text-[8px] font-black uppercase tracking-tighter shrink-0 ${emp.status === 'Active' ? 'text-green-500' : 'text-gray-400'}`}>{emp.status}</span>
                                </div>
                                <div className={`text-[9px] font-bold uppercase tracking-widest ${selectedRow === emp.id ? 'text-gray-400' : 'text-gray-400'}`}>
                                    {emp.employeeId} — {emp.designation}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Details Panel */}
                <div className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-4xl mx-auto bg-white border border-gray-200 shadow-sm rounded overflow-hidden">
                        {/* Tab Bar */}
                        <div className="flex border-b border-gray-200 bg-gray-50 px-2">
                            {[
                                { id: 'Personal', label: 'Identity' },
                                { id: 'Employment', label: 'Job Role' },
                                { id: 'Payroll', label: 'Salary Config' },
                                { id: 'Statutory', label: 'Taxation' },
                                { id: 'History', label: 'Ledger Audit' }
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-6 py-3 text-[10px] font-bold uppercase tracking-widest transition-colors ${activeTab === tab.id
                                        ? 'text-gray-900 border-b-2 border-gray-900'
                                        : 'text-gray-400 hover:text-gray-600'
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        <div className="p-8 min-h-[500px]">
                            {activeTab === 'Personal' && (
                                <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                                    <SectionTitle title="Identity" />
                                    <InputField label="First Name" value={formData.firstName} onChange={(v) => handleInputChange('firstName', v)} disabled={!isEditing} />
                                    <InputField label="Last Name" value={formData.lastName} onChange={(v) => handleInputChange('lastName', v)} disabled={!isEditing} />
                                    <InputField label="Employee ID" value={formData.employeeId} onChange={(v) => handleInputChange('employeeId', v)} disabled={!isEditing} />
                                    <InputField label="DOB" type="date" value={formData.dob} onChange={(v) => handleInputChange('dob', v)} disabled={!isEditing} />

                                    <SectionTitle title="Communication" />
                                    <InputField label="Email" type="email" value={formData.email} onChange={(v) => handleInputChange('email', v)} disabled={!isEditing} />
                                    <InputField label="Phone" value={formData.phone} onChange={(v) => handleInputChange('phone', v)} disabled={!isEditing} />
                                    <div className="col-span-2">
                                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Street Address</label>
                                        <input type="text" value={formData.street} onChange={(e) => handleInputChange('street', e.target.value)} disabled={!isEditing} className="w-full p-2 border border-gray-300 rounded text-sm font-medium focus:ring-0 focus:border-gray-500 outline-none" />
                                    </div>
                                    <InputField label="Parish" value={formData.parish} onChange={(v) => handleInputChange('parish', v)} disabled={!isEditing} />
                                    <InputField label="City" value={formData.city} onChange={(v) => handleInputChange('city', v)} disabled={!isEditing} />
                                </div>
                            )}

                            {activeTab === 'Employment' && (
                                <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                                    <SectionTitle title="Job Profile" />
                                    <SelectField label="Department" value={formData.department} onChange={(v) => handleInputChange('department', v)} options={['IT', 'Finance', 'HR', 'Operations']} disabled={!isEditing} />
                                    <InputField label="Designation" value={formData.designation} onChange={(v) => handleInputChange('designation', v)} disabled={!isEditing} />
                                    <InputField label="Join Date" type="date" value={formData.joinDate} onChange={(v) => handleInputChange('joinDate', v)} disabled={!isEditing} />
                                    <SelectField label="Status" value={formData.status} onChange={(v) => handleInputChange('status', v)} options={['Active', 'On Leave', 'Resigned']} disabled={!isEditing} />
                                </div>
                            )}

                            {activeTab === 'Payroll' && (
                                <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                                    <SectionTitle title="Disbursement" />
                                    <SelectField label="Method" value={formData.paymentMethod} onChange={(v) => handleInputChange('paymentMethod', v)} options={['Bank Transfer', 'Cheque']} disabled={!isEditing} />
                                    <SelectField label="Frequency" value={formData.payFrequency} onChange={(v) => handleInputChange('payFrequency', v)} options={['Weekly', 'Monthly']} disabled={!isEditing} />

                                    <div className="col-span-2 p-4 bg-gray-50 border border-gray-200 rounded grid grid-cols-2 gap-8">
                                        <SelectField label="Salary Type" value={formData.salaryType} onChange={(v) => handleInputChange('salaryType', v)} options={['Salaried', 'Hourly']} disabled={!isEditing} />
                                        <InputField label="Base Rate (JMD)" type="number" value={formData.salaryType === 'Salaried' ? formData.baseSalary : formData.hourlyRate} onChange={(v) => handleInputChange(formData.salaryType === 'Salaried' ? 'baseSalary' : 'hourlyRate', v)} disabled={!isEditing} />
                                    </div>

                                    <SectionTitle title="Bank Integration" />
                                    <SelectField label="Bank" value={formData.bankName} onChange={(v) => handleInputChange('bankName', v)} options={['NCB', 'Scotiabank', 'JN Bank']} disabled={!isEditing} />
                                    <InputField label="Account #" value={formData.bankAccount} onChange={(v) => handleInputChange('bankAccount', v)} disabled={!isEditing} />
                                </div>
                            )}

                            {activeTab === 'Statutory' && (
                                <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                                    <SectionTitle title="Government IDs" />
                                    <InputField label="TRN" value={formData.trn} onChange={(v) => handleInputChange('trn', v)} disabled={!isEditing} placeholder="XXX-XXX-XXX" />
                                    <InputField label="NIS #" value={formData.nisNumber} onChange={(v) => handleInputChange('nisNumber', v)} disabled={!isEditing} />
                                    <InputField label="NHT #" value={formData.nhtNumber} onChange={(v) => handleInputChange('nhtNumber', v)} disabled={!isEditing} />
                                </div>
                            )}

                            {activeTab === 'History' && (
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                                        <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Payroll Audit Log</h3>
                                    </div>
                                    <div className="border border-gray-200 rounded overflow-hidden">
                                        <table className="w-full text-[10px] text-left">
                                            <thead className="bg-gray-50 text-gray-400 font-bold uppercase tracking-wider">
                                                <tr>
                                                    <th className="px-4 py-3">Period</th>
                                                    <th className="px-4 py-3">Posted</th>
                                                    <th className="px-4 py-3 text-right">Gross</th>
                                                    <th className="px-4 py-3 text-right">Net</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                                                <tr className="hover:bg-gray-50">
                                                    <td className="px-4 py-3 uppercase">M03 - March 2026</td>
                                                    <td className="px-4 py-3">25/03/2026</td>
                                                    <td className="px-4 py-3 text-right">250,000.00</td>
                                                    <td className="px-4 py-3 text-right font-bold text-gray-900">198,450.00</td>
                                                </tr>
                                                <tr className="hover:bg-gray-50">
                                                    <td className="px-4 py-3 uppercase">M02 - February 2026</td>
                                                    <td className="px-4 py-3">25/02/2026</td>
                                                    <td className="px-4 py-3 text-right">250,000.00</td>
                                                    <td className="px-4 py-3 text-right font-bold text-gray-900">198,450.00</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const SectionTitle = ({ title }) => (
    <div className="col-span-2 pb-2 border-b border-gray-100 mb-2 mt-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">{title}</div>
);

const InputField = ({ label, value, onChange, type = "text", disabled = false, placeholder = "" }) => (
    <div>
        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">{label}</label>
        <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
            placeholder={placeholder}
            className="w-full p-2 border border-gray-300 rounded text-sm font-medium focus:ring-0 focus:border-gray-500 outline-none disabled:bg-gray-50 disabled:text-gray-400 transition-colors"
        />
    </div>
);

const SelectField = ({ label, value, onChange, options, disabled = false }) => (
    <div>
        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">{label}</label>
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
            className="w-full p-2 border border-gray-300 rounded text-sm font-medium focus:ring-0 focus:border-gray-500 outline-none disabled:bg-gray-50 disabled:text-gray-400 transition-colors appearance-none"
        >
            <option value="">Select...</option>
            {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
    </div>
);

export default EmployeeManagement;
