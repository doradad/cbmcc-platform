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
  AlertCircle,
  FileText,
  Boxes,
  ClipboardCheck,
  Package,
  ArrowLeftRight,
  Info,
  Check,
  Ban,
  Download,
  Plus,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";

// --- Types & Mock Data ---

type InboundStatus = "Pending" | "Approved" | "Processing" | "Completed" | "Rejected";

interface InboundApplication {
  id: string;
  owner: string;
  cargoName: string;
  grade: string;
  quantity: string;
  inboundDate: string;
  submitTime: string;
  status: InboundStatus;
  specialRequirements?: string;
}

const mockApplications: InboundApplication[] = [
  {
    id: "RK2026030412",
    owner: "中建材国际贸易",
    cargoName: "A级电解铝锭",
    grade: "99.7%",
    quantity: "500 吨",
    inboundDate: "2026-03-10",
    submitTime: "2026-03-04 14:20",
    status: "Pending",
    specialRequirements: "需底层垫木，高度不超过3层",
  },
  {
    id: "RK2026030415",
    owner: "远大石化有限公司",
    cargoName: "聚丙烯颗粒 T30S",
    grade: "优等品",
    quantity: "120 吨",
    inboundDate: "2026-03-08",
    submitTime: "2026-03-04 16:45",
    status: "Pending",
    specialRequirements: "防潮，严禁烟火",
  },
  {
    id: "RK2026030418",
    owner: "金发科技",
    cargoName: "再生塑料粒子",
    grade: "一类",
    quantity: "2000 袋",
    inboundDate: "2026-03-12",
    submitTime: "2026-03-05 09:10",
    status: "Pending",
  },
  {
    id: "RK2026030420",
    owner: "宝武钢铁集团",
    cargoName: "热轧卷板",
    grade: "Q235B",
    quantity: "800 吨",
    inboundDate: "2026-03-15",
    submitTime: "2026-03-05 10:30",
    status: "Pending",
  },
  {
    id: "RK2026030422",
    owner: "万华化学",
    cargoName: "MDI 异氰酸酯",
    grade: "聚合级",
    quantity: "45 吨",
    inboundDate: "2026-03-07",
    submitTime: "2026-03-05 11:15",
    status: "Pending",
    specialRequirements: "恒温存储，严防泄漏",
  },
  {
    id: "RK2026030425",
    owner: "中远海运物流",
    cargoName: "进口铜精矿",
    grade: "Cu 25%",
    quantity: "1500 吨",
    inboundDate: "2026-03-20",
    submitTime: "2026-03-05 13:40",
    status: "Pending",
  },
  {
    id: "RK2026030428",
    owner: "山东魏桥铝电",
    cargoName: "铝线杆",
    grade: "电工圆铝杆",
    quantity: "300 吨",
    inboundDate: "2026-03-09",
    submitTime: "2026-03-05 15:20",
    status: "Pending",
  },
  {
    id: "RK2026030430",
    owner: "江西铜业",
    cargoName: "阴极铜",
    grade: "标准级",
    quantity: "600 吨",
    inboundDate: "2026-03-11",
    submitTime: "2026-03-05 16:05",
    status: "Pending",
  },
  {
    id: "RK2026030433",
    owner: "中粮集团",
    cargoName: "散装大豆",
    grade: "一级",
    quantity: "3000 吨",
    inboundDate: "2026-03-25",
    submitTime: "2026-03-06 08:50",
    status: "Pending",
    specialRequirements: "干燥通风，定期熏蒸",
  },
  {
    id: "RK2026030435",
    owner: "海亮集团",
    cargoName: "精密铜管",
    grade: "无缝管",
    quantity: "80 吨",
    inboundDate: "2026-03-14",
    submitTime: "2026-03-06 10:10",
    status: "Pending",
  },
];

// --- Sub-components ---

