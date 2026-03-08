import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft,
  MapPin, 
  Building2, 
  PlayCircle, 
  Clock, 
  ShieldAlert,
  Activity,
  Zap,
  Check,
  Camera,
  Tv,
  User,
  Filter,
  CheckCircle2,
  ArrowLeft,
  FileText,
  Play,
  Info
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from 'recharts';
import { useNavigate } from 'react-router';
import { cn } from '@/lib/utils';
import { ImageWithFallback } from './figma/ImageWithFallback';
import monitoringSnap from 'figma:asset/e0d99379946fab4a00298061c4b909345b75af89.png';

// --- Types ---
type AlertLevel = 'high' | 'medium' | 'low' | 'closed';

interface Alert {
  id: string;
  title: string;
  level: AlertLevel;
  type: string;
  timestamp: string;
  countdown: string;
  description: string;
  area: string;
  owner: string;
  responsible: string;
}

// --- Mock Data ---
const MOCK_ALERTS: Alert[] = [
  {
    id: 'MON-2026-0158',
    title: '货物擅自移动预警',
    level: 'high',
    type: '货物异常',
    timestamp: '2026-03-05 14:23:45',
    countdown: '01:23:45',
    description: 'A区-B-023库位检测到货物位移异常，位移距离超过30cm，且未关联任何出库申请单。系统已自动锁定相关库位。',
    area: '仓储A区-023',
    owner: '华南贸易有限公司',
    responsible: '李监察员'
  },
  {
    id: 'MON-2026-0162',
    title: '地磅称重数值大幅波动',
    level: 'medium',
    type: '设备故障',
    timestamp: '2026-03-05 16:45:12',
    countdown: '03:45:12',
    description: '3号地磅在空载状态下出现 ±50kg 的数值波动，疑似传感器受到强电磁干扰或底座松动。',
    area: '进场称重区',
    owner: '国林物流',
    responsible: '王技术员'
  },
  {
    id: 'MON-2026-0145',
    title: '出库单据与实物不符',
    level: 'low',
    type: '单据问题',
    timestamp: '2026-03-05 18:00:00',
    countdown: '08:00:00',
    description: 'B区-C-102库位出库扫码结果显示品种规格为“冷轧卷”，但系统预登记为“热轧卷”，已拦截。',
    area: '仓储B区-102',
    owner: '中材实业',
    responsible: '陈理理理员'
  }
];

const RADAR_DATA = [
  { subject: '位移偏差', A: 120, B: 30, fullMark: 150 },
  { subject: '重量波动', A: 98, B: 20, fullMark: 150 },
  { subject: '环境温度', A: 86, B: 85, fullMark: 150 },
  { subject: '红外阈值', A: 99, B: 40, fullMark: 150 },
  { subject: '单据匹配', A: 45, B: 140, fullMark: 150 },
];

