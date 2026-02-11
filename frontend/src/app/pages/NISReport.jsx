import React, { useState, useEffect } from 'react';
import { FileText, Download, Filter, Loader2 } from 'lucide-react';
import { api } from '../../services/api';

const NISReport = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCompany, setSelectedCompany] = useState({});

    useEffect(() => {
        const companyStr = localStorage.getItem('selectedCompany');
        if (companyStr) {
            const company = JSON.parse(companyStr);
            setSelectedCompany(company);
        }
    }, []);

    useEffect(() => {
        const fetchEmployeesData = async () => {
            if (!selectedCompany.id) return;
            setLoading(true);
            try {
                const res = await api.fetchEmployees(selectedCompany.id);
                if (res.success) {
                    setEmployees(res.data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchEmployeesData();
    }, [selectedCompany.id]);

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('en-JM', { style: 'currency', currency: 'JMD' }).format(val || 0);
    };

    const calculateNIS = (salary) => {
        // Simplified NIS: 3% employee contribution
        return (parseFloat(salary || 0) * 0.03);
    };

    const totalContribution = employees.reduce((acc, emp) => acc + (calculateNIS(emp.baseSalary) * 2), 0);

    return (
        <div className="flex flex-col h-full w-full bg-[#EBE9D8] font-sans relative">
            {loading && (
                <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center">
                    <Loader2 className="animate-spin text-blue-600" size={32} />
                </div>
            )}
            <div className="bg-[#D4D0C8] border-b border-gray-400 px-3 py-2 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-blue-700 text-white rounded-sm flex items-center justify-center shadow-sm">
                        <FileText size={14} />
                    </div>
                    <span className="font-black text-gray-700 text-xs sm:text-sm uppercase italic tracking-tighter">National Insurance Scheme (NIS) Report</span>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-1 bg-white border border-gray-400 px-2 py-1 rounded-sm text-xs font-bold shadow-sm hover:bg-gray-50">
                        <Filter size={12} /> Filter
                    </button>
                    <button className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1 rounded-sm text-xs font-bold hover:bg-blue-700 shadow-sm border border-blue-800">
                        <Download size={12} /> Export
                    </button>
                </div>
            </div>

            <div className="p-4 flex-1 overflow-auto">
                <div className="bg-white border border-gray-400 p-4 shadow-sm min-h-[400px]">
                    <div className="flex justify-between items-end mb-4 border-b pb-2">
                        <div>
                            <h2 className="font-bold text-gray-800 uppercase italic">Monthly Remittance - NIS</h2>
                            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Period: {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}</p>
                            <p className="text-[10px] font-bold text-blue-700 uppercase">{selectedCompany?.name || 'ALL BRANCHES'}</p>
                        </div>
                        <div className="text-right">
                            <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Total Contribution</div>
                            <div className="text-lg font-black text-blue-800">{formatCurrency(totalContribution)}</div>
                        </div>
                    </div>

                    <table className="w-full text-[10px] text-left border-collapse">
                        <thead className="bg-gray-100 border-b border-gray-300">
                            <tr className="uppercase tracking-widest text-gray-400 font-bold">
                                <th className="p-2">NIS Number</th>
                                <th className="p-2">Employee Name</th>
                                <th className="p-2 text-right">Gross Salary</th>
                                <th className="p-2 text-right">Employee (3%)</th>
                                <th className="p-2 text-right">Employer (3%)</th>
                                <th className="p-2 text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees.length > 0 ? (
                                employees.map(emp => {
                                    const nisAmount = calculateNIS(emp.baseSalary);
                                    return (
                                        <tr key={emp.id} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                                            <td className="p-2 font-black text-gray-600">{emp.nisNumber || 'N/A'}</td>
                                            <td className="p-2 font-black text-gray-800 uppercase italic">{emp.firstName} {emp.lastName}</td>
                                            <td className="p-2 text-right font-mono">{formatCurrency(emp.baseSalary)}</td>
                                            <td className="p-2 text-right font-mono">{formatCurrency(nisAmount)}</td>
                                            <td className="p-2 text-right font-mono">{formatCurrency(nisAmount)}</td>
                                            <td className="p-2 text-right font-black text-blue-900">{formatCurrency(nisAmount * 2)}</td>
                                        </tr>
                                    );
                                })
                            ) : !loading && (
                                <tr>
                                    <td colSpan="6" className="p-8 text-center text-gray-400 italic font-bold uppercase tracking-widest">
                                        No active employee records discovered for transmission.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default NISReport;
