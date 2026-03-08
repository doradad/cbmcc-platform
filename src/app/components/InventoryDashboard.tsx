import React, { useState } from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  Package,
  ArrowRightLeft,
  AlertTriangle,
  Search,
  ChevronDown,
  Filter,
  Calendar,
  ChevronRight,
  PieChart as PieChartIcon,
  BarChart3,
  ClipboardList,
  Plus,
  X,
  CheckCircle2,
  AlertCircle,
  MoreHorizontal,
  ChevronUp,
  LayoutGrid,
  History,
  User,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";

// --- Mock Data ---

const kpiData = [
  { label: "在库总量", value: "12,450.8", unit: "吨", trend: "+5.2%", isUp: true, icon: Package, color: "text-[#1677FF]" },
  { label: "本月入库", value: "3,240.5", unit: "吨", trend: "+12.4%", isUp: true, icon: ArrowUpRight, color: "text-[#52C41A]" },
  { label: "本月出库", value: "2,850.2", unit: "吨", trend: "-8.4%", isUp: false, icon: ArrowDownRight, color: "text-[#FF4D4F]" },
  { label: "累计损耗", value: "12.4", unit: "吨", subValue: "预期 10.5", trend: "+1.9", isUp: true, icon: AlertTriangle, color: "text-[#FAAD14]" },
];

const pieData = [
  { name: "有色金属", value: 4500, color: "#1677FF" },
  { name: "黑色金属", value: 3200, color: "#36CFC9" },
  { name: "化工原料", value: 2800, color: "#52C41A" },
  { name: "其他备件", value: 1950, color: "#FAAD14" },
];

const trendData = [
  { day: "02-26", inbound: 120, outbound: 80 },
  { day: "02-27", inbound: 210, outbound: 150 },
  { day: "02-28", inbound: 180, outbound: 190 },
  { day: "03-01", inbound: 320, outbound: 120 },
  { day: "03-02", inbound: 150, outbound: 260 },
  { day: "03-03", inbound: 280, outbound: 180 },
  { day: "03-04", inbound: 190, outbound: 220 },
];

const inventoryDetails = [
  {
    owner: "中建材国际贸易有限公司",
    count: 3,
    total: "4,520.00",
    products: [
      { name: "A级电解铝锭", grade: "99.7%", spec: "25kg/锭", location: "A-01-10", quantity: "1,200.00", inboundDate: "2026-02-10", expiryDate: "2026-12-31", status: "正常" },
      { name: "高纯度硅粉", grade: "一级", spec: "1t/袋", location: "B-04-05", quantity: "2,320.00", inboundDate: "2026-02-15", expiryDate: "2027-02-15", status: "质检中" },
      { name: "精炼铜线", grade: "特级", spec: "500kg/轴", location: "A-02-12", quantity: "1,000.00", inboundDate: "2026-03-01", expiryDate: "2026-09-01", status: "正常" },
    ]
  },
  {
    owner: "远大石化有限公司",
    count: 2,
    total: "3,120.50",
    products: [
      { name: "聚丙烯颗粒 T30S", grade: "优等品", spec: "25kg/袋", location: "C-01-20", quantity: "2,120.50", inboundDate: "2026-02-20", expiryDate: "2026-08-20", status: "正常" },
      { name: "低密度聚乙烯", grade: "合格", spec: "25kg/袋", location: "C-02-05", quantity: "1,000.00", inboundDate: "2026-02-25", expiryDate: "2026-10-25", status: "预警" },
    ]
  }
];

const checkRecords = [
  { date: "2026-03-01", checker: "张主管", scope: "A区全品类", result: "正常", discrepancy: "0.00", status: "已完成" },
  { date: "2026-02-15", checker: "李明", scope: "B区化工原料", result: "异常", discrepancy: "-2.45", status: "已复核" },
  { date: "2026-02-01", checker: "王五", scope: "全库随机抽检", result: "正常", discrepancy: "+0.12", status: "已完成" },
];

// --- Sub-components ---

