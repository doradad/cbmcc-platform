import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  RotateCcw, 
  Download, 
  AlertTriangle, 
  Eye, 
  CheckCircle2, 
  XCircle, 
  LogIn, 
  LogOut, 
  FileText, 
  ShieldAlert, 
  Calendar, 
  User, 
  Layers, 
  ArrowRight,
  ChevronRight,
  ExternalLink,
  History,
  X,
  Filter,
  Plus,
  ChevronLeft,
  MoreHorizontal
} from 'lucide-react';
import { cn } from '@/lib/utils';

// --- Types ---
type ActionType = 'VIEW' | 'CREATE' | 'UPDATE' | 'DELETE' | 'AUDIT' | 'EXPORT' | 'LOGIN' | 'LOGOUT';

interface LogEntry {
  id: string;
  time: string;
  operator: string;
  role: string;
  module: string;
  type: ActionType;
  content: string;
  ip: string;
  result: 'SUCCESS' | 'FAILURE';
  isHighRisk: boolean;
  details?: {
    requestUrl: string;
    requestMethod: string;
    params?: any;
    oldValue?: any;
    newValue?: any;
    relatedId?: string;
  };
}

// --- Mock Data ---
const MOCK_LOGS: LogEntry[] = [
  {
    id: 'L001',
    time: '2026-03-05 14:20:05',
    operator: '张三 (admin)',
    role: '超级管理员',
    module: '租金收支管理',
    type: 'DELETE',
    content: '删除了合同 [CT20260305001] 的应收账单明细',
    ip: '192.168.1.102',
    result: 'SUCCESS',
    isHighRisk: true,
    details: {
      requestUrl: '/api/v1/finance/bills/delete',
      requestMethod: 'POST',
      params: { billId: 'B-9921', contractId: 'CT20260305001' },
      oldValue: { amount: 12500, status: 'PENDING', dueDate: '2026-04-01' },
      relatedId: 'CT20260305001'
    }
  },
  {
    id: 'L002',
    time: '2026-03-05 14:15:32',
    operator: '李四',
    role: '仓库管理员',
    module: '入库管理',
    type: 'UPDATE',
    content: '更新了入库单 [IN-202603-009] 的货物净重',
    ip: '110.12.33.156',
    result: 'SUCCESS',
    isHighRisk: false,
    details: {
      requestUrl: '/api/v1/warehouse/inbound/update',
      requestMethod: 'PUT',
      oldValue: { netWeight: '25.5', operator: '李四' },
      newValue: { netWeight: '25.8', operator: '李四' },
      relatedId: 'IN-202603-009'
    }
  },
  {
    id: 'L003',
    time: '2026-03-05 14:10:12',
    operator: '王五',
    role: '财务主管',
    module: '财务核算',
    type: 'EXPORT',
    content: '导出了 2026年2月 财务月度分析报表',
    ip: '192.168.2.45',
    result: 'SUCCESS',
    isHighRisk: true,
  },
  {
    id: 'L004',
    time: '2026-03-05 13:55:00',
    operator: '系统自动',
    role: '系统内核',
    module: '用户管理',
    type: 'LOGIN',
    content: '用户 [张三] 成功登录系统',
    ip: '192.168.1.102',
    result: 'SUCCESS',
    isHighRisk: false,
  },
  {
    id: 'L005',
    time: '2026-03-05 13:42:15',
    operator: '未知',
    role: '访客',
    module: '系统登录',
    type: 'LOGIN',
    content: '尝试登录 [admin] 账号失败：密码错误',
    ip: '203.45.12.88',
    result: 'FAILURE',
    isHighRisk: true,
  },
  {
    id: 'L006',
    time: '2026-03-05 13:30:10',
    operator: '赵六',
    role: '地磅操作员',
    module: '地磅自动化',
    type: 'CREATE',
    content: '新建了过磅记录 [WEIGH-00982]',
    ip: '172.16.5.11',
    result: 'SUCCESS',
    isHighRisk: false,
  },
  {
    id: 'L007',
    time: '2026-03-05 12:45:00',
    operator: '李四',
    role: '仓库管理员',
    module: '仓储管理',
    type: 'VIEW',
    content: '查看了仓库 [A1] 的库存分布图',
    ip: '110.12.33.156',
    result: 'SUCCESS',
    isHighRisk: false,
  },
  {
    id: 'L008',
    time: '2026-03-05 11:30:12',
    operator: '张三 (admin)',
    role: '超级管理员',
    module: '系统安全',
    type: 'AUDIT',
    content: '执行了系统全量备份操作',
    ip: '192.168.1.102',
    result: 'SUCCESS',
    isHighRisk: true,
  },
  {
    id: 'L009',
    time: '2026-03-05 10:20:45',
    operator: '王五',
    role: '财务主管',
    module: '租金收支管理',
    type: 'UPDATE',
    content: '审核通过了 [CT-2025-0812] 的月度结算单',
    ip: '192.168.2.45',
    result: 'SUCCESS',
    isHighRisk: false,
  },
  {
    id: 'L010',
    time: '2026-03-05 09:15:33',
    operator: '赵六',
    role: '地磅操作员',
    module: '系统设置',
    type: 'LOGIN',
    content: '用户 [赵六] 成功登录系统',
    ip: '172.16.5.11',
    result: 'SUCCESS',
    isHighRisk: false,
  }
];

