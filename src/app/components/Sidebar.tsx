import React from "react";
import { useLocation, Link } from "react-router";
import {
  LayoutDashboard,
  FileText,
  PackagePlus,
  PackageMinus,
  Boxes,
  Truck,
  Weight,
  Video,
  Radar,
  Monitor,
  AlertTriangle,
  ClipboardList,
  Handshake,
  CreditCard,
  Calculator,
  Archive,
  Users,
  Shield,
  Database,
  ScrollText,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { cn } from "../../lib/utils";
import logoImg from "../../../img/LOGO.png";

// Menu Section types
interface MenuItem {
  icon: React.ElementType;
  label: string;
  path: string;
  badge?: string;
}

interface MenuSection {
  title?: string;
  items: MenuItem[];
}

const menuSections: MenuSection[] = [
  {
    items: [{ icon: LayoutDashboard, label: "工作台", path: "/" }],
  },
  {
    title: "仓储管理",
    items: [
      { icon: FileText, label: "库位合同管理", path: "/contract" },
      { icon: PackagePlus, label: "入库管理", path: "/inbound" },
      { icon: PackageMinus, label: "出库管理", path: "/outbound" },
      { icon: Boxes, label: "在库管理", path: "/stock" },
      { icon: Truck, label: "装车提货", path: "/shipping" },
      { icon: Weight, label: "地磅称重", path: "/weighbridge" },
    ],
  },
  {
    title: "监察管理",
    items: [
      { icon: Video, label: "视频监控", path: "/surveillance" },
      { icon: Radar, label: "雷达监测", path: "/radar" },
      { icon: AlertTriangle, label: "异常预警", path: "/alerts", badge: "3" },
      { icon: ClipboardList, label: "监察日志", path: "/logs" },
    ],
  },
  {
    title: "财务管理",
    items: [
      { icon: Handshake, label: "合同履约管控", path: "/compliance" },
      { icon: CreditCard, label: "租金收支管理", path: "/finance" },
      { icon: Calculator, label: "财务核算", path: "/calculation" },
      { icon: Archive, label: "台账归档", path: "/archive" },
    ],
  },
  {
    title: "系统管理",
    items: [
      { icon: Users, label: "用户管理", path: "/users" },
      { icon: Shield, label: "角色权限配置", path: "/roles" },
      { icon: Database, label: "基础数据配置", path: "/data" },
      { icon: ScrollText, label: "操作日志审计", path: "/audit" },
    ],
  },
];

export const Sidebar: React.FC = () => {
  const location = useLocation();

  const renderMenuItem = (item: MenuItem, itemIdx: number) => {
    const isActive = location.pathname === item.path;
    const Icon = item.icon;

    return (
      <li key={`menu-item-${item.path}-${itemIdx}`}>
        <Link
          to={item.path}
          className={cn(
            "group flex items-center h-11 pl-8 pr-4 relative transition-colors duration-200",
            isActive
              ? "bg-[#E6F4FF] text-[#1677FF]"
              : "text-[#595959] hover:bg-[#F5F5F5]"
          )}
        >
          {isActive && (
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#1677FF]" />
          )}
          <Icon
            className={cn(
              "w-5 h-5 mr-3 shrink-0",
              isActive ? "text-[#1677FF]" : "text-[#8C8C8C]"
            )}
          />
          <span className="text-[14px] flex-1 truncate font-medium">
            {item.label}
          </span>
          {item.badge && (
            <span className="bg-[#FF4D4F] text-white text-[11px] px-1.5 rounded-full h-5 flex items-center justify-center min-w-[20px] ml-auto">
              {item.badge}
            </span>
          )}
        </Link>
      </li>
    );
  };

  return (
    <aside className="w-[220px] bg-white border-r border-[#F0F0F0] flex flex-col h-full shrink-0">
      {/* Logo Area - Height matched with Header (93px) for T-shape alignment */}
      <div className="h-[93px] flex items-center px-5 shrink-0 border-b border-[#F0F0F0]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 shrink-0">
              <img src={logoImg} alt="国材云链 Logo" className="w-full h-full object-contain" />
            </div>
          <div className="flex flex-col">
            <span className="text-[#1677FF] font-black text-[22px] leading-tight tracking-tight">
              国材云链
            </span>
            <span className="text-[#8C8C8C] text-[13px] font-bold tracking-wider">
              供应链管理平台
            </span>
          </div>
        </div>
      </div>

      {/* Fixed Section: Workbench */}
      <div className="shrink-0 py-2 border-b border-[#F0F0F0]">
        <ul className="space-y-1">
          {menuSections[0].items.map((item, idx) => renderMenuItem(item, idx))}
        </ul>
      </div>

      {/* Navigation Area - Starts exactly at the bottom line of the status bar */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide pt-2 pb-4">
        {menuSections.slice(1).map((section, sectionIdx) => (
          <div key={`section-${section.title || sectionIdx}`} className="mb-4">
            {section.title && (
              <div className="px-4 py-2 text-[12px] font-medium text-[#BFBFBF] uppercase tracking-wider text-center">
                — {section.title} —
              </div>
            )}
            <ul className="space-y-1">
              {section.items.map((item, itemIdx) => renderMenuItem(item, itemIdx))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
};
