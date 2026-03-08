import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Warehouse, 
  Box, 
  Calculator, 
  Scale, 
  Settings2, 
  BellRing, 
  Plus, 
  Search, 
  ChevronRight, 
  MapPin, 
  Upload, 
  Save, 
  Edit3, 
  Trash2, 
  LayoutGrid, 
  FileText, 
  Info,
  MessageSquare,
  Smartphone,
  Monitor,
  CheckCircle2,
  AlertCircle,
  Filter,
  MoreHorizontal,
  ChevronLeft
} from 'lucide-react';
import { cn } from '@/lib/utils';

// --- Sections Config ---
const NAV_ITEMS = [
  { id: 'warehouse', label: '仓库信息', icon: Warehouse },
  { id: 'category', label: '商品品类', icon: Box },
  { id: 'billing', label: '计费规则', icon: Calculator },
  { id: 'loss', label: '损耗标准', icon: Scale },
  { id: 'tolerance', label: '允差配置', icon: Settings2 },
  { id: 'notification', label: '通知模板', icon: BellRing },
];

// --- Mock Data ---
const BILLING_RULES = [
  { id: 1, type: '库位租金', base: '面积/天', price: 1.5, unit: 'm²/day', date: '2026-01-01', custom: true },
  { id: 2, type: '装卸费', base: '重量', price: 15, unit: 'ton', date: '2026-01-01', custom: false },
  { id: 3, type: '检测费', base: '次数', price: 200, unit: 'time', date: '2026-01-01', custom: true },
  { id: 4, type: '滞留费', base: '超期天数', price: 0.5, unit: 'ton/day', date: '2026-01-01', custom: false },
];

const NOTIFICATION_TEMPLATES = [
  { id: 1, scenario: '租金到期提醒', channels: ['sms', 'push', 'system'], variables: ['承租方名称', '合同编号', '金额', '截止日期'], content: '尊敬的 {{承租方名称}}，您的合同 {{合同编号}} 涉及金额 {{金额}} 元将于 {{截止日期}} 到期，请及时办理续签或结算手续。' },
  { id: 2, scenario: '入库审核通过', channels: ['push', 'system'], variables: ['入库单号', '仓库名称', '货物品类'], content: '您的入库申请 {{入库单号}} 已通过审核，请联系仓库 {{仓库名称}} 办理入库。' },
  { id: 3, scenario: '库存预警通知', channels: ['sms', 'push'], variables: ['品类名称', '当前库存', '警戒水位'], content: '警报：品类 {{品类名称}} 当前库存 {{当前库存}} 已低于警戒水位 {{警戒水位}}。' },
  { id: 4, scenario: '异常预警提醒', channels: ['sms', 'push', 'system'], variables: ['预警等级', '发生时间', '设备ID'], content: '系统于 {{发生时间}} 检测到设备 {{设备ID}} 发生 {{预警等级}} 级别异常，请及时处理。' },
];

// --- Sub-sections ---

