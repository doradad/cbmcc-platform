import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownRight, 
  Search, 
  Plus, 
  Calendar, 
  Filter, 
  MoreHorizontal, 
  BellRing, 
  CheckCircle2, 
  Eye, 
  ChevronDown, 
  ChevronRight, 
  AlertCircle, 
  Snowflake, 
  Receipt, 
  History, 
  FileText, 
  Download, 
  Upload, 
  X,
  Clock,
  User,
  Hash,
  Calculator,
  RotateCcw
} from 'lucide-react';
import { cn } from '@/lib/utils';

// --- Mock Data ---
const AR_BILLS = [
  { id: 'AR-2026-0301', contract: 'LC-2025-001', tenant: '中铁物流集团', period: '2026-03', amount: 125000, deadline: '2026-03-15', status: '已核销', statusColor: 'emerald' },
  { id: 'AR-2026-0302', contract: 'LC-2025-008', tenant: '顺丰冷链事业部', period: '2026-03', amount: 88000, deadline: '2026-03-15', status: '部分到账', statusColor: 'blue' },
  { id: 'AR-2026-0303', contract: 'LC-2025-012', tenant: '京东物流分拨中心', period: '2026-03', amount: 45600, deadline: '2026-03-20', status: '已发送', statusColor: 'slate' },
  { id: 'AR-2026-0304', contract: 'LC-2025-003', tenant: '远洋国际贸易', period: '2026-02', amount: 120000, deadline: '2026-02-28', status: '逾期', statusColor: 'rose' },
  { id: 'AR-2026-0305', contract: 'LC-2025-021', tenant: '苏宁易购仓储', period: '2026-03', amount: 32000, deadline: '2026-03-25', status: '待审核', statusColor: 'amber' },
];

const OVERDUE_BILLS = [
  { id: 'AR-2026-0288', tenant: '远洋国际贸易', days: 5, penalty: 1200, amount: 120000 },
  { id: 'AR-2026-0245', tenant: '德邦快递武汉分公司', days: 12, penalty: 3500, amount: 65000 },
];

// --- Sub-components ---

const StatCard = ({ label, value, color, trend, icon: Icon }: any) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
    <div className="flex items-center justify-between mb-3">
      <div className={cn("p-2 rounded-lg", color === 'emerald' ? "bg-emerald-50 text-emerald-600" : color === 'rose' ? "bg-rose-50 text-rose-500" : "bg-slate-50 text-slate-500")}>
        <Icon className="w-5 h-5" />
      </div>
      {trend && (
        <div className={cn("flex items-center gap-0.5 text-[11px] font-black", trend > 0 ? "text-emerald-600" : "text-rose-500")}>
          {trend > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {Math.abs(trend)}%
        </div>
      )}
    </div>
    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
    <p className={cn("text-2xl font-black mt-1", color === 'emerald' ? "text-emerald-600" : color === 'rose' ? "text-rose-500" : "text-slate-900")}>
      ¥ {value.toLocaleString()}
    </p>
  </div>
);

const StatusBadge = ({ status, color }: { status: string, color: string }) => {
  const colors: Record<string, string> = {
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
    rose: "bg-rose-50 text-rose-700 border-rose-100",
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    slate: "bg-slate-50 text-slate-600 border-slate-100",
  };
  return (
    <span className={cn("px-2.5 py-1 rounded-full text-[11px] font-black border", colors[color] || colors.slate)}>
      {status}
    </span>
  );
};