const Drawer: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  data: InboundApplication | null;
}> = ({ isOpen, onClose, data }) => {
  if (!data) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 backdrop-blur-[2px] z-[100]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-[480px] bg-white shadow-2xl z-[101] flex flex-col"
          >
            <div className="px-6 py-4 border-b border-[#F0F0F0] flex items-center justify-between bg-[#FAFAFA]">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-[#E6F4FF] rounded-md text-[#1677FF]">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <h3 className="text-[16px] font-bold text-[#262626]">审核入库申请 #{data.id}</h3>
              </div>
              <button onClick={onClose} className="p-1.5 hover:bg-[#F0F0F0] rounded-full transition-colors">
                <X className="w-5 h-5 text-[#8C8C8C]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              <div className="space-y-4">
                <h4 className="text-[14px] font-bold text-[#262626] flex items-center gap-2 border-l-3 border-[#1677FF] pl-2">
                  申请基础信息
                </h4>
                <div className="grid grid-cols-2 gap-y-4 bg-[#F9FAFB] p-4 rounded-xl border border-[#F0F0F0]">
                  <div className="space-y-1">
                    <p className="text-[12px] text-[#8C8C8C]">货权方</p>
                    <p className="text-[14px] text-[#262626] font-medium">{data.owner}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[12px] text-[#8C8C8C]">申请数量</p>
                    <p className="text-[14px] text-[#262626] font-medium">{data.quantity}</p>
                  </div>
                  <div className="space-y-1 col-span-2">
                    <p className="text-[12px] text-[#8C8C8C]">货物名称/品级</p>
                    <p className="text-[14px] text-[#262626] font-medium">{data.cargoName} / {data.grade}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[12px] text-[#8C8C8C]">拟入库日期</p>
                    <p className="text-[14px] text-[#262626] font-medium">{data.inboundDate}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[12px] text-[#8C8C8C]">提交时间</p>
                    <p className="text-[14px] text-[#262626] font-medium font-mono">{data.submitTime}</p>
                  </div>
                  {data.specialRequirements && (
                    <div className="space-y-1 col-span-2 mt-2 pt-2 border-t border-[#F0F0F0]">
                      <p className="text-[12px] text-[#FF4D4F] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        特殊要求说明
                      </p>
                      <p className="text-[13px] text-[#595959] bg-[#FFF1F0] px-2 py-1.5 rounded-md border border-[#FFCCC7]">
                        {data.specialRequirements}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-6 pt-6 border-t border-[#F0F0F0]">
                <div className="space-y-4">
                  <h4 className="text-[14px] font-bold text-[#262626] flex items-center gap-2">
                    <Boxes className="w-4 h-4 text-[#1677FF]" />
                    审核配置
                  </h4>
                  <div className="space-y-2">
                    <label className="text-[13px] font-medium text-[#595959] flex items-center gap-1">
                      确认库位 <span className="text-[#FF4D4F]">*</span>
                    </label>
                    <div className="relative">
                      <select className="w-full pl-3 pr-10 py-2.5 bg-white border border-[#D9D9D9] rounded-lg text-[14px] focus:outline-none focus:border-[#1677FF] appearance-none cursor-pointer shadow-sm transition-all focus:ring-2 focus:ring-[#1677FF]/10">
                        <option value="">请选择建议存放库位</option>
                        <option value="A-101">1号库 A-101 (剩余容积 80%)</option>
                        <option value="A-102">1号库 A-102 (剩余容积 45%)</option>
                        <option value="B-205">2号库 B-205 (剩余容积 90%)</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C8C8C] pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[13px] font-medium text-[#595959]">存储要求确认</label>
                    <div className="grid grid-cols-2 gap-3">
                      {["防潮处理", "底层垫木", "严禁烟火", "监控覆盖", "通风要求", "分类码放"].map((item) => (
                        <label key={item} className="flex items-center gap-2 p-2.5 border border-[#F0F0F0] rounded-lg hover:bg-[#F5F5F5] transition-colors cursor-pointer group">
                          <input type="checkbox" className="w-4 h-4 text-[#1677FF] rounded border-[#D9D9D9] focus:ring-[#1677FF]" />
                          <span className="text-[13px] text-[#595959] group-hover:text-[#262626]">{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[13px] font-medium text-[#595959]">审核意见</label>
                    <textarea
                      rows={4}
                      placeholder="请输入审核处理意见（如驳回请说明具体原因）"
                      className="w-full px-3 py-2 border border-[#D9D9D9] rounded-lg text-[14px] focus:outline-none focus:border-[#1677FF] resize-none transition-all focus:ring-2 focus:ring-[#1677FF]/10"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#F0F0F0] flex gap-3 bg-[#FAFAFA]">
              <button 
                onClick={onClose}
                className="flex-1 px-4 py-2.5 bg-[#52C41A] text-white rounded-lg text-[14px] font-bold hover:bg-[#389E0D] transition-all flex items-center justify-center gap-2 shadow-[0_2px_8px_rgba(82,196,26,0.2)] active:scale-95"
              >
                <Check className="w-4 h-4" />
                审核通过
              </button>
              <button 
                onClick={onClose}
                className="px-6 py-2.5 border border-[#FF4D4F] text-[#FF4D4F] rounded-lg text-[14px] font-bold hover:bg-[#FFF1F0] transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Ban className="w-4 h-4" />
                驳回
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export const InboundManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<InboundStatus>("Pending");
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState<InboundApplication | null>(null);

  const tabs = [
    { label: "待审核", count: mockApplications.length, key: "Pending" },
    { label: "审核通过", count: 12, key: "Approved" },
    { label: "入库中", key: "Processing" },
    { label: "已完成", key: "Completed" },
    { label: "已拒绝", key: "Rejected" },
  ];

  const handleReview = (app: InboundApplication) => {
    setSelectedApp(app);
    setIsDrawerOpen(true);
  };

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC] overflow-hidden">
      {/* 1. Standard Header (T-shaped architecture) */}
      <div className="bg-white border-b border-slate-200 shrink-0 flex flex-col">
        <div className="px-8 flex flex-col justify-center min-h-[93px] border-b border-slate-50">
          <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
            <span>仓储管理</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-600">入库管理</span>
          </div>
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-black text-slate-900">入库管理</h1>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
                <Download className="w-4 h-4 text-[#1677FF]" />
                导出报表
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#1677FF] text-white rounded-lg text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20">
                <Plus className="w-4 h-4" />
                新建申请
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
                onClick={() => setActiveTab(tab.key as InboundStatus)}
                className={cn(
                  "relative h-full px-1 text-[14px] font-bold transition-all flex items-center group",
                  activeTab === tab.key ? "text-[#1677FF]" : "text-[#8C8C8C] hover:text-[#595959]"
                )}
              >
                {tab.label}
                {tab.count !== undefined && (
                  <span className={cn(
                    "ml-2 px-1.5 py-0.5 rounded-full text-[11px] font-medium transition-colors",
                    activeTab === tab.key ? "bg-[#1677FF] text-white" : "bg-[#F5F5F5] text-[#8C8C8C] group-hover:bg-[#F0F0F0]"
                  )}>
                    {tab.count}
                  </span>
                )}
                {activeTab === tab.key && (
                  <motion.div 
                    layoutId="inboundTabHeader" 
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1677FF] rounded-t-full" 
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden p-6 flex flex-col gap-5">
        {/* 2. Standard Filter Bar Card */}
        <div className="bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-200 shrink-0">
          <div className="px-6 py-3.5 flex items-center justify-between gap-4">
            <div className="flex flex-1 items-center gap-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="申请单号 / 货权方名称"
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
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#1677FF]" /> 统计期: 最近30天</span>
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
                    <label className="text-[12px] text-slate-500 font-black">申请日期范围</label>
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
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">申请单号</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">货权方</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">货物明细</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">申请数量</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">拟入库日期</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">提交时间</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {mockApplications.map((app) => (
                  <tr key={app.id} className="hover:bg-blue-50/30 transition-colors group">
                    <td className="px-6 py-3">
                      <span className="text-[13px] font-mono font-black text-[#1677FF] hover:underline cursor-pointer">{app.id}</span>
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-[10px] text-[#1677FF] font-black border border-blue-100 shrink-0">
                          {app.owner.charAt(0)}
                        </div>
                        <span className="text-[13px] text-slate-700 font-bold truncate max-w-[140px]">{app.owner}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex flex-col">
                        <span className="text-[13px] text-slate-900 font-black">{app.cargoName}</span>
                        <span className="text-[11px] text-slate-400 font-bold">{app.grade}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 text-right">
                      <span className="text-[14px] font-black text-slate-900">{app.quantity}</span>
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-1.5 text-[12px] font-bold text-slate-500">
                        <Calendar className="w-3.5 h-3.5 text-slate-300" />
                        {app.inboundDate}
                      </div>
                    </td>
                    <td className="px-6 py-3 text-[12px] text-slate-400 font-mono font-bold">
                      {app.submitTime}
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center justify-center gap-3">
                        <button
                          onClick={() => handleReview(app)}
                          className="px-4 py-1.5 bg-[#1677FF] text-white rounded-lg text-[12px] font-black hover:bg-[#1677FF]/90 transition-all shadow-md shadow-[#1677FF]/10"
                        >
                          审核
                        </button>
                        <button className="p-1.5 text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* 4. Unified Pagination Bar */}
          <div className="px-8 py-3.5 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between shrink-0">
            <span className="text-[12px] font-bold text-slate-400">共 {mockApplications.length} 条入库申请记录</span>
            <div className="flex items-center gap-1.5">
              <button disabled className="p-1.5 rounded border border-slate-200 bg-white text-slate-300 cursor-not-allowed">上一页</button>
              <button className="w-7 h-7 bg-[#1677FF] text-white rounded text-[11px] font-black flex items-center justify-center shadow-lg shadow-[#1677FF]/20">1</button>
              <button className="p-1.5 rounded border border-slate-200 bg-white text-slate-500 hover:border-[#1677FF] hover:text-[#1677FF] transition-all font-bold text-[12px] px-3">下一页</button>
            </div>
          </div>
        </div>
      </div>

      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        data={selectedApp}
      />
    </div>
  );
};

export default InboundManagement;