const WarehouseSection = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      {/* Basic Info Card */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-6"
      >
        <div className="flex items-center gap-3 border-b border-slate-50 pb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#1677FF]">
            <Info className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-[15px] font-black text-slate-900">核心基础信息</h3>
            <p className="text-[11px] font-bold text-slate-400">维护仓库名称、地址及联系人信息</p>
          </div>
        </div>
        
        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-[13px] font-black text-slate-700">仓库名称 <span className="text-rose-500">*</span></label>
            <input type="text" defaultValue="国铁云链A区综合仓" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#1677FF] focus:bg-white outline-none transition-all" />
          </div>
          <div className="space-y-2">
            <label className="text-[13px] font-black text-slate-700">仓库地址 <span className="text-rose-500">*</span></label>
            <div className="relative">
              <input type="text" defaultValue="上海市普陀区武威东路 455 号国铁物流园" className="w-full pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#1677FF] focus:bg-white outline-none transition-all" />
              <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1677FF] cursor-pointer hover:scale-110 transition-transform" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[13px] font-black text-slate-700">总容量 (m³)</label>
              <input type="number" defaultValue="50000" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#1677FF] focus:bg-white outline-none transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-[13px] font-black text-slate-700">联系人</label>
              <input type="text" defaultValue="张主管" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#1677FF] focus:bg-white outline-none transition-all" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[13px] font-black text-slate-700">联系电话</label>
            <input type="tel" defaultValue="021-65432100" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#1677FF] focus:bg-white outline-none transition-all" />
          </div>
        </div>
      </motion.div>

      {/* Rules & Assets Card */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-6"
      >
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-50 pb-4">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <LayoutGrid className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-[15px] font-black text-slate-900">编码规则与资质</h3>
              <p className="text-[11px] font-bold text-slate-400">定义库位生成逻辑及上传法律文件</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[13px] font-black text-slate-700">库位编码规则</label>
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-3">
                <div className="flex items-center gap-3">
                    <span className="px-2 py-1 bg-white border border-slate-200 rounded text-[12px] font-black text-slate-400 shadow-sm">仓库号</span>
                    <span className="text-slate-400">-</span>
                    <span className="px-2 py-1 bg-white border border-slate-200 rounded text-[12px] font-black text-slate-400 shadow-sm">库区</span>
                    <span className="text-slate-400">-</span>
                    <span className="px-2 py-1 bg-white border border-slate-200 rounded text-[12px] font-black text-slate-400 shadow-sm">流水号</span>
                </div>
                <p className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  预览结果：<span className="text-[#1677FF] font-black uppercase tracking-wider">WH001-A-001</span>
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[13px] font-black text-slate-700">营业执照 / 资质文件</label>
              <div className="aspect-video w-full border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100/50 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-[#1677FF] transition-colors mb-3">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="text-sm font-black text-slate-600">点击或拖拽上传</p>
                <p className="text-[11px] font-bold text-slate-400 mt-1">支持 PNG, JPG, PDF (最大 20MB)</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </div>
);

