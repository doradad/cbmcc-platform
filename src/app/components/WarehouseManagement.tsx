import React from "react";
import { Search, Filter, Plus, ChevronRight, FileDown, MoreHorizontal } from "lucide-react";
import { motion } from "motion/react";

export const WarehouseManagement: React.FC<{ title: string }> = ({ title }) => {
  return (
    <div className="space-y-6">
      <motion.div
        key="warehouse-header-motion"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-[#262626]">{title}</h1>
          <div className="flex items-center gap-2 text-[14px] text-[#8C8C8C]">
            <span>仓储管理</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1677FF] font-medium">{title}</span>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-[#D9D9D9] text-[#595959] rounded-lg text-[14px] font-medium hover:border-[#1677FF] hover:text-[#1677FF] transition-all flex items-center gap-2">
            <FileDown className="w-4 h-4" />
            导出报表
          </button>
          <button className="px-4 py-2 bg-[#1677FF] text-white rounded-lg text-[14px] font-medium hover:bg-[#4096FF] transition-all flex items-center gap-2 shadow-[0_2px_8px_rgba(22,119,255,0.2)]">
            <Plus className="w-4 h-4" />
            新增记录
          </button>
        </div>
      </motion.div>

      {/* Filter & Search Bar */}
      <motion.div
        key="warehouse-filter-motion"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.06)] flex items-center justify-between gap-4"
      >
        <div className="flex flex-1 items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BFBFBF]" />
            <input
              type="text"
              placeholder="搜索单据号、物资名称或经办人..."
              className="w-full pl-10 pr-4 py-2 bg-[#F5F5F5] border-transparent focus:bg-white focus:border-[#1677FF] focus:ring-1 focus:ring-[#1677FF] rounded-lg text-[14px] outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[14px] text-[#595959] font-medium whitespace-nowrap">筛选:</span>
            <select className="px-3 py-2 bg-[#F5F5F5] border-transparent focus:bg-white focus:border-[#1677FF] rounded-lg text-[14px] outline-none cursor-pointer">
              <option>全部仓库</option>
              <option>1号库 - 原材料库</option>
              <option>2号库 - 半成品库</option>
            </select>
            <select className="px-3 py-2 bg-[#F5F5F5] border-transparent focus:bg-white focus:border-[#1677FF] rounded-lg text-[14px] outline-none cursor-pointer">
              <option>全部状态</option>
              <option>待处理</option>
              <option>进行中</option>
              <option>已完成</option>
            </select>
          </div>
        </div>
        <button className="p-2 text-[#595959] hover:bg-[#F5F5F5] rounded-lg transition-colors">
          <Filter className="w-5 h-5" />
        </button>
      </motion.div>

      {/* Table Placeholder */}
      <motion.div
        key="warehouse-table-motion"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#FAFAFA] border-b border-[#F0F0F0]">
                <th className="px-6 py-4 text-[13px] font-bold text-[#262626]">单据编号</th>
                <th className="px-6 py-4 text-[13px] font-bold text-[#262626]">所属仓库</th>
                <th className="px-6 py-4 text-[13px] font-bold text-[#262626]">操作日期</th>
                <th className="px-6 py-4 text-[13px] font-bold text-[#262626]">关联合同</th>
                <th className="px-6 py-4 text-[13px] font-bold text-[#262626]">状态</th>
                <th className="px-6 py-4 text-[13px] font-bold text-[#262626]">操作人</th>
                <th className="px-6 py-4 text-[13px] font-bold text-[#262626] text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F0F0]">
              {[...Array(6)].map((_, i) => (
                <tr key={`warehouse-row-${i}`} className="hover:bg-[#FAFAFA] transition-colors group">
                  <td className="px-6 py-4">
                    <span className="text-[14px] font-medium text-[#1677FF] hover:underline cursor-pointer">
                      RK-20240305-{100 + i}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[14px] text-[#595959]">1号原材料库</td>
                  <td className="px-6 py-4 text-[14px] text-[#595959]">2024-03-05 14:22</td>
                  <td className="px-6 py-4 text-[14px] text-[#595959]">CT-W2024-0012</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded text-[12px] bg-[#F6FFED] text-[#52C41A]">
                      已完成
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[14px] text-[#595959]">张主管</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1 text-[#8C8C8C] hover:text-[#1677FF] transition-colors">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-[#F0F0F0] flex items-center justify-between">
          <p className="text-[13px] text-[#8C8C8C]">共 124 条记录</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-white border border-[#D9D9D9] text-[13px] rounded-md hover:border-[#1677FF] hover:text-[#1677FF] disabled:opacity-50 disabled:hover:border-[#D9D9D9] disabled:hover:text-[#8C8C8C]">
              上一页
            </button>
            <button className="px-3 py-1 bg-[#1677FF] text-white text-[13px] rounded-md">
              1
            </button>
            <button className="px-3 py-1 bg-white border border-[#D9D9D9] text-[13px] rounded-md hover:border-[#1677FF] hover:text-[#1677FF]">
              2
            </button>
            <button className="px-3 py-1 bg-white border border-[#D9D9D9] text-[13px] rounded-md hover:border-[#1677FF] hover:text-[#1677FF]">
              下一页
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
