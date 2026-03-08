import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Calendar, 
  ChevronDown, 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Maximize2, 
  Camera, 
  Download, 
  Flag, 
  User, 
  Box, 
  CircleAlert, 
  Info,
  Clock,
  Layout,
  Filter,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

// --- Mock Data ---

const CAMERA_GROUPS = [
  { group: '仓库入口', cameras: ['门口-01', '门口-02'] },
  { group: '库区 A', cameras: ['A区-北-01', 'A区-南-02', 'A区-东-03'] },
  { group: '库区 B', cameras: ['B区-通道-01', 'B区-货架-05'] },
];

const EVENT_TYPES = [
  { label: '全部', value: 'all', color: '#1677FF' },
  { label: '人员进出', value: 'person', color: '#52C41A', icon: User },
  { label: '货物移动', value: 'motion', color: '#FAAD14', icon: Box },
  { label: '预警事件', value: 'alert', color: '#FF4D4F', icon: CircleAlert },
  { label: '异常标记', value: 'tag', color: '#722ED1', icon: Flag },
];

const FOOTAGE_RESULTS = [
  { 
    id: '1', 
    camera: 'A区-北-01', 
    startTime: '10:30:00', 
    endTime: '11:15:20', 
    type: 'person', 
    thumb: 'https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=400&auto=format&fit=crop' 
  },
  { 
    id: '2', 
    camera: '门口-01', 
    startTime: '09:12:45', 
    endTime: '09:45:00', 
    type: 'alert', 
    thumb: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=400&auto=format&fit=crop' 
  },
  { 
    id: '3', 
    camera: 'B区-货架-05', 
    startTime: '14:20:10', 
    endTime: '15:00:00', 
    type: 'motion', 
    thumb: 'https://images.unsplash.com/photo-1565891741441-64926e441838?q=80&w=400&auto=format&fit=crop' 
  },
];

// Timeline segments (hours where footage exists)
const FOOTAGE_SEGMENTS = [
  { start: 0, end: 4 },
  { start: 8, end: 12 },
  { start: 14, end: 18 },
  { start: 20, end: 23 },
];

// Event markers for timeline
const TIMELINE_EVENTS = [
  { hour: 9.2, type: 'alert' },
  { hour: 10.5, type: 'person' },
  { hour: 11.2, type: 'person' },
  { hour: 15.3, type: 'motion' },
  { hour: 16.8, type: 'motion' },
  { hour: 21.5, type: 'tag' },
];