export function RentManagement() {
  const [activeTab, setActiveTab] = useState('应收管理');
  const [selectedBill, setSelectedBill] = useState<any>(null);
  const [isOverdueOpen, setIsOverdueOpen] = useState(true);

  return (
    <div className="flex h-full bg-[#F8FAFC] overflow-hidden">
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Standardized T-Shape Header */}
        <div className="bg-white border-b border-slate-200 shrink-0">
          <div className="px-8 py-4 border-b border-slate-50">
            <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
              <span>财务管理</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-slate-600">租金收支管理</span>
            </div>
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-black text-slate-900">租金收支管理</h1>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
                  <Download className="w-4 h-4 text-[#1677FF]" />
                  导出报表
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#1677FF] text-white rounded-lg text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20">
                  <Plus className="w-4 h-4" />
                  生成本月单据
                </button>
              </div>
            </div>
          </div>
          
          {/* Sub-navigation Tabs Bar */}
          <div className="px-8 h-12 flex items-center bg-white">
            <div className="flex gap-8 h-full">
              {['应收管理', '应付管理', '即时收费'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "relative h-full px-1 text-[14px] font-bold transition-all flex items-center",
                    activeTab === tab ? "text-[#1677FF]" : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div 
                      layoutId="activeTabFinance"
                      className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1677FF] rounded-t-full"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Filter Bar - Card Style */}
        <div className="px-8 py-4 shrink-0">
          <div className="bg-white rounded-[12px] p-4 lg:px-6 lg:py-4 shadow-sm border border-slate-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 items-end">
              <div className="space-y-1.5">
                <label className="text-[13px] font-bold text-slate-500">承租方名称 / 单号</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="请输入关键词查询"
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[14px] focus:outline-none focus:border-[#1677FF] focus:ring-4 focus:ring-[#1677FF]/5 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[13px] font-bold text-slate-500">核算账期</label>
                <select className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[14px] focus:outline-none focus:border-[#1677FF] transition-all cursor-pointer font-bold text-slate-600">
                  <option>2026年 03月</option>
                  <option>2026年 02月</option>
                  <option>2026年 01月</option>
                </select>
              </div>

              <div className="space-y-1.5 lg:col-span-2">
                <label className="text-[13px] font-bold text-slate-500">截止日期范围</label>
                <div className="flex items-center gap-2">
                  <input type="date" className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[14px] focus:outline-none focus:border-[#1677FF] font-bold text-slate-600" />
                  <span className="text-slate-300">-</span>
                  <input type="date" className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[14px] focus:outline-none focus:border-[#1677FF] font-bold text-slate-600" />
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-[#1677FF] text-white px-4 py-2 rounded-lg text-[14px] font-black hover:bg-[#1677FF]/90 transition-all flex items-center justify-center gap-2 shadow-md shadow-[#1677FF]/10">
                  <Filter className="w-4 h-4" />
                  查询
                </button>
                <button className="flex-1 bg-white text-slate-500 border border-slate-200 px-4 py-2 rounded-lg text-[14px] font-bold hover:text-[#1677FF] hover:border-[#1677FF] transition-all flex items-center justify-center gap-2">
                  <RotateCcw className="w-4 h-4" />
                  重置
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
          
          {activeTab === '应收管理' && (
            <>
              {/* Stats Grid */}
              <div className="grid grid-cols-4 gap-6">
                <StatCard label="本月应收总额" value={1280000} icon={CreditCard} trend={12} />
                <StatCard label="已收总额" value={960000} color="emerald" icon={CheckCircle2} />
                <StatCard label="未收余额" value={200000} icon={Clock} />
                <StatCard label="逾期总额" value={120000} color="rose" icon={AlertCircle} />
              </div>

              {/* AR Table */}
              <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-slate-50/50 border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase">应收单号</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase">承租方</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase">核算期间</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase text-right">应收金额</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase text-right">付款期限</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase text-center">状态</th>
                      <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase text-right">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {AR_BILLS.map((bill) => (
                      <tr key={bill.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-4">
                          <p className="text-[13px] font-black text-slate-900">{bill.id}</p>
                          <p className="text-[11px] font-bold text-slate-400">{bill.contract}</p>
                        </td>
                        <td className="px-6 py-4 text-[13px] font-bold text-slate-700">{bill.tenant}</td>
                        <td className="px-6 py-4 text-[13px] font-bold text-slate-600">{bill.period}</td>
                        <td className="px-6 py-4 text-[13px] font-black text-slate-900 text-right font-mono">¥ {bill.amount.toLocaleString()}</td>
                        <td className="px-6 py-4 text-[13px] font-bold text-slate-500 text-right">{bill.deadline}</td>
                        <td className="px-6 py-4 text-center">
                          <StatusBadge status={bill.status} color={bill.statusColor} />
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {bill.status === '逾期' && (
                              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 text-orange-600 rounded-lg text-[12px] font-black hover:bg-orange-100 transition-colors">
                                <BellRing className="w-3.5 h-3.5" /> 催款
                              </button>
                            )}
                            {bill.status !== '已核销' && (
                              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg text-[12px] font-black hover:bg-emerald-100 transition-colors">
                                <CheckCircle2 className="w-3.5 h-3.5" /> 确认
                              </button>
                            )}
                            <button 
                              onClick={() => setSelectedBill(bill)}
                              className="p-1.5 text-slate-400 hover:text-[#1677FF] hover:bg-blue-50 rounded-lg transition-all"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Overdue Management Section */}
              <div className="border border-rose-200 rounded-2xl overflow-hidden bg-rose-50/10">
                <button 
                  onClick={() => setIsOverdueOpen(!isOverdueOpen)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-rose-50/50 hover:bg-rose-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-rose-100 text-rose-600 rounded-lg">
                      <AlertCircle className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-black text-rose-900">逾期管理控制台</h3>
                    <span className="px-2 py-0.5 bg-rose-500 text-white text-[10px] font-black rounded-full">需立即处理</span>
                  </div>
                  <ChevronDown className={cn("w-5 h-5 text-rose-400 transition-transform", !isOverdueOpen && "-rotate-90")} />
                </button>
                
                <AnimatePresence>
                  {isOverdueOpen && (
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {OVERDUE_BILLS.map((bill) => (
                          <div key={bill.id} className="bg-white border border-rose-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-all relative group">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h4 className="text-[14px] font-black text-slate-900">{bill.tenant}</h4>
                                <p className="text-[12px] font-bold text-slate-400 mt-0.5">{bill.id}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-[11px] font-black text-rose-500 uppercase">已逾期</p>
                                <p className="text-lg font-black text-rose-600">{bill.days} 天</p>
                              </div>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-rose-50 rounded-lg mb-4">
                              <div className="flex flex-col">
                                <span className="text-[10px] font-bold text-rose-400 uppercase">累计违约金</span>
                                <span className="text-[13px] font-black text-rose-600">¥ {bill.penalty.toLocaleString()}</span>
                              </div>
                              <div className="flex flex-col text-right">
                                <span className="text-[10px] font-bold text-slate-400 uppercase">欠款本金</span>
                                <span className="text-[13px] font-black text-slate-900 font-mono">¥ {bill.amount.toLocaleString()}</span>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <button className="flex-1 py-2 bg-white border border-rose-200 text-rose-600 rounded-lg text-[12px] font-black hover:bg-rose-50 transition-all">
                                重新催款
                              </button>
                              <button className="flex-1 py-2 bg-rose-600 text-white rounded-lg text-[12px] font-black hover:bg-rose-700 transition-all flex items-center justify-center gap-2">
                                <Snowflake className="w-3.5 h-3.5" />
                                发起冻结申请
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}

          {activeTab === '即时收费' && (
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-8">
                <div className="space-y-4">
                  <h3 className="text-lg font-black text-slate-900">即时收费核算</h3>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="请输入或扫描出库单号/提货单号..." 
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-base font-bold focus:outline-none focus:ring-4 focus:ring-[#1677FF]/10 focus:border-[#1677FF] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <p className="text-[12px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">费用详情清单</p>
                    <div className="space-y-4">
                      {[
                        { label: '库内搬运/装卸费', amount: 850 },
                        { label: '地磅称重服务费', amount: 50 },
                        { label: '超期堆存费 (3天)', amount: 420 },
                        { label: '货物加固/耗材', amount: 180 },
                      ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center group">
                          <span className="text-[14px] font-bold text-slate-600">{item.label}</span>
                          <span className="text-[14px] font-black text-slate-900 font-mono">¥ {item.amount.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-[#1677FF]/5 rounded-2xl p-8 flex flex-col justify-between border border-[#1677FF]/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#1677FF]/10 rounded-full blur-3xl -mr-16 -mt-16" />
                    <div>
                      <p className="text-[12px] font-black text-[#1677FF] uppercase mb-2">应付总计</p>
                      <p className="text-4xl font-black text-slate-900">¥ 1,500.00</p>
                    </div>
                    <div className="space-y-4 relative z-10">
                      <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm border border-[#1677FF]/10">
                        <Receipt className="w-5 h-5 text-emerald-500" />
                        <span className="text-[13px] font-black text-slate-700">结算承租方：顺丰物流</span>
                      </div>
                      <button className="w-full py-4 bg-[#1677FF] text-white rounded-xl text-lg font-black hover:bg-[#1677FF]/90 transition-all shadow-xl shadow-[#1677FF]/30 flex items-center justify-center gap-2">
                         现场收款确认
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bill Detail Drawer */}
      <AnimatePresence>
        {selectedBill && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBill(null)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[520px] bg-white shadow-2xl z-50 flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-[#1677FF]">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-black text-slate-900">应收单详情</h2>
                    <p className="text-[12px] font-bold text-slate-400 uppercase">{selectedBill.id}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedBill(null)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
                {/* Basic Info */}
                <div className="grid grid-cols-2 gap-y-6">
                  {[
                    { label: '承租方', value: selectedBill.tenant, icon: User },
                    { label: '对应合同', value: selectedBill.contract, icon: Hash },
                    { label: '核算期间', value: selectedBill.period, icon: Calendar },
                    { label: '状态', value: selectedBill.status, icon: CheckCircle2, isStatus: true },
                    { label: '应收总计', value: `¥ ${selectedBill.amount.toLocaleString()}`, icon: Calculator, isBold: true },
                    { label: '付款期限', value: selectedBill.deadline, icon: Clock },
                  ].map((item, i) => (
                    <div key={i} className="space-y-1">
                      <p className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-1.5">
                        <item.icon className="w-3 h-3" /> {item.label}
                      </p>
                      <div className={cn(
                        "text-[14px] font-bold",
                        item.isBold ? "text-[#1677FF] font-black text-lg" : "text-slate-900",
                        item.isStatus && "text-emerald-600"
                      )}>
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Itemized Breakdown */}
                <div className="space-y-4">
                  <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    核算明细清单
                    <span className="h-[1px] flex-1 bg-slate-100" />
                  </p>
                  <div className="bg-slate-50/50 rounded-2xl border border-slate-100 overflow-hidden">
                    <table className="w-full text-left">
                      <thead className="bg-slate-100/50">
                        <tr>
                          <th className="px-4 py-2 text-[10px] font-black text-slate-400">费用项目</th>
                          <th className="px-4 py-2 text-[10px] font-black text-slate-400 text-right">计算基数</th>
                          <th className="px-4 py-2 text-[10px] font-black text-slate-400 text-right">金额</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {[
                          { item: '固定库位租金', base: '3,000 m² × 31d', amount: 93000 },
                          { item: '装卸搬运费', base: '1,200 吨', amount: 18000 },
                          { item: '超期存储滞留', base: '500 吨 × 5d', amount: 12500 },
                          { item: '违规扣款 (安全违章)', base: '单次罚缴', amount: 1500 },
                        ].map((row, i) => (
                          <tr key={i} className="text-[12px]">
                            <td className="px-4 py-3 font-bold text-slate-700">{row.item}</td>
                            <td className="px-4 py-3 text-slate-500 text-right font-medium">{row.base}</td>
                            <td className="px-4 py-3 text-slate-900 text-right font-black">¥ {row.amount.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Payment History */}
                <div className="space-y-4">
                  <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    付款记录流转
                    <span className="h-[1px] flex-1 bg-slate-100" />
                  </p>
                  <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
                    {[
                      { date: '2026-03-05 14:20', action: '确认收款 (第一笔)', amount: 45000, desc: '网银转账入账' },
                      { date: '2026-03-01 10:00', action: '应收单发送', amount: null, desc: '系统自动通过邮件/站内信推送' },
                    ].map((step, i) => (
                      <div key={i} className="pl-8 relative">
                        <div className="absolute left-1.5 top-1.5 w-3 h-3 rounded-full bg-white border-2 border-[#1677FF] z-10" />
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-[13px] font-black text-slate-900">{step.action}</p>
                            <p className="text-[11px] font-bold text-slate-400 mt-0.5">{step.date}</p>
                            <p className="text-[11px] text-slate-500 mt-1">{step.desc}</p>
                          </div>
                          {step.amount && (
                            <span className="text-[13px] font-black text-emerald-600">+ ¥ {step.amount.toLocaleString()}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Area */}
              <div className="p-8 border-t border-slate-100 grid grid-cols-2 gap-4 bg-slate-50/30 shrink-0">
                <button className="flex flex-col items-center justify-center p-4 bg-white border border-slate-200 rounded-2xl hover:border-[#1677FF] hover:text-[#1677FF] transition-all group">
                  <Upload className="w-6 h-6 mb-2 text-slate-400 group-hover:text-[#1677FF]" />
                  <span className="text-[13px] font-black">确认收款并回单</span>
                </button>
                <button className="flex flex-col items-center justify-center p-4 bg-white border border-slate-200 rounded-2xl hover:border-emerald-500 hover:text-emerald-500 transition-all group">
                  <Receipt className="w-6 h-6 mb-2 text-slate-400 group-hover:text-emerald-500" />
                  <span className="text-[13px] font-black">开具增值税发票</span>
                </button>
                <button className="col-span-2 py-4 bg-white border border-slate-200 rounded-2xl text-[13px] font-black text-slate-600 hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                   <BellRing className="w-4 h-4" /> 标记催收跟进记录
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
