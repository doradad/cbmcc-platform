import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  TrendingUp, 
  AlertCircle, 
  ChevronRight, 
  Search, 
  Download, 
  Clock, 
  CheckCircle2, 
  Circle,
  ArrowRight,
  Calendar,
  Building2,
  Database,
  Calculator,
  History,
  Info,
  MoreVertical,
  ArrowLeft,
  Eye
} from 'lucide-react';
import { cn } from '@/lib/utils';

// --- Types ---
interface Contract {
  id: string;
  tenant: string;
  location: string;
  startDate: string;
  endDate: string;
  elapsedDays: number;
  totalDays: number;
  nextPayment: string;
  status: 'active' | 'expiring' | 'expired' | 'anomaly';
  totalValue: string;
}

interface ReconciliationTask {
  id: string;
  contractId: string;
  month: string;
  status: 'pending' | 'checking' | 'completed';
  warehouseChecked: boolean;
  financeChecked: boolean;
  inspectionChecked: boolean;
}

// --- Mock Data ---
const MOCK_CONTRACTS: Contract[] = [
  {
    id: 'CT-2025-0812',
    tenant: '中信金属贸易',
    location: 'A区-102~105',
    startDate: '2025-01-01',
    endDate: '2025-12-31',
    elapsedDays: 65,
    totalDays: 365,
    nextPayment: '2026-04-05',
    status: 'active',
    totalValue: '¥ 1,280,000'
  },
  {
    id: 'CT-2025-0455',
    tenant: '国林物流（华南分公司）',
    location: 'B区-C-04',
    startDate: '2025-03-01',
    endDate: '2025-06-30',
    elapsedDays: 110,
    totalDays: 122,
    nextPayment: '2026-03-20',
    status: 'expiring',
    totalValue: '¥ 450,000'
  },
  {
    id: 'CT-2024-0992',
    tenant: '华南钢铁实业',
    location: 'C区-全域',
    startDate: '2024-06-01',
    endDate: '2025-05-31',
    elapsedDays: 280,
    totalDays: 365,
    nextPayment: '2026-03-15',
    status: 'active',
    totalValue: '¥ 3,500,000'
  },
  {
    id: 'CT-2026-0102',
    tenant: '海诚进出口贸易',
    location: 'A区-B-023',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    elapsedDays: 64,
    totalDays: 365,
    nextPayment: '2026-04-01',
    status: 'anomaly',
    totalValue: '¥ 890,000'
  },
  {
    id: 'CT-2025-1102',
    tenant: '万华化学销售中心',
    location: 'D区-危化品库',
    startDate: '2025-11-01',
    endDate: '2026-10-31',
    elapsedDays: 128,
    totalDays: 365,
    nextPayment: '2026-03-25',
    status: 'active',
    totalValue: '¥ 2,100,000'
  },
  {
    id: 'CT-2025-0615',
    tenant: '宝武钢铁集团',
    location: 'E区-露天堆场',
    startDate: '2025-06-15',
    endDate: '2026-06-14',
    elapsedDays: 265,
    totalDays: 365,
    nextPayment: '2026-04-10',
    status: 'active',
    totalValue: '¥ 5,800,000'
  },
  {
    id: 'CT-2026-0201',
    tenant: '山东魏桥铝电',
    location: 'A区-201~204',
    startDate: '2026-02-01',
    endDate: '2027-01-31',
    elapsedDays: 35,
    totalDays: 365,
    nextPayment: '2026-04-01',
    status: 'active',
    totalValue: '¥ 1,560,000'
  },
  {
    id: 'CT-2025-1220',
    tenant: '中粮国际(北京)',
    location: 'F区-粮仓02',
    startDate: '2025-12-20',
    endDate: '2026-06-19',
    elapsedDays: 78,
    totalDays: 182,
    nextPayment: '2026-03-20',
    status: 'active',
    totalValue: '¥ 920,000'
  },
  {
    id: 'CT-2024-1105',
    tenant: '远大石化有限公司',
    location: 'B区-A-12',
    startDate: '2024-11-05',
    endDate: '2025-11-04',
    elapsedDays: 360,
    totalDays: 365,
    nextPayment: '2026-03-10',
    status: 'expiring',
    totalValue: '¥ 780,000'
  },
  {
    id: 'CT-2026-0301',
    tenant: '金发科技新材料',
    location: 'C区-改性塑料库',
    startDate: '2026-03-01',
    endDate: '2027-02-28',
    elapsedDays: 7,
    totalDays: 365,
    nextPayment: '2026-04-01',
    status: 'active',
    totalValue: '¥ 1,120,000'
  }
];

