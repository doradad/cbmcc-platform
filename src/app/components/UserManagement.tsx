import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Edit3, 
  Key, 
  Ban, 
  CheckCircle2, 
  X, 
  Shield, 
  Warehouse, 
  Phone, 
  Hash, 
  ChevronRight,
  Info,
  ChevronDown,
  UserCheck,
  UserMinus,
  MessageSquare,
  Monitor,
  LayoutGrid
} from 'lucide-react';
import { cn } from '@/lib/utils';

// --- Types ---
interface User {
  id: string;
  name: string;
  workId: string;
  phone: string;
  roles: string[];
  lastLogin: string;
  status: 'active' | 'disabled';
  warehouse: string;
}

// --- Mock Data ---
const ROLES_CONFIG: Record<string, { label: string; color: string; description: string; icon: any }> = {
  'admin': { label: '超级管理员', color: 'bg-slate-100 text-slate-600 border-slate-200', description: '拥有系统所有模块的完全管理权限', icon: Shield },
  'warehouse': { label: '仓库员', color: 'bg-blue-50 text-blue-600 border-blue-100', description: '负责出入库、地磅、装车等日常作业管理', icon: Warehouse },
  'monitor': { label: '监察员', color: 'bg-purple-50 text-purple-600 border-purple-100', description: '负责视频监控、异常预警与监察日志管理', icon: Shield },
  'finance': { label: '财务会计', color: 'bg-emerald-50 text-emerald-600 border-emerald-100', description: '负责合同结算、租金收支与财务报表管理', icon: Shield },
};

const INITIAL_USERS: User[] = [
  { id: '1', name: '张主管', workId: 'GC-001', phone: '13800138000', roles: ['admin', 'warehouse'], lastLogin: '2026-03-05 10:20', status: 'active', warehouse: 'A区综合仓' },
  { id: '2', name: '李财务', workId: 'GC-025', phone: '13912345678', roles: ['finance'], lastLogin: '2026-03-05 09:15', status: 'active', warehouse: '财务结算中心' },
  { id: '3', name: '王巡查', workId: 'GC-088', phone: '13766668888', roles: ['monitor'], lastLogin: '2026-03-04 16:45', status: 'active', warehouse: '数字化监控室' },
  { id: '4', name: '赵搬运', workId: 'GC-112', phone: '13599990000', roles: ['warehouse'], lastLogin: '2026-03-03 11:30', status: 'disabled', warehouse: 'B区散货场' },
  { id: '5', name: '孙会计', workId: 'GC-042', phone: '13311112222', roles: ['finance'], lastLogin: '2026-03-05 13:00', status: 'active', warehouse: '财务结算中心' },
];

// --- Sub-components ---

