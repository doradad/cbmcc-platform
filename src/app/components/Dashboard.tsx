import React, { useState, useEffect } from "react";
import {
  PackagePlus,
  PackageMinus,
  AlertTriangle,
  Boxes,
  RefreshCw,
  ChevronRight,
  CircleAlert,
  Camera,
  Radar,
  ArrowRight,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { motion, AnimatePresence } from "motion/react";

// --- Mock Data ---

const kpiData = [
  {
    title: "库位占用率",
    value: "70%",
    subValue: "168 / 240 库位",
    icon: Boxes,
    color: "#1677FF",
    type: "progress",
    progress: 70,
  },
  {
    title: "今日入库",
    value: "12",
    unit: "票",
    subValue: "▲ 3 比昨日",
    icon: PackagePlus,
    color: "#52C41A",
    trend: "up",
  },
  {
    title: "今日出库",
    value: "8",
    unit: "票",
    subValue: "▼ 2 比昨日",
    icon: PackageMinus,
    color: "#FA8C16",
    trend: "down",
  },
  {
    title: "未处理预警",
    value: "3",
    subValue: "最新预警 2分钟前",
    icon: AlertTriangle,
    color: "#FF4D4F",
    type: "alert",
  },
];

const todoTabs = [
  { label: "待审核入库单", count: 5 },
  { label: "待审核出库单", count: 3 },
  { label: "待处置预警", count: 3 },
  { label: "待核对账单", count: 2 },
];

const todoItems = [
  { id: "RK2026030501", desc: "入库单审批申请", user: "李明", time: "10:30", color: "#1677FF" },
  { id: "CK2026030504", desc: "出库单装车确认", user: "王强", time: "09:45", color: "#FA8C16" },
  { id: "YJ2026030502", desc: "超温预警处理", user: "系统", time: "09:20", color: "#FF4D4F" },
];

const storageCategories = [
  { name: "铝锭", normal: 450, frozen: 50, total: 500 },
  { name: "铜材", normal: 320, frozen: 30, total: 350 },
  { name: "钢材", normal: 280, frozen: 10, total: 290 },
  { name: "其他", normal: 90, frozen: 10, total: 100 },
];

const financeStats = [
  { label: "应收总额", value: "¥1,280,000", color: "#262626" },
  { label: "已收金额", value: "¥960,000", color: "#52C41A" },
  { label: "逾期金额", value: "¥120,000", color: "#FF4D4F", icon: CircleAlert },
];

const financePieData = [
  { name: "已收", value: 960000, color: "#1677FF" },
  { name: "未收", value: 200000, color: "#F0F0F0" },
  { name: "逾期", value: 120000, color: "#FF4D4F" },
];

const trendData = [
  { date: "03-01", inbound: 48, outbound: 55 },
  { date: "03-02", inbound: 61, outbound: 40 },
  { date: "03-03", inbound: 55, outbound: 48 },
  { date: "03-04", inbound: 67, outbound: 52 },
  { date: "03-05", inbound: 72, outbound: 58 },
  { date: "03-06", inbound: 65, outbound: 50 },
  { date: "03-07", inbound: 78, outbound: 62 },
];

// --- Sub-components ---

const CardHeader: React.FC<{ title: string; actionText?: string }> = ({ title, actionText = "详情 ›" }) => (
  <div className="flex justify-between items-center mb-4">
    <h3 className="text-[16px] font-semibold text-[#262626]">{title}</h3>
    <button className="text-[13px] text-[#1677FF] hover:opacity-80 transition-opacity">
      {actionText}
    </button>
  </div>
);

const KPICard: React.FC<{ data: typeof kpiData[0] }> = ({ data }) => {
  const Icon = data.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-[12px] p-4 shadow-[0_2px_8px_rgba(0,0,0,0.06)] h-[100px] flex flex-col justify-between"
    >
      <div className="flex justify-between items-start">
        <span className="text-[12px] text-[#8C8C8C]">{data.title}</span>
        <Icon className="w-3.5 h-3.5" style={{ color: data.color }} />
      </div>
      <div className="flex items-baseline gap-1">
        <span className={`text-[28px] font-bold ${data.type === 'alert' ? 'text-[#FF4D4F]' : 'text-[#262626]'} font-mono leading-none`}>
          {data.value}
        </span>
        {data.unit && <span className="text-[14px] text-[#262626]">{data.unit}</span>}
      </div>
      <div className="flex items-center gap-2 mt-auto">
        {data.type === "progress" ? (
          <>
            <div className="flex-1 h-1 bg-[#F0F0F0] rounded-full overflow-hidden">
              <div className="h-full bg-[#1677FF]" style={{ width: `${data.progress}%` }} />
            </div>
            <span className="text-[10px] text-[#8C8C8C] whitespace-nowrap">{data.subValue}</span>
          </>
        ) : (
          <div className="flex items-center gap-1">
            {data.type === 'alert' && <div className="w-1.5 h-1.5 bg-[#FF4D4F] rounded-full animate-pulse" />}
            <span className={`text-[10px] ${data.type === 'alert' ? 'text-[#FF4D4F]' : (data.trend === 'up' ? 'text-[#52C41A]' : (data.trend === 'down' ? 'text-[#FA8C16]' : 'text-[#8C8C8C]'))}`}>
              {data.subValue}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export const Dashboard: React.FC = () => {
  const [activeTodoTab, setActiveTodoTab] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="h-full bg-[#F5F5F5] p-5 flex flex-col gap-4 overflow-hidden box-border">
      {/* SECTION 1 - KPI Cards (Fixed height) */}
      <div className="grid grid-cols-4 gap-4 shrink-0">
        {kpiData.map((kpi) => (
          <KPICard key={`kpi-${kpi.title}`} data={kpi} />
        ))}
      </div>

      {/* Main Content Grid (Flexible height) */}
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-4">
        {/* Left Column (Main Operations & Storage Status) - Wide Area */}
        <div className="col-span-8 flex flex-col gap-4 min-h-0">
          {/* To-do Items */}
          <div className="flex-1 bg-white rounded-[12px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] p-5 flex flex-col min-h-0">
            <CardHeader title="待办事项" actionText="查看全部 ›" />
            
            <div className="flex border-b border-[#F0F0F0] mb-3 shrink-0">
              {todoTabs.map((tab, idx) => (
                <button
                  key={`tab-${tab.label}`}
                  onClick={() => setActiveTodoTab(idx)}
                  className={`flex items-center gap-1.5 px-3 py-2 text-[13px] relative transition-colors whitespace-nowrap ${
                    activeTodoTab === idx ? "text-[#1677FF] font-medium" : "text-[#595959] hover:text-[#1677FF]"
                  }`}
                >
                  {tab.label}
                  <span className={`px-1 rounded-full text-[10px] ${
                    activeTodoTab === idx ? "bg-[#1677FF] text-white" : "bg-[#F5F5F5] text-[#8C8C8C]"
                  }`}>
                    {tab.count}
                  </span>
                  {activeTodoTab === idx && (
                    <motion.div
                      layoutId="todoTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1677FF]"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar pr-1">
              {todoItems.map((item) => (
                <div
                  key={`todo-${item.id}`}
                  className="flex items-center justify-between h-[40px] border-b border-[#F0F0F0] last:border-0 hover:bg-[#FAFAFA] transition-colors px-2 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-[12px] font-mono text-[#595959] w-[100px]">{item.id}</span>
                    <span className="text-[13px] text-[#262626] truncate max-w-[300px]">{item.desc}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3 text-[11px] text-[#8C8C8C]">
                      <span>{item.user}</span>
                      <span>{item.time}</span>
                    </div>
                    <button className="text-[12px] text-[#1677FF] flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                      去处理 <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Storage Status (Moved here, takes more width) */}
          <div className="flex-1 bg-white rounded-[12px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] p-5 flex flex-col min-h-0">
            <CardHeader title="仓储状态" actionText="库位看板 ›" />
            
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#F0F0F0]">
              <div className="text-center flex-1">
                <p className="text-[12px] text-[#8C8C8C] mb-1">在库总量</p>
                <p className="text-[20px] font-bold text-[#262626]">1,240 <span className="text-[12px] font-normal">吨</span></p>
              </div>
              <div className="w-[1px] h-10 bg-[#F0F0F0]" />
              <div className="text-center flex-1">
                <p className="text-[12px] text-[#8C8C8C] mb-1">本月入库</p>
                <p className="text-[20px] font-bold text-[#262626]">186 <span className="text-[12px] font-normal">吨</span></p>
              </div>
              <div className="w-[1px] h-10 bg-[#F0F0F0]" />
              <div className="text-center flex-1">
                <p className="text-[12px] text-[#8C8C8C] mb-1">本月出库</p>
                <p className="text-[20px] font-bold text-[#262626]">143 <span className="text-[12px] font-normal">吨</span></p>
              </div>
            </div>

            <div className="space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-2">
              {storageCategories.map((cat, idx) => {
                const normalWidth = (cat.normal / 500) * 100;
                const frozenWidth = (cat.frozen / 500) * 100;
                return (
                  <div key={`storage-${cat.name}`} className="space-y-1.5">
                    <div className="flex justify-between text-[13px]">
                      <span className="text-[#595959]">{cat.name}</span>
                      <span className="text-[#262626] font-medium font-mono">{cat.total} 吨</span>
                    </div>
                    <div className="flex h-2 rounded-full overflow-hidden bg-[#F0F0F0] w-full">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${normalWidth}%` }}
                        transition={{ duration: 1, delay: idx * 0.1 }}
                        className="bg-[#1677FF] h-full"
                      />
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${frozenWidth}%` }}
                        transition={{ duration: 1, delay: idx * 0.1 + 0.2 }}
                        className="bg-[#FA8C16] h-full"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-4 mt-4 pt-3 border-t border-[#F5F5F5] shrink-0">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#1677FF]" />
                <span className="text-[11px] text-[#8C8C8C]">正常</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#FA8C16]" />
                <span className="text-[11px] text-[#8C8C8C]">冻结</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (Trends, Finance & Supervision) - Narrower Area */}
        <div className="col-span-4 flex flex-col gap-4 min-h-0">
          {/* Outbound/Inbound Trend (Moved here, narrower) */}
          <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] p-5 flex flex-col h-[280px] shrink-0">
            <div className="flex justify-between items-center mb-4 shrink-0">
              <h3 className="text-[16px] font-semibold text-[#262626]">出入库趋势</h3>
              <div className="flex bg-[#F5F5F5] rounded-lg p-1">
                {['7天', '30天'].map((t, idx) => (
                  <button
                    key={t}
                    className={`px-2 py-0.5 text-[10px] rounded-md transition-all ${
                      idx === 0 ? "bg-white text-[#1677FF] shadow-sm font-medium" : "text-[#8C8C8C] hover:text-[#595959]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 w-full min-h-0">
              {isMounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
                    <XAxis 
                      dataKey="date" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 9, fill: '#8C8C8C' }} 
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 9, fill: '#8C8C8C' }} 
                    />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: '11px' }} 
                    />
                    <Legend 
                      verticalAlign="bottom" 
                      height={20} 
                      iconType="circle" 
                      iconSize={6}
                      wrapperStyle={{ fontSize: '10px' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="inbound" 
                      name="入库" 
                      stroke="#1677FF" 
                      strokeWidth={2} 
                      dot={false} 
                      activeDot={{ r: 3 }}
                      isAnimationActive={false}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="outbound" 
                      name="出库" 
                      stroke="#FA8C16" 
                      strokeWidth={2} 
                      strokeDasharray="4 4"
                      dot={false} 
                      activeDot={{ r: 3 }}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          <div className="flex-1 min-h-0 flex flex-col gap-4">
            {/* Finance Pie (Small) */}
            <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] p-5 flex-1 min-h-0 flex flex-col">
              <CardHeader title="本月财务" />
              <div className="flex-1 flex items-center min-h-0">
                <div className="w-[45%] h-full relative">
                  {isMounted && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={financePieData}
                          innerRadius="60%"
                          outerRadius="90%"
                          paddingAngle={2}
                          dataKey="value"
                          stroke="none"
                          isAnimationActive={false}
                        >
                          {financePieData.map((entry, index) => (
                            <Cell key={`pie-cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-[14px] font-bold text-[#262626]">75%</span>
                    <span className="text-[9px] text-[#8C8C8C]">回款率</span>
                  </div>
                </div>
                <div className="w-[55%] pl-3 space-y-1.5">
                  {financeStats.map((stat) => (
                    <div key={`fin-${stat.label}`} className="flex flex-col">
                      <span className="text-[10px] text-[#8C8C8C]">{stat.label}</span>
                      <span className="text-[13px] font-bold font-mono" style={{ color: stat.color }}>{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Supervision Status (Compact) */}
            <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] p-5 h-[170px] shrink-0">
              <CardHeader title="监察状态" actionText="" />
              <div className="space-y-2 mb-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-1.5 text-[#595959]">
                      <Camera className="w-3 h-3" />
                      <span>摄像头</span>
                    </div>
                    <span className="text-[#262626] font-medium">24/26 <span className="text-[9px] text-[#8C8C8C]">在线</span></span>
                  </div>
                  <div className="h-1 bg-[#F5F5F5] rounded-full overflow-hidden">
                    <div className="h-full bg-[#52C41A]" style={{ width: '92%' }} />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-1.5 text-[#595959]">
                      <Radar className="w-3 h-3" />
                      <span>雷达</span>
                    </div>
                    <span className="text-[#262626] font-medium">6/6 <span className="text-[9px] text-[#8C8C8C]">正常</span></span>
                  </div>
                  <div className="h-1 bg-[#F5F5F5] rounded-full overflow-hidden">
                    <div className="h-full bg-[#52C41A]" style={{ width: '100%' }} />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 border-t border-[#F0F0F0] pt-2">
                <div className="text-center">
                  <p className="text-[13px] font-bold text-[#F5222D]">1</p>
                  <p className="text-[9px] text-[#F5222D]">高危</p>
                </div>
                <div className="text-center">
                  <p className="text-[13px] font-bold text-[#FAAD14]">1</p>
                  <p className="text-[9px] text-[#FAAD14]">中危</p>
                </div>
                <div className="text-center">
                  <p className="text-[13px] font-bold text-[#D4B106]">1</p>
                  <p className="text-[9px] text-[#D4B106]">低危</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
