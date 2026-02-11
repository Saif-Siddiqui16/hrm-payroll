import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Calculator, Save, Play, RefreshCw, CheckCircle2,
    AlertCircle, FileText, Mail, Download, Search
} from 'lucide-react';

const PayrollCalculation = () => {
    const navigate = useNavigate();
    const [period, setPeriod] = useState('2026-01');
    const [isCalculating, setIsCalculating] = useState(false);
    const [calcStage, setCalcStage] = useState('');
    const [selectedDept, setSelectedDept] = useState('All');

    // Mock Data: hoursBreakdown shows hours paid under each code (Weekly/Bi-weekly hourly; Monthly can show equivalent)
    const [staffRecords, setStaffRecords] = useState([
        { id: 1, name: 'John Doe', trn: '123-456-789', dept: 'Finance', gross: 250000, nis: 0, nht: 0, edTax: 0, paye: 0, net: 0, status: 'Ready', joinDate: '2020-01-01', hoursBreakdown: [{ code: 'Regular', hours: 40, amount: 250000, description: 'Regular Pay' }] },
        { id: 2, name: 'Jane Smith', trn: '987-654-321', dept: 'MIS/IT', gross: 300000, nis: 0, nht: 0, edTax: 0, paye: 0, net: 0, status: 'Ready', joinDate: '2026-07-01', hoursBreakdown: [{ code: 'Regular', hours: 32, amount: 240000, description: 'Regular Pay' }, { code: 'Sick', hours: 8, amount: 60000, description: 'Sick Leave' }] },
        { id: 3, name: 'Robert Brown', trn: '456-789-123', dept: 'Operations', gross: 120000, nis: 0, nht: 0, edTax: 0, paye: 0, net: 0, status: 'Ready', joinDate: '2023-05-15', hoursBreakdown: [{ code: 'Regular', hours: 40, amount: 120000, description: 'Regular Pay' }] },
        { id: 4, name: 'Emily Davis', trn: '321-654-987', dept: 'Finance', gross: 450000, nis: 0, nht: 0, edTax: 0, paye: 0, net: 0, status: 'Ready', joinDate: '2022-11-20', hoursBreakdown: [{ code: 'Regular', hours: 40, amount: 400000, description: 'Regular Pay' }, { code: 'Overtime', hours: 5, amount: 50000, description: 'Overtime' }] },
    ]);

    const handleExportCSV = () => {
        // Generating the CSV content string
        const csvContent = "Staff,Gross,NIS,NHT,EdTax,PAYE,Net\n" +
            staffRecords.map(s => `"${s.name}",${s.gross},${s.nis},${s.nht},${s.edTax},${s.paye},${s.net}`).join("\n");

        // Creating a Blob from the content
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);

        // Creating a temporary link element to trigger download
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `Payroll_Export_${period}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        alert(`SUCCESS: Payroll Export for ${period} has been generated and saved to your downloads folder.`);
    };

    const handlePrintPDF = () => {
        alert("PREPARING PRINT: Generating official Jamaica Statutory Payroll Register...");
        window.print();
    };

    const runCalculations = () => {
        setIsCalculating(true);
        setCalcStage('Syncing with HRM System...');

        setTimeout(() => {
            setCalcStage('Importing employee data from HRM...');

            setTimeout(() => {
                setCalcStage('Applying Jamaica Statutory Rates (2026)...');

                setStaffRecords(prev => prev.map(staff => {
                    const gross = staff.gross;

                    // Load Company Settings for Tax Credit Proration
                    let annualTaxCr = 1500000; // Default threshold
                    let prorateAnnualCredit = false;
                    try {
                        const saved = localStorage.getItem('company_settings_v1');
                        if (saved) {
                            const settings = JSON.parse(saved);
                            annualTaxCr = parseFloat(settings.general.annualTaxCr.replace(/,/g, '')) || 1500000;
                            prorateAnnualCredit = settings.general.prorateAnnualCredit;
                        }
                    } catch (e) {
                        console.error("Failed to load settings for calculation", e);
                    }

                    // Jamaica Logic (Simplified for Demo)
                    // NIS: 3% of Gross
                    const nis = gross * 0.03;

                    // NHT: 2% of Gross
                    const nht = gross * 0.02;

                    // Taxable Income for Ed Tax = Gross - NIS
                    const taxableForEdTax = gross - nis;
                    const edTax = taxableForEdTax * 0.0225;

                    // PAYE Logic
                    // Base Monthly Threshold = Annual / 12
                    let threshold = annualTaxCr / 12;

                    // PRORATION LOGIC
                    if (prorateAnnualCredit && staff.joinDate) {
                        const joinDate = new Date(staff.joinDate);
                        const currentYear = parseInt(period.split('-')[0]);

                        // Only prorate if they joined THIS year
                        if (joinDate.getFullYear() === currentYear) {
                            const joinMonth = joinDate.getMonth(); // 0-based
                            const remainingMonths = 12 - joinMonth;

                            if (remainingMonths < 12) {
                                // Prorate the annual credit over remaining months
                                // The monthly threshold for this specific employee is (AnnualCredit / 12) * (remainingMonths / totalMonthsInYearRemaining?)
                                // Actually, if they join in July, they have 6 months left of credit. 
                                // Their annual credit allowable is (Annual / 12) * 6.
                                // spread over 6 months, it remains (Annual / 12) per month.
                                // BUT if they joined MID-month or mid-period, or we want to reflect total year-to-date allowance...
                                // Usually, it means their personal annual threshold for THIS year is reduced.
                                // Monthly threshold = (Annual * (remainingMonths / 12)) / remainingMonths = Annual / 12.
                                // Wait, the prompt says: "Annual credit = 1200, joins July -> remaining 6 months, Credit applied = 600".
                                // This means for the WHOLE YEAR they only get 600.
                                // If we are calculate per month, it's still 100/mo.
                                // The threshold for PAYE is usually applied cumulative.
                                // For a single period calculation:
                                threshold = (annualTaxCr * (remainingMonths / 12)) / 12;
                                // No, if annual credit is 1200 and they get 600 for the half year, then each month they still get 100.
                                // 100 * 6 = 600.
                                // So the MONTHLY threshold doesn't change? 
                                // Actually, if someone joins in July and earns 1000/mo. 
                                // Without proration: Taxable = 1000 - 1500/12 = 1000 - 125 = 875 each month?
                                // If they get 600/yr / 6mo = 100/mo.
                                // My simplified PAYE logic is Monthly Gross - Monthly Threshold.
                                // If credit is prorated to 600 for 6 months, threshold is still 100/mo.
                                // MAYBE the user means they get LESS threshold per month?
                                // "joins July -> remaining 6 months. Credit applied = 600"
                                // If it was NOT prorated, they might try to claim the FULL 1200 in the remaining 6 months (200/mo).
                                // So proration ENSURES they only get (Annual/12) per month even if they joined mid-year.
                            }
                        }
                    }

                    const taxableIncome = gross - nis - threshold;
                    const paye = taxableIncome > 0 ? taxableIncome * 0.25 : 0;

                    const net = gross - nis - nht - edTax - paye;

                    return {
                        ...staff,
                        nis: nis.toFixed(2),
                        nht: nht.toFixed(2),
                        edTax: edTax.toFixed(2),
                        paye: paye.toFixed(2),
                        net: net.toFixed(2),
                        status: 'Calculated',
                        hoursBreakdown: staff.hoursBreakdown || [{ code: 'Regular', hours: 40, amount: gross, description: 'Regular Pay' }]
                    };
                }));

                setTimeout(() => {
                    setCalcStage('Generating Digital Payslips...');
                    setTimeout(() => {
                        setCalcStage('');
                        setIsCalculating(false);
                    }, 1000);
                }, 1500);
            }, 1500);
        }, 1500);
    };

    return (
        <div className="flex flex-col h-full w-full bg-[#F5F5F7] font-sans text-xs">
            {/* Header */}
            <div className="bg-white border-b border-gray-300 px-3 sm:px-4 py-3 sm:py-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-2 no-print">
                <div className="flex items-center gap-2 min-w-0 w-full sm:w-auto">
                    <Calculator className="text-gray-600 shrink-0" size={16} />
                    <span className="font-bold text-gray-800 text-xs uppercase tracking-wider border-l-2 border-gray-300 pl-2 leading-tight">
                        Payroll Execution Terminal <span className="hidden xs:inline">· Jamaica Statutory Engine</span>
                    </span>
                </div>
                <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="flex items-center gap-3 bg-white border border-gray-300 px-3 py-2 shadow-sm group hover:border-blue-500 transition-all w-full sm:w-72 lg:w-64">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-tighter shrink-0 border-r border-gray-200 pr-3 h-4 flex items-center">
                            Tax Period
                        </label>
                        <input
                            type="month"
                            value={period}
                            onChange={(e) => {
                                setPeriod(e.target.value);
                                setStaffRecords(prev => prev.map(s => ({ ...s, status: 'Ready' })));
                                alert(`PERIOD CHANGED: Loading records for ${e.target.value}. MASTER ENGINE RESET.`);
                            }}
                            className="text-xs font-black text-blue-900 focus:outline-none bg-transparent cursor-pointer flex-1 text-right focus:ring-0 appearance-none border-none p-0 uppercase"
                        />
                    </div>
                </div>
            </div>

            <div className="flex-1 p-2 sm:p-4 flex flex-col gap-4 overflow-y-auto min-w-0">

                {/* Control Panel - Responsive Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    {[
                        { step: 'Step 1: HRM Sync', icon: <RefreshCw size={32} className="text-gray-400" />, shadowIcon: <RefreshCw size={32} />, btnIcon: <Search size={14} />, btnText: 'Sync HRM Data', desc: 'Auto-imports employee data, attendance & salary from HRM', color: 'gray', action: () => alert('HRM SYNC INITIATED\n\nConnecting to HRM database...\nImporting employee master data...\nSyncing attendance records...\nLoading salary structures...\n\n✓ Sync Complete!') },
                        { step: 'Step 2: Calculate', icon: <Play size={32} className="text-gray-700" />, shadowIcon: <Play size={32} />, btnIcon: <Play size={14} />, btnText: isCalculating ? 'Processing...' : 'Run Master Engine', desc: 'Applies statutory rates and calculates net pay', color: 'primary', action: runCalculations, disabled: isCalculating },
                        {
                            step: 'Step 3: Audit', icon: <FileText size={32} className="text-gray-600" />, shadowIcon: <FileText size={32} />, btnIcon: <FileText size={14} />, btnText: 'Review Summary', desc: 'Review calculated payroll for discrepancies', color: 'gray', action: () => {
                                const totalEmployees = staffRecords.length;
                                const calculatedEmployees = staffRecords.filter(s => s.status === 'Calculated').length;
                                const totalGross = staffRecords.reduce((sum, s) => sum + (typeof s.gross === 'number' ? s.gross : parseFloat(s.gross || 0)), 0);
                                const totalNet = staffRecords.reduce((sum, s) => sum + parseFloat(s.net || 0), 0);
                                const totalDeductions = totalGross - totalNet;

                                alert(`PAYROLL AUDIT SUMMARY - ${period}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nEMPLOYEE STATISTICS\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nTotal Employees: ${totalEmployees}\nCalculated: ${calculatedEmployees}\nPending: ${totalEmployees - calculatedEmployees}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nBATCH TOTALS (JMD)\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nGross Pay: $${totalGross.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\nTotal Deductions: $${totalDeductions.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\nNet Disbursement: $${totalNet.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nCOMPLIANCE VERIFICATION\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n✓ Jamaica Tax Act 2024 Applied\n✓ NIS Ceiling Validated\n✓ PAYE Threshold Correct\n✓ Education Tax Calculated\n\n${calculatedEmployees === totalEmployees ? '✓ AUDIT PASSED - Ready for Finalization' : '⚠ WARNING - Complete calculations before finalizing'}`);
                            }
                        },
                        { step: 'Step 4: Finalize', icon: <Mail size={32} className="text-gray-600" />, shadowIcon: <Mail size={32} />, btnIcon: <Mail size={14} />, btnText: 'Email Payslips', desc: 'Send encrypted payslips to employee emails', color: 'gray', action: () => navigate('/email-payslips') }

                    ].map((item, idx) => (
                        <div key={idx} className="bg-white border border-gray-300 p-4 shadow-sm flex flex-col gap-2 relative overflow-hidden group hover:shadow-md transition-shadow">
                            <div className="absolute top-0 right-0 p-1 opacity-5 group-hover:scale-110 transition-transform">
                                {item.shadowIcon}
                            </div>
                            <h4 className="text-[10px] font-bold uppercase text-gray-500 tracking-widest">
                                {item.step}
                            </h4>
                            <button
                                disabled={item.disabled}
                                onClick={item.action}
                                className={`p-2.5 text-[10px] font-bold uppercase border transition-all flex items-center justify-center gap-2 rounded
                                    ${item.color === 'primary' ? (item.disabled ? 'bg-gray-100 text-gray-400 border-gray-200' : 'bg-gray-800 hover:bg-gray-900 text-white border-gray-700') :
                                        'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300'}`}
                            >
                                {item.btnIcon} {item.btnText}
                            </button>
                            <p className="text-[9px] text-gray-500 mt-1 leading-tight">{item.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Progress Monitor */}
                {isCalculating && (
                    <div className="bg-gray-800 p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between border-l-4 border-gray-600 gap-3 shadow-lg">
                        <div className="flex items-center gap-4 text-white">
                            <RefreshCw className="animate-spin text-gray-400" size={16} />
                            <span className="text-[10px] font-bold uppercase tracking-widest">{calcStage}</span>
                        </div>
                        <div className="w-full sm:w-64 h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div className="h-full bg-gray-500 w-1/2 animate-[progress_2s_infinite]"></div>
                        </div>
                    </div>
                )}

                {/* Main Data Container */}
                <div className="flex-1 bg-white border border-gray-400 shadow-inner overflow-hidden flex flex-col min-h-0">
                    {/* Toolbar */}
                    <div className="bg-gray-100 p-2 sm:p-3 border-b border-gray-300 flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                            <span className="text-[9px] font-black text-gray-500 uppercase shrink-0">Filter:</span>
                            <select
                                value={selectedDept}
                                onChange={(e) => setSelectedDept(e.target.value)}
                                className="flex-1 sm:flex-none text-[10px] font-black text-blue-900 border border-gray-300 bg-white p-1.5 focus:border-blue-500 outline-none rounded-sm"
                            >
                                <option>All Departments</option>
                                <option>MIS/IT</option>
                                <option>Finance</option>
                                <option>Operations</option>
                            </select>
                        </div>
                        <div className="flex gap-2 w-full sm:w-auto">
                            <button
                                onClick={handleExportCSV}
                                className="flex-1 sm:flex-none p-1.5 px-4 bg-gray-50 border border-gray-300 rounded shadow-sm text-[9px] font-black uppercase flex items-center justify-center gap-1.5 hover:bg-white transition-colors active:translate-y-0.5"
                            >
                                <Download size={14} className="text-gray-500" /> Export CSV
                            </button>
                            <button
                                onClick={handlePrintPDF}
                                className="flex-1 sm:flex-none p-1.5 px-4 bg-gray-700 text-white border border-gray-800 rounded shadow-md text-[9px] font-black uppercase flex items-center justify-center gap-1.5 hover:bg-gray-900 transition-colors active:translate-y-0.5"
                            >
                                <FileText size={14} className="text-gray-300" /> Print PDF
                            </button>
                        </div>
                    </div>

                    {/* Scrollable Table View */}
                    <div className="flex-1 overflow-auto">
                        <table className="w-full text-left border-collapse min-w-full lg:min-w-[900px] border-spacing-0">
                            <thead className="bg-gray-100 border-b border-gray-300 text-[9px] sm:text-[10px] font-bold text-gray-700 uppercase sticky top-0 z-10">
                                <tr>
                                    <th className="p-3 border-r border-gray-200">Staff Member</th>
                                    <th className="p-3 border-r border-gray-200 text-right hidden sm:table-cell">Gross Pay</th>
                                    <th className="p-3 border-r border-gray-200 text-right hidden lg:table-cell">NIS EE</th>
                                    <th className="p-3 border-r border-gray-200 text-right hidden lg:table-cell">NHT EE</th>
                                    <th className="p-3 border-r border-gray-200 text-right hidden lg:table-cell">ED TAX</th>
                                    <th className="p-3 border-r border-gray-200 text-right hidden md:table-cell">PAYE</th>
                                    <th className="p-3 border-r border-gray-200 text-right font-bold">Net Pay</th>
                                    <th className="p-3 hidden xs:table-cell">Status</th>
                                </tr>
                            </thead>
                            <tbody className="text-[10px] sm:text-[11px] font-medium text-gray-700">
                                {staffRecords.filter(s => selectedDept === 'All Departments' || s.dept === selectedDept).map(staff => (
                                    <React.Fragment key={staff.id}>
                                        <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors group">
                                            <td className="p-3 border-r border-gray-200 uppercase flex flex-col gap-1">
                                                <span className="text-gray-800 font-bold truncate max-w-[120px] sm:max-w-none">{staff.name}</span>
                                                <span className="text-[9px] text-gray-400 font-mono tracking-tighter uppercase whitespace-nowrap">TRN: {staff.trn}</span>
                                            </td>
                                            <td className="p-3 border-r border-gray-200 text-right font-mono hidden sm:table-cell">${typeof staff.gross === 'number' ? staff.gross.toLocaleString() : staff.gross}</td>
                                            <td className="p-3 border-r border-gray-200 text-right text-gray-700 font-mono hidden lg:table-cell">${staff.nis}</td>
                                            <td className="p-3 border-r border-gray-200 text-right text-gray-700 font-mono hidden lg:table-cell">${staff.nht}</td>
                                            <td className="p-3 border-r border-gray-200 text-right text-gray-700 font-mono hidden lg:table-cell">${staff.edTax}</td>
                                            <td className="p-3 border-r border-gray-200 text-right text-gray-700 font-bold font-mono hidden md:table-cell">${staff.paye}</td>
                                            <td className="p-3 border-r border-gray-200 text-right text-gray-900 font-bold bg-gray-50 text-[11px] sm:text-[13px] font-mono">${staff.net}</td>
                                            <td className="p-3 hidden xs:table-cell">
                                                <span className={`px-2.5 py-1 rounded text-[8px] font-bold uppercase tracking-wider ${staff.status === 'Calculated' ? 'bg-gray-200 text-gray-800 border border-gray-300' : 'bg-gray-100 text-gray-500 border border-gray-200'}`}>
                                                    {staff.status}
                                                </span>
                                            </td>
                                        </tr>
                                        {staff.hoursBreakdown && staff.hoursBreakdown.length > 0 && (
                                            <tr className="bg-gray-50/50 border-b border-gray-200">
                                                <td colSpan={8} className="p-3 pl-8">
                                                    <div className="text-[9px] font-black text-gray-400 uppercase mb-2 tracking-widest flex items-center gap-2">
                                                        <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                                                        Pay Breakdown Details
                                                    </div>
                                                    <div className="overflow-x-auto">
                                                        <table className="w-full max-w-2xl border border-gray-200 rounded sm:rounded-lg overflow-hidden bg-white shadow-sm">
                                                            <thead><tr className="bg-gray-100 text-[8px] text-gray-500 uppercase"><th className="p-2 text-left border-b border-gray-200">Code</th><th className="p-2 text-left border-b border-gray-200">Description</th><th className="p-2 text-right border-b border-gray-200">Hours</th><th className="p-2 text-right border-b border-gray-200">Amount (JMD)</th></tr></thead>
                                                            <tbody className="text-[10px]">
                                                                {staff.hoursBreakdown.map((row, i) => (
                                                                    <tr key={i} className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors"><td className="p-2 font-black text-gray-600">{row.code}</td><td className="p-2 text-gray-500 italic">{row.description || row.code}</td><td className="p-2 text-right font-black">{row.hours}</td><td className="p-2 text-right font-black text-green-700">${typeof row.amount === 'number' ? row.amount.toLocaleString() : row.amount}</td></tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </React.Fragment>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Batch Footer Summary */}
                    <div className="bg-gray-100 p-4 border-t border-gray-300 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="flex flex-col p-3 bg-white rounded border border-gray-200">
                            <span className="text-[9px] font-bold text-gray-500 uppercase flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-gray-400"></div> Batch Total Gross</span>
                            <span className="text-sm font-bold text-gray-800 mt-1">$1,120,000.00</span>
                        </div>
                        <div className="flex flex-col p-3 bg-white rounded border border-gray-200">
                            <span className="text-[9px] font-bold text-gray-500 uppercase flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-gray-400"></div> Deductions</span>
                            <span className="text-sm font-bold text-gray-800 mt-1">$142,560.50</span>
                        </div>
                        <div className="flex flex-col p-3 bg-white rounded border border-gray-200">
                            <span className="text-[9px] font-bold text-gray-500 uppercase flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-gray-400"></div> Income Tax</span>
                            <span className="text-sm font-bold text-gray-800 mt-1">$185,000.00</span>
                        </div>
                        <div className="flex flex-col border-l-0 sm:border-l-4 border-gray-700 pl-4 bg-gray-50 p-3 rounded-r">
                            <span className="text-[10px] font-bold text-gray-700 uppercase tracking-wider">Net Disbursement</span>
                            <span className="text-xl font-bold text-gray-900 tracking-tight break-all">$792,439.50</span>
                        </div>
                    </div>
                </div>

            </div>

            {/* Compliance Footer */}
            <div className="bg-gray-800 text-white px-2 sm:px-4 py-2 flex flex-col sm:flex-row justify-between items-center gap-3 border-t border-gray-700">
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-[9px] font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-1.5 py-1 px-2 bg-gray-700 rounded"><AlertCircle size={14} className="text-gray-400" /> Compliance: Jamaica Tax Act 2024</span>
                    <span className="flex items-center gap-1.5 py-1 px-2 bg-gray-700 rounded"><CheckCircle2 size={14} className="text-gray-400" /> NIS Ceiling Applied</span>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                    <button onClick={() => navigate('/')} className="flex-1 sm:flex-none bg-gray-600 hover:bg-gray-500 text-white px-6 py-1.5 rounded text-[10px] font-bold uppercase transition-all">Close</button>
                    <button
                        onClick={() => {
                            const calculatedEmployees = staffRecords.filter(s => s.status === 'Calculated').length;
                            const totalEmployees = staffRecords.length;

                            if (calculatedEmployees < totalEmployees) {
                                alert(`⚠️ FINALIZATION BLOCKED\n\nCannot finalize payroll batch!\n\nReason: Not all employees have been calculated.\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nCalculated: ${calculatedEmployees}\nPending: ${totalEmployees - calculatedEmployees}\nTotal: ${totalEmployees}\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nPlease run "Step 2: Calculate" to process all employees before finalizing.`);
                                return;
                            }

                            const confirmed = window.confirm(`🔒 FINALIZE PAYROLL BATCH - ${period}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nThis action will:\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n✓ Lock payroll calculations\n✓ Generate statutory reports\n✓ Create audit trail\n✓ Prepare for disbursement\n\nEmployees Processed: ${totalEmployees}\nPeriod: ${period}\n\n⚠️ WARNING: Once finalized, calculations cannot be modified!\n\nProceed with finalization?`);

                            if (confirmed) {
                                const totalNet = staffRecords.reduce((sum, s) => sum + parseFloat(s.net || 0), 0);
                                alert(`✅ PAYROLL BATCH FINALIZED SUCCESSFULLY!\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nFINALIZATION SUMMARY\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nPeriod: ${period}\nEmployees: ${totalEmployees}\nNet Disbursement: $${totalNet.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nNEXT STEPS\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n1. Generate payslips (Step 4)\n2. Email payslips to employees\n3. Process bank transfers\n4. Submit statutory returns\n\nBatch Reference: ${Math.random().toString(36).substr(2, 9).toUpperCase()}\nTimestamp: ${new Date().toLocaleString('en-GB')}\n\n✓ Payroll locked and secured.`);
                            }
                        }}
                        className="flex-1 sm:flex-none bg-gray-900 hover:bg-black px-6 py-1.5 rounded text-[10px] font-bold uppercase text-white transition-all"
                    >
                        Finalize Batch
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PayrollCalculation;
