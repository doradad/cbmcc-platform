import React, { useState } from "react";
import {
  ChevronRight,
  Search,
  Filter as FilterIcon,
  ChevronDown,
  Calendar,
  MoreHorizontal,
  X,
  CheckCircle2,
  Clock,
  ArrowRightLeft,
  Truck,
  FileText,
  Plus,
  ChevronUp,
  Package,
  History,
  ArrowUpRight,
  Download,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";
import { useNavigate } from "react-router";

// --- Types & Mock Data ---

type OutboundStatus = "Pending" | "ToOutbound" | "Processing" | "Completed" | "Rejected";

interface BatchInfo {
  id: string;
  batchNum: string;
  quantity: string;
  status: string;
  time: string;
}

interface OutboundApplication {
  id: string;
  owner: string;
  relatedInboundId: string;
  cargoName: string;
  quantity: string;
  ownerConfirmed: boolean;
  submitTime: string;
  status: OutboundStatus;
  isPartial: boolean;
  totalBatches?: number;
  completedBatches?: number;
  totalQuantity?: string;
  completedQuantity?: string;
  batches?: BatchInfo[];
}

const mockOutboundData: OutboundApplication[] = [
  {
    id: "CK2026030508",
    owner: "中国建材集团",
    relatedInboundId: "RK2026011204",
    cargoName: "高纯度硅粉",
    quantity: "200 t",
    ownerConfirmed: true,
    submitTime: "2026-03-05 09:30",
    status: "ToOutbound",
    isPartial: false,
  },
  {
    id: "CK2026030512",
    owner: "远大石化",
    relatedInboundId: "RK2025121599",
    cargoName: "聚丙烯颗粒",
    quantity: "300 t",
    ownerConfirmed: false,
    submitTime: "2026-03-05 10:15",
    status: "Pending",
    isPartial: true,
    totalBatches: 5,
    completedBatches: 3,
    totalQuantity: "300 t",
    completedQuantity: "120 t",
    batches: [
      { id: "B1", batchNum: "第 1 批", quantity: "40 t", status: "已完成", time: "2026-03-01" },
      { id: "B2", batchNum: "第 2 批", quantity: "40 t", status: "已完成", time: "2026-03-02" },
      { id: "B3", batchNum: "第 3 批", quantity: "40 t", status: "已完成", time: "2026-03-04" },
    ]
  },
  {
    id: "CK2026030515",
    owner: "金发科技",
    relatedInboundId: "RK2026021045",
    cargoName: "再生塑料粒子",
    quantity: "50 t",
    ownerConfirmed: true,
    submitTime: "2026-03-05 11:00",
    status: "Processing",
    isPartial: false,
  },
  {
    id: "CK2026030518",
    owner: "中建材云商",
    relatedInboundId: "RK2026011502",
    cargoName: "铝锭",
    quantity: "150 t",
    ownerConfirmed: true,
    submitTime: "2026-03-05 13:20",
    status: "ToOutbound",
    isPartial: false,
  },
  {
    id: "CK2026030520",
    owner: "万华化学",
    relatedInboundId: "RK2026012010",
    cargoName: "MDI 异氰酸酯",
    quantity: "20 t",
    ownerConfirmed: true,
    submitTime: "2026-03-05 14:45",
    status: "ToOutbound",
    isPartial: false,
  },
  {
    id: "CK2026030522",
    owner: "宝武钢铁",
    relatedInboundId: "RK2026020515",
    cargoName: "冷轧卷",
    quantity: "400 t",
    ownerConfirmed: true,
    submitTime: "2026-03-05 16:10",
    status: "ToOutbound",
    isPartial: true,
    totalBatches: 2,
    completedBatches: 0,
    totalQuantity: "400 t",
    completedQuantity: "0 t",
    batches: []
  },
  {
    id: "CK2026030525",
    owner: "江西铜业",
    relatedInboundId: "RK2026013005",
    cargoName: "阴极铜",
    quantity: "120 t",
    ownerConfirmed: false,
    submitTime: "2026-03-06 09:05",
    status: "Pending",
    isPartial: false,
  },
  {
    id: "CK2026030528",
    owner: "中信金属",
    relatedInboundId: "RK2026021522",
    cargoName: "铁矿石",
    quantity: "5000 t",
    ownerConfirmed: true,
    submitTime: "2026-03-06 10:30",
    status: "ToOutbound",
    isPartial: true,
    totalBatches: 10,
    completedBatches: 2,
    totalQuantity: "5000 t",
    completedQuantity: "1000 t",
    batches: [
      { id: "BT1", batchNum: "第 1 批", quantity: "500 t", status: "已完成", time: "2026-03-04" },
      { id: "BT2", batchNum: "第 2 批", quantity: "500 t", status: "已完成", time: "2026-03-05" },
    ]
  },
  {
    id: "CK2026030530",
    owner: "海亮集团",
    relatedInboundId: "RK2026022018",
    cargoName: "铜排",
    quantity: "35 t",
    ownerConfirmed: true,
    submitTime: "2026-03-06 11:50",
    status: "Processing",
    isPartial: false,
  },
  {
    id: "CK2026030533",
    owner: "中粮集团",
    relatedInboundId: "RK2026010501",
    cargoName: "玉米",
    quantity: "2000 t",
    ownerConfirmed: true,
    submitTime: "2026-03-06 14:15",
    status: "ToOutbound",
    isPartial: false,
  },
];

export const OutboundManagement: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<OutboundStatus>("ToOutbound");
  const [expandedRows, setExpandedRows] = useState<string[]>([]);
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);

  const tabs = [
    { label: "待审核", key: "Pending" },
    { label: "待出库", key: "ToOutbound" },
    { label: "出库中", key: "Processing" },
    { label: "已完成", key: "Completed" },
    { label: "已拒绝", key: "Rejected" },
  ];

  const toggleRow = (id: string) => {
    setExpandedRows(prev => 
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC] overflow-hidden">
      {/* 1. Standard Header (T-shaped architecture) */}
      <div className="bg-white border-b border-slate-200 shrink-0 flex flex-col">
        <div className="px-8 flex flex-col justify-center min-h-[93px] border-b border-slate-50">
          <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
            <span>仓储管理</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-600">出库管理</span>
          </div>
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-black text-slate-900">出库管理</h1>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
                <Download className="w-4 h-4 text-[#1677FF]" />
                导出报表
              </button>
              <button 
                onClick={() => navigate("/outbound/entry")}
                className="flex items-center gap-2 px-4 py-2 bg-[#1677FF] text-white rounded-lg text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20"
              >
                <Plus className="w-4 h-4" /> 录入出库单
              </button>
            </div>
          </div>
        </div>
        
        {/* Navigation Tabs Bar */}
        <div className="px-8 h-12 flex items-center bg-white shrink-0">
          <div className="flex gap-8 h-full">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as OutboundStatus)}
                className={cn(
                  "relative h-full px-1 text-[14px] font-bold transition-all flex items-center group",
                  activeTab === tab.key ? "text-[#1677FF]" : "text-[#8C8C8C] hover:text-[#595959]"
                )}
              >
                {tab.label}
                {activeTab === tab.key && (
                  <motion.div 
                    layoutId="outboundTabHeader" 
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1677FF] rounded-t-full" 
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden p-6 flex flex-col gap-5">
        {/* 2. Standard Filter Bar Card (Sync with Inbound) */}
        <div className="bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-200 shrink-0">
          <div className="px-6 py-3.5 flex items-center justify-between gap-4">
            <div className="flex flex-1 items-center gap-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="出库单号 / 货权方名称"
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[14px] focus:bg-white focus:border-[#1677FF] outline-none transition-all font-bold"
                />
              </div>
              <button
                onClick={() => setIsFilterExpanded(!isFilterExpanded)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-[14px] font-bold transition-all border",
                  isFilterExpanded ? "bg-blue-50 border-[#1677FF] text-[#1677FF]" : "bg-white border-slate-200 text-slate-600 hover:border-[#1677FF]"
                )}
              >
                <FilterIcon className="w-4 h-4" />
                高级筛选
                <motion.div animate={{ rotate: isFilterExpanded ? 180 : 0 }}>
                  <ChevronDown className="w-3.5 h-3.5" />
                </motion.div>
              </button>
            </div>
            <div className="flex items-center gap-6 text-[13px] font-bold text-slate-400">
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#1677FF]" /> 统计期: 最近7天</span>
              <div className="w-[1px] h-4 bg-slate-200" />
              <button className="text-slate-500 hover:text-[#1677FF] transition-colors">重置筛选</button>
            </div>
          </div>
          <AnimatePresence>
            {isFilterExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="px-6 pb-6 pt-0 border-t border-slate-100 overflow-hidden bg-slate-50/30"
              >
                <div className="grid grid-cols-4 gap-6 pt-4">
                  <div className="space-y-1.5">
                    <label className="text-[12px] text-slate-500 font-black">货物品类</label>
                    <select className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-[13px] font-bold outline-none focus:border-[#1677FF]">
                      <option>全部品类</option>
                      <option>有色金属</option>
                      <option>黑色金属</option>
                      <option>化工原材料</option>
                    </select>
                  </div>
                  <div className="space-y-1.5 col-span-2">
                    <label className="text-[12px] text-slate-500 font-black">出库日期范围</label>
                    <div className="flex items-center gap-2">
                      <input type="date" className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg text-[13px] font-bold focus:border-[#1677FF] outline-none" />
                      <span className="text-slate-300">-</span>
                      <input type="date" className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg text-[13px] font-bold focus:border-[#1677FF] outline-none" />
                    </div>
                  </div>
                  <div className="flex items-end gap-3">
                    <button className="flex-1 px-4 py-2 bg-[#1677FF] text-white rounded-lg text-[14px] font-black hover:bg-[#1677FF]/90">查询</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 3. Standard List Card (flex-1 and min-h-0 for consistency) */}
        <div className="bg-white rounded-xl shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-slate-200 flex-1 flex flex-col min-h-0 overflow-hidden">
          <div className="flex-1 overflow-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 z-10">
                <tr className="bg-slate-50/80 backdrop-blur-md border-b border-slate-100">
                  <th className="w-10 px-4"></th>
                  <th className="px-4 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">出库申请单号</th>
                  <th className="px-4 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">货权方</th>
                  <th className="px-4 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">关联入库单</th>
                  <th className="px-4 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">货物明细</th>
                  <th className="px-4 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">出库量</th>
                  <th className="px-4 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">确认状态</th>
                  <th className="px-4 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">提交时间</th>
                  <th className="px-4 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {mockOutboundData.map((row) => (
                  <React.Fragment key={row.id}>
                    <tr className={cn("hover:bg-blue-50/30 transition-colors group", expandedRows.includes(row.id) && "bg-blue-50/20")}>
                      <td className="px-4 text-center">
                        {row.isPartial && (
                          <button 
                            onClick={() => toggleRow(row.id)}
                            className="p-1 hover:bg-[#E6F4FF] rounded text-[#1677FF] transition-colors"
                          >
                            {expandedRows.includes(row.id) ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          </button>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[13px] font-mono font-black text-[#1677FF]">{row.id}</span>
                          {row.isPartial && (
                            <span className="text-[9px] px-1 py-0.5 bg-orange-50 text-orange-600 border border-orange-100 rounded font-black">分批提货</span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[13px] text-slate-700 font-bold truncate max-w-[120px] block">{row.owner}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="inline-flex items-center gap-1 text-[12px] font-bold text-slate-400 hover:text-[#1677FF] cursor-pointer">
                          <ArrowRightLeft className="w-3.5 h-3.5" /> {row.relatedInboundId.slice(-6)}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[13px] text-slate-900 font-black">{row.cargoName}</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-[14px] font-black text-slate-900">{row.quantity}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        {row.ownerConfirmed ? (
                          <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded text-[10px] font-black">
                            <CheckCircle2 className="w-3.5 h-3.5" /> 已确认
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 text-amber-600 border border-amber-100 rounded text-[10px] font-black">
                            <Clock className="w-3.5 h-3.5" /> 待确认
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 text-[12px] text-slate-400 font-mono font-bold">{row.submitTime.slice(5)}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-3">
                          <button className="px-4 py-1.5 bg-[#1677FF] text-white rounded-lg text-[12px] font-black hover:bg-[#1677FF]/90 transition-all shadow-md shadow-[#1677FF]/10">出库复核</button>
                          <button className="p-1.5 text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                    
                    <AnimatePresence>
                      {expandedRows.includes(row.id) && (
                        <tr>
                          <td colSpan={9} className="px-4 pb-4 pt-0">
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="bg-slate-50/50 border border-slate-100 rounded-xl p-4 ml-12 space-y-4">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-6">
                                    <div className="flex flex-col">
                                      <span className="text-[10px] font-black text-slate-400 uppercase">提货进度</span>
                                      <span className="text-[13px] font-black text-slate-700">已提 {row.completedBatches}/{row.totalBatches} 批, {row.completedQuantity} / {row.totalQuantity}</span>
                                    </div>
                                    <div className="w-32 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                      <div className="h-full bg-[#1677FF]" style={{ width: "40%" }} />
                                    </div>
                                  </div>
                                </div>
                                <table className="w-full text-left bg-white rounded-lg border border-slate-100 overflow-hidden">
                                  <thead>
                                    <tr className="bg-slate-50 border-b border-slate-100">
                                      <th className="px-4 py-2 text-[10px] font-black text-slate-400 uppercase">批次</th>
                                      <th className="px-4 py-2 text-[10px] font-black text-slate-400 uppercase">提货量</th>
                                      <th className="px-4 py-2 text-[10px] font-black text-slate-400 uppercase">状态</th>
                                      <th className="px-4 py-2 text-[10px] font-black text-slate-400 uppercase">作业日期</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-50">
                                    {row.batches?.map((batch) => (
                                      <tr key={batch.id}>
                                        <td className="px-4 py-2 text-[12px] text-slate-700 font-bold">{batch.batchNum}</td>
                                        <td className="px-4 py-2 text-[12px] font-black text-slate-900">{batch.quantity}</td>
                                        <td className="px-4 py-2 text-[12px]">
                                          <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[10px] font-black border border-emerald-100">{batch.status}</span>
                                        </td>
                                        <td className="px-4 py-2 text-[11px] text-slate-400 font-bold">{batch.time}</td>
                                      </tr>
                                    ))}
                                    <tr className="bg-blue-50/30">
                                      <td colSpan={4} className="px-4 py-1.5 text-center">
                                        <button className="text-[12px] text-[#1677FF] font-black flex items-center justify-center gap-1 w-full hover:underline">
                                          <Plus className="w-3.5 h-3.5" /> 继续录入作业批次
                                        </button>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                            </motion.div>
                          </td>
                        </tr>
                      )}
                    </AnimatePresence>
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
          {/* 4. Unified Pagination Bar */}
          <div className="px-8 py-3.5 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between shrink-0">
            <span className="text-[12px] font-bold text-slate-400">共 {mockOutboundData.length} 条出库申请记录</span>
            <div className="flex items-center gap-1.5">
              <button disabled className="p-1.5 rounded border border-slate-200 bg-white text-slate-300 cursor-not-allowed">上一页</button>
              <button className="w-7 h-7 bg-[#1677FF] text-white rounded text-[11px] font-black flex items-center justify-center shadow-lg shadow-[#1677FF]/20">1</button>
              <button className="p-1.5 rounded border border-slate-200 bg-white text-slate-500 hover:border-[#1677FF] hover:text-[#1677FF] transition-all font-bold text-[12px] px-3">下一页</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
