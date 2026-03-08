import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  RefreshCw, 
  RotateCcw,
  TrendingUp, 
  Calendar, 
  ChevronDown,
  ChevronRight, 
  CheckCircle2, 
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Info
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

// --- Mock Data ---

interface RadarZone {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'anomaly';
  lastTime: string;
  bookTon: number;
  bookM3: number;
  radarM3: number;
  threshold: number;
}

const RADAR_ZONES: RadarZone[] = [
  { id: 'A-NORTH', name: 'A区-北侧', status: 'online', lastTime: '14:31:45', bookTon: 1250, bookM3: 892, radarM3: 873, threshold: 5 },
  { id: 'A-SOUTH', name: 'A区-南侧', status: 'anomaly', lastTime: '14:32:01', bookTon: 980, bookM3: 700, radarM3: 630, threshold: 5 },
  { id: 'B-MAIN', name: 'B区-主库', status: 'online', lastTime: '14:31:58', bookTon: 2400, bookM3: 1714, radarM3: 1698, threshold: 5 },
  { id: 'C-WEST', name: 'C区-西库', status: 'online', lastTime: '14:31:30', bookTon: 1560, bookM3: 1114, radarM3: 1102, threshold: 5 },
  { id: 'D-TEMP', name: '临时存放区', status: 'anomaly', lastTime: '14:31:55', bookTon: 450, bookM3: 321, radarM3: 285, threshold: 5 },
  { id: 'E-NEW', name: '新投产库区', status: 'online', lastTime: '14:32:00', bookTon: 3100, bookM3: 2214, radarM3: 2205, threshold: 5 },
];

const TREND_DATA = Array.from({ length: 30 }).map((_, i) => ({
  date: `03-${(i + 1).toString().padStart(2, '0')}`,
  book: 1000 + Math.random() * 500,
  radar: 980 + Math.random() * 540,
}));

// --- Components ---

