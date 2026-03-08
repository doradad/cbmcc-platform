import React, { useState, useEffect } from "react";
import {
  Clock,
  RefreshCw,
  Plus,
  Truck,
  ArrowRight,
  CheckCircle2,
  Clock4,
  Monitor,
  Scale,
  CreditCard,
  User,
  Package,
  AlertCircle,
  TrendingUp,
  MoreVertical,
  ChevronRight,
  Maximize2,
  Timer,
  CheckCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";

// --- Types ---

interface TruckInfo {
  id: string;
  queueNo: string;
  plateNo: string;
  customer: string;
  cargo: string;
  quantity: string;
  appointedTime: string;
  waitTime: number; // seconds
  status: "Waiting" | "Loading" | "Weighing" | "Clearing";
  bayId?: string;
  startTime?: string;
  progress?: number;
  weight?: string;
  amount?: string;
  payStatus?: "Paid" | "Unpaid";
}

// --- Mock Data ---

const INITIAL_WAITING: TruckInfo[] = [
  { id: "1", queueNo: "#003", plateNo: "粤A·12345", customer: "华南贸易有限公司", cargo: "电解铝锭", quantity: "50吨", appointedTime: "10:30", waitTime: 1395, status: "Waiting" },
  { id: "2", queueNo: "#004", plateNo: "苏B·88990", customer: "金发科技", cargo: "聚丙烯颗粒", quantity: "32吨", appointedTime: "11:00", waitTime: 840, status: "Waiting" },
  { id: "3", queueNo: "#005", plateNo: "浙C·Q7721", customer: "万华化学", cargo: "化工原料", quantity: "45吨", appointedTime: "11:15", waitTime: 320, status: "Waiting" },
  { id: "4", queueNo: "#006", plateNo: "鲁A·56565", customer: "远大石化", cargo: "合成橡胶", quantity: "28吨", appointedTime: "11:30", waitTime: 120, status: "Waiting" },
];

const LOADING_BAYS = [
  { id: "A1", truck: { id: "10", queueNo: "#001", plateNo: "粤B·V5678", cargo: "铝锭", quantity: "40吨", startTime: "10:15", progress: 85, status: "Loading" } as TruckInfo },
  { id: "A2", truck: { id: "11", queueNo: "#002", plateNo: "粤A·8U221", cargo: "硅粉", quantity: "25吨", startTime: "10:45", progress: 40, status: "Loading" } as TruckInfo },
  { id: "B1", truck: null as TruckInfo | null },
];

const CLEARING_LIST: TruckInfo[] = [
  { id: "20", queueNo: "#998", plateNo: "粤C·77665", customer: "中建材贸易", cargo: "电解铝", quantity: "30吨", status: "Clearing", amount: "¥ 45,200.00", payStatus: "Paid" },
  { id: "21", queueNo: "#999", plateNo: "浙A·33210", customer: "恒力石化", cargo: "聚乙烯", quantity: "50吨", status: "Clearing", amount: "¥ 128,400.00", payStatus: "Unpaid" },
];

// --- Sub-components ---

const formatDuration = (seconds: number) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return [h, m, s].map((v) => v.toString().padStart(2, "0")).join(":");
};

const QueueCard = ({ truck }: { truck: TruckInfo }) => (
  <motion.div
    layout
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    className="bg-white rounded-xl border border-[#F0F0F0] p-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
  >
    <div className="flex justify-between items-start mb-2">
      <div className="flex items-center gap-3">
        <span className="text-[20px] font-bold text-[#1677FF] font-mono leading-none">{truck.queueNo}</span>
        <div className="flex flex-col">
          <span className="text-[14px] font-bold text-[#262626] font-mono">{truck.plateNo}</span>
          <span className="text-[11px] text-[#8C8C8C]">预约: {truck.appointedTime}</span>
        </div>
      </div>
      <button className="px-4 py-1.5 bg-[#1677FF] text-white rounded-lg text-[13px] font-bold hover:bg-[#4096FF] shadow-lg shadow-[#1677FF]/20 opacity-0 group-hover:opacity-100 transition-opacity">
        叫号
      </button>
    </div>
    
    <div className="grid grid-cols-2 gap-2 border-t border-[#F5F5F5] pt-2 mt-2">
      <div className="flex items-center gap-1.5 text-[12px] text-[#595959]">
        <User className="w-3.5 h-3.5 text-[#BFBFBF]" />
        <span className="truncate">{truck.customer}</span>
      </div>
      <div className="flex items-center gap-1.5 text-[12px] text-[#595959]">
        <Package className="w-3.5 h-3.5 text-[#BFBFBF]" />
        <span>{truck.cargo} / {truck.quantity}</span>
      </div>
    </div>

    <div className="flex items-center justify-between mt-2">
      <div className="flex items-center gap-1 text-[12px] text-[#FAAD14] font-mono font-medium">
        <Timer className="w-3.5 h-3.5" />
        {formatDuration(truck.waitTime)}
      </div>
      <span className="px-2 py-0.5 rounded bg-[#F5F5F5] text-[#8C8C8C] text-[11px]">等待叫号</span>
    </div>
  </motion.div>
);