const MOCK_TASKS: ReconciliationTask[] = [
  {
    id: 'REC-001',
    contractId: 'CT-2025-0812',
    month: '2026年02月',
    status: 'pending',
    warehouseChecked: true,
    financeChecked: true,
    inspectionChecked: false
  },
  {
    id: 'REC-002',
    contractId: 'CT-2025-0455',
    month: '2026年02月',
    status: 'checking',
    warehouseChecked: true,
    financeChecked: false,
    inspectionChecked: false
  },
  {
    id: 'REC-003',
    contractId: 'CT-2024-0992',
    month: '2026年02月',
    status: 'completed',
    warehouseChecked: true,
    financeChecked: true,
    inspectionChecked: true
  }
];

// --- Sub-components ---

const ProgressIndicator = ({ elapsed, total }: { elapsed: number; total: number }) => {
  const percentage = Math.min(Math.round((elapsed / total) * 100), 100);
  let colorClass = 'bg-emerald-500';
  if (percentage >= 95) colorClass = 'bg-rose-500';
  else if (percentage >= 80) colorClass = 'bg-amber-500';

  return (
    <div className="flex flex-col gap-1.5 w-full max-w-[120px]">
      <div className="flex justify-between items-center text-[10px] font-black text-slate-400">
        <span>{percentage}%</span>
        <span>{elapsed}/{total}d</span>
      </div>
      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          className={cn("h-full rounded-full transition-colors", colorClass)}
        />
      </div>
    </div>
  );
};

