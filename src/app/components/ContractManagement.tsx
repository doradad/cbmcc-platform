import React, { useState } from "react";
import {
  Search,
  Plus,
  Download,
  Clock,
  AlertTriangle,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Filter,
  RotateCcw,
  FileText
} from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";
import { useNavigate } from "react-router";

// --- Types & Mock Data ---

type ContractStatus = 
  | "Draft" 
  | "Pending" 
  | "Active" 
  | "Expiring" 
  | "Expired" 
  | "Terminated";

interface Contract {
  id: string;
  tenantName: string;
  warehouseId: string;
  startDate: string;
  endDate: string;
  rentStandard: string;
  status: ContractStatus;
}

const mockContracts: Contract[] = [
  {
    id: "HT-20260305-001",
    tenantName: "中铝物资有限公司",
    warehouseId: "A-102, A-103",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    rentStandard: "¥12.5/吨/天",
    status: "Active",
  },
  {
    id: "HT-20260305-002",
    tenantName: "远东国际贸易集团",
    warehouseId: "B-205",
    startDate: "2026-03-01",
    endDate: "2026-08-31",
    rentStandard: "¥15.0/吨/天",
    status: "Pending",
  },
  {
    id: "HT-20260305-003",
    tenantName: "上海捷安物流",
    warehouseId: "C-110",
    startDate: "2025-04-01",
    endDate: "2026-03-25",
    rentStandard: "¥10.0/吨/天",
    status: "Expiring",
  },
  {
    id: "HT-20260305-004",
    tenantName: "大连港储运中心",
    warehouseId: "D-401",
    startDate: "2024-01-01",
    endDate: "2025-12-31",
    rentStandard: "¥11.8/吨/天",
    status: "Expired",
  },
  {
    id: "HT-20260305-005",
    tenantName: "浙江特钢进出口",
    warehouseId: "A-302",
    startDate: "2026-03-05",
    endDate: "2027-03-04",
    rentStandard: "¥14.2/吨/天",
    status: "Draft",
  },
  {
    id: "HT-20260305-006",
    tenantName: "海能达实业有限公司",
    warehouseId: "B-108",
    startDate: "2025-06-01",
    endDate: "2026-02-28",
    rentStandard: "¥13.5/吨/天",
    status: "Terminated",
  },
  {
    id: "HT-20260305-007",
    tenantName: "苏宁仓储部",
    warehouseId: "C-201",
    startDate: "2026-02-15",
    endDate: "2027-02-14",
    rentStandard: "¥12.0/吨/天",
    status: "Active",
  },
];

const statusConfig: Record<ContractStatus, { label: string; color: string; icon?: React.ElementType }> = {
  Draft: { label: "草稿", color: "bg-[#F5F5F5] text-[#8C8C8C]" },
  Pending: { label: "待审核", color: "bg-[#FFF7E6] text-[#FA8C16]", icon: Clock },
  Active: { label: "已生效", color: "bg-[#F6FFED] text-[#52C41A]" },
  Expiring: { label: "即将到期", color: "bg-[#FFF1F0] text-[#FF4D4F]", icon: AlertTriangle },
  Expired: { label: "已到期", color: "bg-[#F5F5F5] text-[#8C8C8C]" },
  Terminated: { label: "已终止", color: "bg-[#FFF1F0] text-[#FF4D4F] opacity-70" },
};

// --- Components ---

const StatusBadge: React.FC<{ status: ContractStatus }> = ({ status }) => {
  const config = statusConfig[status];
  const Icon = config.icon;
  return (
    <div className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium", config.color)}>
      {Icon && <Icon className="w-3.5 h-3.5 mr-1" />}
      {config.label}
    </div>
  );
};