// --- Sub-components ---

const ActionBadge = ({ type }: { type: ActionType }) => {
  const styles: Record<ActionType, { bg: string; text: string; icon: any }> = {
    VIEW: { bg: 'bg-slate-100', text: 'text-slate-500', icon: Eye },
    CREATE: { bg: 'bg-blue-50', text: 'text-blue-600', icon: Plus },
    UPDATE: { bg: 'bg-blue-50', text: 'text-blue-600', icon: FileText },
    DELETE: { bg: 'bg-rose-50', text: 'text-rose-600', icon: XCircle },
    AUDIT: { bg: 'bg-purple-50', text: 'text-purple-600', icon: ShieldAlert },
    EXPORT: { bg: 'bg-amber-50', text: 'text-amber-600', icon: Download },
    LOGIN: { bg: 'bg-emerald-50', text: 'text-emerald-600', icon: LogIn },
    LOGOUT: { bg: 'bg-emerald-50', text: 'text-emerald-600', icon: LogOut },
  };

  const { bg, text, icon: Icon } = styles[type] || styles.VIEW;
  const labelMap: Record<ActionType, string> = {
    VIEW: '查看', CREATE: '新增', UPDATE: '编辑', DELETE: '删除',
    AUDIT: '审核', EXPORT: '导出', LOGIN: '登录', LOGOUT: '登出'
  };

  return (
    <div className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-black uppercase border", bg, text, "border-current/10")}>
      <Icon className="w-3 h-3" />
      {labelMap[type]}
    </div>
  );
};

