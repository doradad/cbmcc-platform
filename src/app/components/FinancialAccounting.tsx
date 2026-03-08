import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Download, 
  Calendar, 
  ChevronDown, 
  ArrowUpRight, 
  ArrowDownRight, 
  Info, 
  Receipt, 
  ShieldCheck, 
  FileSpreadsheet, 
  Calculator,
  ChevronRight,
  Filter,
  RotateCcw
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { cn } from '@/lib/utils';

// --- 模拟数据 ---
const REVENUE_CHART_DATA = [
  { month: '10月', rent: 850000, handling: 120000, testing: 45000, storage: 30000, penalty: 12000 },
  { month: '11月', rent: 880000, handling: 150000, testing: 52000, storage: 28000, penalty: 8000 },
  { month: '12月', rent: 920000, handling: 180000, testing: 60000, storage: 35000, penalty: 15000 },
  { month: '1月', rent: 890000, handling: 140000, testing: 48000, storage: 42000, penalty: 5000 },
  { month: '2月', rent: 950000, handling: 210000, testing: 72000, storage: 38000, penalty: 20000 },
  { month: '3月', rent: 1150000, handling: 280000, testing: 85000, storage: 45000, penalty: 12000 },
];

const REVENUE_BREAKDOWN = [
  { category: '仓储租金', amount: '¥ 1,150,000', percent: '62.0%', trend: '+12%', isUp: true },
  { category: '装卸费', amount: '¥ 280,000', percent: '15.1%', trend: '+33%', isUp: true },
  { category: '检测费', amount: '¥ 85,000', percent: '4.6%', trend: '+18%', isUp: true },
  { category: '滞留费', amount: '¥ 45,000', percent: '2.4%', trend: '+8%', isUp: true },
  { category: '违规罚金', amount: '¥ 12,000', percent: '0.6%', trend: '-40%', isUp: false },
];

const FIXED_COSTS = [
  { item: '人员工资', amount: '¥ 450,000' },
  { item: '设备折旧', amount: '¥ 120,000' },
  { item: '水电及物业费', amount: '¥ 55,000' },
];

const VARIABLE_COSTS = [
  { item: '办公耗材', amount: '¥ 12,500' },
  { item: '设备维护/维修', amount: '¥ 68,000' },
  { item: '库内耗损', amount: '¥ 14,500' },
];

// --- 子组件 ---

const Gauge = ({ value }: { value: number }) => {
  const radius = 30; // Slightly smaller to fit compact layout
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center w-16 h-16">
      <svg className="transform -rotate-90 w-full h-full">
        <circle className="text-slate-100" strokeWidth="5" stroke="currentColor" fill="transparent" r={radius} cx="32" cy="32" />
        <circle className="text-[#1677FF]" strokeWidth="5" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap="round" stroke="currentColor" fill="transparent" r={radius} cx="32" cy="32" />
      </svg>
      <span className="absolute text-[12px] font-black text-slate-900">{value}%</span>
    </div>
  );
};

