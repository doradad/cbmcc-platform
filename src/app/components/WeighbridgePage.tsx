import React, { useState, useEffect } from 'react';
import { 
  QrCode, 
  Search, 
  Truck, 
  Camera, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Lock, 
  RefreshCw,
  Clock,
  Weight,
  Maximize2,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

interface WeighingHistory {
  date: string;
  weight: number;
}

export function WeighbridgePage() {
  const [isSearching, setIsSearching] = useState(false);
  const [truckIdentified, setTruckIdentified] = useState(false);
  const [currentWeight, setCurrentWeight] = useState(18640);
  const [isStable, setIsStable] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [lockedWeight, setLockedWeight] = useState<number | null>(null);
  const [lockedTime, setLockedTime] = useState<string | null>(null);
  const [fluctuation, setFluctuation] = useState<number[]>(Array(20).fill(0));

  // Simulate weight fluctuation and stability
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isLocked) {
        const change = (Math.random() - 0.5) * 50;
        setCurrentWeight(prev => Math.max(0, Math.round(prev + change)));
        setFluctuation(prev => [...prev.slice(1), Math.abs(change)]);
        
        // Randomly set stability for demo
        if (Math.random() > 0.8) setIsStable(true);
        else if (Math.random() < 0.2) setIsStable(false);
      }
    }, 200);
    return () => clearInterval(interval);
  }, [isLocked]);

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setTruckIdentified(true);
      setIsSearching(false);
    }, 800);
  };

  const handleLock = () => {
    if (isStable) {
      setIsLocked(true);
      setLockedWeight(currentWeight);
      setLockedTime(new Date().toLocaleTimeString());
    }
  };

  const resetWeight = () => {
    setIsLocked(false);
    setLockedWeight(null);
    setLockedTime(null);
  };

  const history: WeighingHistory[] = [
    { date: '2024-03-01', weight: 18420 },
    { date: '2024-02-15', weight: 18700 },
    { date: '2024-01-20', weight: 18550 },
  ];

  const weightDiff = Math.abs(currentWeight - history[0].weight);
  const showWarning = weightDiff > 200;

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      {/* Breadcrumb & Header Area */}
      <div className="px-8 py-4 bg-white border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
          <span>仓储管理</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600">地磅称重</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-black text-slate-900">地磅自动化称重</h1>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg border border-emerald-100 text-[11px] font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              设备在线
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-lg border border-slate-200 text-slate-600 text-xs font-bold shadow-sm">
              <Lock className="w-3.5 h-3.5 text-amber-500" />
              防作弊模式开启
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
              <RefreshCw className="w-4 h-4" />
              刷新状态
            </button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="flex-1 p-8 flex flex-col gap-6 overflow-hidden h-full min-h-0">
        
        {/* Step 1: Truck Lookup */}
        <section className="bg-white rounded-xl p-4 shadow-sm border border-[#E8E8E8] shrink-0">
          <div className="flex items-center gap-4 max-w-5xl">
            <div className="flex-1 relative">
              <input 
                type="text" 
                placeholder="输入提货单号或车牌号..." 
                className="w-full h-11 pl-11 pr-4 bg-[#F5F5F5] border-none rounded-lg focus:ring-2 focus:ring-[#1677FF] transition-all text-[15px] font-medium"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#BFBFBF] w-5 h-5" />
            </div>
            <button className="h-11 px-4 flex items-center gap-2 bg-[#F5F5F5] text-[#595959] rounded-lg hover:bg-[#E8E8E8] transition-colors text-sm">
              <QrCode className="w-5 h-5 text-[#1677FF]" />
              <span className="font-bold">扫描二维码</span>
            </button>
            <button 
              onClick={handleSearch}
              disabled={isSearching}
              className="h-11 px-8 bg-[#1677FF] text-white rounded-lg font-bold hover:bg-[#4096FF] transition-all shadow-lg shadow-[#1677FF]/20 flex items-center justify-center min-w-[120px]"
            >
              {isSearching ? <RefreshCw className="w-5 h-5 animate-spin" /> : '查询车辆'}
            </button>
          </div>
        </section>

        {!truckIdentified ? (
          <div className="flex-1 flex flex-col items-center justify-center text-[#BFBFBF] bg-white rounded-2xl border-2 border-dashed border-[#D9D9D9]">
            <Truck className="w-20 h-20 mb-4 opacity-20" />
            <p className="text-lg">请先识别待称重车辆信息</p>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 grid grid-cols-12 gap-4 min-h-0 h-full overflow-hidden"
          >
            {/* LEFT: Vehicle Info */}
            <div className="col-span-4 flex flex-col min-h-0">
              <div className="bg-white rounded-2xl p-6 border border-[#E8E8E8] shadow-sm flex flex-col h-full overflow-hidden">
                <div className="flex items-center gap-3 mb-6 shrink-0">
                  <div className="w-1 h-5 bg-[#1677FF] rounded-full" />
                  <h2 className="text-[17px] font-bold text-[#262626]">车辆信息</h2>
                </div>

                <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide space-y-6">
                  <div>
                    <label className="text-[12px] text-[#8C8C8C] block mb-2 uppercase tracking-wider">车牌号码</label>
                    <div className="flex items-center gap-3">
                      <div className="bg-[#E6F4FF] border border-[#1677FF] text-[#1677FF] px-4 py-1.5 rounded-lg font-bold text-2xl font-mono">
                        粤A·98765
                      </div>
                      <CheckCircle2 className="w-6 h-6 text-[#52C41A]" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <div className="bg-[#FAFAFA] p-3 rounded-lg border border-[#F0F0F0]">
                      <label className="text-[11px] text-[#8C8C8C] block mb-1">所属客户</label>
                      <p className="text-[15px] font-bold text-[#262626]">华南贸易有限公司</p>
                    </div>
                    <div className="bg-[#FAFAFA] p-3 rounded-lg border border-[#F0F0F0]">
                      <label className="text-[11px] text-[#8C8C8C] block mb-1">运输货物</label>
                      <p className="text-[15px] font-bold text-[#262626]">铝锭 / 计划: 50.000吨</p>
                    </div>
                  </div>

                  <div>
                    <label className="text-[12px] text-[#8C8C8C] block mb-3 uppercase tracking-wider">进场闸机抓拍</label>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="relative aspect-video bg-[#F0F0F0] rounded-lg overflow-hidden group border border-[#F0F0F0]">
                        <img src="https://images.unsplash.com/photo-1586191582056-a15cd117d1bb?q=80&w=400&auto=format&fit=crop" alt="truck front" className="w-full h-full object-cover" />
                        <div className="absolute top-1.5 left-1.5 px-2 py-0.5 bg-black/60 text-white text-[9px] rounded">前置摄像头</div>
                      </div>
                      <div className="relative aspect-video bg-[#F0F0F0] rounded-lg overflow-hidden group border border-[#F0F0F0]">
                        <img src="https://images.unsplash.com/photo-1591768793355-74d75b0efbc9?q=80&w=400&auto=format&fit=crop" alt="truck rear" className="w-full h-full object-cover" />
                        <div className="absolute top-1.5 left-1.5 px-2 py-0.5 bg-black/60 text-white text-[9px] rounded">后置摄像头</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-[#F0F0F0] shrink-0">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[12px] font-bold text-[#595959]">设备连接状态</span>
                    <span className="text-[11px] text-[#52C41A] flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#52C41A]" />
                      正常通讯中
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-[#F5F5F5] p-2 rounded text-center">
                      <p className="text-[9px] text-[#8C8C8C]">传感器 01</p>
                      <p className="text-[12px] font-bold">10.2 mV</p>
                    </div>
                    <div className="flex-1 bg-[#F5F5F5] p-2 rounded text-center">
                      <p className="text-[9px] text-[#8C8C8C]">传感器 02</p>
                      <p className="text-[12px] font-bold">10.4 mV</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Weighing Operation */}
            <div className="col-span-8 flex flex-col min-h-0 h-full gap-4">
              <div className="bg-[#1F1F1F] rounded-2xl p-6 shadow-2xl flex flex-col flex-1 overflow-hidden">
                <div className="flex items-center justify-between mb-6 shrink-0">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#1677FF]" />
                    <h2 className="text-[17px] font-bold text-white tracking-tight">称重终端控制面板</h2>
                  </div>
                  <AnimatePresence>
                    {isStable ? (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="px-3 py-1 bg-[#52C41A]/20 border border-[#52C41A]/50 text-[#52C41A] rounded-full text-[12px] font-bold flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> 读数稳定
                      </motion.div>
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="px-3 py-1 bg-[#FAAD14]/20 border border-[#FAAD14]/50 text-[#FAAD14] rounded-full text-[12px] font-bold flex items-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" /> 数据采集...
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Digital Weight Display Area - Scaled Down */}
                <div className="flex-1 flex flex-col justify-center items-center py-4 relative min-h-0">
                  <div className="text-center relative">
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-[#595959] text-[12px] tracking-widest uppercase font-bold opacity-60">Live Scale Data</div>
                    <div className="flex items-baseline gap-4">
                      <span className={cn(
                        "text-[90px] font-mono font-bold leading-none tracking-tight transition-colors duration-300",
                        isLocked ? "text-[#52C41A]" : "text-white"
                      )}>
                        {isLocked ? lockedWeight?.toLocaleString() : currentWeight.toLocaleString()}
                      </span>
                      <span className="text-3xl font-bold text-[#8C8C8C]">kg</span>
                    </div>
                  </div>

                  {/* Stability Indicator Bar - More Compact */}
                  <div className="w-full max-w-md mt-10 flex items-end justify-center gap-1 h-10">
                    {fluctuation.map((val, i) => (
                      <motion.div 
                        key={i}
                        animate={{ height: `${Math.min(100, (val / 100) * 100)}%` }}
                        className={cn(
                          "w-2.5 rounded-t-sm transition-colors duration-300",
                          isStable ? "bg-[#52C41A]/40" : "bg-[#1677FF]/60"
                        )}
                      />
                    ))}
                  </div>
                </div>

                {/* Anti-fraud & History */}
                <div className="mt-4 space-y-3 shrink-0">
                  {showWarning && !isLocked && (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-[#FAAD14]/10 border border-[#FAAD14]/30 rounded-xl p-3 flex items-center gap-3"
                    >
                      <AlertTriangle className="w-5 h-5 text-[#FAAD14]" />
                      <div className="flex-1">
                        <p className="text-[#FAAD14] font-bold text-[13px]">重量预警：超出正常浮动范围 (+{weightDiff}kg)</p>
                      </div>
                    </motion.div>
                  )}

                  <div className="grid grid-cols-3 gap-3">
                    {history.map((h, i) => (
                      <div key={i} className="bg-[#2A2A2A] p-2.5 rounded-lg border border-[#3A3A3A] flex justify-between items-center">
                        <p className="text-[11px] text-[#8C8C8C]">{h.date.split('-').slice(1).join('/')}</p>
                        <p className="text-[13px] font-bold text-white font-mono">{h.weight.toLocaleString()} kg</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Area */}
                <div className="mt-6 flex gap-4 shrink-0">
                  {!isLocked ? (
                    <button 
                      onClick={handleLock}
                      disabled={!isStable}
                      className={cn(
                        "flex-1 h-16 rounded-xl text-lg font-bold flex items-center justify-center gap-3 transition-all",
                        isStable 
                          ? "bg-[#52C41A] text-white hover:bg-[#73D13D] shadow-lg shadow-[#52C41A]/20" 
                          : "bg-[#313131] text-[#595959] cursor-not-allowed border border-[#434343]"
                      )}
                    >
                      <Lock className="w-5 h-5" />
                      锁定皮重 (稳定后可用)
                    </button>
                  ) : (
                    <div className="flex-1 flex gap-3 h-16">
                      <div className="flex-1 bg-[#52C41A]/10 border border-[#52C41A]/50 rounded-xl flex items-center justify-between px-6 text-[#52C41A]">
                        <div>
                          <p className="text-[10px] opacity-70 uppercase font-bold">Locked Value</p>
                          <p className="text-xl font-black font-mono leading-none mt-1">{lockedWeight?.toLocaleString()} kg</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] opacity-70 font-bold">{lockedTime}</p>
                          <p className="text-[12px] font-bold mt-1">采集成功</p>
                        </div>
                      </div>
                      <button 
                        onClick={resetWeight}
                        className="w-16 bg-[#313131] hover:bg-[#434343] text-white rounded-xl flex items-center justify-center transition-all border border-[#434343]"
                      >
                        <RefreshCw className="w-6 h-6" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom: Auto-captured Snapshots - Compact */}
              <div className="bg-white rounded-2xl p-4 border border-[#E8E8E8] shadow-sm shrink-0">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-[#595959]">
                    <Camera className="w-4 h-4" />
                    <span className="text-[13px] font-bold">称重现场实时取证 (带水印)</span>
                  </div>
                  <button className="text-[11px] text-[#1677FF] font-bold hover:underline flex items-center gap-1">
                    <RefreshCw className="w-3 h-3" /> 刷新取证
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative aspect-[21/9] rounded-lg overflow-hidden border border-[#F0F0F0] bg-[#F5F5F5]">
                    <img src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=600&auto=format&fit=crop" alt="snapshot 1" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 pointer-events-none p-2 flex items-end">
                      <div className="bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-[8px] text-white/90 font-mono border border-white/10 leading-relaxed">
                        TS: {new Date().toLocaleTimeString()} | PL: 粤A·98765 | WT: {currentWeight}kg
                      </div>
                    </div>
                  </div>
                  <div className="relative aspect-[21/9] rounded-lg overflow-hidden border border-[#F0F0F0] bg-[#F5F5F5]">
                    <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=600&auto=format&fit=crop" alt="snapshot 2" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 pointer-events-none p-2 flex items-end">
                      <div className="bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-[8px] text-white/90 font-mono border border-white/10 leading-relaxed">
                        TS: {new Date().toLocaleTimeString()} | ID: SCALE-04 | ST: {isStable ? 'OK' : 'MOV'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
