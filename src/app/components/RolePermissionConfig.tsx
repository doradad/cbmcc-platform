import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Users, 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  ChevronDown, 
  ChevronRight, 
  Lock, 
  Unlock, 
  Save, 
  RotateCcw,
  CheckCircle2,
  Info,
  Layers,
  Warehouse,
  FileText,
  Video,
  Settings,
  Calculator,
  History
} from 'lucide-react';
import { cn } from '@/lib/utils';

// --- Types ---
interface PermissionItem {
  id: string;
  name: string;
  actions: string[]; // ['view', 'create', 'edit', 'delete', 'audit', 'export']
}

interface Module {
  id: string;
  name: string;
  icon: any;
  features: PermissionItem[];
}

interface Role {
  id: string;
  name: string;
  code: string;
  userCount: number;
  type: 'system' | 'custom';
}

// --- Mock Data ---
const ROLES: Role[] = [
  { id: '1', name: '超级管理员', code: 'ROLE_ADMIN', userCount: 3, type: 'system' },
  { id: '2', name: '平台监察员', code: 'ROLE_MONITOR', userCount: 5, type: 'system' },
  { id: '3', name: '财务主管', code: 'ROLE_FINANCE_MGR', userCount: 2, type: 'system' },
  { id: '4', name: '仓库管理员', code: 'ROLE_WH_MGR', userCount: 12, type: 'custom' },
  { id: '5', name: '库内作业员', code: 'ROLE_WH_OPERATOR', userCount: 45, type: 'custom' },
  { id: '6', name: '地磅操作员', code: 'ROLE_WEIGH_OPERATOR', userCount: 8, type: 'custom' },
];

const PERMISSION_MODULES: Module[] = [
  {
    id: 'm1',
    name: '仓储管理模块',
    icon: Warehouse,
    features: [
      { id: 'f1', name: '库位合同管理', actions: ['view', 'create', 'edit', 'delete', 'export'] },
      { id: 'f2', name: '入库单管理', actions: ['view', 'create', 'edit', 'audit', 'export'] },
      { id: 'f3', name: '出库单管理', actions: ['view', 'create', 'edit', 'audit', 'export'] },
      { id: 'f4', name: '库存盘点', actions: ['view', 'create', 'audit'] },
    ]
  },
  {
    id: 'm2',
    name: '财务核算模块',
    icon: Calculator,
    features: [
      { id: 'f5', name: '应收账单管理', actions: ['view', 'create', 'edit', 'delete', 'audit', 'export'] },
      { id: 'f6', name: '合同结算配置', actions: ['view', 'edit'] },
      { id: 'f7', name: '现场即时收费', actions: ['view', 'create', 'audit'] },
    ]
  },
  {
    id: 'm3',
    name: '监察管理模块',
    icon: Video,
    features: [
      { id: 'f8', name: '实时视频监控', actions: ['view'] },
      { id: 'f9', name: '异常预警处理', actions: ['view', 'edit', 'audit'] },
      { id: 'f10', name: '监察日志导出', actions: ['view', 'export'] },
    ]
  },
  {
    id: 'm4',
    name: '系统基础配置',
    icon: Settings,
    features: [
      { id: 'f11', name: '用户管理', actions: ['view', 'create', 'edit', 'delete'] },
      { id: 'f12', name: '角色权限配置', actions: ['view', 'edit'] },
      { id: 'f13', name: '基础字典配置', actions: ['view', 'edit'] },
    ]
  }
];

const ACTION_LABELS: Record<string, string> = {
  view: '查看',
  create: '新增',
  edit: '编辑',
  delete: '删除',
  audit: '审核',
  export: '导出'
};

// --- Sub-components ---

const Checkbox = ({ checked, onChange, indeterminate }: { checked: boolean; onChange: () => void; indeterminate?: boolean }) => (
  <button 
    onClick={onChange}
    className={cn(
      "w-4 h-4 rounded border transition-all flex items-center justify-center",
      checked ? "bg-[#1677FF] border-[#1677FF]" : indeterminate ? "bg-[#1677FF]/10 border-[#1677FF]" : "bg-white border-slate-300 hover:border-[#1677FF]"
    )}
  >
    {checked && <div className="w-1.5 h-2.5 border-r-2 border-b-2 border-white rotate-45 mb-0.5" />}
    {!checked && indeterminate && <div className="w-2 h-0.5 bg-[#1677FF]" />}
  </button>
);

