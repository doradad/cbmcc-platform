import React from "react";
import { LogOut, ChevronRight, Search, Bell, HelpCircle } from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import { toast } from "sonner";
import avatarImg from "../../../img/mgr.png";

export const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    toast.info("已退出登录");
    navigate("/login");
  };

  const isDashboard = location.pathname === "/";

  // Dynamic greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 9) return "早上好";
    if (hour < 12) return "上午好";
    if (hour < 18) return "下午好";
    return "晚上好";
  };

  // Helper to map paths to display names
  const getBreadcrumbLabel = (path: string) => {
    switch (path) {
      case "/contract": return "库位合同管理";
      case "/inbound": return "入库管理";
      case "/outbound": return "出库管理";
      case "/stock": return "在库管理";
      case "/shipping": return "装车提货";
      case "/surveillance": return "视频监控";
      case "/radar": return "雷达监测";
      case "/alerts": return "异常预警";
      case "/logs": return "监察日志";
      case "/compliance": return "合同履约管控";
      case "/finance": return "租金收支管理";
      case "/calculation": return "财务核算";
      case "/archive": return "台账归档";
      case "/users": return "用户管理";
      case "/roles": return "角色权限配置";
      case "/data": return "基础数据配置";
      case "/audit": return "操作日志审计";
      default: return "工作台";
    }
  };

  const currentLabel = getBreadcrumbLabel(location.pathname);
  const greeting = getGreeting();

  return (
    <header className="bg-white border-b border-slate-200 px-8 py-4 shrink-0 sticky top-0 z-[100] flex flex-col min-h-[93px] box-border">
      {/* Breadcrumb row - Always active, color matches background when on Dashboard to maintain exact 18px height */}
      <div className="flex items-center gap-2 text-[12px] font-medium mb-1 h-[18px]">
        <span className={isDashboard ? "text-white select-none" : "text-slate-400"}>
          数字化管理
        </span>
        <ChevronRight className={`w-3 h-3 ${isDashboard ? "text-white" : "text-slate-400"}`} />
        <span className={isDashboard ? "text-white select-none" : "text-slate-600"}>
          {isDashboard ? "工作台" : currentLabel}
        </span>
      </div>
      
      {/* Title & Operations row - Height defined by 38px to match business page buttons */}
      <div className="flex items-center justify-between h-[38px]">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-black text-slate-900">
            {currentLabel}
          </h1>
          {isDashboard && (
            <>
              <div className="h-4 w-[1px] bg-slate-200" />
              <p className="text-[14px] text-slate-500 font-bold">
                {greeting}，张主管
              </p>
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Operations group - Standardized to h-[38px] */}
          <div className="flex items-center gap-1.5">
            <button className="w-9 h-[38px] rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-[#1677FF] transition-all border border-transparent hover:border-slate-200 shrink-0">
              <Search className="w-4.5 h-4.5" />
            </button>
            <button className="w-9 h-[38px] rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-[#1677FF] transition-all relative border border-transparent hover:border-slate-200 shrink-0">
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-[8px] right-[8px] w-2 h-2 bg-[#FF4D4F] border-2 border-white rounded-full" />
            </button>
            <button className="w-9 h-[38px] rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-[#1677FF] transition-all border border-transparent hover:border-slate-200 shrink-0">
              <HelpCircle className="w-4.5 h-4.5" />
            </button>
          </div>

          <div className="w-[1px] h-6 bg-slate-200 mx-1.5" />

          {/* User Avatar - Height matched to 38px */}
          <div className="relative group h-[38px] w-[38px]">
            <div className="w-full h-full rounded-full overflow-hidden ring-2 ring-slate-100 group-hover:ring-[#1677FF]/30 transition-all cursor-pointer shadow-sm">
              <img src={avatarImg} alt="用户头像" className="w-full h-full object-cover" />
            </div>
            
            {/* Quick Logout Menu */}
            <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all translate-y-2 group-hover:translate-y-0 z-50">
              <div className="bg-white border border-slate-200 rounded-lg shadow-xl p-1 min-w-[120px]">
                <div className="px-3 py-2 border-b border-slate-50 mb-1">
                  <p className="text-[12px] font-bold text-slate-900">张主管</p>
                  <p className="text-[11px] text-slate-400">系统管理员</p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-3 py-2 text-[13px] text-slate-600 hover:text-[#FF4D4F] hover:bg-red-50 rounded-md transition-all font-medium"
                >
                  <LogOut className="w-4 h-4" />
                  退出登录
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