const LoadingBayCard = ({ bayId, truck, onComplete }: { bayId: string; truck: TruckInfo | null; onComplete: () => void }) => (
  <div className={cn(
    "rounded-2xl border-2 p-5 transition-all flex flex-col justify-between flex-1 min-h-0",
    truck ? "bg-white border-[#1677FF]/20 shadow-lg shadow-[#1677FF]/5" : "bg-[#F5F5F5]/50 border-dashed border-[#D9D9D9]"
  )}>
    <div className="flex justify-between items-start">
      <div className="space-y-1">
        <span className={cn(
          "px-3 py-1 rounded-full text-[12px] font-bold uppercase tracking-wider",
          truck ? "bg-[#1677FF] text-white" : "bg-[#D9D9D9] text-[#8C8C8C]"
        )}>
          {bayId} 车位
        </span>
        {truck && <h3 className="text-[18px] font-bold text-[#262626] font-mono mt-1">{truck.plateNo}</h3>}
      </div>
      {truck && <Truck className="w-6 h-6 text-[#1677FF] opacity-20" />}
    </div>

    {truck ? (
      <div className="flex-1 flex flex-col justify-end space-y-3 pt-2">
        <div className="space-y-2">
          <div className="flex justify-between text-[12px]">
            <span className="text-[#8C8C8C] truncate max-w-[160px]">{truck.cargo} / {truck.quantity}</span>
            <span className="text-[#1677FF] font-bold">{truck.progress}%</span>
          </div>
          <div className="w-full h-2.5 bg-[#F0F2F5] rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${truck.progress}%` }}
              className="h-full bg-[#1677FF] relative"
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse" />
            </motion.div>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-[#595959]">
            <span className="flex items-center gap-1"><Clock4 className="w-3.5 h-3.5" /> {truck.startTime}</span>
            <span className="flex items-center gap-1 text-[#52C41A]"><CheckCircle2 className="w-3.5 h-3.5" /> 装货中</span>
          </div>
        </div>
        <button 
          onClick={onComplete}
          className="w-full py-2 bg-[#52C41A] text-white rounded-xl font-bold text-[13px] hover:bg-[#73D13D] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#52C41A]/20"
        >
          <CheckCircle className="w-4 h-4" /> 完成装车
        </button>
      </div>
    ) : (
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-2 opacity-40">
        <Monitor className="w-8 h-8 text-[#BFBFBF]" />
        <p className="text-[13px] text-[#8C8C8C]">空闲车位</p>
      </div>
    )}
  </div>
);

export const DispatchScreen: React.FC = () => {
  const [time, setTime] = useState(new Date());
  const [waitingList, setWaitingList] = useState(INITIAL_WAITING);
  const [bays, setBays] = useState(LOADING_BAYS);
  const [clearingList, setClearingList] = useState(CLEARING_LIST);
  const [scaleWeight, setScaleWeight] = useState(18400);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
      setWaitingList(prev => prev.map(t => ({ ...t, waitTime: t.waitTime + 1 })));
      // Simulate scale fluctuation
      setScaleWeight(prev => prev + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 5));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex-1 flex flex-col overflow-hidden select-none bg-[#F8F9FB] h-full">
      {/* Breadcrumb & Header Bar */}
      <div className="px-8 py-4 bg-white border-b border-slate-200 shrink-0 z-50">
        <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
          <span>仓储管理</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600">装车提货</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-black text-slate-900">装车提货调度大屏</h1>
            <div className="h-4 w-[1px] bg-slate-200" />
            <div className="flex items-center gap-2 text-slate-500 font-bold">
              <Clock className="w-4 h-4 text-[#1677FF]" />
              <span className="text-sm font-mono tracking-wider">
                {time.toLocaleDateString()} {time.toLocaleTimeString()}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
              <Maximize2 className="w-4 h-4" />
              全屏显示
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#1677FF] text-white rounded-lg text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20">
              <Plus className="w-4 h-4" />
              手动叫号
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 grid grid-cols-12 gap-6 p-6 min-h-0">
        
        {/* LEFT COLUMN: Queue (35%) */}
        <div className="col-span-4 flex flex-col gap-4 min-h-0">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-[18px] font-bold text-[#262626] flex items-center gap-2">
              排队等待区
              <span className="bg-[#1677FF]/10 text-[#1677FF] px-2 py-0.5 rounded-lg text-[13px]">{waitingList.length} 辆</span>
            </h2>
            <button className="text-[13px] text-[#1677FF] font-medium hover:underline">查看全部队列</button>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 space-y-3 scrollbar-hide">
            {waitingList.map(truck => (
              <QueueCard key={truck.id} truck={truck} />
            ))}
          </div>
        </div>

        {/* CENTER COLUMN: Loading (30%) */}
        <div className="col-span-4 flex flex-col gap-4 min-h-0">
          <h2 className="text-[18px] font-bold text-[#262626] px-2 shrink-0">
            装货作业中
            <span className="text-[13px] text-[#8C8C8C] font-normal ml-2">活跃装车位: 3</span>
          </h2>
          <div className="flex-1 flex flex-col gap-4 min-h-0">
            {bays.map(bay => (
              <LoadingBayCard 
                key={bay.id} 
                bayId={bay.id} 
                truck={bay.truck} 
                onComplete={() => {}} 
              />
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Scale & Release (35%) */}
        <div className="col-span-4 flex flex-col gap-6 min-h-0">
          
          {/* Sub-section 1: Scale Reading */}
          <section className="bg-white rounded-2xl border border-[#F0F0F0] p-6 shadow-sm shrink-0">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[16px] font-bold text-[#262626] flex items-center gap-2">
                <Scale className="w-5 h-5 text-[#1677FF]" /> 皮重过磅实时监控
              </h2>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#52C41A] animate-pulse shadow-[0_0_8px_#52C41A]" />
                <span className="text-[12px] text-[#52C41A] font-bold">读数稳定</span>
              </div>
            </div>
            
            <div className="bg-[#1D1D1F] rounded-2xl p-8 flex flex-col items-center justify-center space-y-2 mb-6">
              <span className="text-[#8C8C8C] text-[14px]">实时地磅读数</span>
              <div className="flex items-baseline gap-2">
                <motion.span 
                  className="text-[64px] font-mono font-bold text-[#FFFFFF] leading-none tracking-tighter"
                >
                  {scaleWeight.toLocaleString()}
                </motion.span>
                <span className="text-[20px] font-bold text-[#8C8C8C]">kg</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1 bg-[#F5F5F5] p-3 rounded-xl">
                <p className="text-[11px] text-[#8C8C8C]">当前过磅车辆</p>
                <p className="text-[15px] font-bold text-[#262626] font-mono">粤B·F6811</p>
              </div>
              <button className="px-8 py-3 bg-[#1677FF] text-white rounded-xl font-bold text-[14px] hover:bg-[#4096FF] shadow-lg shadow-[#1677FF]/20">
                锁定记录
              </button>
            </div>
          </section>

          {/* Sub-section 2: Release List */}
          <section className="bg-white rounded-2xl border border-[#F0F0F0] flex-1 flex flex-col shadow-sm min-h-0">
            <div className="p-6 border-b border-[#F0F0F0] flex items-center justify-between">
              <h2 className="text-[16px] font-bold text-[#262626] flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-[#1677FF]" /> 结算放行队列
              </h2>
              <span className="bg-[#F5F5F5] text-[#8C8C8C] px-2 py-0.5 rounded text-[11px]">{clearingList.length} 辆待放行</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {clearingList.map(truck => (
                <div key={truck.id} className="p-4 border border-[#F0F0F0] rounded-xl hover:bg-[#FAFBFC] transition-colors">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[15px] font-bold text-[#262626] font-mono">{truck.plateNo}</span>
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[11px] font-bold",
                      truck.payStatus === "Paid" ? "bg-[#F6FFED] text-[#52C41A]" : "bg-[#FFF1F0] text-[#FF4D4F]"
                    )}>
                      {truck.payStatus === "Paid" ? "已结算" : "待结算"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <p className="text-[12px] text-[#8C8C8C]">{truck.customer}</p>
                      <p className="text-[14px] font-bold text-[#1677FF] font-mono">{truck.amount}</p>
                    </div>
                    <button className={cn(
                      "px-4 py-1.5 rounded-lg text-[13px] font-bold transition-all",
                      truck.payStatus === "Paid" 
                        ? "bg-[#1677FF] text-white hover:bg-[#4096FF] shadow-lg shadow-[#1677FF]/10" 
                        : "bg-[#F5F5F5] text-[#BFBFBF] cursor-not-allowed"
                    )}>
                      确认放行
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Statistics Bottom Bar */}
      <footer className="h-[60px] bg-white border-t border-[#F0F0F0] px-8 flex items-center justify-between shadow-[0_-4px_12px_rgba(0,0,0,0.02)]">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-3">
            <span className="text-[13px] text-[#8C8C8C]">今日已出库:</span>
            <span className="text-[18px] font-bold text-[#262626] font-mono">12 <span className="text-[12px] font-normal text-[#8C8C8C]">辆</span></span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[13px] text-[#8C8C8C]">今日出库总量:</span>
            <span className="text-[18px] font-bold text-[#262626] font-mono">420.5 <span className="text-[12px] font-normal text-[#8C8C8C]">吨</span></span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[13px] text-[#8C8C8C]">平均作业时长:</span>
            <span className="text-[18px] font-bold text-[#262626] font-mono">01:12:45</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#52C41A]" />
            <span className="text-[13px] text-[#595959]">系统运行正常</span>
          </div>
          <div className="h-4 w-[1px] bg-[#D9D9D9]" />
          <div className="flex items-center gap-2 text-[#8C8C8C] text-[13px]">
            <Monitor className="w-4 h-4" />
            <span>2号装车区调度台</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DispatchScreen;