const GaugeChart = ({ value, max, zoneId }: { value: number, max: number, zoneId: string }) => {
  const percentage = Math.min((value / max) * 100, 100);
  const data = [
    { name: '实测', value: percentage, color: '#1677FF' },
    { name: '空余', value: Math.max(0, 100 - percentage), color: '#F1F5F9' },
  ];

  return (
    <div className="relative w-full aspect-square flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%" id={`rc-gauge-v2-${zoneId}`}>
        <PieChart id={`pc-gauge-v2-${zoneId}`}>
          <Pie
            key={`pie-v2-${zoneId}`}
            data={data}
            cx="50%"
            cy="50%"
            startAngle={210}
            endAngle={-30}
            innerRadius="70%"
            outerRadius="90%"
            dataKey="value"
            stroke="none"
            isAnimationActive={false}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-v2-${zoneId}-${index}`} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
        <span className="text-2xl font-black text-slate-900 leading-none">{Math.round(value)}</span>
        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">m³</span>
      </div>
    </div>
  );
};

export function RadarMonitoringPage() {
  const [lastUpdate, setLastUpdate] = useState('14:32:01');
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const anomaliesCount = RADAR_ZONES.filter(z => z.status === 'anomaly').length;

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setLastUpdate(new Date().toLocaleTimeString([], { hour12: false }));
      setIsRefreshing(false);
    }, 800);
  };

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      {/* Breadcrumb & Header Area */}
      <div className="px-8 py-4 bg-white border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
          <span>监察管理</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600">雷达监测</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-black text-slate-900">雷达自动化实时监测</h1>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-[#1677FF] rounded-lg border border-blue-100 text-[11px] font-bold">
              <Clock className="w-3.5 h-3.5" />
              最后更新: {lastUpdate}
              <button 
                onClick={handleRefresh}
                className={cn("ml-1 hover:opacity-70 transition-all flex items-center justify-center", isRefreshing && "animate-spin")}
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
               <Calendar className="w-4 h-4 text-slate-400" />
               历史回溯
             </button>
             <button className="flex items-center gap-2 px-4 py-2 bg-[#1677FF] text-white rounded-lg text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20">
               <RotateCcw className="w-4 h-4" />
               刷新状态
             </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 space-y-6 pb-20">
        {/* Warning Banner */}
        <AnimatePresence>
          {anomaliesCount > 0 && (
            <motion.div 
              key="warning-banner-v2"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2 text-amber-800 text-sm">
                  <div className="bg-amber-500 text-white p-1 rounded-md shadow-sm">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <span className="font-bold tracking-tight">检测到 {anomaliesCount} 处数据异常，请核查差异情况</span>
                </div>
                <button className="px-4 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-md text-[12px] font-black transition-all">
                  查看详情
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Radar Zones Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {RADAR_ZONES.map((zone) => {
            const diff = zone.radarM3 - zone.bookM3;
            const diffPercent = (diff / zone.bookM3) * 100;
            const isAnomaly = Math.abs(diffPercent) > zone.threshold;

            return (
              <motion.div
                key={`zone-card-v2-${zone.id}`}
                whileHover={{ y: -2 }}
                className={cn(
                  "bg-white rounded-xl border transition-all duration-300 shadow-sm overflow-hidden",
                  isAnomaly ? "border-amber-400 ring-2 ring-amber-400/5 shadow-amber-100" : "border-slate-200 hover:border-[#1677FF]/50"
                )}
              >
                {/* Card Header */}
                <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[13px] font-black text-slate-900 truncate max-w-[100px]">{zone.name}</h3>
                    {isAnomaly && <AlertTriangle className="w-3 h-3 text-amber-500" />}
                  </div>
                  <div className={cn(
                    "px-1.5 py-0.5 rounded-full border text-[8px] font-bold uppercase flex items-center gap-1",
                    isAnomaly ? "bg-amber-50 border-amber-200 text-amber-600" : "bg-emerald-50 border-emerald-200 text-emerald-600"
                  )}>
                     <div className={cn("w-1 h-1 rounded-full", isAnomaly ? "bg-amber-500" : "bg-emerald-500")} />
                     {isAnomaly ? '异常' : '在线'}
                  </div>
                </div>

                {/* Card Body */}
                <div className="px-4 py-3 grid grid-cols-5 gap-3">
                  <div className="col-span-2">
                    <div className="w-full aspect-square scale-110">
                      <GaugeChart value={zone.radarM3} max={zone.bookM3 * 1.2} zoneId={zone.id} />
                    </div>
                  </div>
                  <div className="col-span-3 space-y-2 self-center">
                    <div className="space-y-0.5">
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none">账面 / 实测</p>
                      <p className="text-[11px] font-bold text-slate-800">
                        {zone.bookM3}m³ / <span className="text-slate-900 text-[13px] font-black">{zone.radarM3}m³</span>
                      </p>
                    </div>
                    <div className="pt-1.5 border-t border-slate-100">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-bold text-slate-400 uppercase leading-none">偏差量</span>
                        <span className={cn(
                          "text-[12px] font-black",
                          isAnomaly ? "text-rose-600" : "text-emerald-600"
                        )}>
                          {diff > 0 ? '+' : ''}{diff} ({diffPercent.toFixed(1)}%)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <button className="w-full py-1.5 bg-slate-50/50 hover:bg-[#1677FF]/5 text-[10px] font-bold text-slate-500 hover:text-[#1677FF] transition-colors border-t border-slate-100 flex items-center justify-center gap-1.5 group">
                  历史趋势
                  <TrendingUp className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Historical Trend Section */}
        <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-50 p-1 rounded-md text-emerald-600">
                <TrendingUp className="w-4 h-4" />
              </div>
              <h2 className="text-sm font-black text-slate-900 whitespace-nowrap">库存历史趋势对比</h2>
            </div>
            
            <div className="flex items-center gap-6">
              {/* Stats row integrated into header */}
              <div className="hidden xl:flex items-center gap-6 px-4 py-1 bg-slate-50/50 rounded-lg border border-slate-100">
                {[
                  { label: '均差', value: '1.8%', color: 'text-emerald-600' },
                  { label: '峰偏', value: '54m³', color: 'text-amber-600' },
                  { label: '合规', value: '28/30', color: 'text-[#1677FF]' },
                  { label: '处理', value: '100%', color: 'text-emerald-600' },
                ].map((stat) => (
                  <div key={`stat-v2-${stat.label}`} className="flex items-baseline gap-1.5">
                    <span className="text-[9px] font-bold text-slate-400 uppercase">{stat.label}:</span>
                    <span className={cn("text-[11px] font-black", stat.color)}>{stat.value}</span>
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div className="flex items-center gap-3 px-2 py-1 bg-slate-50 rounded-md border border-slate-200">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-[#1677FF] rounded-sm" />
                  <span className="text-[9px] font-bold text-slate-600">账面</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-0.5 border-t border-dashed border-amber-500" />
                  <span className="text-[9px] font-bold text-slate-600">雷达</span>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[160px] w-full">
            <ResponsiveContainer width="100%" height="100%" id="rc-trend-main-view-v2">
              <AreaChart id="ac-trend-main-view-v2" data={TREND_DATA} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorBookGradViewV2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1677FF" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#1677FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 9, fontWeight: 700, fill: '#64748B' }}
                  dy={4}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 9, fontWeight: 700, fill: '#64748B' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFF', 
                    borderRadius: '6px', 
                    border: '1px solid #E2E8F0', 
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                    padding: '6px'
                  }}
                  itemStyle={{ fontWeight: 'bold', fontSize: '10px', padding: '0' }}
                />
                <Area 
                  key="area-book-v2"
                  type="monotone" 
                  dataKey="book" 
                  stroke="#1677FF" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorBookGradViewV2)" 
                  name="账面"
                  isAnimationActive={false}
                />
                <Area 
                  key="area-radar-v2"
                  type="monotone" 
                  dataKey="radar" 
                  stroke="#F59E0B" 
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  fill="none"
                  name="雷达"
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
