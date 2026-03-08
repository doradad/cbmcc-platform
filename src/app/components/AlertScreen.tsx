import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import {
  ShieldCheck,
  ChevronLeft,
  Clock,
  AlertTriangle,
  Monitor,
  Activity,
  ArrowRight,
  TrendingUp,
  Database,
  Truck,
} from "lucide-react";
import { useNavigate } from "react-router";
import { cn } from "@/lib/utils";
import { ImageWithFallback } from "./figma/ImageWithFallback";

// --- Mock Data ---
const INVENTORY_DATA = [
  { time: "00:00", value: 6200000, limit: 6000000, limit110: 6600000 },
  { time: "02:00", value: 6180000, limit: 6000000, limit110: 6600000 },
  { time: "04:00", value: 6150000, limit: 6000000, limit110: 6600000 },
  { time: "06:00", value: 6250000, limit: 6000000, limit110: 6600000 },
  { time: "08:00", value: 6300000, limit: 6000000, limit110: 6600000 },
  { time: "10:00", value: 6420000, limit: 6000000, limit110: 6600000 },
  { time: "12:00", value: 6380000, limit: 6000000, limit110: 6600000 },
  { time: "14:00", value: 6450000, limit: 6000000, limit110: 6600000 },
  { time: "16:00", value: 6520000, limit: 6000000, limit110: 6600000 },
  { time: "18:00", value: 6480000, limit: 6000000, limit110: 6600000 },
  { time: "20:00", value: 6550000, limit: 6000000, limit110: 6600000 },
  { time: "22:00", value: 6620000, limit: 6000000, limit110: 6600000 },
  { time: "23:59", value: 6600000, limit: 6000000, limit110: 6600000 },
];

const THROUGHPUT_DATA = [
  { time: "00:00", value: 80 },
  { time: "02:00", value: 60 },
  { time: "04:00", value: 45 },
  { time: "06:00", value: 120 },
  { time: "08:00", value: 280 },
  { time: "10:00", value: 420 },
  { time: "12:00", value: 350 },
  { time: "14:00", value: 580 },
  { time: "16:00", value: 490 },
  { time: "18:00", value: 520 },
  { time: "20:00", value: 310 },
  { time: "22:00", value: 190 },
  { time: "23:59", value: 110 },
];

const PERFORMANCE_DATA = [
  { name: "JAN", value: 6 },
  { name: "FEB", value: 22 },
  { name: "MAR", value: 19 },
  { name: "APR", value: 25 },
  { name: "MAY", value: 38 },
  { name: "JUN", value: 29 },
];

const WAREHOUSE_DYNAMICS = [
  { id: "REC-2026-0089", name: "螺纹钢", weight: "4,520 t", time: "14:35", status: "已通过" },
  { id: "REC-2026-0092", name: "线材", weight: "2,180 t", time: "14:42", status: "复核中" },
  { id: "REC-2026-0095", name: "盘螺", weight: "1,250 t", time: "14:50", status: "待审核" },
  { id: "REC-2026-0098", name: "冷轧卷", weight: "3,890 t", time: "15:05", status: "已通过" },
  { id: "REC-2026-0101", name: "热轧板", weight: "5,420 t", time: "15:15", status: "已驳回" },
  { id: "REC-2026-0104", name: "工字钢", weight: "2,420 t", time: "15:30", status: "已通过" },
  { id: "REC-2026-0107", name: "槽钢", weight: "1,850 t", time: "15:45", status: "复核中" },
];

const ALERT_LIST_DATA = [
  { time: "14:23 → 14:45", content: "A区库位货物擅自移动预警", level: "紧急", status: "已处理", color: "#4ecb71" },
  { time: "13:10 → --:--", content: "3号地磅传感器读数大幅波动", level: "重要", status: "处理中", color: "#00d4ff" },
  { time: "11:05 → --:--", content: "非授权人员闯入限制监控机房", level: "常规", status: "待处理", color: "#ffa940" },
  { time: "09:40 → 10:15", content: "提货超发预警：超发 5.2%", level: "紧急", status: "已处理", color: "#4ecb71" },
  { time: "08:15 → 08:30", content: "车辆停靠超时预警：1号月台", level: "常规", status: "已处理", color: "#4ecb71" },
];