const KpiCard = ({ item }: { item: typeof kpiData[0] }) => (
  <div className="bg-white p-6 rounded-2xl border border-[#F0F0F0] shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={cn("p-2 rounded-xl bg-opacity-10", item.color.replace("text-", "bg-"))}>
        <item.icon className={cn("w-5 h-5", item.color)} />
      </div>
      <div className={cn("flex items-center gap-1 text-[12px] font-bold", item.isUp ? "text-[#52C41A]" : "text-[#FF4D4F]")}>
        {item.isUp ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
        {item.trend}
      </div>
    </div>
    <div className="space-y-1">
      <p className="text-[14px] text-[#8C8C8C]">{item.label}</p>
      <div className="flex items-baseline gap-2">
        <h2 className="text-[28px] font-bold text-[#262626] font-mono">{item.value}</h2>
        <span className="text-[14px] text-[#595959]">{item.unit}</span>
      </div>
      {item.subValue && (
        <p className="text-[12px] text-[#BFBFBF]">比较: {item.subValue} {item.unit}</p>
      )}
    </div>
  </div>
);

const StockCheckModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose} className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
      />
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl z-10 overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="px-6 py-4 border-b border-[#F0F0F0] flex justify-between items-center bg-[#FAFAFA]">
          <h3 className="text-[18px] font-bold text-[#262626] flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-[#1677FF]" /> 发起库存盘点
          </h3>
          <button onClick={onClose} className="p-1.5 hover:bg-[#F0F0F0] rounded-full transition-colors"><X className="w-5 h-5 text-[#8C8C8C]" /></button>
        </div>
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-3 gap-6">
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-[#595959]">盘点范围</label>
              <select className="w-full px-3 py-2 bg-[#F5F5F5] border border-transparent rounded-lg text-[14px] outline-none focus:bg-white focus:border-[#1677FF]">
                <option>按库区 (A区)</option>
                <option>按品类 (金属)</option>
                <option>全库盘点</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-[#595959]">盘点人员</label>
              <input type="text" placeholder="默认当前用户" className="w-full px-3 py-2 bg-[#F5F5F5] border border-transparent rounded-lg text-[14px] outline-none focus:bg-white focus:border-[#1677FF]" />
            </div>
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-[#595959]">盘点基准日</label>
              <input type="date" defaultValue="2026-03-05" className="w-full px-3 py-2 bg-[#F5F5F5] border border-transparent rounded-lg text-[14px] outline-none focus:bg-white focus:border-[#1677FF]" />
            </div>
          </div>

          <div className="border border-[#F0F0F0] rounded-xl overflow-hidden">
            <table className="w-full text-left text-[13px]">
              <thead className="bg-[#FAFAFA] border-b border-[#F0F0F0]">
                <tr>
                  <th className="px-4 py-3 font-bold text-[#595959]">货物名称</th>
                  <th className="px-4 py-3 font-bold text-[#595959]">库位</th>
                  <th className="px-4 py-3 font-bold text-[#595959] text-right">系统数量(t)</th>
                  <th className="px-4 py-3 font-bold text-[#595959] text-center w-32">实盘数量(t)</th>
                  <th className="px-4 py-3 font-bold text-[#595959] text-right">差异</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5F5F5]">
                {[
                  { name: "A级电解铝锭", loc: "A-01-10", sys: "1200.00" },
                  { name: "精炼铜线", loc: "A-02-12", sys: "1000.00" },
                  { name: "再生铝块", loc: "A-05-20", sys: "450.50" },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#F0F7FF]/30">
                    <td className="px-4 py-3 text-[#262626] font-medium">{row.name}</td>
                    <td className="px-4 py-3 text-[#595959] font-mono">{row.loc}</td>
                    <td className="px-4 py-3 text-right font-mono">{row.sys}</td>
                    <td className="px-4 py-3">
                      <input type="number" className="w-full px-2 py-1 border border-[#D9D9D9] rounded text-right outline-none focus:border-[#1677FF]" placeholder="0.00" />
                    </td>
                    <td className="px-4 py-3 text-right text-[#FF4D4F] font-bold font-mono">待录入</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-[#F0F0F0] flex justify-end gap-3 bg-[#FAFAFA]">
          <button onClick={onClose} className="px-6 py-2 border border-[#D9D9D9] text-[#595959] rounded-xl hover:bg-white transition-colors">取消</button>
          <button className="px-8 py-2 bg-[#1677FF] text-white rounded-xl font-bold hover:bg-[#4096FF] shadow-lg shadow-[#1677FF]/20">提交盘点结果</button>
        </div>
      </motion.div>
    </div>
  );
};

export const InventoryDashboard: React.FC = () => {
  const [expandedOwners, setExpandedOwners] = useState<string[]>(inventoryDetails.map(d => d.owner));
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleOwner = (owner: string) => {
    setExpandedOwners(prev => prev.includes(owner) ? prev.filter(o => o !== owner) : [...prev, owner]);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="space-y-1">
        <h3 className="text-xl font-bold text-[#262626]">库存可视化看板</h3>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((item, idx) => <KpiCard key={idx} item={item} />)}
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-[#F0F0F0] flex flex-wrap items-center gap-4 shadow-sm">
        <div className="flex-1 min-w-[200px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BFBFBF]" />
          <input type="text" placeholder="产品名称 / 规格" className="w-full pl-10 pr-4 py-2 bg-[#F5F5F5] border border-transparent rounded-lg text-[14px] outline-none focus:bg-white focus:border-[#1677FF] transition-all" />
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-2 border border-[#D9D9D9] rounded-lg text-[13px] text-[#595959] hover:border-[#1677FF] hover:text-[#1677FF] transition-all">
            <Filter className="w-4 h-4" /> 货权方
          </button>
          <button className="flex items-center gap-2 px-3 py-2 border border-[#D9D9D9] rounded-lg text-[13px] text-[#595959] hover:border-[#1677FF] hover:text-[#1677FF] transition-all">
            <LayoutGrid className="w-4 h-4" /> 库位区
          </button>
          <button className="flex items-center gap-2 px-3 py-2 border border-[#D9D9D9] rounded-lg text-[13px] text-[#595959] hover:border-[#1677FF] hover:text-[#1677FF] transition-all">
            <Calendar className="w-4 h-4" /> 最近30天
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
        {/* Left: Inventory Details (60%) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white rounded-2xl border border-[#F0F0F0] shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-[#F0F0F0] flex items-center justify-between">
              <h3 className="text-[16px] font-bold text-[#262626] flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-[#1677FF]" /> 库存明细列表
              </h3>
              <button className="text-[13px] text-[#1677FF] hover:underline">导出报表</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#FAFAFA] border-b border-[#F0F0F0]">
                    <th className="px-6 py-3 text-[13px] font-bold text-[#595959]">货物名称 / 品级</th>
                    <th className="px-4 py-3 text-[13px] font-bold text-[#595959]">库位</th>
                    <th className="px-4 py-3 text-[13px] font-bold text-[#595959] text-right">数量(t)</th>
                    <th className="px-4 py-3 text-[13px] font-bold text-[#595959]">入库日期</th>
                    <th className="px-4 py-3 text-[13px] font-bold text-[#595959]">状态</th>
                    <th className="w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5F5F5]">
                  {inventoryDetails.map((group, idx) => (
                    <React.Fragment key={idx}>
                      <tr 
                        onClick={() => toggleOwner(group.owner)}
                        className="bg-[#FAFBFC] cursor-pointer hover:bg-[#F0F7FF] transition-colors group"
                      >
                        <td colSpan={6} className="px-6 py-3">
                          <div className="flex items-center gap-2">
                            {expandedOwners.includes(group.owner) ? <ChevronDown className="w-4 h-4 text-[#8C8C8C]" /> : <ChevronRight className="w-4 h-4 text-[#8C8C8C]" />}
                            <span className="text-[14px] font-bold text-[#262626]">{group.owner}</span>
                            <span className="text-[12px] text-[#8C8C8C] ml-2">({group.count} 项货物, 共 {group.total} t)</span>
                          </div>
                        </td>
                      </tr>
                      <AnimatePresence>
                        {expandedOwners.includes(group.owner) && (
                          <>
                            {group.products.map((prod, pIdx) => (
                              <motion.tr 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                key={`${idx}-${pIdx}`} 
                                className="hover:bg-[#FAFAFA]"
                              >
                                <td className="px-6 py-4">
                                  <div className="space-y-0.5">
                                    <p className="text-[14px] text-[#262626] font-medium">{prod.name}</p>
                                    <p className="text-[12px] text-[#8C8C8C]">{prod.grade} | {prod.spec}</p>
                                  </div>
                                </td>
                                <td className="px-4 py-4 font-mono text-[13px] text-[#595959]">{prod.location}</td>
                                <td className="px-4 py-4 text-right font-bold font-mono text-[14px] text-[#262626]">{prod.quantity}</td>
                                <td className="px-4 py-4 text-[13px] text-[#8C8C8C] font-mono">{prod.inboundDate}</td>
                                <td className="px-4 py-4">
                                  <span className={cn(
                                    "px-2 py-0.5 rounded-full text-[11px] font-medium",
                                    prod.status === "正常" ? "bg-[#F6FFED] text-[#52C41A]" : (prod.status === "预警" ? "bg-[#FFF2E8] text-[#FA541C]" : "bg-[#E6F4FF] text-[#1677FF]")
                                  )}>
                                    {prod.status}
                                  </span>
                                </td>
                                <td className="px-4 py-4 text-right">
                                  <button className="text-[#BFBFBF] hover:text-[#1677FF]"><MoreHorizontal className="w-4 h-4" /></button>
                                </td>
                              </motion.tr>
                            ))}
                          </>
                        )}
                      </AnimatePresence>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Charts (40%) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Donut Chart */}
          <div className="bg-white p-6 rounded-2xl border border-[#F0F0F0] shadow-sm">
            <h3 className="text-[16px] font-bold text-[#262626] mb-6 flex items-center gap-2">
              <PieChartIcon className="w-4 h-4 text-[#1677FF]" /> 库存品类构成
            </h3>
            <div className="h-64 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[12px] text-[#8C8C8C]">总量</span>
                <span className="text-[20px] font-bold text-[#262626]">12.4k</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              {pieData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[12px] text-[#595959]">{item.name}</span>
                  <span className="text-[12px] font-bold ml-auto">{((item.value/12450)*100).toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bar Chart */}
          <div className="bg-white p-6 rounded-2xl border border-[#F0F0F0] shadow-sm">
            <h3 className="text-[16px] font-bold text-[#262626] mb-6 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#1677FF]" /> 本月出入库趋势
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8C8C8C' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8C8C8C' }} />
                  <Tooltip 
                    cursor={{ fill: '#F5F5F5' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ paddingTop: 20, fontSize: 12 }} />
                  <Bar dataKey="inbound" name="入库" fill="#1677FF" radius={[4, 4, 0, 0]} barSize={12} />
                  <Bar dataKey="outbound" name="出库" fill="#52C41A" radius={[4, 4, 0, 0]} barSize={12} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Inventory Records */}
      <div className="bg-white rounded-2xl border border-[#F0F0F0] shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-[#F0F0F0] flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-[16px] font-bold text-[#262626] flex items-center gap-2">
              <History className="w-4 h-4 text-[#1677FF]" /> 历史盘点记录
            </h3>
            <p className="text-[12px] text-[#8C8C8C]">展示最近三次的库内实物盘点历史数据</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-2.5 bg-[#1677FF] text-white rounded-xl text-[14px] font-bold hover:bg-[#4096FF] flex items-center gap-2 transition-all shadow-lg shadow-[#1677FF]/20"
          >
            <Plus className="w-4 h-4" /> 发起新盘点
          </button>
        </div>
        <div className="px-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {checkRecords.map((record, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-[#F0F0F0] bg-[#FAFBFC] hover:border-[#1677FF] transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-3">
                  <div className="px-2 py-1 bg-white border border-[#D9D9D9] rounded text-[11px] font-mono text-[#595959]">
                    {record.date}
                  </div>
                  <span className={cn(
                    "px-2 py-0.5 rounded text-[11px] font-bold",
                    record.result === "正常" ? "bg-[#F6FFED] text-[#52C41A]" : "bg-[#FFF1F0] text-[#FF4D4F]"
                  )}>
                    {record.result}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="text-[14px] font-bold text-[#262626] group-hover:text-[#1677FF] transition-colors">{record.scope}</p>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[#8C8C8C] flex items-center gap-1"><User className="w-3.5 h-3.5" /> {record.checker}</span>
                    <span className={cn("font-bold font-mono", record.discrepancy === "0.00" ? "text-[#595959]" : "text-[#FF4D4F]")}>
                      差异: {record.discrepancy} t
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <StockCheckModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default InventoryDashboard;