export function ReplayPage() {
  const [selectedCamera, setSelectedCamera] = useState('A区-北-01');
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [currentTime, setCurrentTime] = useState(10.5); // 10:30 AM
  const [selectedEventTypes, setSelectedEventTypes] = useState(['all']);
  
  const timelineRef = useRef<HTMLDivElement>(null);

  const formatTime = (hour: number) => {
    const hh = Math.floor(hour);
    const mm = Math.floor((hour - hh) * 60);
    return `${hh.toString().padStart(2, '0')}:${mm.toString().padStart(2, '0')}`;
  };

  const handleTimelineClick = (e: React.MouseEvent) => {
    if (!timelineRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    setCurrentTime(percentage * 24);
  };

  const toggleEventType = (value: string) => {
    if (value === 'all') {
      setSelectedEventTypes(['all']);
    } else {
      const newTypes = selectedEventTypes.filter(t => t !== 'all');
      if (newTypes.includes(value)) {
        const filtered = newTypes.filter(t => t !== value);
        setSelectedEventTypes(filtered.length === 0 ? ['all'] : filtered);
      } else {
        setSelectedEventTypes([...newTypes, value]);
      }
    }
  };

  return (
    <div className="flex h-full bg-[#0F172A] text-slate-300 overflow-hidden">
      {/* Left Panel: Search & Filter */}
      <aside className="w-[320px] bg-[#1E293B] border-r border-slate-700/50 flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-700/50">
          <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <Search className="w-5 h-5 text-[#1677FF]" />
            历史录像检索
          </h2>

          <div className="space-y-6">
            {/* Camera Select */}
            <div className="space-y-2">
              <label className="text-[12px] text-slate-500 uppercase font-bold tracking-wider">摄像头选择</label>
              <div className="relative group">
                <select 
                  value={selectedCamera}
                  onChange={(e) => setSelectedCamera(e.target.value)}
                  className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-4 py-2.5 text-[14px] appearance-none focus:ring-1 focus:ring-[#1677FF] outline-none"
                >
                  {CAMERA_GROUPS.map(group => (
                    <optgroup key={group.group} label={group.group} className="bg-[#1E293B]">
                      {group.cameras.map(cam => (
                        <option key={cam} value={cam}>{cam}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              </div>
            </div>

            {/* Time Range */}
            <div className="space-y-2">
              <label className="text-[12px] text-slate-500 uppercase font-bold tracking-wider">日期选择</label>
              <button className="w-full flex items-center justify-between bg-[#0F172A] border border-slate-700 rounded-lg px-4 py-2.5 text-[14px] hover:bg-slate-800 transition-colors">
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-[#1677FF]" />
                  <span>2026-03-05</span>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-500" />
              </button>
            </div>

            {/* Event Filter */}
            <div className="space-y-3">
              <label className="text-[12px] text-slate-500 uppercase font-bold tracking-wider">事件类型筛选</label>
              <div className="grid grid-cols-1 gap-2">
                {EVENT_TYPES.map(type => (
                  <button 
                    key={type.value}
                    onClick={() => toggleEventType(type.value)}
                    className={cn(
                      "flex items-center justify-between px-3 py-2 rounded-lg transition-all border",
                      selectedEventTypes.includes(type.value)
                        ? "bg-[#1677FF]/10 border-[#1677FF]/50 text-white" 
                        : "bg-[#0F172A] border-slate-700 text-slate-400 hover:border-slate-500"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {type.icon && <type.icon className="w-4 h-4" style={{ color: type.color }} />}
                      <span className="text-[13px]">{type.label}</span>
                    </div>
                    {selectedEventTypes.includes(type.value) && <Check className="w-4 h-4 text-[#1677FF]" />}
                  </button>
                ))}
              </div>
            </div>

            <button className="w-full h-11 bg-[#1677FF] hover:bg-[#4096FF] text-white rounded-lg font-bold transition-all shadow-lg shadow-[#1677FF]/20 mt-2">
              开始查询
            </button>
          </div>
        </div>

        {/* Results List */}
        <div className="flex-1 flex flex-col min-h-0">
          <div className="px-6 py-4 flex items-center justify-between">
            <span className="text-[12px] font-bold text-slate-500 uppercase">查询结果 (3)</span>
            <Filter className="w-4 h-4 text-slate-500" />
          </div>
          <div className="flex-1 overflow-y-auto px-4 pb-6 space-y-3 scrollbar-hide">
            {FOOTAGE_RESULTS.map(result => (
              <motion.div 
                key={result.id}
                whileHover={{ scale: 1.02 }}
                className="bg-[#0F172A] border border-slate-700 rounded-xl p-3 cursor-pointer hover:border-[#1677FF]/50 transition-all group shadow-sm"
              >
                <div className="relative aspect-video rounded-lg overflow-hidden mb-3 bg-slate-800">
                  <img src={result.thumb} alt="thumb" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-[#1677FF] p-2 rounded-full shadow-lg">
                      <Play className="w-4 h-4 fill-white text-white" />
                    </div>
                  </div>
                  <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-black/60 backdrop-blur-sm rounded text-[9px] text-white font-mono">
                    {result.startTime.split(':')[0]}:{result.startTime.split(':')[1]}
                  </div>
                </div>
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-[13px] font-bold text-white truncate">{result.camera}</h4>
                  <span className={cn(
                    "text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase",
                    result.type === 'alert' ? "bg-rose-500/20 text-rose-500" : 
                    result.type === 'person' ? "bg-emerald-500/20 text-emerald-500" : "bg-amber-500/20 text-amber-500"
                  )}>
                    {EVENT_TYPES.find(t => t.value === result.type)?.label}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-500">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="font-mono">{result.startTime} - {result.endTime}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Area: Player & Timeline */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#0F172A]">
        {/* Large Player */}
        <div className="flex-1 p-8 flex flex-col min-h-0">
          <div className="flex-1 bg-black rounded-2xl overflow-hidden relative shadow-2xl border border-slate-700 group/player">
            {/* Placeholder Visuals */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-black flex items-center justify-center">
               <div className="text-center">
                 <div className="relative inline-block mb-4">
                    <Layout className="w-24 h-24 text-slate-800" />
                    {!isPlaying && <Play className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-white/40 fill-white/10" />}
                 </div>
                 <p className="text-slate-600 font-mono tracking-widest text-sm uppercase">REPLAY ENGINE 4.0 // {selectedCamera}</p>
                 <p className="text-slate-700 text-[10px] mt-2 font-mono">ENCODING: H.265 / 4K / 30FPS</p>
               </div>
            </div>

            {/* Video Overlays */}
            <div className="absolute top-6 left-6 flex items-center gap-3">
              <div className="bg-[#1677FF] px-3 py-1 rounded-md text-[12px] font-black text-white shadow-lg">PLAYBACK</div>
              <div className="bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1 rounded-md text-[13px] font-bold text-white">
                {selectedCamera}
              </div>
            </div>

            <div className="absolute top-6 right-6 text-white font-mono text-xl font-black bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-xl border border-white/10 tracking-tighter">
              {formatTime(currentTime)}
            </div>

            {/* Bottom Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover/player:opacity-100 transition-opacity duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-4">
                    <button className="text-white/60 hover:text-white transition-colors"><SkipBack className="w-5 h-5" /></button>
                    <button 
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform"
                    >
                      {isPlaying ? <Pause className="w-6 h-6 fill-black" /> : <Play className="w-6 h-6 fill-black ml-1" />}
                    </button>
                    <button className="text-white/60 hover:text-white transition-colors"><SkipForward className="w-5 h-5" /></button>
                  </div>
                  
                  <div className="h-6 w-[1px] bg-white/10" />
                  
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-white/40 uppercase font-black">Speed</span>
                    <select 
                      value={playbackSpeed}
                      onChange={(e) => setPlaybackSpeed(Number(e.target.value))}
                      className="bg-white/10 border border-white/10 rounded px-2 py-0.5 text-[12px] text-white outline-none cursor-pointer"
                    >
                      <option value={0.5}>0.5x</option>
                      <option value={1}>1.0x</option>
                      <option value={2}>2.0x</option>
                      <option value={4}>4.0x</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                   <div className="flex items-center gap-3">
                      <Volume2 className="w-5 h-5 text-white/60" />
                      <div className="w-20 h-1 bg-white/20 rounded-full relative">
                        <div className="absolute h-full w-[60%] bg-[#1677FF] rounded-full" />
                      </div>
                   </div>
                   <button className="text-white/60 hover:text-white transition-colors"><Maximize2 className="w-5 h-5" /></button>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Scrubber */}
          <div className="mt-8 select-none">
            <div className="flex justify-between items-center mb-4 text-[12px] font-bold text-slate-500 uppercase tracking-widest">
              <span>00:00</span>
              <span className="text-white bg-slate-800 px-3 py-1 rounded">当前进度: {formatTime(currentTime)}</span>
              <span>24:00</span>
            </div>
            
            <div 
              ref={timelineRef}
              onClick={handleTimelineClick}
              className="h-16 bg-[#1E293B] rounded-2xl relative border border-slate-700/50 cursor-crosshair group/timeline"
            >
              {/* Hour Grid Lines */}
              {Array.from({ length: 25 }).map((_, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "absolute top-0 bottom-0 w-[1px]",
                    i % 6 === 0 ? "bg-slate-600/50 h-full" : i % 1 === 0 ? "bg-slate-700/30 h-1/2 mt-auto" : "hidden"
                  )}
                  style={{ left: `${(i / 24) * 100}%` }}
                >
                  {i % 6 === 0 && <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-slate-600">{i}:00</span>}
                </div>
              ))}

              {/* Footage Segments (Blue) */}
              {FOOTAGE_SEGMENTS.map((seg, i) => (
                <div 
                  key={i}
                  className="absolute top-4 bottom-4 bg-[#1677FF]/20 border-x border-[#1677FF]/40"
                  style={{ left: `${(seg.start / 24) * 100}%`, width: `${((seg.end - seg.start) / 24) * 100}%` }}
                />
              ))}

              {/* Event Markers */}
              {TIMELINE_EVENTS.map((evt, i) => (
                <div 
                  key={i}
                  className={cn(
                    "absolute w-2 h-2 rounded-full -translate-x-1/2 shadow-lg z-10",
                    evt.type === 'alert' ? "bg-rose-500 shadow-rose-500/50" : 
                    evt.type === 'person' ? "bg-emerald-500 shadow-emerald-500/50" : 
                    evt.type === 'motion' ? "bg-amber-500 shadow-amber-500/50" : "bg-purple-500 shadow-purple-500/50"
                  )}
                  style={{ left: `${(evt.hour / 24) * 100}%`, top: 'calc(50% - 4px)' }}
                >
                  <div className="absolute inset-0 rounded-full animate-ping opacity-20 bg-current" />
                </div>
              ))}

              {/* Playhead */}
              <motion.div 
                className="absolute top-0 bottom-0 w-[2px] bg-white z-20 pointer-events-none"
                style={{ left: `${(currentTime / 24) * 100}%` }}
                animate={{ left: `${(currentTime / 24) * 100}%` }}
                transition={{ type: 'spring', bounce: 0, duration: 0.1 }}
              >
                <div className="absolute -top-1 -left-[5px] w-3 h-3 bg-white rounded-full border-2 border-[#1677FF]" />
                <div className="absolute -bottom-1 -left-[5px] w-3 h-3 bg-white rounded-full border-2 border-[#1677FF]" />
              </motion.div>
            </div>
          </div>

          {/* Action Bar */}
          <div className="mt-12 py-6 border-t border-slate-700/50 flex items-center justify-between">
            <div className="flex gap-4">
              <button className="px-6 h-12 bg-slate-800 hover:bg-slate-700 text-white rounded-xl flex items-center gap-3 transition-colors font-bold">
                <Camera className="w-5 h-5 text-[#1677FF]" />
                截图保存
              </button>
              <button className="px-6 h-12 bg-slate-800 hover:bg-slate-700 text-white rounded-xl flex items-center gap-3 transition-colors font-bold">
                <Download className="w-5 h-5 text-[#52C41A]" />
                导出录像片段
              </button>
            </div>
            
            <button className="px-6 h-12 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/30 rounded-xl flex items-center gap-3 transition-colors font-bold">
              <Flag className="w-5 h-5" />
              标记为预警事件
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