const DiffView = ({ oldVal, newVal }: { oldVal: any; newVal: any }) => {
  if (!oldVal && !newVal) return null;
  
  const keys = Array.from(new Set([...Object.keys(oldVal || {}), ...Object.keys(newVal || {})]));

  return (
    <div className="space-y-2 bg-slate-50 rounded-xl p-4 border border-slate-100">
      <div className="flex items-center gap-2 mb-2">
        <History className="w-4 h-4 text-[#1677FF]" />
        <span className="text-[12px] font-black text-slate-500 uppercase">数据变更对比 (Data Change)</span>
      </div>
      <div className="space-y-1.5">
        {keys.map(key => (
          <div key={key} className="grid grid-cols-12 gap-4 text-[12px] font-bold py-1 border-b border-slate-200/50 last:border-0">
            <div className="col-span-3 text-slate-400">{key}</div>
            <div className="col-span-9 flex items-center gap-2">
              {oldVal?.[key] !== undefined && (
                <span className="text-rose-500 line-through decoration-2 opacity-60 px-1 bg-rose-50 rounded">{JSON.stringify(oldVal[key])}</span>
              )}
              {oldVal?.[key] !== undefined && newVal?.[key] !== undefined && <ArrowRight className="w-3 h-3 text-slate-300" />}
              {newVal?.[key] !== undefined && (
                <span className="text-emerald-600 px-1 bg-emerald-50 rounded font-black">{JSON.stringify(newVal[key])}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Main Page Component ---

export function OperationLogAudit() {
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);
  const [isHighRiskOnly, setIsHighRiskOnly] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC] overflow-hidden">
      
      {/* 1. Standard Header (T-shaped architecture) */}
      <div className="px-8 flex flex-col justify-center min-h-[93px] bg-white border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
          <span>系统管理</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600">操作日志审计</span>
        </div>
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-black text-slate-900">操作日志审计</h1>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
              <Download className="w-4 h-4 text-[#1677FF]" />
              导出报表
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden p-6 flex flex-col gap-5">
        
        {/* 2. Standard Filter Bar Card */}
        <div className="bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-200 shrink-0 p-5 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 items-end">
            <div className="space-y-1.5">
              <label className="text-[12px] font-black text-slate-500 uppercase flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#1677FF]" /> 时间范围
              </label>
              <div className="flex items-center gap-2">
                 <input type="date" className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-bold text-slate-600 focus:outline-none focus:border-[#1677FF]" defaultValue="2026-03-05" />
                 <span className="text-slate-300">-</span>
                 <input type="date" className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-bold text-slate-600 focus:outline-none focus:border-[#1677FF]" defaultValue="2026-03-05" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[12px] font-black text-slate-500 uppercase flex items-center gap-1.5">
                <Search className="w-3.5 h-3.5 text-[#1677FF]" /> 搜索关键字
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="姓名、工号、IP或内容..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-bold text-slate-600 focus:outline-none focus:border-[#1677FF] transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[12px] font-black text-slate-500 uppercase flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#1677FF]" /> 所属模块
              </label>
              <select className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-bold text-slate-600 focus:outline-none focus:border-[#1677FF] outline-none">
                <option>全部模块</option>
                <option>仓储管理</option>
                <option>财务核算</option>
                <option>用户管理</option>
                <option>系统设置</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[12px] font-black text-slate-500 uppercase flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-[#1677FF]" /> 操作类型
              </label>
              <select className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-bold text-slate-600 focus:outline-none focus:border-[#1677FF] outline-none">
                <option>全部类型</option>
                <option>查看/导出</option>
                <option>新增/编辑</option>
                <option>删除/审核</option>
                <option>系统登录</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 bg-[#1677FF] text-white px-4 py-2 rounded-lg text-[14px] font-black hover:bg-[#1677FF]/90 transition-all flex items-center justify-center gap-2 shadow-md shadow-[#1677FF]/10">查询</button>
              <button className="p-2 text-slate-400 hover:text-[#1677FF] hover:bg-blue-50 rounded-lg transition-all border border-slate-200"><RotateCcw className="w-4 h-4" /></button>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <span className="text-[13px] font-bold text-slate-400">只看高风险操作:</span>
                <button 
                  onClick={() => setIsHighRiskOnly(!isHighRiskOnly)}
                  className={cn(
                    "relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                    isHighRiskOnly ? "bg-rose-500" : "bg-slate-200"
                  )}
                >
                  <span className={cn(
                    "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                    isHighRiskOnly ? "translate-x-5" : "translate-x-0"
                  )} />
                </button>
              </div>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <ShieldAlert className="w-3.5 h-3.5" />
                系统日志已锁定不可篡改 · 保存有效期: 365天
              </p>
            </div>
          </div>
        </div>

        {/* 3. Standard List Card (fixed header/footer, scrollable body) */}
        <div className="bg-white rounded-xl shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-slate-200 flex-1 flex flex-col min-h-0 overflow-hidden">
          <div className="flex-1 overflow-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 z-10">
                <tr className="bg-slate-50/80 backdrop-blur-md border-b border-slate-200">
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">时间 (Time)</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">操作人</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">模块</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">动作类型</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">操作内容描述</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest">IP地址</th>
                  <th className="px-6 py-3.5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_LOGS.filter(l => !isHighRiskOnly || l.isHighRisk).map((log, idx) => (
                  <motion.tr 
                    key={log.id} 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    onClick={() => setSelectedLog(log)}
                    className={cn(
                      "group cursor-pointer hover:bg-blue-50/30 transition-all",
                      log.isHighRisk && "bg-rose-50/5"
                    )}
                  >
                    <td className="px-6 py-3.5 font-mono text-[12px] font-bold text-slate-500 tabular-nums">
                      {log.time}
                    </td>
                    <td className="px-6 py-3.5">
                      <div className="flex flex-col">
                        <span className="text-[13px] font-black text-slate-900">{log.operator}</span>
                        <span className="text-[11px] font-bold text-slate-400">{log.role}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <span className="text-[12px] font-black text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">{log.module}</span>
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <ActionBadge type={log.type} />
                    </td>
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-2">
                        {log.isHighRisk && <AlertTriangle className="w-3.5 h-3.5 text-rose-500 shrink-0" />}
                        <span className="text-[13px] font-bold text-slate-700 truncate max-w-[280px]">{log.content}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3.5 font-mono text-[12px] font-bold text-slate-400">
                      {log.ip}
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      {log.result === 'SUCCESS' ? (
                        <div className="inline-flex items-center gap-1.5 text-emerald-600 font-black text-[11px] px-2 py-0.5 bg-emerald-50 rounded border border-emerald-100">
                          <CheckCircle2 className="w-3.5 h-3.5" /> 成功
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 text-rose-600 font-black text-[11px] px-2 py-0.5 bg-rose-50 rounded border border-rose-100">
                          <XCircle className="w-3.5 h-3.5" /> 失败
                        </div>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* 4. Unified Pagination Bar */}
          <div className="px-8 py-3.5 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between shrink-0">
             <span className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">共 {MOCK_LOGS.length} 条审计记录</span>
             <div className="flex items-center gap-1.5">
                <button disabled className="p-1.5 rounded border border-slate-200 bg-white text-slate-300 cursor-not-allowed">上一页</button>
                <button className="w-7 h-7 bg-[#1677FF] text-white rounded text-[11px] font-black flex items-center justify-center shadow-lg shadow-[#1677FF]/20">1</button>
                <button className="p-1.5 rounded border border-slate-200 bg-white text-slate-500 hover:border-[#1677FF] hover:text-[#1677FF] transition-all font-bold text-[12px] px-3">下一页</button>
             </div>
          </div>
        </div>
      </div>

      {/* Right Side Drawer: Detail View */}
      <AnimatePresence>
        {selectedLog && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLog(null)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[520px] bg-white shadow-2xl z-[101] overflow-hidden flex flex-col"
            >
              <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between shrink-0 bg-slate-50/50">
                <div className="flex items-center gap-4">
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center border", selectedLog.isHighRisk ? "bg-rose-50 text-rose-600 border-rose-100" : "bg-blue-50 text-[#1677FF] border-blue-100")}>
                    <ShieldAlert className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900">审计日志详情</h3>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{selectedLog.id} · {selectedLog.time}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedLog(null)} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
                <div className="space-y-4">
                  <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    操作环境 (Context) <span className="h-[1px] flex-1 bg-slate-100" />
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                      <span className="text-[11px] font-bold text-slate-400 uppercase">操作账户</span>
                      <p className="text-[14px] font-black text-slate-800">{selectedLog.operator}</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                      <span className="text-[11px] font-bold text-slate-400 uppercase">源IP地址</span>
                      <p className="text-[14px] font-black text-slate-800 font-mono">{selectedLog.ip}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    动作详情 (Action) <span className="h-[1px] flex-1 bg-slate-100" />
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <ActionBadge type={selectedLog.type} />
                      <span className="text-[13px] font-bold text-slate-500">于 {selectedLog.module} 模块执行</span>
                    </div>
                    <p className="text-[15px] font-black text-slate-800 leading-relaxed bg-[#1677FF]/5 p-4 rounded-xl border border-[#1677FF]/10">{selectedLog.content}</p>
                  </div>
                </div>

                {selectedLog.details && (
                  <div className="space-y-4">
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      底层调用 (API) <span className="h-[1px] flex-1 bg-slate-100" />
                    </p>
                    <div className="bg-[#1A1A1A] rounded-xl p-4 overflow-hidden">
                      <div className="flex items-center gap-3 mb-3 border-b border-white/10 pb-2">
                        <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-[10px] font-black rounded uppercase">{selectedLog.details.requestMethod}</span>
                        <span className="text-white/60 text-[12px] font-mono truncate">{selectedLog.details.requestUrl}</span>
                      </div>
                      <pre className="text-[11px] text-emerald-400 font-mono overflow-x-auto custom-scrollbar">
                        {JSON.stringify(selectedLog.details.params || {}, null, 2)}
                      </pre>
                    </div>
                    {(selectedLog.details.oldValue || selectedLog.details.newValue) && (
                      <DiffView oldVal={selectedLog.details.oldValue} newVal={selectedLog.details.newValue} />
                    )}
                  </div>
                )}
              </div>

              <div className="px-8 py-5 border-t border-slate-100 bg-slate-50 flex items-center justify-end">
                 <button onClick={() => setSelectedLog(null)} className="px-8 py-2.5 bg-[#1677FF] text-white rounded-xl text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20">确认详情</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default OperationLogAudit;
