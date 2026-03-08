import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FolderTree, 
  Search, 
  Upload, 
  FileText, 
  FileSpreadsheet, 
  FileCode, 
  Image as ImageIcon, 
  File, 
  MoreHorizontal, 
  Download, 
  Eye, 
  ChevronRight, 
  ChevronDown, 
  Calendar, 
  Filter, 
  LayoutGrid, 
  List, 
  Link as LinkIcon, 
  History,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';

// --- Mock Data ---
const FILE_TYPES = [
  { id: 'all', label: '全部' },
  { id: 'pdf', label: 'PDF', icon: FileText, color: 'text-rose-500', bg: 'bg-rose-50' },
  { id: 'excel', label: 'Excel', icon: FileSpreadsheet, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { id: 'word', label: 'Word', icon: FileCode, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 'image', label: '图片', icon: ImageIcon, color: 'text-purple-500', bg: 'bg-purple-50' },
];

const DOCUMENTS = [
  { 
    id: 'DOC-001', 
    name: '2026年Q1仓储租赁主合同.pdf', 
    type: 'pdf', 
    date: '2026-03-01', 
    uploader: '张财务', 
    size: '2.4 MB', 
    tags: ['合同类', '高优先级'],
    chain: [
      { label: '合同 #LC-001', type: 'contract', status: 'done', id: 'C1' },
      { label: '履约记录', type: 'fulfillment', status: 'done', id: 'F1' },
      { label: '应收单 #AR-021', type: 'bill', status: 'done', id: 'B1' },
      { label: '银行回单', type: 'receipt', status: 'done', id: 'R1' },
      { label: '发票 #INV-056', type: 'invoice', status: 'current', id: 'I1' },
      { label: '核算凭证', type: 'voucher', status: 'pending', id: 'V1' },
    ]
  },
  { 
    id: 'DOC-002', 
    name: '3月装卸费结算对账单.xlsx', 
    type: 'excel', 
    date: '2026-03-04', 
    uploader: '李调度', 
    size: '856 KB', 
    tags: ['租金收支', '已审核'],
    chain: [
      { label: '对账单 #ST-09', type: 'bill', status: 'done', id: 'B2' },
      { label: '发票 #INV-088', type: 'invoice', status: 'current', id: 'I2' },
      { label: '核算凭证', type: 'voucher', status: 'pending', id: 'V2' },
    ]
  },
  { 
    id: 'DOC-003', 
    name: '设备维护检修记录表.docx', 
    type: 'word', 
    date: '2026-02-28', 
    uploader: '王工程', 
    size: '1.2 MB', 
    tags: ['履约类'],
    chain: [
      { label: '检修计划', type: 'plan', status: 'done', id: 'P3' },
      { label: '执行单 #EX-44', type: 'action', status: 'done', id: 'A3' },
      { label: '验收单', type: 'doc', status: 'current', id: 'D3' },
    ]
  },
  { 
    id: 'DOC-004', 
    name: '库区安全巡检现场照片.jpg', 
    type: 'image', 
    date: '2026-03-02', 
    uploader: '赵监控', 
    size: '4.2 MB', 
    tags: ['监察类'],
    chain: [
      { label: '巡检单 #SI-102', type: 'action', status: 'done', id: 'A4' },
      { label: '现场取证', type: 'image', status: 'current', id: 'I4' },
      { label: '整改通知', type: 'notice', status: 'pending', id: 'N4' },
    ]
  },
  { 
    id: 'DOC-005', 
    name: '2026年度税务预审报告.pdf', 
    type: 'pdf', 
    date: '2026-03-05', 
    uploader: '陈审计', 
    size: '5.1 MB', 
    tags: ['财务核算', '核心资产'],
    chain: [
      { label: '核算周期 2026', type: 'period', status: 'done', id: 'P5' },
      { label: '税务初稿', type: 'doc', status: 'done', id: 'D5' },
      { label: '终审报告', type: 'pdf', status: 'current', id: 'R5' },
    ]
  },
  { 
    id: 'DOC-006', 
    name: '责任分工及岗位手册.pdf', 
    type: 'pdf', 
    date: '2026-01-15', 
    uploader: '系统管理员', 
    size: '12.8 MB', 
    tags: ['责任分工'],
    chain: [
      { label: '组织架构', type: 'org', status: 'done', id: 'O6' },
      { label: '岗位定义', type: 'job', status: 'done', id: 'J6' },
      { label: '分工手册', type: 'doc', status: 'current', id: 'D6' },
    ]
  },
];

// --- Sub-components ---

const FileIcon = ({ type, className }: { type: string, className?: string }) => {
  const fileInfo = FILE_TYPES.find(t => t.id === type) || { icon: File, color: 'text-slate-400', bg: 'bg-slate-50' };
  const Icon = fileInfo.icon;
  return (
    <div className={cn("p-2.5 rounded-xl shrink-0", fileInfo.bg, className)}>
      <Icon className={cn("w-6 h-6", fileInfo.color)} />
    </div>
  );
};

export function LedgerArchive() {
  const [selectedDoc, setSelectedDoc] = useState(DOCUMENTS[0]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isTraceOpen, setIsTraceOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC] overflow-hidden">
      
      {/* Breadcrumb & Header Bar (Full Width) */}
      <div className="px-8 py-4 bg-white border-b border-slate-200 shrink-0 z-50">
        <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
          <span>财务结算</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600">台账归档</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-black text-slate-900">电子台账归档中心</h1>
            <div className="h-4 w-[1px] bg-slate-200" />
            <div className="flex items-center gap-2 text-slate-500 text-[13px] font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>已归档: 1,280 份</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
               <Download className="w-4 h-4 text-slate-400" />
               批量导出
             </button>
             <button className="flex items-center gap-2 px-4 py-2 bg-[#1677FF] text-white rounded-lg text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20">
               <Upload className="w-4 h-4" />
               上传归档
             </button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left: Category Tree Panel (200px) */}
        <div className="w-[200px] bg-white border-r border-slate-200 flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-100 h-full overflow-y-auto custom-scrollbar">
            <div className="flex items-center gap-2 px-2 py-1.5 bg-[#1677FF]/5 rounded-lg border border-[#1677FF]/10 text-[#1677FF] mb-4">
              <FolderTree className="w-4 h-4" />
              <span className="text-[13px] font-black">归档目录树</span>
            </div>
            
            <div className="space-y-6">
              <div>
                <p className="px-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">按年份</p>
                <div className="space-y-0.5">
                  {['2026 ▾', '2025', '2024'].map((year, i) => (
                    <div key={i} className={cn(
                      "px-3 py-1.5 rounded-lg text-[13px] font-bold cursor-pointer transition-colors flex items-center justify-between",
                      i === 0 ? "bg-slate-100 text-[#1677FF]" : "text-slate-600 hover:bg-slate-50"
                    )}>
                      {year}
                      {i === 0 && <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF]" />}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="px-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">按类型</p>
                <div className="space-y-0.5">
                  {[
                    { label: '合同类', count: 12 },
                    { label: '履约类', count: 45 },
                    { label: '租金收支类', count: 28 },
                    { label: '财务核算类', count: 15 },
                    { label: '监察类', count: 8 },
                    { label: '责任分工类', count: 4 }
                  ].map((cat, i) => (
                    <div key={i} className="group px-3 py-2 rounded-lg text-[13px] font-bold text-slate-600 hover:bg-slate-50 cursor-pointer transition-colors flex items-center justify-between">
                      <span className="group-hover:text-slate-900">{cat.label}</span>
                      <span className="text-[11px] font-medium text-slate-400">{cat.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Center: Document List (Main Area) */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          
          {/* Search Bar */}
          <div className="px-8 py-4 bg-white border-b border-slate-100 shrink-0">
            <div className="max-w-3xl relative group">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <Search className="w-4 h-4 text-slate-400 group-focus-within:text-[#1677FF] transition-colors" />
              </div>
              <input 
                type="text" 
                placeholder="输入文件名、单号或关键词进行全文智能检索..." 
                className="w-full pl-10 pr-12 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[14px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1677FF]/20 focus:border-[#1677FF] transition-all"
              />
              <div className="absolute inset-y-0 right-3 flex items-center gap-1.5">
                <span className="px-1.5 py-0.5 bg-white border border-slate-200 rounded text-[10px] font-black text-slate-400">⌘ K</span>
                <Sparkles className="w-4 h-4 text-[#1677FF] animate-pulse" />
              </div>
            </div>
          </div>

        {/* Filter Bar */}
        <div className="px-8 py-3 bg-white border-b border-slate-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
            {FILE_TYPES.map((type) => (
              <button
                key={type.id}
                onClick={() => setActiveTab(type.id)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-[13px] font-bold whitespace-nowrap transition-all flex items-center gap-2",
                  activeTab === type.id 
                    ? "bg-slate-900 text-white shadow-md" 
                    : "bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-100"
                )}
              >
                {type.icon && <type.icon className={cn("w-3.5 h-3.5", activeTab === type.id ? "text-white" : type.color)} />}
                {type.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 border-l border-slate-200 pl-4 ml-4 shrink-0">
            <div className="flex items-center bg-slate-100 p-1 rounded-lg">
              <button 
                onClick={() => setViewMode('grid')}
                className={cn("p-1.5 rounded-md transition-all", viewMode === 'grid' ? "bg-white text-[#1677FF] shadow-sm" : "text-slate-400")}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={cn("p-1.5 rounded-md transition-all", viewMode === 'list' ? "bg-white text-[#1677FF] shadow-sm" : "text-slate-400")}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
            <button 
              onClick={() => setIsTraceOpen(!isTraceOpen)}
              className={cn(
                "p-2 rounded-lg border border-slate-200 transition-all",
                isTraceOpen ? "bg-[#1677FF]/10 text-[#1677FF] border-[#1677FF]/20" : "bg-white text-slate-500 hover:bg-slate-50"
              )}
            >
              <History className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Document Grid/List */}
        <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
          <div className={cn(
            "grid gap-6",
            viewMode === 'grid' ? "grid-cols-1 xl:grid-cols-2" : "grid-cols-1"
          )}>
            {DOCUMENTS.map((doc) => (
              <motion.div
                key={doc.id}
                layoutId={doc.id}
                onClick={() => setSelectedDoc(doc)}
                className={cn(
                  "group relative bg-white border rounded-2xl p-5 cursor-pointer transition-all hover:shadow-xl hover:shadow-slate-200/50",
                  selectedDoc.id === doc.id ? "border-[#1677FF] ring-1 ring-[#1677FF]/20" : "border-slate-200 hover:border-[#1677FF]/40"
                )}
              >
                <div className="flex items-start gap-4">
                  <FileIcon type={doc.type} />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[14px] font-black text-slate-900 truncate mb-1">{doc.name}</h4>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400">
                        <Calendar className="w-3.5 h-3.5" />
                        {doc.date}
                      </div>
                      <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400">
                        <Clock className="w-3.5 h-3.5" />
                        {doc.size}
                      </div>
                      <div className="text-[11px] font-black text-[#1677FF]/70 bg-[#1677FF]/5 px-2 py-0.5 rounded uppercase tracking-tighter">
                        {doc.uploader}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 mt-3">
                      {doc.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] font-black rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Hover Actions */}
                <div className="absolute top-4 right-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 bg-white border border-slate-100 rounded-lg text-slate-400 hover:text-[#1677FF] hover:border-[#1677FF]/30 transition-all shadow-sm">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-white border border-slate-100 rounded-lg text-slate-400 hover:text-emerald-600 hover:border-emerald-600/30 transition-all shadow-sm">
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-white border border-slate-100 rounded-lg text-slate-400 hover:text-slate-900 transition-all shadow-sm">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Traceability Panel (240px) */}
      <AnimatePresence>
        {isTraceOpen && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 260, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="bg-white border-l border-slate-200 flex flex-col shrink-0 overflow-hidden"
          >
            <div className="p-5 border-b border-slate-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <LinkIcon className="w-4 h-4 text-[#1677FF]" />
                <h3 className="text-sm font-black text-slate-900 tracking-tight">业务全链追溯</h3>
              </div>
              <button 
                onClick={() => setIsTraceOpen(false)}
                className="p-1 hover:bg-slate-100 rounded-md transition-colors"
              >
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
              <div className="mb-6">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">当前选中档案</p>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="text-[13px] font-black text-slate-900 line-clamp-2 leading-snug">{selectedDoc.name}</p>
                  <p className="text-[11px] font-bold text-[#1677FF] mt-1">{selectedDoc.id}</p>
                </div>
              </div>

              <div className="relative">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">关联溯源链条</p>
                
                <div className="space-y-0">
                  {selectedDoc.chain.map((node, i) => (
                    <div key={node.id} className="relative group pl-8 pb-8 last:pb-0">
                      {/* Connector Line */}
                      {i < selectedDoc.chain.length - 1 && (
                        <div className={cn(
                          "absolute left-3.5 top-7 w-[2px] bottom-0 transition-colors",
                          node.status === 'done' ? "bg-[#1677FF]" : "bg-slate-100"
                        )} />
                      )}

                      {/* Node Icon */}
                      <div className={cn(
                        "absolute left-0 top-1 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all z-10",
                        node.status === 'done' ? "bg-white border-[#1677FF] text-[#1677FF]" : 
                        node.status === 'current' ? "bg-[#1677FF] border-[#1677FF] text-white shadow-lg shadow-[#1677FF]/30 scale-110" :
                        "bg-white border-slate-200 text-slate-300"
                      )}>
                        {node.status === 'done' ? <CheckCircle2 className="w-4 h-4" /> :
                         node.status === 'current' ? <ArrowRight className="w-4 h-4" /> :
                         <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />}
                      </div>

                      {/* Node Content */}
                      <div className={cn(
                        "p-3 rounded-xl border transition-all cursor-pointer group-hover:scale-[1.02]",
                        node.status === 'current' ? "bg-blue-50/50 border-blue-200/50 shadow-sm" : 
                        "bg-white border-transparent hover:border-slate-100"
                      )}>
                        <p className={cn(
                          "text-[12px] font-black tracking-tight",
                          node.status === 'pending' ? "text-slate-400" : "text-slate-900"
                        )}>
                          {node.label}
                        </p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className={cn(
                            "text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-tighter",
                            node.status === 'done' ? "bg-emerald-50 text-emerald-600" :
                            node.status === 'current' ? "bg-[#1677FF]/10 text-[#1677FF]" :
                            "bg-slate-50 text-slate-400"
                          )}>
                            {node.status === 'done' ? '已归档' : node.status === 'current' ? '当前节点' : '待处理'}
                          </span>
                          <ChevronRight className="w-3 h-3 text-slate-300" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-slate-100 bg-slate-50/50 shrink-0">
              <button className="w-full py-2.5 bg-white border border-slate-200 rounded-xl text-[13px] font-black text-slate-900 hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                <FileText className="w-4 h-4 text-[#1677FF]" />
                查看全景视图
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      </div>
    </div>
  );
}