const BUBBLE_DATA = [
  { name: "库存风险", count: 0, color: "#4ecb71", x: 0, y: -200 },
  { name: "风险上报", count: 0, color: "#ffd700", x: 190, y: -62 },
  { name: "行为异常", count: 1, color: "#b37feb", x: 118, y: 162 },
  { name: "提货超发", count: 0, color: "#00d4ff", x: -118, y: 162 },
  { name: "设备故障", count: 0, color: "#ff6b35", x: -190, y: -62 },
];

const RADAR_DATA = [
  { subject: "仓储利用", A: 110, B: 80, C: 60, fullMark: 150, id: "01" },
  { subject: "预警响应", A: 130, B: 90, C: 70, fullMark: 150, id: "02" },
  { subject: "作业效率", A: 120, B: 100, C: 85, fullMark: 150, id: "03" },
  { subject: "数据同步", A: 90, B: 110, C: 95, fullMark: 150, id: "04" },
  { subject: "系统负载", A: 85, B: 120, C: 110, fullMark: 150, id: "05" },
  { subject: "设备健康", A: 100, B: 130, C: 120, fullMark: 150, id: "06" },
  { subject: "合规审计", A: 110, B: 85, C: 130, fullMark: 150, id: "07" },
  { subject: "准确率", A: 140, B: 70, C: 100, fullMark: 150, id: "08" },
  { subject: "安全等级", A: 125, B: 60, C: 80, fullMark: 150, id: "09" },
];

const SLA_DATA = [
  { name: "设备故障", value: "0s", color: "#ff6b35", percent: 0 },
  { name: "行为异常", value: "6s", color: "#b37feb", percent: 60 },
  { name: "提货超发", value: "0s", color: "#00d4ff", percent: 0 },
  { name: "库存风险", value: "0s", color: "#4ecb71", percent: 0 },
  { name: "风险上报", value: "3s", color: "#ffd700", percent: 30 },
];

// --- Sub-components ---

const DashboardCard = ({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) => (
  <div className={cn("bg-[#06122d]/70 border border-[#00c8ff33] rounded-lg p-4 flex flex-col relative shadow-[inset_0_0_20px_rgba(0,150,255,0.1)]", className)}>
    <div className="flex items-center gap-2 mb-3">
      <div className="w-0.5 h-4 bg-[#00d4ff]" />
      <h3 className="text-[14px] font-black text-white tracking-wider">{title}</h3>
    </div>
    <div className="flex-1 min-h-0">{children}</div>
  </div>
);

const Gauge = ({ label, value, color, percent }: { label: string; value: string; color: string; percent: number }) => {
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-20 h-20">
        <svg className="w-full h-full -rotate-90">
          <circle cx="40" cy="40" r={radius} stroke="rgba(255,255,255,0.05)" strokeWidth="4" fill="none" />
          <circle
            cx="40"
            cy="40"
            r={radius}
            stroke={color}
            strokeWidth="4"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[14px] font-black text-white">{value}</span>
        </div>
      </div>
      <span className="text-[11px] font-bold text-white/60">{label}</span>
    </div>
  );
};

