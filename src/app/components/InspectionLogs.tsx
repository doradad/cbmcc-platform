import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  RotateCcw, 
  Download, 
  Calendar, 
  ChevronRight, 
  FileText, 
  ExternalLink,
  Filter,
  MoreHorizontal,
  LayoutGrid,
  List,
  AlertCircle,
  Settings,
  ShieldCheck,
  Activity,
  User,
  MapPin,
  ChevronLeft
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Types
type LogType = 'device' | 'alert' | 'disposal' | 'operation' | 'violation';

interface LogEntry {
  id: string;
  time: string;
  type: LogType;
  description: string;
  relatedObject: string;
  relatedId: string;
  operator: string;
  result: 'success' | 'warning' | 'error' | 'info';
  resultText: string;
}

// Mock Data
const MOCK_LOGS: LogEntry[] = [
  {
    id: 'LOG-20260305-001',
    time: '2026-03-05 15:45:22',
    type: 'disposal',
    description: '货物擅自移动预警处置完成，核查结果为系统误报',
    relatedObject: '预警 #MON-0158',
    relatedId: 'alerts',
    operator: '李监察员',
    result: 'success',
    resultText: '已关闭'
  },
  {
    id: 'LOG-20260305-002',
    time: '2026-03-05 14:12:05',
    type: 'alert',
    description: 'A区-B-023库位检测到异常位移，触发高危预警',
    relatedObject: '摄像头 A-01',
    relatedId: 'surveillance',
    operator: '系统自动',
    result: 'error',
    resultText: '待处置'
  },
  {
    id: 'LOG-20260305-003',
    time: '2026-03-05 13:30:11',
    type: 'device',
    description: '3号地磅传感器校准成功，偏差值修正为 0.02kg',
    relatedObject: '地磅 #3',
    relatedId: 'weighbridge',
    operator: '王技术员',
    result: 'success',
    resultText: '运行正常'
  },
  {
    id: 'LOG-20260305-004',
    time: '2026-03-05 11:20:45',
    type: 'operation',
    description: '修改了“中材实业”合同的免租期配置',
    relatedObject: '合同 #CT-8821',
    relatedId: 'contract',
    operator: '张主管',
    result: 'info',
    resultText: '已记录'
  },
  {
    id: 'LOG-20260305-005',
    time: '2026-03-05 10:05:33',
    type: 'violation',
    description: '检测到非授权人员尝试进入监控机房',
    relatedObject: '门禁 #D-04',
    relatedId: 'surveillance',
    operator: '安保系统',
    result: 'warning',
    resultText: '已拦截'
  },
  {
    id: 'LOG-20260305-006',
    time: '2026-03-04 18:45:22',
    type: 'device',
    description: '雷达监测站 #5 信号波动超过阈值，已自动重启',
    relatedObject: '雷达 #5',
    relatedId: 'radar',
    operator: '运维助手',
    result: 'warning',
    resultText: '恢复中'
  },
  {
    id: 'LOG-20260304-010',
    time: '2026-03-04 16:20:15',
    type: 'operation',
    description: '系统批量更新了库位占用状态，共计 12 个单元格',
    relatedObject: '库位系统',
    relatedId: 'warehouse',
    operator: '系统作业',
    result: 'success',
    resultText: '已完成'
  },
  {
    id: 'LOG-20260304-015',
    time: '2026-03-04 14:10:45',
    type: 'alert',
    description: '检测到 B 区温湿度异常，超出预设安全范围 (25℃/60%)',
    relatedObject: '温控系统',
    relatedId: 'warehouse',
    operator: '环境监控',
    result: 'warning',
    resultText: '处理中'
  },
  {
    id: 'LOG-20260304-022',
    time: '2026-03-04 11:30:00',
    type: 'disposal',
    description: '完成了对入库异常 [IN-ERR-402] 的实地盘点与核销',
    relatedObject: '异常单 #ERR-402',
    relatedId: 'alerts',
    operator: '赵监察员',
    result: 'success',
    resultText: '已结案'
  },
  {
    id: 'LOG-20260304-030',
    time: '2026-03-04 09:15:22',
    type: 'violation',
    description: '发现装卸区作业人员未按规范佩戴防护装备，已下发整改',
    relatedObject: '摄像头 C-02',
    relatedId: 'surveillance',
    operator: '智能分析',
    result: 'warning',
    resultText: '已通知'
  }
];

const LOG_TYPE_CONFIG: Record<LogType, { label: string; color: string; icon: any }> = {
  device: { label: '设备状态日志', color: 'text-blue-600 bg-blue-50 border-blue-100', icon: Settings },
  alert: { label: '预警日志', color: 'text-rose-600 bg-rose-50 border-rose-100', icon: AlertCircle },
  disposal: { label: '处置日志', color: 'text-emerald-600 bg-emerald-50 border-emerald-100', icon: ShieldCheck },
  operation: { label: '操作日志', color: 'text-slate-600 bg-slate-50 border-slate-200', icon: Activity },
  violation: { label: '违规日志', color: 'text-amber-600 bg-amber-50 border-amber-100', icon: AlertCircle }
};