export const ContractManagement: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      {/* Header & Breadcrumb Area */}
      <div className="px-8 py-4 bg-white border-b border-slate-200 shrink-0 min-h-[93px] flex flex-col justify-center">
        <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1 h-[18px]">
          <span className="text-slate-400">仓储管理</span>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="text-slate-600">库位合同管理</span>
        </div>
        <div className="flex items-center justify-between h-[38px]">
          <h1 className="text-xl font-black text-slate-900">库位合同管理</h1>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
              <Download className="w-4 h-4" />
              导出报表
            </button>
            <button 
              onClick={() => navigate("/contract/create")}
              className="flex items-center gap-2 px-4 py-2 bg-[#1677FF] text-white rounded-lg text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20"
            >
              <Plus className="w-4 h-4" />
              新增合同
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
        {/* Filter Toolbar */}
        <div className="bg-white rounded-[12px] p-4 lg:px-6 lg:py-4 shadow-sm border border-slate-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 items-end">
            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-500">承租方名称 / 合同编号</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="请输入关键词查询"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[14px] focus:outline-none focus:border-[#1677FF] focus:ring-4 focus:ring-[#1677FF]/5 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-500">合同状态</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[14px] focus:outline-none focus:border-[#1677FF] transition-all cursor-pointer font-bold text-slate-600"
              >
                <option value="all">全部状态</option>
                <option value="Draft">草稿</option>
                <option value="Pending">待审核</option>
                <option value="Active">已生效</option>
                <option value="Expiring">即将到期</option>
                <option value="Expired">已到期</option>
                <option value="Terminated">已终止</option>
              </select>
            </div>

            <div className="space-y-1.5 lg:col-span-2">
              <label className="text-[13px] font-bold text-slate-500">租期范围</label>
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

        {/* Contract Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockContracts.map((contract, idx) => (
            <motion.div
              key={contract.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-[#1677FF]/30 transition-all group flex flex-col overflow-hidden"
            >
              {/* Card Header */}
              <div className="p-5 border-b border-slate-50 flex items-start justify-between bg-slate-50/30">
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] font-mono font-black text-[#1677FF] uppercase tracking-wider">{contract.id}</span>
                  <h3 className="text-[15px] font-black text-slate-900 line-clamp-1 group-hover:text-[#1677FF] transition-colors">{contract.tenantName}</h3>
                </div>
                <StatusBadge status={contract.status} />
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-slate-400 font-bold">租赁库位</span>
                    <span className="text-slate-700 font-black">{contract.warehouseId}</span>
                  </div>
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-slate-400 font-bold">租金标准</span>
                    <span className="text-slate-900 font-black">{contract.rentStandard}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-50">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span className="text-[11px] font-black uppercase tracking-widest">租赁周期</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-bold text-slate-600">{contract.startDate}</span>
                      <span className="text-slate-300">→</span>
                      <span className="text-[12px] font-bold text-slate-600">{contract.endDate}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-5 py-4 bg-white border-t border-slate-50 flex items-center justify-between">
                <div className="flex gap-2">
                  <button className="text-[12px] text-[#1677FF] font-black hover:underline">查看详情</button>
                  <div className="w-[1px] h-3 bg-slate-200 self-center" />
                  <button className="text-[12px] text-slate-400 font-bold hover:text-slate-600">下载合同</button>
                </div>
                <button className="p-1.5 text-slate-300 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination placeholder */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
           <span className="text-[13px] font-bold text-slate-400">共 {mockContracts.length} 条记录</span>
           <div className="flex items-center gap-1">
             <button disabled className="p-1.5 rounded border border-slate-200 bg-slate-50 text-slate-300 cursor-not-allowed"><ChevronLeft className="w-4 h-4" /></button>
             <button className="w-8 h-8 rounded border bg-[#1677FF] border-[#1677FF] text-white text-[13px] font-black">1</button>
             <button className="p-1.5 rounded border border-slate-200 bg-white text-slate-500 hover:border-[#1677FF] hover:text-[#1677FF] transition-all"><ChevronRight className="w-4 h-4" /></button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ContractManagement;