export function RolePermissionConfig() {
  const [selectedRoleId, setSelectedRoleId] = useState('4');
  const [expandedModules, setExpandedModules] = useState<string[]>(['m1', 'm2']);
  const [dataScope, setDataScope] = useState('warehouse');

  const selectedRole = ROLES.find(r => r.id === selectedRoleId);

  const toggleModule = (id: string) => {
    setExpandedModules(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex flex-col h-screen bg-[#F8FAFC] overflow-hidden">
      
      {/* 全局导航标题栏 */}
      <header className="px-8 py-4 bg-white border-b border-slate-200 shrink-0 z-50">
        <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
          <span>系统管理</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600">角色权限配置</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-black text-slate-900">角色权限配置</h1>
            <div className="h-4 w-[1px] bg-slate-200" />
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-slate-500 text-[13px] font-bold">
                <Users className="w-4 h-4 text-[#1677FF]" />
                <span>总角色: 6</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-[13px] font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>已授权员工: 75人</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
               <History className="w-4 h-4 text-slate-400" />
               审计日志
             </button>
             <button className="flex items-center gap-2 px-4 py-2 bg-[#1677FF] text-white rounded-lg text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20">
               <Plus className="w-4 h-4" />
               新增角色
             </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* 角色列表列 */}
        <aside className="w-[280px] bg-white border-r border-slate-200 flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-100 bg-slate-50/30">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#1677FF]" />
              <input 
                type="text" 
                placeholder="搜索角色名称..." 
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1677FF] transition-all"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar py-2">
            <div className="mb-4">
              <div className="px-5 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                系统预置角色
              </div>
              <div className="mt-1">
                {ROLES.filter(r => r.type === 'system').map(role => (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRoleId(role.id)}
                    className={cn(
                      "w-full px-5 py-2.5 flex flex-col items-start relative group transition-all text-left",
                      selectedRoleId === role.id ? "bg-blue-50/50" : "hover:bg-slate-50"
                    )}
                  >
                    {selectedRoleId === role.id && <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#1677FF]" />}
                    <div className="flex items-center justify-between w-full mb-0.5">
                      <span className={cn("text-[13px] font-black", selectedRoleId === role.id ? "text-[#1677FF]" : "text-slate-700")}>
                        {role.name}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                        {role.userCount}人
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="px-5 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                自定义角色
              </div>
              <div className="mt-1">
                {ROLES.filter(r => r.type === 'custom').map(role => (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRoleId(role.id)}
                    className={cn(
                      "w-full px-5 py-2.5 flex flex-col items-start relative group transition-all text-left",
                      selectedRoleId === role.id ? "bg-blue-50/50" : "hover:bg-slate-50"
                    )}
                  >
                    {selectedRoleId === role.id && <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#1677FF]" />}
                    <div className="flex items-center justify-between w-full mb-0.5">
                      <span className={cn("text-[13px] font-black", selectedRoleId === role.id ? "text-[#1677FF]" : "text-slate-700")}>
                        {role.name}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                        {role.userCount}人
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* 权限配置主区域 */}
        <main className="flex-1 flex flex-col min-w-0 bg-white relative overflow-hidden">
          
          {/* Sub-Header */}
          <div className="px-8 py-5 bg-slate-50 border-b border-slate-200 shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                  <ShieldCheck className="w-5 h-5 text-[#1677FF]" />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-base font-black text-slate-900">{selectedRole?.name}</h2>
                  </div>
                  <p className="text-[11px] font-bold text-slate-400">正在配置功能访问权限与数据可见范围</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-black text-slate-400 uppercase">关联员工</span>
                  <span className="text-sm font-black text-slate-900">{selectedRole?.userCount} 名</span>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
                  <Users className="w-4 h-4" />
                  管理用户
                </button>
              </div>
            </div>
          </div>

          {/* Matrix Content Area */}
          <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar pb-32">
            
            <div className="space-y-4">
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                功能权限矩阵
                <span className="h-[1px] flex-1 bg-slate-100" />
              </p>

              {PERMISSION_MODULES.map((module) => (
                <div key={module.id} className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                  <div 
                    className={cn(
                      "px-6 py-4 flex items-center justify-between cursor-pointer transition-colors select-none",
                      expandedModules.includes(module.id) ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                    )}
                    onClick={() => toggleModule(module.id)}
                  >
                    <div className="flex items-center gap-3">
                      {expandedModules.includes(module.id) ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                      <module.icon className={cn("w-5 h-5", expandedModules.includes(module.id) ? "text-blue-400" : "text-slate-400")} />
                      <span className="text-sm font-black">{module.name}</span>
                    </div>
                    <div className="flex items-center gap-4 px-4" onClick={(e) => e.stopPropagation()}>
                      <span className="text-[11px] font-bold opacity-60">模块全选</span>
                      <Checkbox checked={false} onChange={() => {}} indeterminate={true} />
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {expandedModules.includes(module.id) && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="divide-y divide-slate-100">
                          {module.features.map((feature, idx) => (
                            <div key={feature.id} className={cn("grid grid-cols-12 items-center px-6 py-4 hover:bg-slate-50 transition-colors", idx % 2 === 0 ? "bg-white" : "bg-slate-50/30")}>
                              <div className="col-span-4">
                                <span className="text-[14px] font-bold text-slate-700">{feature.name}</span>
                              </div>
                              <div className="col-span-8 flex flex-wrap gap-x-8 gap-y-2">
                                {Object.entries(ACTION_LABELS).map(([key, label]) => (
                                  <div 
                                    key={key} 
                                    className={cn(
                                      "flex items-center gap-2 min-w-[60px]",
                                      !feature.actions.includes(key) && "opacity-20 grayscale"
                                    )}
                                  >
                                    <Checkbox 
                                      checked={feature.actions.includes(key) && (Math.random() > 0.3)} 
                                      onChange={() => {}} 
                                    />
                                    <span className="text-[13px] font-bold text-slate-600">{label}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                数据可见范围
                <span className="h-[1px] flex-1 bg-slate-100" />
              </p>
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { id: 'all', title: '全部数据', desc: '可查看及操作平台下所有仓库的全量业务数据' },
                    { id: 'warehouse', title: '仅本仓库数据', desc: '仅限查看及操作账号所属仓库及对应库区的业务数据' },
                    { id: 'self', title: '仅本人数据', desc: '仅可处理由账号本人创建或指派给本人的业务单据' },
                  ].map((scope) => (
                    <button
                      key={scope.id}
                      onClick={() => setDataScope(scope.id)}
                      className={cn(
                        "flex flex-col items-start p-5 rounded-xl border-2 transition-all text-left",
                        dataScope === scope.id 
                          ? "bg-white border-[#1677FF] ring-4 ring-[#1677FF]/5 shadow-sm" 
                          : "bg-white border-transparent hover:border-slate-200"
                      )}
                    >
                      <div className="flex items-center justify-between w-full mb-3">
                        <div className={cn(
                          "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                          dataScope === scope.id ? "border-[#1677FF]" : "border-slate-300"
                        )}>
                          {dataScope === scope.id && <div className="w-2.5 h-2.5 bg-[#1677FF] rounded-full" />}
                        </div>
                        <Layers className={cn("w-5 h-5", dataScope === scope.id ? "text-[#1677FF]" : "text-slate-300")} />
                      </div>
                      <p className={cn("text-sm font-black mb-1", dataScope === scope.id ? "text-[#1677FF]" : "text-slate-900")}>{scope.title}</p>
                      <p className="text-[11px] font-bold text-slate-400 leading-relaxed">{scope.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Action Bar */}
          <div className="absolute bottom-0 left-0 right-0 px-8 py-5 bg-white border-t border-slate-100 flex items-center justify-between shadow-[0_-10px_30px_rgba(0,0,0,0.03)] z-20">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                <Info className="w-4 h-4" />
              </div>
              <p className="text-[13px] font-bold text-slate-400">
                当前配置与上次保存相比有 <span className="text-[#1677FF] font-black">2</span> 处变动
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-5 py-2.5 text-slate-600 hover:bg-slate-50 rounded-xl text-sm font-black transition-all">
                <RotateCcw className="w-4 h-4" />
                重置为默认
              </button>
              <button className="flex items-center gap-2 px-8 py-2.5 bg-[#1677FF] text-white rounded-xl text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-xl shadow-[#1677FF]/20">
                <Save className="w-4 h-4" />
                保存权限修改
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// Build trigger: 2026-03-06 08:15