export function AnomalyAlertCenter() {
  const navigate = useNavigate();
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [isHandling, setIsHandling] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="flex flex-col h-screen bg-[#F0F2F5] overflow-hidden">
      {/* 1. Header (强制 min-h-[93px]) */}
      <header className="px-8 flex flex-col justify-center min-h-[93px] bg-white border-b border-[#E8E8E8] shrink-0 z-50">
        <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
          <span>监察管理</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600 font-bold">异常预警</span>
        </div>
        <div className="flex items-center justify-between">
          <h1 className="text-[20px] font-black text-slate-900">异常预警中心</h1>
          <button 
            onClick={() => navigate('/alert-screen')}
            className="flex items-center gap-2 px-4 py-2 bg-[#051139] text-[#1677FF] rounded-lg text-sm font-black border border-[#1677FF]/30 hover:bg-[#1677FF]/10 transition-all shadow-sm"
          >
            <Tv className="w-4 h-4" />
            预警大屏
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden px-6 pt-4 relative">
        
        {/* 2. Screening Card */}
        <div className="bg-white rounded-xl border border-[#E8E8E8] p-5 mb-4 shadow-sm shrink-0 z-10">
          <div className="grid grid-cols-12 gap-4 items-end">
            <div className="col-span-3">
              <label className="text-[13px] font-black text-slate-800 mb-2 block uppercase tracking-tight">预警内容 / 编号</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="搜索单号或关键字" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-[#F5F7FA] border border-[#D9D9D9] rounded-lg text-[13px] font-bold focus:outline-none focus:border-[#1677FF] transition-all"
                />
              </div>
            </div>
            <div className="col-span-2">
              <label className="text-[13px] font-black text-slate-800 mb-2 block uppercase tracking-tight">预警级别</label>
              <select className="w-full px-3 py-2 bg-[#F5F7FA] border border-[#D9D9D9] rounded-lg text-[13px] font-bold focus:outline-none focus:border-[#1677FF] appearance-none cursor-pointer">
                <option>全部级别</option>
                <option>高危</option>
                <option>中危</option>
                <option>低危</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="text-[13px] font-black text-slate-800 mb-2 block uppercase tracking-tight">预警类型</label>
              <select className="w-full px-3 py-2 bg-[#F5F7FA] border border-[#D9D9D9] rounded-lg text-[13px] font-bold focus:outline-none focus:border-[#1677FF] appearance-none cursor-pointer">
                <option>全部类型</option>
                <option>货物异常</option>
                <option>设备故障</option>
                <option>单据问题</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="text-[13px] font-black text-slate-800 mb-2 block uppercase tracking-tight">处置状态</label>
              <select className="w-full px-3 py-2 bg-[#F5F7FA] border border-[#D9D9D9] rounded-lg text-[13px] font-bold focus:outline-none focus:border-[#1677FF] appearance-none cursor-pointer">
                <option>待处置</option>
                <option>处理中</option>
                <option>已完成</option>
              </select>
            </div>
            <div className="col-span-3 flex gap-2">
              <button className="flex-1 bg-[#1677FF] text-white py-2 rounded-lg font-black text-[14px] flex items-center justify-center gap-2 hover:bg-[#1677FF]/90 transition-all shadow-md shadow-[#1677FF]/20">
                <Filter className="w-4 h-4" /> 查询
              </button>
              <button 
                onClick={() => setSearchTerm("")}
                className="w-24 bg-white border border-[#D9D9D9] text-slate-600 py-2 rounded-lg font-black text-[14px] flex items-center justify-center gap-2 hover:bg-slate-50 transition-all"
              >
                <RotateCcw className="w-4 h-4" /> 重置
              </button>
            </div>
          </div>
        </div>

        {/* 3. Alert List */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 custom-scrollbar pb-24">
          {MOCK_ALERTS
            .filter(a => a.id.toLowerCase().includes(searchTerm.toLowerCase()) || a.title.toLowerCase().includes(searchTerm.toLowerCase()))
            .map((alert) => (
              <AlertCardItem 
                key={`alert-item-card-${alert.id}`} 
                alert={alert} 
                onHandle={() => {
                  setSelectedAlert(alert);
                  setIsHandling(true);
                }}
                onDetail={() => {
                  setSelectedAlert(alert);
                  setIsHandling(false);
                }}
              />
            ))}
        </div>

        {/* 4. Pagination */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#E8E8E8] px-8 py-4 flex justify-between items-center z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
          <div className="text-[13px] font-black text-slate-500">
            共 {MOCK_ALERTS.length} 条预警记录 · 每页显示 10 条
          </div>
          <div className="flex items-center gap-2">
            <button className="p-1.5 border border-[#D9D9D9] rounded-lg hover:bg-[#F5F7FA] text-slate-400 transition-colors" disabled>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 bg-[#1677FF] text-white rounded-lg text-[13px] font-black shadow-lg shadow-[#1677FF]/20">1</button>
            <button className="p-1.5 border border-[#D9D9D9] rounded-lg hover:bg-[#F5F7FA] text-slate-400 transition-colors" disabled>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedAlert && (
          <AlertSideDrawer 
            key={`drawer-alert-${selectedAlert.id}`}
            alert={selectedAlert} 
            isHandling={isHandling}
            onClose={() => {
              setSelectedAlert(null);
              setIsHandling(false);
            }} 
            onStartHandling={() => setIsHandling(true)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function AlertCardItem({ alert, onHandle, onDetail }: { alert: Alert, onHandle: () => void, onDetail: () => void }) {
  const levelStyles = {
    high: { accent: 'bg-[#F5222D]', label: 'bg-[#FFF1F0] text-[#F5222D]', chip: '高危告警', countdown: 'bg-[#F5222D] text-white' },
    medium: { accent: 'bg-[#FAAD14]', label: 'bg-[#FFFBE6] text-[#FAAD14]', chip: '中危预警', countdown: 'bg-[#FFF7E6] text-[#FA8C16]' },
    low: { accent: 'bg-[#1890FF]', label: 'bg-[#E6F7FF] text-[#1890FF]', chip: '低危提醒', countdown: 'bg-[#E6F7FF] text-[#1890FF]' },
    closed: { accent: 'bg-slate-300', label: 'bg-slate-100 text-slate-500', chip: '已归档', countdown: 'bg-slate-100 text-slate-500' }
  };

  const style = levelStyles[alert.level];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl border border-[#E8E8E8] shadow-sm flex overflow-hidden group hover:shadow-md transition-all h-[180px]"
    >
      <div className={cn("w-1.5 shrink-0", style.accent)} />
      <div className="flex-1 p-6 flex justify-between">
        <div className="flex-1 flex flex-col justify-between pr-8 border-r border-[#F0F0F0]">
          <div>
            <div className="flex items-center gap-3 mb-2.5">
              <span className={cn("px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider", style.label)}>
                ● {style.chip}
              </span>
              <h3 className="text-[17px] font-black text-slate-900 leading-none">{alert.title}</h3>
              <span className="text-[12px] font-bold text-slate-400 tracking-tight">#{alert.id}</span>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-black text-slate-400 mb-1 uppercase tracking-widest leading-none">异常情况描述</p>
                <p className="text-[14px] font-bold text-slate-700 line-clamp-1 leading-relaxed">{alert.description}</p>
              </div>
              <div className="flex items-center gap-10">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">监测区域</span>
                  <div className="flex items-center gap-1.5 mt-1.5 text-[#1677FF]"><MapPin className="w-3.5 h-3.5" /><span className="text-[13px] font-black">{alert.area}</span></div>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">权属主体</span>
                  <div className="flex items-center gap-1.5 mt-1.5 text-slate-700"><Building2 className="w-3.5 h-3.5 text-slate-400" /><span className="text-[13px] font-black">{alert.owner}</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-[340px] pl-8 flex flex-col justify-between relative">
          <div className="absolute top-0 right-0 flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-slate-400 text-[12px] font-black"><Clock className="w-3.5 h-3.5" />{alert.timestamp}</div>
            <div className={cn("px-3 py-1.5 rounded-lg text-[11px] font-black flex items-center gap-2 shadow-sm", style.countdown)}><Clock className="w-3.5 h-3.5" />剩余: {alert.countdown}</div>
          </div>
          <div className="flex items-center gap-3 mt-10">
            <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 ring-4 ring-slate-50 shadow-inner overflow-hidden border border-slate-200"><User className="w-6 h-6" /></div>
            <div className="flex flex-col"><span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">网格处置员</span><span className="text-[16px] font-black text-slate-900 mt-1">{alert.responsible}</span></div>
          </div>
          <div className="flex gap-2 justify-end">
            <button onClick={onHandle} className="px-6 py-1.5 bg-[#1677FF] text-white rounded-lg text-[13px] font-black shadow-lg shadow-[#1677FF]/20 hover:bg-[#1677FF]/90 transition-all">立即处置</button>
            <button onClick={onDetail} className="px-4 border border-[#D9D9D9] text-slate-600 py-1.5 rounded-lg text-[13px] font-black hover:bg-slate-50 transition-all">详情</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function AlertSideDrawer({ alert, isHandling, onClose, onStartHandling }: { alert: Alert, isHandling: boolean, onClose: () => void, onStartHandling: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex justify-end"
      onClick={onClose}
    >
      <motion.div 
        initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="w-[840px] bg-white h-full shadow-2xl flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-8 h-[74px] border-b border-slate-100 flex items-center justify-between shrink-0 bg-white sticky top-0 z-20">
          <div className="flex items-center gap-5">
            <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-slate-400" />
            </button>
            <div className="flex items-center gap-3">
              <span className="text-[13px] font-black text-slate-400 tracking-tight">#{alert.id}</span>
              <span className="px-2 py-0.5 bg-rose-50 text-rose-500 rounded text-[10px] font-black">高危</span>
              <h2 className="text-[20px] font-black text-slate-900 tracking-tight">{alert.title}</h2>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-5 py-2.5 border border-slate-200 rounded-lg text-sm font-black text-slate-600 hover:bg-slate-50 transition-all">
              导出预警报告
            </button>
            <button className="px-5 py-2.5 bg-[#1677FF] text-white rounded-lg text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20">
              提交处置结果
            </button>
          </div>
        </div>

        {/* 内容区 */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar space-y-10">
          <div className="grid grid-cols-2 gap-8">
            {/* 左列 */}
            <div className="space-y-10">
              <section className="space-y-4">
                <div className="flex items-center gap-2 text-slate-400">
                  <Info className="w-4 h-4" />
                  <span className="text-[13px] font-black uppercase tracking-widest">异常详情</span>
                </div>
                <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-slate-100 space-y-6">
                  <div>
                    <label className="text-[11px] font-black text-slate-400 block mb-1 uppercase tracking-widest">预警类型</label>
                    <span className="text-[15px] font-black text-slate-900">{alert.type}</span>
                  </div>
                  <div>
                    <label className="text-[11px] font-black text-slate-400 block mb-1 uppercase tracking-widest">发生时间</label>
                    <span className="text-[15px] font-black text-slate-900">{alert.timestamp}</span>
                  </div>
                  <div>
                    <label className="text-[11px] font-black text-slate-400 block mb-1 uppercase tracking-widest">详细描述</label>
                    <p className="text-[14px] font-bold text-slate-600 leading-relaxed">{alert.description}</p>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-2 text-slate-400">
                  <PlayCircle className="w-4 h-4" />
                  <span className="text-[13px] font-black uppercase tracking-widest">监控抓拍</span>
                </div>
                <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl group border-4 border-white">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1627915589334-14a3c3e3a741?auto=format&fit=crop&q=80&w=800" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    alt="Surveillance view" 
                  />
                  <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                     <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 cursor-pointer hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 text-white fill-white ml-1" />
                     </div>
                  </div>
                  <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md rounded text-[10px] font-black text-white tracking-widest uppercase border border-white/10">LIVE FEEDBACK • A-ZONE-023</div>
                </div>
              </section>
            </div>

            {/* 右列 */}
            <div className="space-y-6">
              <section className="space-y-4">
                <div className="flex items-center gap-2 text-slate-400">
                  <Search className="w-4 h-4" />
                  <span className="text-[13px] font-black uppercase tracking-widest">数据核对（雷达特征）</span>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-slate-100 flex flex-col items-center">
                  <div className="h-[280px] w-full">
                    <ResponsiveContainer width="100%" height="100%" id={`radar-cont-drawer-${alert.id}`}>
                      <RadarChart id={`radar-chart-drawer-${alert.id}`} cx="50%" cy="50%" outerRadius="80%" data={RADAR_DATA}>
                        <PolarGrid key={`polar-grid-${alert.id}`} stroke="#F1F5F9" />
                        <PolarAngleAxis key={`polar-angle-${alert.id}`} dataKey="subject" tick={{ fill: '#64748B', fontSize: 12, fontWeight: 800 }} />
                        <PolarRadiusAxis key={`polar-radius-${alert.id}`} angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                        <Radar
                          key={`radar-a-drawer-${alert.id}`}
                          name="实测值"
                          dataKey="A"
                          stroke="#F5222D"
                          fill="#F5222D"
                          fillOpacity={0.3}
                          isAnimationActive={false}
                        />
                        <Radar
                          key={`radar-b-drawer-${alert.id}`}
                          name="基准值"
                          dataKey="B"
                          stroke="#1677FF"
                          fill="#1677FF"
                          fillOpacity={0.1}
                          isAnimationActive={false}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </section>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#FFF1F0] border border-[#FFCCC7] rounded-2xl p-5 flex flex-col">
                  <span className="text-[12px] font-black text-[#F5222D] mb-1 uppercase tracking-widest">最大偏差率</span>
                  <span className="text-[32px] font-black text-[#CF1322]">32.4%</span>
                </div>
                <div className="bg-[#F0F5FF] border border-[#ADC6FF] rounded-2xl p-5 flex flex-col">
                  <span className="text-[12px] font-black text-[#1677FF] mb-1 uppercase tracking-widest">置信度</span>
                  <span className="text-[32px] font-black text-[#003EB3]">98%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[1px] bg-slate-100 w-full" />

          <section className="space-y-8">
            <div className="flex items-center gap-2 text-slate-800">
              <FileText className="w-5 h-5 text-[#1677FF]" />
              <span className="text-[16px] font-black">预警处置流程</span>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[14px] font-black text-slate-900">1. 核查记录</h3>
                <button className="flex items-center gap-1.5 text-[#1677FF] text-[13px] font-black hover:underline transition-all">
                  <Camera className="w-4 h-4" /> 拍照核实
                </button>
              </div>
              <textarea placeholder="请输入现场核查具体情况描述..." className="w-full h-24 p-5 bg-[#F8FAFC] border border-slate-200 rounded-2xl text-[14px] font-bold focus:outline-none focus:border-[#1677FF] transition-all resize-none shadow-sm" />
            </div>
            <div className="space-y-4">
              <h3 className="text-[14px] font-black text-slate-900">2. 处置措施</h3>
              <div className="grid grid-cols-5 gap-3">
                 {['正常', '暂停出库', '调整库位', '上报主管', '其他'].map((action) => (
                   <button key={action} className="py-3 bg-white border border-slate-200 rounded-xl text-[13px] font-black text-slate-600 hover:border-[#1677FF] hover:text-[#1677FF] hover:bg-blue-50/50 transition-all shadow-sm">{action}</button>
                 ))}
              </div>
            </div>
            <div className="space-y-4 pb-10">
              <h3 className="text-[14px] font-black text-slate-900">3. 处置结果补充</h3>
              <textarea placeholder="补充其他需要说明的情况..." className="w-full h-24 p-5 bg-[#F8FAFC] border border-slate-200 rounded-2xl text-[14px] font-bold focus:outline-none focus:border-[#1677FF] transition-all resize-none shadow-sm" />
            </div>
          </section>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default AnomalyAlertCenter;