export function FinancialAccounting() {
  const [periodType, setPeriodType] = useState('月度');

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC] overflow-hidden">
      {/* 1. Standard Header (T-shaped architecture) */}
      <div className="px-8 flex flex-col justify-center min-h-[93px] bg-white border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
          <span>财务管理</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600">财务核算</span>
        </div>
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-black text-slate-900">财务核算概览</h1>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
              <Download className="w-4 h-4 text-[#1677FF]" />
              导出财务报告
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#1677FF] text-white rounded-lg text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20">
              <Receipt className="w-4 h-4" />
              发起收支对账
            </button>
          </div>
        </div>
      </div>

      {/* 2. Standard Filter Bar Card (Moved from Header) */}
      <div className="px-6 py-4 shrink-0">
        <div className="bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-200 p-4 flex items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg shrink-0">
              {['月度', '季度', '年度'].map((t) => (
                <button
                  key={t}
                  onClick={() => setPeriodType(t)}
                  className={cn(
                    "px-4 py-1.5 rounded-md text-[13px] font-bold transition-all",
                    periodType === t ? "bg-white text-[#1677FF] shadow-sm" : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
            
            <div className="h-6 w-[1px] bg-slate-200" />
            
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer hover:bg-white hover:border-[#1677FF] transition-all group">
                  <Calendar className="w-4 h-4 text-slate-400 group-hover:text-[#1677FF]" />
                  <span className="text-[13px] font-bold text-slate-600">核算统计期: 2026年 03月</span>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
               </div>
               <div className="flex items-center gap-2">
                 <span className="text-[12px] font-black text-slate-400 uppercase tracking-widest">最近同步: 2026-03-08 09:00</span>
               </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-[13px] font-bold text-slate-600 hover:bg-slate-50 transition-all">
              <RotateCcw className="w-4 h-4" /> 重置
            </button>
            <button className="flex items-center gap-2 px-6 py-2 bg-[#1677FF] text-white rounded-lg text-[13px] font-black hover:bg-[#1677FF]/90 transition-all shadow-md shadow-[#1677FF]/10">
              <Filter className="w-4 h-4" /> 执行核算查询
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden px-6 pb-6 flex flex-col gap-5">
        {/* 3. Core Metrics Row - Tightened padding */}
        <div className="grid grid-cols-4 gap-5 shrink-0">
          <div className="bg-white p-4 lg:p-5 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-[11px] font-black text-slate-400 tracking-widest mb-2 uppercase">收入合计</p>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xl lg:text-2xl font-black text-slate-900 tabular-nums">¥ 1,856,000</p>
                <div className="flex items-center gap-1.5 mt-1 text-emerald-600 font-bold text-[12px]">
                  <ArrowUpRight className="w-3 h-3" /> 8% <span className="text-slate-400 font-medium">环比上月</span>
                </div>
              </div>
              <div className="w-9 h-9 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600"><TrendingUp className="w-5 h-5" /></div>
            </div>
          </div>

          <div className="bg-white p-4 lg:p-5 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-[11px] font-black text-slate-400 tracking-widest mb-2 uppercase">成本合计</p>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xl lg:text-2xl font-black text-slate-900 tabular-nums">¥ 720,000</p>
                <div className="flex items-center gap-1.5 mt-1 text-rose-500 font-bold text-[12px]">
                  <ArrowUpRight className="w-3 h-3" /> 3.2% <span className="text-slate-400 font-medium">环比上月</span>
                </div>
              </div>
              <div className="w-9 h-9 bg-rose-50 rounded-lg flex items-center justify-center text-rose-500"><TrendingDown className="w-5 h-5" /></div>
            </div>
          </div>

          <div className="bg-white p-4 lg:p-5 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-[11px] font-black text-slate-400 tracking-widest mb-2 uppercase">毛利润</p>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xl lg:text-2xl font-black text-[#1677FF] tabular-nums">¥ 1,136,000</p>
                <p className="text-[11px] text-slate-400 font-medium mt-1">预计净利率: 48.2%</p>
              </div>
              <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center text-[#1677FF]"><Calculator className="w-5 h-5" /></div>
            </div>
          </div>

          <div className="bg-white p-4 lg:p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-[11px] font-black text-slate-400 tracking-widest mb-2 uppercase">毛利率</p>
              <p className="text-2xl lg:text-3xl font-black text-slate-900 tabular-nums">61.2%</p>
              <p className="text-[11px] text-slate-400 font-medium mt-1">行业均值: 55.0%</p>
            </div>
            <Gauge value={61.2} />
          </div>
        </div>

        {/* 4. Main Content Area - Scrollable but fits one screen */}
        <div className="flex-1 grid grid-cols-2 gap-5 overflow-hidden min-h-0">
          
          {/* Left Column: Revenue & Costs */}
          <div className="flex flex-col gap-5 overflow-hidden">
            {/* Revenue Details */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col flex-1 min-h-0">
              <div className="px-6 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/30 shrink-0">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-[#1677FF]" />
                  <h3 className="text-[14px] font-black text-slate-900">收入明细详情</h3>
                </div>
                <button className="text-[11px] font-black text-[#1677FF] hover:underline uppercase tracking-tight">趋势对比</button>
              </div>
              <div className="p-5 overflow-y-auto flex-1 flex flex-col gap-4 custom-scrollbar">
                <div className="h-[180px] shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={REVENUE_CHART_DATA} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} tickFormatter={(v) => `${v/10000}W`} />
                      <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                      <Legend iconType="circle" wrapperStyle={{ paddingTop: '5px', fontSize: '10px', fontWeight: 700 }} />
                      <Bar dataKey="rent" name="租金" stackId="a" fill="#1677FF" />
                      <Bar dataKey="handling" name="装卸" stackId="a" fill="#3B82F6" />
                      <Bar dataKey="testing" name="检测" stackId="a" fill="#60A5FA" />
                      <Bar dataKey="storage" name="滞留" stackId="a" fill="#93C5FD" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="border border-slate-100 rounded-xl overflow-hidden shrink-0">
                  <table className="w-full text-left text-[11px]">
                    <thead className="bg-slate-50 border-b border-slate-100">
                      <tr>
                        <th className="px-3 py-2 font-black text-slate-400 uppercase">收入类别</th>
                        <th className="px-3 py-2 font-black text-slate-400 uppercase text-right">结算金额</th>
                        <th className="px-3 py-2 font-black text-slate-400 uppercase text-right">占比</th>
                        <th className="px-3 py-2 font-black text-slate-400 uppercase text-right">趋势</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {REVENUE_BREAKDOWN.map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-3 py-1.5 font-bold text-slate-700">{item.category}</td>
                          <td className="px-3 py-1.5 font-black text-slate-900 text-right font-mono">{item.amount}</td>
                          <td className="px-3 py-1.5 font-bold text-slate-500 text-right">{item.percent}</td>
                          <td className={cn("px-3 py-1.5 text-right font-black", item.isUp ? "text-emerald-600" : "text-rose-500")}>{item.trend}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Cost Details */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col flex-1 min-h-0">
              <div className="px-6 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/30 shrink-0">
                <div className="flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-rose-500" />
                  <h3 className="text-[14px] font-black text-slate-900">成本支出明细</h3>
                </div>
                <div className="flex items-center gap-1.5 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                  <Info className="w-3 h-3 text-blue-600" />
                  <span className="text-[9px] font-black text-blue-700 uppercase">系统自动摊销</span>
                </div>
              </div>
              <div className="p-5 overflow-y-auto flex-1 grid grid-cols-2 gap-5 custom-scrollbar">
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase">固定支出</h4>
                    <span className="text-[12px] font-black text-slate-900 font-mono">¥ 625,000</span>
                  </div>
                  <div className="space-y-1.5">
                    {FIXED_COSTS.map((c, i) => (
                      <div key={i} className="flex justify-between items-center bg-slate-50/50 p-2 rounded-lg border border-slate-100/50">
                        <span className="text-[11px] font-bold text-slate-600">{c.item}</span>
                        <span className="text-[11px] font-black text-slate-900 font-mono">{c.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase">变动支出</h4>
                    <span className="text-[12px] font-black text-slate-900 font-mono">¥ 95,000</span>
                  </div>
                  <div className="space-y-1.5">
                    {VARIABLE_COSTS.map((c, i) => (
                      <div key={i} className="flex justify-between items-center bg-slate-50/50 p-2 rounded-lg border border-slate-100/50">
                        <span className="text-[11px] font-bold text-slate-600">{c.item}</span>
                        <span className="text-[11px] font-black text-slate-900 font-mono">{c.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Tax & Reports */}
          <div className="flex flex-col gap-5 overflow-hidden">
            {/* Tax Section */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col flex-1 min-h-0">
              <div className="px-6 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/30 shrink-0">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <h3 className="text-[14px] font-black text-slate-900">税务核算与合规</h3>
                </div>
                <button className="text-[11px] font-black text-[#1677FF] hover:underline flex items-center gap-1">税务报表 <ChevronRight className="w-3.5 h-3.5" /></button>
              </div>
              <div className="p-5 flex-1 flex flex-col gap-5 justify-between">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 mb-1 uppercase tracking-tight">增值税预估</p>
                    <p className="text-[17px] font-black text-slate-900 font-mono">¥ 102,450</p>
                  </div>
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 mb-1 uppercase tracking-tight">所得税预估</p>
                    <p className="text-[17px] font-black text-slate-900 font-mono">¥ 84,320</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-emerald-600 border border-emerald-100"><ShieldCheck className="w-6 h-6" /></div>
                    <div>
                      <p className="text-[13px] font-black text-emerald-900 leading-tight">发票进销项匹配</p>
                      <p className="text-[11px] font-bold text-emerald-600">合规状态: 优 (已全额匹配)</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="px-2 py-0.5 bg-emerald-500 text-white rounded-md text-[10px] font-black">已校验</span>
                    <span className="text-[9px] font-bold text-slate-400">2026-03-08</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Reports Section */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col flex-1 min-h-0">
              <div className="px-6 py-3 border-b border-slate-100 bg-slate-50/30 shrink-0">
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="w-5 h-5 text-[#1677FF]" />
                  <h3 className="text-[14px] font-black text-slate-900">多维度核算报表导出</h3>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col gap-5 overflow-y-auto custom-scrollbar">
                <div className="space-y-2.5">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">报表项</p>
                  <div className="grid grid-cols-2 gap-y-2.5 gap-x-4">
                    {['收入核算', '成本核算', '利润分析', '租金收支', '税务汇总', '费用分摊'].map((report, i) => (
                      <label key={i} className="flex items-center gap-2.5 cursor-pointer group">
                        <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-[#1677FF] focus:ring-[#1677FF]" />
                        <span className="text-[12px] font-bold text-slate-600 group-hover:text-[#1677FF] transition-colors">{report}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-2.5">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">输出选项</p>
                  <div className="flex gap-8">
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input type="radio" name="reportFormat" defaultChecked className="w-4 h-4 border-slate-300 text-[#1677FF]" />
                      <span className="text-[12px] font-black text-slate-800 font-mono">EXCEL (.xlsx)</span>
                    </label>
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input type="radio" name="reportFormat" className="w-4 h-4 border-slate-300 text-[#1677FF]" />
                      <span className="text-[12px] font-black text-slate-800 font-mono">PDF (.pdf)</span>
                    </label>
                  </div>
                </div>

                <button className="w-full mt-auto py-3 bg-[#1677FF] text-white rounded-xl text-[14px] font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20 flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" /> 生成导出队列
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FinancialAccounting;