export function InspectionLogs() {
  const [activeTab, setActiveTab] = useState('全部');

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC] overflow-hidden">
      {/* 1. Standard Header (T-shaped architecture) */}
      <div className="px-8 flex flex-col justify-center min-h-[93px] bg-white border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
          <span>监察管理</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600">监察日志</span>
        </div>
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-black text-slate-900">监察日志</h1>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
              <Download className="w-4 h-4 text-[#1677FF]" />
              下载全部数据
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#1677FF] text-white rounded-lg text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20">
              <Calendar className="w-4 h-4" />
              查看实时监控流
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden p-6 flex flex-col gap-5">
        {/* 2. Standard Filter Bar Card */}
        <div className="bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-200 shrink-0">
          <div className="px-6 py-3.5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                {['全部', '设备状态日志', '预警日志', '处置日志', '操作日志', '违规日志'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "px-4 py-1.5 rounded-md text-[13px] font-bold transition-all",
                      activeTab === tab 
                        ? "bg-white text-[#1677FF] shadow-sm" 
                        : "text-slate-500 hover:text-slate-700"
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 bg-slate-50 rounded-lg text-slate-400 border border-slate-200"><List className="w-4 h-4" /></button>
                <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg transition-colors"><LayoutGrid className="w-4 h-4" /></button>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1 min-w-[240px] relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="搜索事件描述、单据编号、操作人..."
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[14px] font-bold focus:outline-none focus:bg-white focus:border-[#1677FF] transition-all"
                />
              </div>
              
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-bold text-slate-600">
                   <Calendar className="w-4 h-4 text-[#1677FF]" />
                   <span>2026-03-01 ~ 2026-03-05</span>
                </div>
                
                <select className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-bold text-slate-600 focus:outline-none focus:border-[#1677FF] outline-none">
                  <option>所有区域</option>
                  <option>A区 - 华南库</option>
                  <option>B区 - 华北库</option>
                  <option>C区 - 特种货区</option>
                </select>

                <select className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-bold text-slate-600 focus:outline-none focus:border-[#1677FF] outline-none">
                  <option>责任人</option>
                  <option>李监察员</option>
                  <option>王技术员</option>
                  <option>张主管</option>
                </select>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <button className="px-5 py-2 bg-[#1677FF] text-white rounded-lg text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-md shadow-[#1677FF]/10">查询</button>
                <button className="p-2 text-slate-400 hover:text-[#1677FF] hover:bg-blue-50 rounded-lg transition-all"><RotateCcw className="w-4 h-4" /></button>
                <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 text-slate-600 bg-white rounded-lg text-sm font-bold hover:border-[#1677FF] hover:text-[#1677FF] transition-all shadow-sm">
                  <FileText className="w-4 h-4 text-slate-400" />
                  导出报告
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Standard List Card (flex-1 and min-h-0 for consistency) */}
        <div className="bg-white rounded-xl shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-slate-200 flex-1 flex flex-col min-h-0 overflow-hidden">
          <div className="flex-1 overflow-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 z-10">
                <tr className="bg-slate-50/80 backdrop-blur-md border-b border-slate-100">
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">时间</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">日志类型</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">事件描述</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">关联对象</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">操作人</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">状态/结果</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {MOCK_LOGS.map((log) => {
                  const config = LOG_TYPE_CONFIG[log.type];
                  const Icon = config.icon;
                  
                  return (
                    <motion.tr 
                      key={log.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="hover:bg-blue-50/30 transition-colors group"
                    >
                      <td className="px-6 py-3.5 text-[13px] font-bold text-slate-500 font-mono tabular-nums">{log.time}</td>
                      <td className="px-6 py-3.5">
                        <div className={cn(
                          "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded border text-[10px] font-black",
                          config.color
                        )}>
                          <Icon className="w-3 h-3" />
                          {config.label}
                        </div>
                      </td>
                      <td className="px-6 py-3.5">
                        <p className="text-[13px] font-bold text-slate-900 max-w-[300px] truncate">{log.description}</p>
                      </td>
                      <td className="px-6 py-3.5 text-center">
                        <button className="inline-flex items-center gap-1.5 text-[12px] font-black text-[#1677FF] hover:underline group/link">
                          {log.relatedObject}
                          <ExternalLink className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                        </button>
                      </td>
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100">
                            <User className="w-3 h-3 text-[#1677FF]" />
                          </div>
                          <span className="text-[13px] font-bold text-slate-700">{log.operator}</span>
                        </div>
                      </td>
                      <td className="px-6 py-3.5">
                         <div className={cn(
                           "flex items-center gap-1.5 text-[12px] font-black",
                           log.result === 'success' ? "text-emerald-600" :
                           log.result === 'error' ? "text-rose-600" :
                           log.result === 'warning' ? "text-amber-600" : "text-blue-600"
                         )}>
                           <div className={cn(
                             "w-1.5 h-1.5 rounded-full",
                             log.result === 'success' ? "bg-emerald-500" :
                             log.result === 'error' ? "bg-rose-500" :
                             log.result === 'warning' ? "bg-amber-500" : "bg-blue-500"
                           )} />
                           {log.resultText}
                         </div>
                      </td>
                      <td className="px-6 py-3.5 text-center">
                         <button className="p-1.5 text-slate-300 hover:text-[#1677FF] hover:bg-blue-50 rounded-lg transition-all">
                           <MoreHorizontal className="w-4 h-4" />
                         </button>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {/* 4. Unified Pagination Bar */}
          <div className="px-8 py-3.5 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between shrink-0">
             <span className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">共 {MOCK_LOGS.length} 条记录</span>
             <div className="flex items-center gap-1.5">
                <button disabled className="p-1.5 rounded border border-slate-200 bg-white text-slate-300 cursor-not-allowed">上一页</button>
                <button className="w-7 h-7 bg-[#1677FF] text-white rounded text-[11px] font-black flex items-center justify-center shadow-lg shadow-[#1677FF]/20">1</button>
                <button className="p-1.5 rounded border border-slate-200 bg-white text-slate-500 hover:border-[#1677FF] hover:text-[#1677FF] transition-all font-bold text-[12px] px-3">下一页</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InspectionLogs;
