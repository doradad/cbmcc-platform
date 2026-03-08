import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { 
  Video, 
  VideoOff, 
  Grid2X2, 
  Grid3X3, 
  LayoutGrid, 
  Maximize2, 
  Volume2, 
  Camera, 
  ChevronRight, 
  ChevronLeft,
  Circle,
  AlertCircle,
  Search,
  MoreVertical,
  Scan,
  Monitor,
  History
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

interface CameraInfo {
  id: string;
  name: string;
  location: string;
  zone: string;
  status: 'online' | 'offline';
  isFeatured?: boolean;
}

const ZONES = ['全部', '仓库入口', '入库验收区', '出库复核区', 'A区库位', 'B区库位', '通道'];

const INITIAL_CAMERAS: CameraInfo[] = [
  { id: '1', name: '门口-01', location: '主仓库正门', zone: '仓库入口', status: 'online' },
  { id: '2', name: '门口-02', location: '西侧边门', zone: '仓库入口', status: 'offline' },
  { id: '3', name: '验收-A1', location: '1号平台', zone: '入库验收区', status: 'online' },
  { id: '4', name: '复核-B2', location: '打包区', zone: '出库复核区', status: 'online' },
  { id: '5', name: 'A区-北-01', location: '货架 A-01', zone: 'A区库位', status: 'online' },
  { id: '6', name: 'A区-东-02', location: '通道 A-东', zone: 'A区库位', status: 'offline' },
  { id: '7', name: 'B区-南-03', location: '货架 B-12', zone: 'B区库位', status: 'online' },
  { id: '8', name: '通道-04', location: '主干道中段', zone: '通道', status: 'online' },
  { id: '9', name: 'A区-西-04', location: '货架 A-22', zone: 'A区库位', status: 'online' },
];

export function SurveillancePage() {
  const navigate = useNavigate();
  const [layout, setLayout] = useState<'2x2' | '3x3' | '4x4'>('2x2');
  const [activeZone, setActiveZone] = useState('全部');
  const [cameras, setCameras] = useState<CameraInfo[]>(INITIAL_CAMERAS);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [featuredId, setFeaturedId] = useState<string | null>(null);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const filteredCameras = cameras.filter(cam => activeZone === '全部' || cam.zone === activeZone);
  const gridCount = layout === '2x2' ? 4 : layout === '3x3' ? 9 : 16;
  const displayCameras = filteredCameras.slice(0, gridCount);
  
  const offlineCameras = cameras.filter(c => c.status === 'offline');
  const onlineCount = cameras.filter(c => c.status === 'online').length;

  const handleCellClick = (id: string) => {
    if (featuredId === id) setFeaturedId(null);
    else setFeaturedId(id);
  };

  const featuredCamera = cameras.find(c => c.id === featuredId);

  return (
    <div className="flex flex-col h-full bg-[#0F172A] text-slate-300 overflow-hidden font-sans">
      {/* Standardized White Header */}
      <div className="px-8 py-4 bg-white border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
          <span>监察管理</span>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="text-slate-600">视频监控</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-black text-slate-900">视频监控</h1>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('/replay')}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
            >
              <History className="w-4 h-4 text-[#1677FF]" />
              历史回放
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#1677FF] text-white rounded-lg text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20">
              <Scan className="w-4 h-4" />
              智能巡检
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Secondary Control Bar (Inside Dark Area) */}
        <div className="h-14 bg-[#1E293B]/50 border-b border-slate-700/30 flex items-center justify-between px-6 shrink-0">
          <nav className="flex items-center gap-1 bg-[#0F172A]/50 p-1 rounded-lg border border-slate-700/50">
            {ZONES.map(zone => (
              <button
                key={zone}
                onClick={() => setActiveZone(zone)}
                className={cn(
                  "px-4 py-1.5 rounded-md text-[13px] font-medium transition-all whitespace-nowrap",
                  activeZone === zone 
                    ? "bg-[#1677FF] text-white shadow-lg shadow-[#1677FF]/20" 
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                )}
              >
                {zone}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 bg-[#0F172A]/50 p-1 rounded-lg border border-slate-700/50">
            <button 
              onClick={() => { setLayout('2x2'); setFeaturedId(null); }}
              className={cn("p-1.5 rounded transition-colors", layout === '2x2' ? "bg-slate-700 text-white" : "text-slate-500 hover:text-slate-300")}
            >
              <Grid2X2 className="w-4 h-4" />
            </button>
            <button 
              onClick={() => { setLayout('3x3'); setFeaturedId(null); }}
              className={cn("p-1.5 rounded transition-colors", layout === '3x3' ? "bg-slate-700 text-white" : "text-slate-500 hover:text-slate-300")}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button 
              onClick={() => { setLayout('4x4'); setFeaturedId(null); }}
              className={cn("p-1.5 rounded transition-colors", layout === '4x4' ? "bg-slate-700 text-white" : "text-slate-500 hover:text-slate-300")}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
        {/* Main Video Area */}
        <div className="flex-1 relative p-4 bg-[#0F172A] overflow-hidden">
          {featuredId ? (
            <div className="h-full flex gap-4">
              {/* Featured View */}
              <div className="flex-1 h-full rounded-xl overflow-hidden shadow-2xl relative bg-slate-900 border border-slate-700">
                <VideoCell camera={featuredCamera!} isFeatured time={time} onToggleFeature={() => setFeaturedId(null)} />
              </div>
              {/* Sidebar Strip */}
              <div className="w-48 flex flex-col gap-3 overflow-y-auto scrollbar-hide">
                {cameras.filter(c => c.id !== featuredId).slice(0, 6).map(cam => (
                  <div 
                    key={cam.id} 
                    onClick={() => setFeaturedId(cam.id)}
                    className="aspect-video rounded-lg overflow-hidden border border-slate-700 cursor-pointer hover:border-[#1677FF] transition-all shrink-0 bg-slate-800"
                  >
                    <VideoCell camera={cam} time={time} compact />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Grid Layout */
            <div className={cn(
              "grid h-full gap-4",
              layout === '2x2' ? "grid-cols-2 grid-rows-2" : 
              layout === '3x3' ? "grid-cols-3 grid-rows-3" : "grid-cols-4 grid-rows-4"
            )}>
              {Array.from({ length: gridCount }).map((_, i) => {
                const cam = displayCameras[i];
                return (
                  <div 
                    key={cam?.id || `empty-${i}`} 
                    onClick={() => cam && handleCellClick(cam.id)}
                    className={cn(
                      "rounded-xl overflow-hidden bg-slate-900 border transition-all duration-300 group cursor-pointer",
                      cam ? "border-slate-700 hover:border-[#1677FF]/50" : "border-slate-800/50 border-dashed"
                    )}
                  >
                    {cam ? (
                      <VideoCell camera={cam} time={time} />
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center opacity-20 gap-2">
                        <Video className="w-8 h-8" />
                        <span className="text-xs">无信号</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <motion.aside 
          animate={{ width: sidebarOpen ? 280 : 0 }}
          className="bg-[#1E293B] border-l border-slate-700/50 flex flex-col shrink-0 overflow-hidden relative"
        >
          <div className="w-[280px] h-full flex flex-col">
            {/* Offline Alert Section */}
            {offlineCameras.length > 0 && (
              <div className="bg-rose-500/10 border-b border-rose-500/20 p-4 shrink-0">
                <div className="flex items-center gap-2 text-rose-500 mb-2">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-[13px] font-bold">离线告警 ({offlineCameras.length})</span>
                </div>
                <div className="space-y-1">
                  {offlineCameras.slice(0, 2).map(cam => (
                    <div key={cam.id} className="text-[12px] text-rose-400/80 px-2 py-1 rounded bg-rose-500/5 flex items-center justify-between">
                      <span>{cam.name}</span>
                      <span className="opacity-60">连接中断</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="p-4 flex flex-col flex-1 min-h-0">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[14px] font-bold text-white flex items-center gap-2">
                  <Video className="w-4 h-4 text-[#1677FF]" />
                  摄像头列表
                </h2>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-2 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="搜索设备..." 
                    className="w-32 bg-[#0F172A] border-none rounded py-1 pl-7 pr-2 text-[11px] focus:ring-1 focus:ring-[#1677FF]" 
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto scrollbar-hide space-y-4 pr-1">
                {ZONES.filter(z => z !== '全部').map(zone => {
                  const zoneCams = cameras.filter(c => c.zone === zone);
                  if (zoneCams.length === 0) return null;
                  return (
                    <div key={zone}>
                      <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                        <ChevronRight className="w-3 h-3" />
                        {zone} ({zoneCams.length})
                      </h3>
                      <div className="space-y-1">
                        {zoneCams.map(cam => (
                          <div 
                            key={cam.id}
                            onClick={() => { setFeaturedId(cam.id); setActiveZone('全部'); }}
                            className={cn(
                              "flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors group",
                              featuredId === cam.id ? "bg-[#1677FF]/10 text-[#1677FF]" : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
                            )}
                          >
                            <div className="flex items-center gap-2">
                              <Circle className={cn("w-1.5 h-1.5 fill-current", cam.status === 'online' ? "text-emerald-500" : "text-rose-500")} />
                              <span className="text-[13px] font-medium truncate w-32">{cam.name}</span>
                            </div>
                            <MoreVertical className="w-3.5 h-3.5 opacity-0 group-hover:opacity-40" />
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button 
              onClick={() => setSidebarOpen(false)}
              className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-12 bg-[#1E293B] border border-slate-700 border-r-0 rounded-l-xl flex items-center justify-center text-slate-500 hover:text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.aside>

        {!sidebarOpen && (
          <button 
            onClick={() => setSidebarOpen(true)}
            className="w-6 h-full bg-[#1E293B]/50 hover:bg-[#1E293B] border-l border-slate-700/50 flex items-center justify-center text-slate-500 transition-colors shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
      </div>
      </div>

      {/* Bottom Status Bar */}
      <footer className="h-10 bg-[#1E293B] border-t border-slate-700/50 flex items-center justify-between px-6 shrink-0 z-10">
        <div className="flex items-center gap-6 text-[12px]">
          <div className="flex items-center gap-2 text-slate-400">
            <Circle className="w-1.5 h-1.5 fill-emerald-500 text-emerald-500" />
            <span>设备统计：<span className="text-emerald-500 font-bold">{onlineCount}</span> 在线 / {cameras.length} 总数</span>
          </div>
          <div className="w-[1px] h-3 bg-slate-700" />
          <div className="flex items-center gap-2 text-rose-400">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{offlineCameras.length} 台离线: {offlineCameras.map(c => c.name).join(', ')}</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-[12px] text-slate-500">
          <div className="flex items-center gap-1.5">
            <Scan className="w-3.5 h-3.5" />
            智能识别：已开启
          </div>
          <div className="flex items-center gap-1.5">
            <Camera className="w-3.5 h-3.5" />
            截图路径：/snapshots/
          </div>
        </div>
      </footer>
    </div>
  );
}

function VideoCell({ camera, isFeatured, time, onToggleFeature, compact }: { 
  camera: CameraInfo, 
  isFeatured?: boolean, 
  time: Date,
  onToggleFeature?: () => void,
  compact?: boolean
}) {
  const navigate = useNavigate();
  const isOffline = camera.status === 'offline';

  return (
    <div className="h-full w-full relative group">
      {/* Background Feed Placeholder */}
      <div className={cn(
        "absolute inset-0 transition-opacity duration-1000",
        isOffline 
          ? "bg-[#0F172A] flex flex-col items-center justify-center gap-4" 
          : "bg-gradient-to-br from-slate-800 to-slate-900"
      )}>
        {!isOffline ? (
          <>
            {/* Fake video noise/movement for "live" feel */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-slate-800 flex flex-col items-center">
              <Scan className="w-20 h-20 opacity-20" />
              <span className="text-sm font-bold opacity-10 uppercase tracking-widest mt-4">{camera.name} FEED</span>
            </div>
            
            {/* Visual scanline effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1677FF]/5 to-transparent h-20 -top-20 animate-[scan_3s_linear_infinite] pointer-events-none" />
          </>
        ) : (
          <div className="flex flex-col items-center animate-pulse">
            <div className="relative">
              <VideoOff className="w-12 h-12 text-slate-700" />
              <div className="absolute -top-1 -right-1 px-1.5 py-0.5 bg-rose-500 text-white text-[9px] font-bold rounded flex items-center gap-1">
                <AlertCircle className="w-2.5 h-2.5" /> OFFLINE
              </div>
            </div>
            <p className="text-slate-500 text-sm mt-4 font-bold tracking-tight">摄像头连接已断开</p>
            <p className="text-slate-600 text-[11px] mt-1">NO SIGNAL - SCALE-004-DISC</p>
          </div>
        )}
      </div>

      {/* Overlay: Top Right Actions */}
      {!compact && (
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <button 
            className="p-2 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-lg text-white border border-white/10 shadow-xl" 
            title="查看历史回放"
            onClick={(e) => { e.stopPropagation(); navigate('/replay'); }}
          >
            <History className="w-4 h-4 text-[#1677FF]" />
          </button>
          <button className="p-2 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-lg text-white border border-white/10 shadow-xl" title="截图">
            <Camera className="w-4 h-4" />
          </button>
          <button 
            className="p-2 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-lg text-white border border-white/10 shadow-xl"
            onClick={(e) => { e.stopPropagation(); onToggleFeature?.(); }}
            title={isFeatured ? "退出全屏" : "全屏查看"}
          >
            {isFeatured ? <Scan className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      )}

      {/* Overlay: Bottom info */}
      <div className={cn(
        "absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent flex items-end justify-between transition-opacity",
        compact ? "p-1.5 bg-black/60" : "p-4"
      )}>
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            {!isOffline && <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />}
            <h4 className={cn("font-bold text-white", compact ? "text-[11px]" : "text-[14px]")}>{camera.name}</h4>
          </div>
          {!compact && <p className="text-slate-400 text-[11px] flex items-center gap-1.5">
            <Circle className="w-1 h-1 fill-current opacity-40" />
            {camera.location}
          </p>}
        </div>
        <div className={cn("text-white font-mono opacity-80", compact ? "text-[9px]" : "text-[12px]")}>
          {time.toLocaleTimeString([], { hour12: false })}
        </div>
      </div>

      {/* AI Detection Overlay Mockup (Featured only) */}
      {isFeatured && !isOffline && (
        <>
          <div className="absolute top-20 left-20 border-2 border-[#52C41A]/50 w-48 h-32 rounded flex flex-col p-2 bg-[#52C41A]/10 backdrop-blur-sm">
            <span className="text-[10px] font-bold text-[#52C41A] bg-[#52C41A]/20 px-1 rounded self-start">PERSON 98%</span>
          </div>
          <div className="absolute bottom-24 right-40 border-2 border-[#1677FF]/50 w-64 h-40 rounded flex flex-col p-2 bg-[#1677FF]/10 backdrop-blur-sm">
            <span className="text-[10px] font-bold text-[#1677FF] bg-[#1677FF]/20 px-1 rounded self-start">CARGO_BOX 94%</span>
          </div>
        </>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          from { transform: translateY(0); }
          to { transform: translateY(100vh); }
        }
      `}} />
    </div>
  );
}