const RoleBadge = ({ roleKey }: { roleKey: string }) => {
  const config = ROLES_CONFIG[roleKey] || ROLES_CONFIG['admin'];
  const Icon = config.icon;
  return (
    <div className="group relative inline-block">
      <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-bold border", config.color)}>
        <Icon className="w-3 h-3" />
        {config.label}
      </span>
      {/* Tooltip on hover */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-900 text-white text-[11px] rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 shadow-xl">
        <p className="font-bold mb-1 text-[#1677FF]">{config.label}</p>
        <p className="leading-relaxed opacity-80">{config.description}</p>
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-900" />
      </div>
    </div>
  );
};

const Switch = ({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) => (
  <button 
    onClick={() => onChange(!checked)}
    className={cn(
      "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
      checked ? "bg-emerald-500" : "bg-slate-200"
    )}
  >
    <span className={cn(
      "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
      checked ? "translate-x-5" : "translate-x-0"
    )} />
  </button>
);

export function UserManagement() {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [selectedForReset, setSelectedForReset] = useState<User | null>(null);

  const toggleStatus = (id: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'disabled' : 'active' } : u));
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleResetPassword = (user: User) => {
    setSelectedForReset(user);
    setIsResetConfirmOpen(true);
  };

  return (
    <div className="flex flex-col h-screen bg-[#F8FAFC] overflow-hidden">
      {/* 1. Global Header Bar */}
      <header className="px-8 py-4 bg-white border-b border-slate-200 shrink-0 z-50">
        <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
          <span>系统管理</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600">用户管理</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-black text-slate-900">用户管理</h1>
            <div className="h-4 w-[1px] bg-slate-200" />
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-slate-500 text-[13px] font-bold">
                <Users className="w-4 h-4 text-[#1677FF]" />
                <span>全员: {users.length}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-[13px] font-bold">
                <UserCheck className="w-4 h-4 text-emerald-500" />
                <span>在线: 12</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <button 
               onClick={() => { setEditingUser(null); setIsModalOpen(true); }}
               className="flex items-center gap-2 px-4 py-2 bg-[#1677FF] text-white rounded-lg text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20"
             >
               <UserPlus className="w-4 h-4" />
               新增员工
             </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* 2. Left Panel: Organization Sidebar */}
        <aside className="w-[240px] bg-white border-r border-slate-200 flex flex-col shrink-0">
          <div className="p-5 border-b border-slate-100 bg-slate-50/30">
            <h2 className="text-[13px] font-black text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-[#1677FF]" />
              组织架构
            </h2>
          </div>
          <div className="p-4 border-b border-slate-100">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#1677FF]" />
              <input 
                type="text" 
                placeholder="快速定位..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs focus:outline-none focus:border-[#1677FF] transition-all"
              />
            </div>
          </div>
          <nav className="flex-1 py-4 overflow-y-auto custom-scrollbar">
            {[
              { id: 'all', label: '全公司', count: users.length, icon: Users },
              { id: 'dept1', label: '综合管理部', count: 5, icon: Warehouse },
              { id: 'dept2', label: '仓储作业部', count: 28, icon: Warehouse },
              { id: 'dept3', label: '财务结算中心', count: 12, icon: Shield },
              { id: 'dept4', label: '技术监控组', count: 8, icon: Monitor },
            ].map((item, idx) => (
              <button
                key={item.id}
                className={cn(
                  "w-full flex items-center gap-3 px-6 py-3 transition-all relative text-left group",
                  idx === 0 ? "text-[#1677FF] bg-blue-50/30 font-black" : "text-slate-500 hover:bg-slate-50 font-bold"
                )}
              >
                {idx === 0 && <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#1677FF]" />}
                <item.icon className={cn("w-4 h-4", idx === 0 ? "text-[#1677FF]" : "text-slate-400 group-hover:text-slate-600")} />
                <span className="text-[13px] flex-1">{item.label}</span>
                <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-400">{item.count}</span>
              </button>
            ))}
          </nav>
          <div className="p-5 bg-slate-50 border-t border-slate-100">
            <div className="flex items-center gap-2 text-slate-400 mb-2">
              <Info className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">操作指南</span>
            </div>
            <p className="text-[10px] leading-relaxed text-slate-400 font-bold">
              点击员工卡片可查看详细权限信息，禁用账号将立即强制下线。
            </p>
          </div>
        </aside>

        {/* 3. Right Content Area: Card Grid */}
        <main className="flex-1 flex flex-col min-w-0 bg-white relative overflow-hidden">
          {/* Sub-Header: Filter Bar */}
          <div className="px-8 py-4 bg-slate-50 border-b border-slate-100 shrink-0 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="搜索姓名、手机号、工号..." 
                  className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1677FF]/10 focus:border-[#1677FF] transition-all font-bold"
                />
              </div>
              <div className="flex items-center gap-2">
                <select className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-[12px] font-black text-slate-600 outline-none hover:border-[#1677FF] transition-colors">
                  <option value="">全部角色</option>
                  <option value="admin">超级管理员</option>
                  <option value="warehouse">仓库员</option>
                  <option value="monitor">监察员</option>
                  <option value="finance">财务会计</option>
                </select>
                <select className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-[12px] font-black text-slate-600 outline-none hover:border-[#1677FF] transition-colors">
                  <option value="">全部状态</option>
                  <option value="active">启用中</option>
                  <option value="disabled">已停用</option>
                </select>
              </div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-[12px] font-black text-slate-600 hover:bg-slate-100 transition-all">
              <Filter className="w-4 h-4" /> 展开高级筛选
            </button>
          </div>

          {/* User Cards Grid */}
          <div className="flex-1 overflow-auto custom-scrollbar p-8 bg-[#F8FAFC]">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
              {users.map((user) => (
                <motion.div 
                  key={user.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-[#1677FF]/30 transition-all group flex flex-col overflow-hidden"
                >
                  {/* Card Header */}
                  <div className="p-5 border-b border-slate-50 flex items-start justify-between bg-slate-50/20">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#1677FF]/5 flex items-center justify-center text-[#1677FF] font-black text-lg border border-[#1677FF]/10">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-[15px] font-black text-slate-900 group-hover:text-[#1677FF] transition-colors">{user.name}</h3>
                        <p className="text-[11px] font-mono font-black text-slate-400 uppercase tracking-tighter">{user.workId}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleEdit(user)}
                        className="p-2 text-slate-400 hover:text-[#1677FF] hover:bg-blue-50 rounded-lg transition-all"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleResetPassword(user)}
                        className="p-2 text-slate-400 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-all"
                      >
                        <Key className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-slate-500">
                          <Phone className="w-3.5 h-3.5 opacity-60" />
                          <span className="text-[13px] font-bold">{user.phone}</span>
                        </div>
                        <button className="text-[#1677FF] p-1.5 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                          <MessageSquare className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2 text-slate-500">
                        <Warehouse className="w-3.5 h-3.5 opacity-60" />
                        <span className="text-[13px] font-bold">{user.warehouse}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400 pt-1">
                        <Info className="w-3.5 h-3.5 opacity-60" />
                        <span className="text-[11px] font-medium">最后登录: {user.lastLogin}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {user.roles.map(r => <RoleBadge key={r} roleKey={r} />)}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-5 py-4 bg-slate-50/50 border-t border-slate-50 rounded-b-2xl flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Switch checked={user.status === 'active'} onChange={() => toggleStatus(user.id)} />
                      <span className={cn("text-[12px] font-black", user.status === 'active' ? "text-emerald-600" : "text-slate-400")}>
                        {user.status === 'active' ? '账号启用' : '账号禁用'}
                      </span>
                    </div>
                    {user.status === 'active' ? (
                      <div className="flex items-center gap-1 text-[10px] font-black text-emerald-500 uppercase tracking-widest">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                        Active
                      </div>
                    ) : (
                      <Ban className="w-4 h-4 text-slate-300" />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Add/Edit User Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-[580px] bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#1677FF]/10 rounded-xl flex items-center justify-center text-[#1677FF]">
                    {editingUser ? <Edit3 className="w-6 h-6" /> : <UserPlus className="w-6 h-6" />}
                  </div>
                  <div>
                    <h2 className="text-lg font-black text-slate-900">{editingUser ? '编辑员工信息' : '新增员工账号'}</h2>
                    <p className="text-[12px] font-bold text-slate-400">配置账号基本信息及业务权限</p>
                  </div>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-200/50 rounded-xl transition-colors">
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-black text-slate-700 flex items-center gap-1.5">
                      姓名 <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        type="text" 
                        defaultValue={editingUser?.name}
                        placeholder="请输入真实姓名"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-[#1677FF] transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-black text-slate-700 flex items-center gap-1.5">
                      员工工号 <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        type="text" 
                        defaultValue={editingUser?.workId}
                        placeholder="如: GC-001"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold font-mono focus:outline-none focus:border-[#1677FF] transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-black text-slate-700 flex items-center gap-1.5">
                      手机号码 <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        type="tel" 
                        defaultValue={editingUser?.phone}
                        placeholder="用于接收初始密码"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-[#1677FF] transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-black text-slate-700 flex items-center gap-1.5">
                      所属仓库/部门 <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Warehouse className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <select className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold appearance-none focus:outline-none focus:border-[#1677FF] transition-all">
                        <option value="">请选择所属仓库</option>
                        <option value="A" selected={editingUser?.warehouse === 'A区综合仓'}>A区综合仓</option>
                        <option value="B" selected={editingUser?.warehouse === 'B区散货场'}>B区散货场</option>
                        <option value="C" selected={editingUser?.warehouse === '财务结算中心'}>财务结算中心</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[13px] font-black text-slate-700">角色分配 (可多选)</label>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(ROLES_CONFIG).map(([key, config]) => {
                      const isSelected = editingUser?.roles.includes(key);
                      return (
                        <button 
                          key={key}
                          type="button"
                          className={cn(
                            "group flex items-start gap-3 p-3 rounded-xl border-2 text-left transition-all relative overflow-hidden",
                            isSelected 
                              ? "bg-[#1677FF]/5 border-[#1677FF] ring-1 ring-[#1677FF]/10" 
                              : "bg-white border-slate-100 hover:border-slate-300"
                          )}
                        >
                          <div className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                            isSelected ? "bg-[#1677FF] text-white" : "bg-slate-100 text-slate-400"
                          )}>
                            <config.icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1 pr-4">
                            <p className={cn("text-[13px] font-black mb-0.5", isSelected ? "text-[#1677FF]" : "text-slate-700")}>{config.label}</p>
                            <p className="text-[10px] text-slate-400 leading-tight font-medium">{config.description}</p>
                          </div>
                          {isSelected && (
                            <div className="absolute top-2 right-2">
                              <CheckCircle2 className="w-4 h-4 text-[#1677FF]" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[13px] font-black text-slate-700">备注信息</label>
                  <textarea 
                    rows={3}
                    placeholder="选填，如职位特殊职责说明..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:border-[#1677FF] transition-all resize-none"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-8 py-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-500">
                  <span className="text-[12px] font-bold">创建后系统将自动下发临时密码至手机</span>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 rounded-xl text-sm font-black text-slate-600 hover:bg-slate-200/50 transition-colors">
                    取消
                  </button>
                  <button className="px-8 py-2.5 bg-[#1677FF] text-white rounded-xl text-sm font-black shadow-lg shadow-[#1677FF]/20 hover:bg-[#1677FF]/90 transition-all">
                    {editingUser ? '确认保存' : '确认创建'}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Reset Password Confirm */}
      <AnimatePresence>
        {isResetConfirmOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsResetConfirmOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl p-8 text-center"
            >
              <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Key className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-2">确认重置密码？</h3>
              <p className="text-[14px] font-bold text-slate-500 mb-8 leading-relaxed">
                重置后，新密码将以短信形式发送至手机 <br />
                <span className="text-[#1677FF] font-black">{selectedForReset?.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')}</span>
              </p>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setIsResetConfirmOpen(false)}
                  className="py-3 rounded-xl text-[14px] font-black text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  取消
                </button>
                <button 
                  onClick={() => setIsResetConfirmOpen(false)}
                  className="py-3 rounded-xl text-[14px] font-black text-white bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-500/20 transition-all"
                >
                  确认重置
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