const TriPartyCheck = ({ task }: { task: ReconciliationTask }) => {
  const parties = [
    { label: '仓库', checked: task.warehouseChecked },
    { label: '财务', checked: task.financeChecked },
    { label: '监察', checked: task.inspectionChecked }
  ];

  return (
    <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-50">
      <span className="text-[11px] font-bold text-slate-400">三方核对进度:</span>
      <div className="flex items-center gap-3">
        {parties.map((p, idx) => (
          <div key={idx} className="flex items-center gap-1">
            {p.checked ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <Circle className="w-3.5 h-3.5 text-slate-200" />
            )}
            <span className={cn("text-[11px] font-bold", p.checked ? "text-slate-600" : "text-slate-400")}>{p.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Main Page Component ---
export function ContractFulfillment() {
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      {/* Header */}
      <div className="px-8 py-4 bg-white border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
          <span>财务管理</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600">合同履约管控</span>
        </div>
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-black text-slate-900">合同履约管控</h1>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
              <Download className="w-4 h-4" />
              导出履约月报
            </button>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="px-8 py-6 grid grid-cols-3 gap-6 shrink-0">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-[#1677FF]/10 rounded-xl flex items-center justify-center text-[#1677FF]">
              <FileText className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">在履约合同</span>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-black text-slate-900">{MOCK_CONTRACTS.length} <span className="text-sm font-bold text-slate-400 ml-1">份</span></p>
            <p className="text-[13px] font-bold text-slate-500">总计合同价值: ¥ 12.4M</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
              <TrendingUp className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">本月应收</span>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-black text-slate-900">¥ 1,245,600</p>
            <div className="flex items-center gap-3">
              <span className="text-[12px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">已核对: ¥ 840K</span>
              <span className="text-[12px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">待核对: ¥ 405K</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-rose-100 shadow-sm relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-rose-50 rounded-bl-full -mr-8 -mt-8 opacity-50 group-hover:scale-110 transition-transform" />
          <div className="flex items-center justify-between mb-4 relative z-10">
            <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center text-rose-600">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-black text-rose-500 bg-rose-50 px-2 py-0.5 rounded-full animate-pulse">3 项异常</span>
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">异常履约</span>
            </div>
          </div>
          <div className="space-y-1 relative z-10">
            <p className="text-3xl font-black text-rose-600">3 <span className="text-sm font-bold text-slate-400 ml-1">项需要处理</span></p>
            <button className="flex items-center gap-1.5 text-[13px] font-black text-[#1677FF] hover:underline group-hover:translate-x-1 transition-transform">
              立即处理
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 px-8 pb-8 grid grid-cols-3 gap-6 overflow-hidden">
        {/* Left Column: List (Aligns with Card 1 + Card 2) */}
        <div className="col-span-2 flex flex-col min-w-0 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
            <h3 className="text-sm font-black text-slate-900">在履约合同列表</h3>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="搜索承租方/合同号"
                  className="pl-9 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#1677FF]/10 w-[200px]"
                />
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">合同编号</th>
                  <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">承租方</th>
                  <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">库位</th>
                  <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">租期进度</th>
                  <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">下次应收日</th>
                  <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">状态</th>
                  <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {MOCK_CONTRACTS.map((contract) => (
                  <tr key={contract.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4 text-[13px] font-black text-slate-900 font-mono">{contract.id}</td>
                    <td className="px-6 py-4 text-[13px] font-bold text-slate-600 truncate max-w-[150px]">{contract.tenant}</td>
                    <td className="px-6 py-4 text-[13px] font-medium text-slate-500">{contract.location}</td>
                    <td className="px-6 py-4">
                      <ProgressIndicator elapsed={contract.elapsedDays} total={contract.totalDays} />
                    </td>
                    <td className="px-6 py-4 text-[13px] font-bold text-slate-600">{contract.nextPayment}</td>
                    <td className="px-6 py-4">
                      <div className={cn(
                        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase",
                        contract.status === 'active' ? "bg-emerald-50 text-emerald-600" :
                        contract.status === 'expiring' ? "bg-amber-50 text-amber-600" :
                        contract.status === 'expired' ? "bg-rose-50 text-rose-600" : "bg-rose-100 text-rose-700"
                      )}>
                        {contract.status === 'active' ? '履行中' :
                         contract.status === 'expiring' ? '即将到期' :
                         contract.status === 'expired' ? '已逾期' : '存在异常'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => setSelectedContract(contract)}
                        className="text-[#1677FF] hover:underline text-[12px] font-black flex items-center gap-1"
                      >
                        查看履约详情
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Tasks (Aligns with Card 3) */}
        <div className="col-span-1 flex flex-col min-w-0 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/30">
            <h3 className="text-sm font-black text-slate-900">待核对任务</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {MOCK_TASKS.map((task) => (
              <div key={task.id} className="p-4 border border-slate-100 rounded-xl hover:border-[#1677FF]/30 transition-all bg-slate-50/30">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-slate-400 uppercase">合同编号</span>
                    <span className="text-[13px] font-black text-slate-900">{task.contractId}</span>
                  </div>
                  <div className={cn(
                    "px-2 py-0.5 rounded text-[10px] font-black",
                    task.status === 'pending' ? "bg-amber-50 text-amber-600" :
                    task.status === 'checking' ? "bg-blue-50 text-blue-600" : "bg-emerald-50 text-emerald-600"
                  )}>
                    {task.status === 'pending' ? '待核对' : task.status === 'checking' ? '核对中' : '已完成'}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-600">{task.month}度清算</span>
                  <button className="px-4 py-1.5 bg-[#1677FF] text-white rounded-lg text-xs font-black hover:bg-[#1677FF]/90 transition-all">
                    发起核对
                  </button>
                </div>
                <TriPartyCheck task={task} />
              </div>
            ))}
            <div className="py-4 px-4 bg-slate-100/50 rounded-xl border border-dashed border-slate-200 flex flex-col items-center justify-center text-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-slate-300" />
              <p className="text-[10px] font-bold text-slate-400">目前没有更多待处理任务</p>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Overlay */}
      <AnimatePresence>
        {selectedContract && (
          <FulfillmentDetail 
            contract={selectedContract} 
            onClose={() => setSelectedContract(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function FulfillmentDetail({ contract, onClose }: { contract: Contract, onClose: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex justify-end"
      onClick={onClose}
    >
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-[900px] bg-white h-full shadow-2xl flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Detail Header */}
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-black text-slate-400 tracking-wider">#{contract.id}</span>
                <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[10px] font-black">履行中</span>
              </div>
              <h2 className="text-xl font-black text-slate-900">{contract.tenant}</h2>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <button className="px-4 py-2 border border-rose-200 rounded-lg text-xs font-black text-rose-600 hover:bg-rose-50 transition-all flex items-center gap-2">
               <AlertCircle className="w-4 h-4" />
               发起异常报告
             </button>
             <button className="px-4 py-2 bg-[#1677FF] text-white rounded-lg text-xs font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20">下载电子合同</button>
          </div>
        </div>

        {/* Detail Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-10">
          {/* Summary Row */}
          <div className="grid grid-cols-4 gap-6">
            {[
              { label: '库位分配', value: contract.location, icon: Building2 },
              { label: '合同总值', value: contract.totalValue, icon: Calculator },
              { label: '起止日期', value: `${contract.startDate} 至 ${contract.endDate}`, icon: Calendar },
              { label: '结算频率', value: '按月预付', icon: History },
            ].map((item, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase mb-2 flex items-center gap-1.5">
                  <item.icon className="w-3.5 h-3.5" />
                  {item.label}
                </p>
                <p className="text-sm font-black text-slate-900">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-12 gap-10">
            {/* Timeline */}
            <div className="col-span-4 space-y-6">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#1677FF]" />
                履约时间线
              </h3>
              <div className="relative pl-8 space-y-8 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-slate-100">
                {[
                  { title: '合同正式生效', date: '2025-01-01', desc: '经财务审核通过，正式启动库位锁定', status: 'done' },
                  { title: '首期款项核对', date: '2025-01-05', desc: '¥ 120,000 实到账，三方联合核对无误', status: 'done' },
                  { title: '二月数据清算', date: '2025-02-28', desc: '实际存储量波动 12%，已完成调差', status: 'done' },
                  { title: '待发三月通知', date: '2025-03-25', desc: '预警：租期已达 65%，准备季报评估', status: 'active' },
                ].map((event, idx) => (
                  <div key={idx} className="relative">
                    <div className={cn(
                      "absolute -left-[25px] top-1 w-[13px] h-[13px] rounded-full border-2 bg-white z-10",
                      event.status === 'done' ? "border-emerald-500" : "border-[#1677FF] animate-pulse"
                    )} />
                    <div>
                      <p className="text-[13px] font-black text-slate-900">{event.title}</p>
                      <p className="text-[11px] font-bold text-slate-400 mb-1">{event.date}</p>
                      <p className="text-[12px] text-slate-500 leading-relaxed">{event.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sync Table */}
            <div className="col-span-8 space-y-6">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Database className="w-5 h-5 text-[#1677FF]" />
                仓储数据同步 (WMS)
              </h3>
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                 <table className="w-full text-left">
                   <thead className="bg-slate-50">
                     <tr>
                       <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase">账期月份</th>
                       <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase">占用天数</th>
                       <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase">实际存储量</th>
                       <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase">周转频次</th>
                       <th className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase">预估租金</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                     {[
                       { month: '2026-02', days: '28天', vol: '12,500t', freq: '12次', rent: '¥ 102,400' },
                       { month: '2026-01', days: '31天', vol: '11,800t', freq: '8次', rent: '¥ 98,600' },
                       { month: '2025-12', days: '31天', vol: '14,200t', freq: '15次', rent: '¥ 115,000' },
                     ].map((row, idx) => (
                       <tr key={idx} className="hover:bg-slate-50 transition-colors">
                         <td className="px-4 py-3 text-[13px] font-black text-slate-900">{row.month}</td>
                         <td className="px-4 py-3 text-[13px] font-bold text-slate-600">{row.days}</td>
                         <td className="px-4 py-3 text-[13px] font-bold text-slate-600">{row.vol}</td>
                         <td className="px-4 py-3 text-[13px] font-bold text-slate-600">{row.freq}</td>
                         <td className="px-4 py-3 text-[13px] font-black text-[#1677FF]">{row.rent}</td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
              </div>

              <div className="p-6 bg-[#1677FF]/5 border border-[#1677FF]/10 rounded-2xl space-y-4">
                 <div className="flex items-center justify-between">
                   <h4 className="text-[13px] font-black text-slate-900">核算 vs 合同比较</h4>
                   <span className="text-[11px] font-bold text-slate-400 italic">最后同步时间: 2小时前</span>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between">
                       <div>
                         <p className="text-[10px] font-black text-slate-400">合同约定月租</p>
                         <p className="text-lg font-black text-slate-900">¥ 105,000</p>
                       </div>
                       <div className="w-1 h-8 bg-slate-100 rounded-full" />
                       <div className="text-right">
                         <p className="text-[10px] font-black text-slate-400">平均实核租金</p>
                         <p className="text-lg font-black text-emerald-600">¥ 105,333</p>
                       </div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between">
                       <div>
                         <p className="text-[10px] font-black text-slate-400">库位利用率</p>
                         <p className="text-lg font-black text-slate-900">92.4%</p>
                       </div>
                       <div className="w-1 h-8 bg-slate-100 rounded-full" />
                       <div className="text-right">
                         <p className="text-[10px] font-black text-slate-400">履约风险评分</p>
                         <p className="text-lg font-black text-emerald-500">98/100</p>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default ContractFulfillment;