export function AlertScreen() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = currentTime.toLocaleTimeString("zh-CN", { hour12: false });
  const dateString = currentTime.toLocaleDateString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" }).replace(/\//g, ".");
  const weekDays = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
  const weekDayString = weekDays[currentTime.getDay()];

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#050d1f] to-[#071428] text-white overflow-hidden flex flex-col font-sans selection:bg-[#00d4ff]/30">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-[radial-gradient(circle,rgba(0,212,255,0.15)_0%,transparent_70%)]" />
      </div>

      {/* --- Header --- */}
      <header className="relative h-[60px] flex items-center justify-between px-10 z-20 shrink-0">
        {/* Left: Action */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/alerts')}
            className="group flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all mr-4 shadow-lg"
          >
            <ChevronLeft className="w-4 h-4 text-[#00d4ff]" />
            <span className="text-[12px] font-bold text-white/80 group-hover:text-white">退出大屏</span>
          </button>
        </div>

        {/* Center: Title */}
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="relative">
             {/* Decor lines */}
             <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-16 h-[2px] bg-gradient-to-r from-transparent to-[#00d4ff]" />
             <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-16 h-[2px] bg-gradient-to-l from-transparent to-[#00d4ff]" />
             
             <h1 className="text-[28px] font-black tracking-[0.2em] text-white uppercase drop-shadow-[0_0_20px_rgba(0,212,255,0.8)]">
                国材云链 预警监控中心
             </h1>
          </div>
        </div>

        {/* Right: Clock */}
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[18px] font-black font-mono leading-none text-[#00d4ff]">{timeString}</span>
            <span className="text-[11px] font-bold text-white/40 tracking-widest mt-0.5">{dateString} {weekDayString}</span>
          </div>
        </div>
      </header>

      {/* --- Main Content --- */}
      <main className="flex-1 grid grid-cols-12 gap-6 p-6 overflow-hidden z-10">
        
        {/* Left Column (28%) */}
        <div className="col-span-3 flex flex-col gap-5 overflow-hidden">
          {/* Inventory Chart */}
          <DashboardCard title="库存曲线图" className="flex-1 min-h-0">
             <div className="relative w-full h-full rounded overflow-hidden">
                <ImageWithFallback 
                   src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
                   className="w-full h-full object-cover opacity-80"
                   alt="Inventory Analytics"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06122d] to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 grid grid-cols-2 gap-2">
                   <div className="bg-[#00d4ff11] border border-[#00d4ff33] p-1.5 rounded">
                      <p className="text-[9px] text-white/40">平均周转</p>
                      <p className="text-[14px] font-black text-[#00d4ff]">94D</p>
                   </div>
                   <div className="bg-[#00d4ff11] border border-[#00d4ff33] p-1.5 rounded">
                      <p className="text-[9px] text-white/40">仓储率</p>
                      <p className="text-[14px] font-black text-[#00d4ff]">82%</p>
                   </div>
                </div>
             </div>
          </DashboardCard>

          {/* Throughput Chart */}
          <DashboardCard title="吞吐曲线图" className="flex-1 min-h-0">
             <div className="flex flex-col h-full w-full py-2">
                {/* Stats Header (inspired by the image) */}
                <div className="flex flex-col items-center justify-center mb-2">
                   <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">TASK EXECUTION</span>
                   <div className="relative w-20 h-20 mt-1 flex items-center justify-center">
                      {/* Circular Progress Ring */}
                      <svg className="w-full h-full -rotate-90">
                         <circle
                            cx="40"
                            cy="40"
                            r="36"
                            stroke="rgba(255,255,255,0.05)"
                            strokeWidth="4"
                            fill="transparent"
                         />
                         <circle
                            cx="40"
                            cy="40"
                            r="36"
                            stroke="url(#progressGradient)"
                            strokeWidth="4"
                            fill="transparent"
                            strokeDasharray="226"
                            strokeDashoffset="54"
                            strokeLinecap="round"
                         />
                         <defs>
                            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                               <stop offset="0%" stopColor="#ff00ff" />
                               <stop offset="100%" stopColor="#00d4ff" />
                            </linearGradient>
                         </defs>
                      </svg>
                      <span className="absolute text-[18px] font-black text-white">76%</span>
                   </div>
                </div>

                {/* Sub Stats */}
                <div className="flex justify-center gap-6 mb-4">
                   <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#ff00ff] to-[#00d4ff]" />
                      <span className="text-[10px] font-bold text-white/60">38 DONE</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-white/10" />
                      <span className="text-[10px] font-bold text-white/60">12 PENDING</span>
                   </div>
                </div>

                <div className="flex-1 min-h-0 flex flex-col mt-2">
                   <div className="text-center mb-3">
                      <span className="text-[12px] text-white/50 uppercase tracking-[0.3em] font-medium font-sans">Performance</span>
                   </div>
                   <div className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%" id="container-performance">
                         <AreaChart id="chart-performance" data={PERFORMANCE_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                            <defs>
                               <linearGradient id="colorPerformanceGradient" x1="0" y1="0" x2="1" y2="0">
                                  <stop offset="0%" stopColor="#ff00ff" />
                                  <stop offset="100%" stopColor="#00d4ff" />
                               </linearGradient>
                               <linearGradient id="fillPerformanceGradient" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#ff00ff" stopOpacity={0.6}/>
                                  <stop offset="50%" stopColor="#00d4ff" stopOpacity={0.3}/>
                                  <stop offset="100%" stopColor="#00d4ff" stopOpacity={0.05}/>
                               </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="0" vertical={false} stroke="rgba(255,255,255,0.08)" />
                            <XAxis 
                               dataKey="name" 
                               axisLine={false} 
                               tickLine={false} 
                               tick={{ fill: "#64748b", fontSize: 10, fontWeight: 700 }}
                               dy={10}
                            />
                            <YAxis 
                               axisLine={false} 
                               tickLine={false} 
                               tick={{ fill: "#64748b", fontSize: 10, fontWeight: 700 }}
                            />
                            <Tooltip 
                               contentStyle={{ backgroundColor: "#06122d", borderColor: "#ff00ff33", fontSize: "10px", borderRadius: "4px" }} 
                            />
                            <Area 
                               key="area-performance"
                               type="monotone" 
                               dataKey="value" 
                               stroke="url(#colorPerformanceGradient)" 
                               strokeWidth={4} 
                               fillOpacity={1} 
                               fill="url(#fillPerformanceGradient)" 
                               animationDuration={2500}
                               strokeLinecap="round"
                            />
                         </AreaChart>
                      </ResponsiveContainer>
                   </div>
                </div>
             </div>
          </DashboardCard>

          <DashboardCard title="自动数据核对雷达图" className="flex-1 min-h-0">
             <div className="flex flex-col h-full w-full">
                {/* Radar Container */}
                <div className="flex-1 min-h-0 relative">
                   <ResponsiveContainer width="100%" height="100%" id="container-radar">
                      <RadarChart id="chart-radar" cx="50%" cy="50%" outerRadius="68%" data={RADAR_DATA}>
                         <PolarGrid 
                            stroke="rgba(255,255,255,0.08)" 
                            gridType="polygon"
                         />
                         <PolarAngleAxis 
                            dataKey="subject" 
                            tick={(props) => {
                               const { x, y, payload, index } = props;
                               const item = RADAR_DATA[index];
                               return (
                                  <g>
                                     <text
                                        x={x}
                                        y={y - 10}
                                        textAnchor="middle"
                                        className="text-[9px] font-black uppercase tracking-wider fill-white/40"
                                     >
                                        {item?.id} {payload.value}
                                     </text>
                                     <circle cx={x} cy={y} r={3} fill="#000" stroke="rgba(255,255,255,0.5)" strokeWidth={1} />
                                  </g>
                               );
                            }}
                         />
                         <Radar
                            key="radar-a"
                            name="业务基准"
                            dataKey="A"
                            stroke="#6366f1"
                            fill="#6366f1"
                            fillOpacity={0.4}
                            strokeWidth={2}
                         />
                         <Radar
                            key="radar-b"
                            name="实时表现"
                            dataKey="B"
                            stroke="#84cc16"
                            fill="#84cc16"
                            fillOpacity={0.4}
                            strokeWidth={2}
                         />
                         <Radar
                            key="radar-c"
                            name="安全边际"
                            dataKey="C"
                            stroke="#06b6d4"
                            fill="#06b6d4"
                            fillOpacity={0.4}
                            strokeWidth={2}
                         />
                      </RadarChart>
                   </ResponsiveContainer>
                </div>

                {/* Legend/Info Section (from image) */}
                <div className="mt-2 grid grid-cols-3 gap-2 border-t border-white/5 pt-3">
                   <div className="flex flex-col items-center text-center">
                      <div className="w-6 h-6 rounded-full bg-[#84cc16]/20 flex items-center justify-center mb-1">
                         <div className="w-3 h-3 rounded-full bg-[#84cc16]" />
                      </div>
                      <p className="text-[8px] leading-tight text-white/50">业务指标保持在安全区间</p>
                   </div>
                   <div className="flex flex-col items-center text-center">
                      <div className="w-6 h-6 rounded-full bg-[#06b6d4]/20 flex items-center justify-center mb-1">
                         <div className="w-3 h-3 rounded-full bg-[#06b6d4]" />
                      </div>
                      <p className="text-[8px] leading-tight text-white/50">实时同步链路运行正常</p>
                   </div>
                   <div className="flex flex-col items-center text-center">
                      <div className="w-6 h-6 rounded-full bg-[#6366f1]/20 flex items-center justify-center mb-1">
                         <div className="w-3 h-3 rounded-full bg-[#6366f1]" />
                      </div>
                      <p className="text-[8px] leading-tight text-white/50">系统负载处于较低水位</p>
                   </div>
                </div>
             </div>
          </DashboardCard>
        </div>

        {/* Center Column (44%) */}
        <div className="col-span-6 flex flex-col relative overflow-hidden">
          {/* Top: Central Figure */}
          <div className="flex-1 flex flex-col items-center justify-center relative">
             {/* Decor Rings */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px]">
                <div className="absolute inset-0 border border-[#00d4ff11] rounded-full animate-[spin_20s_linear_infinite]" />
                <div className="absolute inset-10 border border-[#00d4ff11] rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                <div className="absolute inset-20 border border-dashed border-[#00d4ff22] rounded-full animate-[spin_10s_linear_infinite]" />
             </div>

             <div className="relative z-10 flex flex-col items-center">
                <span className="text-[16px] font-bold text-white/50 tracking-[0.2em] mb-4">已处理预警</span>
                <span className="text-[72px] font-black text-white leading-none drop-shadow-[0_0_30px_rgba(0,212,255,0.6)]">8</span>
                <div className="relative mt-6">
                   <div className="absolute inset-0 bg-[#00d4ff22] blur-xl rounded-full" />
                   <ShieldCheck className="w-14 h-14 text-[#00d4ff] relative animate-pulse" />
                </div>
             </div>

             {/* Bubbles */}
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {BUBBLE_DATA.map((bubble, i) => (
                  <motion.div
                    key={bubble.name}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                    style={{ left: `calc(50% + ${bubble.x}px)`, top: `calc(50% + ${bubble.y}px)` }}
                    className="absolute pointer-events-auto group cursor-default -translate-x-1/2 -translate-y-1/2"
                  >
                    <div 
                      className="w-28 h-28 rounded-full border-2 flex flex-col items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{ 
                        borderColor: bubble.color, 
                        backgroundColor: `${bubble.color}22`,
                        boxShadow: `inset 0 0 20px ${bubble.color}44, 0 0 20px ${bubble.color}33`
                      }}
                    >
                      <span className="text-[32px] font-black leading-none mb-1">{bubble.count}</span>
                      <span className="text-[12px] font-bold opacity-80">{bubble.name}</span>
                    </div>
                  </motion.div>
                ))}
             </div>

             {/* Faint Platform */}
             <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[360px] h-[40px] rounded-[50%] bg-[radial-gradient(ellipse,rgba(0,150,255,0.4)_0%,transparent_70%)] shadow-[0_0_40px_rgba(0,150,255,0.3)] blur-sm" />
          </div>

          {/* Bottom: SLA Gauges */}
          <div className="h-[180px] shrink-0 flex flex-col items-center justify-center gap-6 border-t border-[#00d4ff11] bg-white/5 rounded-t-3xl">
             <h4 className="text-[13px] font-black text-white/50 tracking-[0.3em] uppercase">各业务类预警平均处理时间</h4>
             <div className="flex items-center gap-12">
                {SLA_DATA.map((item, idx) => (
                  <Gauge key={`${item.name}-${idx}`} label={item.name} value={item.value} color={item.color} percent={item.percent} />
                ))}
             </div>
          </div>
        </div>

        {/* Right Column (28%) */}
        <div className="col-span-3 flex flex-col gap-6 overflow-hidden">
          {/* Warehouse Dynamics */}
          <DashboardCard title="仓单动态" className="flex-[40]">
             <div className="flex-1 overflow-hidden flex flex-col">
                <div className="grid grid-cols-5 text-[11px] font-bold text-[#00d4ff] py-2 bg-[#0096ff33] px-2 rounded-t shrink-0">
                  <span>编号</span>
                  <span>品名</span>
                  <span>重量</span>
                  <span>时间</span>
                  <span>状态</span>
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar">
                  {WAREHOUSE_DYNAMICS.map((item, i) => (
                    <div 
                      key={item.id} 
                      className={cn(
                        "grid grid-cols-5 text-[12px] py-2 px-2 items-center",
                        i % 2 === 0 ? "bg-[#0064c81a]" : "bg-transparent"
                      )}
                    >
                      <span className="font-mono text-white/50 truncate pr-1">{item.id.split('-').pop()}</span>
                      <span className="font-black">{item.name}</span>
                      <span className="font-bold text-white/70">{item.weight}</span>
                      <span className="text-white/40">{item.time}</span>
                      <span className={cn(
                        "text-[10px] font-black",
                        item.status === '已通过' ? "text-[#4ecb71]" : 
                        item.status === '已驳回' ? "text-[#ff4d4f]" : "text-[#00d4ff]"
                      )}>{item.status}</span>
                    </div>
                  ))}
                </div>
             </div>
          </DashboardCard>

          {/* Alert List */}
          <DashboardCard title="预警列表" className="flex-[55]">
             <div className="flex flex-col gap-4 overflow-y-auto custom-scrollbar h-full pr-2">
                  {ALERT_LIST_DATA.map((alert, i) => (
                    <div key={`alert-${i}-${alert.time}`} className="flex flex-col gap-1.5 pb-3 border-b border-white/5 last:border-0 group cursor-default">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-white/40">{alert.time}</span>
                      <div className="flex items-center gap-1.5">
                         <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: alert.color }} />
                         <span className="text-[10px] font-black uppercase" style={{ color: alert.color }}>{alert.level}</span>
                      </div>
                    </div>
                    <p className="text-[12px] font-black text-white/90 group-hover:text-[#00d4ff] transition-colors line-clamp-2">{alert.content}</p>
                    <div className="flex items-center justify-between mt-0.5">
                       <span 
                         className="px-2 py-0.5 rounded-sm text-[10px] font-black uppercase"
                         style={{ backgroundColor: `${alert.color}22`, color: alert.color }}
                       >
                         {alert.status}
                       </span>
                       <button className="text-[10px] font-bold text-white/30 hover:text-white flex items-center gap-1 transition-all">
                         溯源分析 <ArrowRight className="w-3 h-3" />
                       </button>
                    </div>
                  </div>
                ))}
             </div>
          </DashboardCard>
        </div>

      </main>

      {/* --- Styles --- */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 212, 255, 0.3);
          border-radius: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 212, 255, 0.5);
        }
      `}</style>
    </div>
  );
}

export default AlertScreen;