const CategorySection = () => (
  <div className="flex gap-6 h-full min-h-0">
    {/* Category Tree Card */}
    <motion.div 
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-72 bg-white border border-slate-200 rounded-2xl flex flex-col overflow-hidden shrink-0 shadow-sm"
    >
      <div className="p-4 border-b border-slate-100 bg-slate-50/30">
        <h3 className="text-[13px] font-black text-slate-900 flex items-center gap-2">
          <LayoutGrid className="w-4 h-4 text-[#1677FF]" />
          品类树状目录
        </h3>
      </div>
      <div className="p-4 border-b border-slate-100">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" placeholder="快速查找品类..." className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-[12px] font-bold focus:outline-none focus:border-[#1677FF]" />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
        {[
          { name: '铝锭', children: ['一级品', '二级品', '合格品'], open: true },
          { name: '钢材', children: ['螺纹钢', '卷板', '型材'], open: false },
          { name: '有色金属', children: ['电解铜', '镍板'], open: false },
          { name: '化工原料', children: [], open: false },
        ].map((cat, i) => (
          <div key={i} className="space-y-1">
            <div className={cn("flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all", cat.open ? "bg-blue-50/50 text-[#1677FF] font-black" : "text-slate-600 hover:bg-slate-50 font-bold")}>
              <div className="flex items-center gap-2">
                <Box className="w-4 h-4" />
                <span className="text-[13px]">{cat.name}</span>
              </div>
              <Plus className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100" />
            </div>
            {cat.open && cat.children.map((child, j) => (
              <div key={j} className={cn("ml-6 flex items-center justify-between p-2 rounded-lg cursor-pointer text-[12px] font-bold transition-all", j === 0 ? "bg-[#1677FF] text-white shadow-md shadow-[#1677FF]/10" : "text-slate-500 hover:bg-slate-50")}>
                <span>{child}</span>
                <Edit3 className="w-3 h-3 opacity-60" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <button className="m-4 flex items-center justify-center gap-2 py-2 border-2 border-dashed border-slate-200 rounded-xl text-[12px] font-black text-slate-400 hover:border-[#1677FF] hover:text-[#1677FF] transition-all">
        <Plus className="w-4 h-4" />
        新增根品类
      </button>
    </motion.div>

    {/* Detail Card */}
    <motion.div 
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex-1 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col shadow-sm"
    >
      <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#1677FF]">
            <Box className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-[15px] font-black text-slate-900">品类详情：一级品</h3>
            <p className="text-[11px] font-bold text-slate-400">配置质检技术规范与存储要求</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-[#1677FF] text-white rounded-lg text-[12px] font-black hover:bg-[#1677FF]/90 transition-all">
            保存配置
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
         <div className="max-w-2xl space-y-8">
            <div className="space-y-2">
                <label className="text-[13px] font-black text-slate-700">品类名称</label>
                <input type="text" defaultValue="一级品" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#1677FF] focus:bg-white outline-none transition-all" />
            </div>
            
            <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <label className="text-[13px] font-black text-slate-700">质检技术指标规范</label>
                  <button className="text-[12px] font-black text-[#1677FF] flex items-center gap-1 hover:underline">
                    <Plus className="w-3.5 h-3.5" /> 添加指标
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { label: '铝含量 (Al)', value: '99.70', unit: '%', type: 'min' },
                    { label: '铁含量 (Fe)', value: '0.10', unit: '%', type: 'max' },
                    { label: '硅含量 (Si)', value: '0.08', unit: '%', type: 'max' },
                    { label: '单块重量', value: '20', unit: 'kg', type: 'avg' },
                  ].map((spec, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                      <div className="flex-1 flex items-center gap-3 p-4 bg-slate-50 border border-slate-100 rounded-xl group-hover:bg-slate-100/50 transition-colors">
                        <span className="text-[13px] font-bold text-slate-700 w-32">{spec.label}</span>
                        <div className="flex items-center gap-2 ml-auto">
                          <span className="text-[11px] font-black text-[#1677FF] bg-blue-50 px-2 py-0.5 rounded">{spec.type === 'min' ? '≥' : spec.type === 'max' ? '≤' : '≈'}</span>
                          <input type="text" defaultValue={spec.value} className="w-20 bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-center text-[13px] font-black outline-none focus:border-[#1677FF]" />
                          <span className="text-[11px] font-bold text-slate-400 w-8">{spec.unit}</span>
                        </div>
                      </div>
                      <button className="p-2 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-[13px] font-black text-slate-700">备注说明</label>
                <textarea rows={4} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:border-[#1677FF] focus:bg-white resize-none transition-all" placeholder="输入品类相关的入库存储注意事项..."></textarea>
            </div>
         </div>
      </div>
    </motion.div>
  </div>
);

const BillingSection = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
    {BILLING_RULES.map((rule, idx) => (
      <motion.div 
        key={rule.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: idx * 0.05 }}
        className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-[#1677FF]/30 transition-all group flex flex-col overflow-hidden"
      >
        <div className="p-5 border-b border-slate-50 flex items-start justify-between bg-slate-50/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#1677FF]">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-[15px] font-black text-slate-900">{rule.type}</h3>
              <p className="text-[11px] font-bold text-slate-400">基础计费规则</p>
            </div>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-1.5 text-slate-400 hover:text-[#1677FF] hover:bg-blue-50 rounded-lg transition-all"><Edit3 className="w-4 h-4" /></button>
            <button className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"><Trash2 className="w-4 h-4" /></button>
          </div>
        </div>

        <div className="p-6 space-y-4 flex-1">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-bold text-slate-400">计费基础</span>
            <span className="text-[14px] font-black text-slate-700">{rule.base}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-bold text-slate-400">单价 (¥)</span>
            <span className="text-xl font-black text-[#1677FF] font-mono">¥{rule.price.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-bold text-slate-400">结算单位</span>
            <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[11px] font-bold rounded uppercase">{rule.unit}</span>
          </div>
          <div className="pt-2 border-t border-slate-50">
             <div className="flex items-center justify-between">
               <span className="text-[11px] font-bold text-slate-400">生效日期</span>
               <span className="text-[12px] font-bold text-slate-600">{rule.date}</span>
             </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button 
              className={cn(
                "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                rule.custom ? "bg-[#1677FF]" : "bg-slate-200"
              )}
            >
              <span className={cn(
                "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                rule.custom ? "translate-x-4" : "translate-x-0"
              )} />
            </button>
            <span className={cn("text-[12px] font-black", rule.custom ? "text-[#1677FF]" : "text-slate-400")}>允许个性化</span>
          </div>
          {rule.custom && (
            <div className="w-1.5 h-1.5 bg-[#1677FF] rounded-full animate-pulse" title="支持自定义" />
          )}
        </div>
      </motion.div>
    ))}
    
    <button className="bg-white rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-8 text-slate-400 hover:border-[#1677FF] hover:text-[#1677FF] transition-all group min-h-[200px]">
       <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mb-3 group-hover:bg-blue-50 transition-colors">
         <Plus className="w-6 h-6" />
       </div>
       <span className="text-[14px] font-black">新增计费规则</span>
    </button>
  </div>
);

const NotificationSection = () => (
  <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
    {NOTIFICATION_TEMPLATES.map((tpl, idx) => (
      <motion.div 
        key={tpl.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: idx * 0.05 }}
        className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group flex flex-col overflow-hidden"
      >
        <div className="p-6 border-b border-slate-50 flex items-start justify-between bg-slate-50/30">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-2xl border border-slate-200 flex items-center justify-center text-[#1677FF] shadow-sm">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-[15px] font-black text-slate-900 group-hover:text-[#1677FF] transition-colors">{tpl.scenario}</h3>
              <div className="flex items-center gap-3 mt-1.5">
                  {tpl.channels.includes('sms') && <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400"><Smartphone className="w-3 h-3" /> 短信</div>}
                  {tpl.channels.includes('push') && <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400"><Monitor className="w-3 h-3" /> APP推送</div>}
                  {tpl.channels.includes('system') && <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400"><BellRing className="w-3 h-3" /> 系统消息</div>}
              </div>
            </div>
          </div>
          <button className="p-2 text-slate-400 hover:text-[#1677FF] hover:bg-blue-50 rounded-lg transition-all">
            <Edit3 className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
                <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">模板内容</p>
                <div className="flex items-center gap-1.5">
                  {tpl.variables.map((v, i) => (
                    <span key={i} className="px-2 py-0.5 bg-blue-50 text-[#1677FF] text-[10px] font-black rounded border border-blue-100">
                      {{v}}
                    </span>
                  ))}
                </div>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl text-[13px] font-medium text-slate-700 leading-relaxed min-h-[80px]">
              {tpl.content}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-50 flex items-center justify-between mt-auto">
           <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
             <AlertCircle className="w-3.5 h-3.5" /> 变量自动替换业务数据
           </span>
           <button className="text-[12px] font-black text-[#1677FF] hover:underline">预览实际效果</button>
        </div>
      </motion.div>
    ))}
  </div>
);

// --- Main Page Component ---

export function BasicDataConfig() {
  const [activeSection, setActiveSection] = useState('warehouse');
  const [searchTerm, setSearchTerm] = useState("");

  const activeItem = NAV_ITEMS.find(item => item.id === activeSection);

  return (
    <div className="flex flex-col h-screen bg-[#F8FAFC] overflow-hidden">
      
      {/* 1. Standard Header (T-shaped architecture) */}
      <header className="px-8 py-4 bg-white border-b border-slate-200 shrink-0 z-50">
        <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
          <span>系统管理</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600">基础数据配置</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-black text-slate-900">
              基础数据配置中心
            </h1>
            <div className="h-4 w-[1px] bg-slate-200" />
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-slate-500 text-[13px] font-bold">
                <Settings2 className="w-4 h-4 text-[#1677FF]" />
                <span>当前模块: {activeItem?.label}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-[13px] font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>同步状态: 正常</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
               <Upload className="w-4 h-4 text-slate-400" />
               批量导入
             </button>
             <button className="flex items-center gap-2 px-4 py-2 bg-[#1677FF] text-white rounded-lg text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20">
               <Save className="w-4 h-4" />
               保存全局修改
             </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* 2. Side Navigation Sidebar */}
        <aside className="w-[200px] bg-white border-r border-slate-200 flex flex-col shrink-0">
          <div className="p-5 border-b border-slate-100 bg-slate-50/30">
            <h2 className="text-[13px] font-black text-slate-900 flex items-center gap-2">
              <LayoutGrid className="w-4 h-4 text-[#1677FF]" />
              配置导航
            </h2>
          </div>
          <nav className="flex-1 py-4 overflow-y-auto custom-scrollbar">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-6 py-4 transition-all relative text-left group",
                    isActive ? "text-[#1677FF] bg-blue-50/30 font-black" : "text-slate-500 hover:bg-slate-50 font-bold"
                  )}
                >
                  {isActive && <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#1677FF]" />}
                  <item.icon className={cn("w-4 h-4 transition-colors", isActive ? "text-[#1677FF]" : "text-slate-400 group-hover:text-slate-600")} />
                  <span className="text-[13px]">{item.label}</span>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-50" />}
                </button>
              );
            })}
          </nav>
          <div className="p-5 bg-slate-50 border-t border-slate-100">
            <div className="flex items-center gap-2 text-slate-400 mb-2">
              <Info className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">配置说明</span>
            </div>
            <p className="text-[10px] leading-relaxed text-slate-400 font-bold">
              修改将直接影响全局计算规则，请核对无误后保存。
            </p>
          </div>
        </aside>

        {/* 3. Main Content Area: Standard Filter Bar + Card Layout */}
        <main className="flex-1 flex flex-col min-w-0 bg-[#F8FAFC] relative overflow-hidden">
          
          {/* Sub-Header: Standard Filter Bar consistency */}
          <div className="px-8 py-4 bg-white border-b border-slate-100 shrink-0 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder={`在${activeItem?.label}中搜索...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/10 focus:border-[#1677FF] transition-all font-bold"
                />
              </div>
              <div className="flex items-center gap-2">
                <div className="h-6 w-[1px] bg-slate-200 mx-2" />
                <span className="text-[12px] font-black text-slate-400 uppercase tracking-wider">最近更新: 2026-03-06</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-[12px] font-black text-slate-600 hover:bg-slate-50 transition-all">
                <Filter className="w-4 h-4" /> 筛选器
              </button>
              <button className="p-2 text-slate-400 hover:text-[#1677FF] hover:bg-blue-50 rounded-xl transition-all">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Scrolling Content Area */}
          <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                {activeSection === 'warehouse' && <WarehouseSection />}
                {activeSection === 'category' && <CategorySection />}
                {activeSection === 'billing' && <BillingSection />}
                {['loss', 'tolerance', 'notification'].includes(activeSection) && (
                  <div className="flex flex-col items-center justify-center h-full bg-white rounded-2xl border border-dashed border-slate-200">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                       {activeSection === 'notification' ? (
                         <BellRing className="w-10 h-10 text-slate-300 opacity-50" />
                       ) : (
                         <Settings2 className="w-10 h-10 text-slate-300 opacity-50" />
                       )}
                    </div>
                    <p className="text-lg font-black text-slate-400 italic">“{activeItem?.label}” 标准模块正在开发中</p>
                    <p className="text-[12px] font-bold text-slate-400 mt-2">预计将于下个版本发布，敬请期待</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Content Footer/Pagination indicator consistency */}
          <div className="px-8 py-3 bg-white border-t border-slate-100 flex items-center justify-between shrink-0">
             <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
               <Info className="w-3.5 h-3.5" /> 更改将立即同步至生产环境，请谨慎操作
             </div>
             <div className="flex items-center gap-1">
               <button disabled className="p-1.5 rounded border border-slate-100 bg-slate-50 text-slate-200 cursor-not-allowed"><ChevronLeft className="w-4 h-4" /></button>
               <button className="w-7 h-7 rounded bg-[#1677FF] text-white text-[11px] font-black">1</button>
               <button className="p-1.5 rounded border border-slate-200 bg-white text-slate-500 hover:border-[#1677FF] hover:text-[#1677FF] transition-all"><ChevronRight className="w-4 h-4" /></button>
             </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default BasicDataConfig;
