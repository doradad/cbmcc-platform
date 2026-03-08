import React, { useState } from "react";
import {
  ChevronRight,
  Search,
  Filter as FilterIcon,
  ChevronDown,
  LayoutGrid,
  List,
  Info,
  History,
  Ban,
  MoveHorizontal,
  Plus,
  Minus,
  Maximize2,
  Package,
  User,
  Calendar,
  Layers,
  Box,
  AlertCircle,
  CheckCircle2,
  X,
  Download,
} from "lucide-react";
import { InventoryDashboard } from "./InventoryDashboard";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";

// --- Types ---

type LocationStatus = "Empty" | "Occupied" | "Partial" | "Full" | "Disabled";

interface Location {
  id: string;
  zone: string;
  status: LocationStatus;
  cargoAbbr?: string;
  cargoName?: string;
  owner?: string;
  quantity?: string;
  capacity: string;
  usedCapacity: string;
  inboundDate?: string;
  expectedOutboundDate?: string;
  grade?: string;
}

// --- Mock Data Generator ---

const generateLocations = (count: number, zone: string): Location[] => {
  const statuses: LocationStatus[] = ["Empty", "Occupied", "Partial", "Full", "Disabled"];
  const owners = ["中建材贸易", "远大石化", "金发科技", "万华化学"];
  const cargos = ["电解铝", "聚丙烯", "硅粉", "合成橡胶"];

  return Array.from({ length: count }, (_, i) => {
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const id = `${zone}-${Math.floor(i / 10) + 1}-${(i % 10) + 1 < 10 ? "0" + ((i % 10) + 1) : (i % 10) + 1}`;
    
    const isOccupied = status !== "Empty" && status !== "Disabled";

    return {
      id,
      zone: `${zone}区`,
      status,
      cargoAbbr: isOccupied ? cargos[Math.floor(Math.random() * cargos.length)].substring(0, 2) : undefined,
      cargoName: isOccupied ? cargos[Math.floor(Math.random() * cargos.length)] : undefined,
      owner: isOccupied ? owners[Math.floor(Math.random() * owners.length)] : undefined,
      quantity: isOccupied ? `${Math.floor(Math.random() * 500) + 100} t` : undefined,
      capacity: "1000 t",
      usedCapacity: status === "Full" ? "1000 t" : (status === "Partial" ? "450 t" : (status === "Occupied" ? "800 t" : "0 t")),
      inboundDate: isOccupied ? "2026-02-15" : undefined,
      expectedOutboundDate: isOccupied ? "2026-04-20" : undefined,
      grade: isOccupied ? "A级" : undefined,
    };
  });
};

const mockLocations = [
  ...generateLocations(100, "A"),
  ...generateLocations(100, "B"),
  ...generateLocations(50, "C"),
];

// --- Sub-components ---

const StatusBadge: React.FC<{ status: LocationStatus }> = ({ status }) => {
  const configs = {
    Empty: { label: "空闲", color: "bg-[#F6FFED] text-[#52C41A] border-[#B7EB8F]" },
    Occupied: { label: "正常占用", color: "bg-[#E6F4FF] text-[#1677FF] border-[#91CAFF]" },
    Partial: { label: "部分占用", color: "bg-[#FFFBE6] text-[#FAAD14] border-[#FFE58F]" },
    Full: { label: "满仓", color: "bg-[#FFF1F0] text-[#FF4D4F] border-[#FFCCC7]" },
    Disabled: { label: "禁用", color: "bg-[#F5F5F5] text-[#8C8C8C] border-[#D9D9D9]" },
  };

  return (
    <span className={cn("px-2 py-0.5 rounded text-[11px] border font-medium", configs[status].color)}>
      {configs[status].label}
    </span>
  );
};

export const StockManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState("库位管理");
  const [viewMode, setViewMode] = useState<"Map" | "List">("Map");
  const [selectedZone, setSelectedZone] = useState("A");
  const [selectedStatus, setSelectedStatus] = useState("全部");
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [zoom, setZoom] = useState(1);

  const subTabs = ["库位管理", "库存管理", "货物维护", "货权管理", "损耗管理"];
  const zones = ["A", "B", "C", "全部"];
  const statuses = ["全部", "空闲", "占用", "禁用"];

  const filteredLocations = mockLocations.filter(loc => {
    const zoneMatch = selectedZone === "全部" || loc.zone.startsWith(selectedZone);
    const statusMatch = selectedStatus === "全部" || 
      (selectedStatus === "空闲" && loc.status === "Empty") ||
      (selectedStatus === "占用" && ["Occupied", "Partial", "Full"].includes(loc.status)) ||
      (selectedStatus === "禁用" && loc.status === "Disabled");
    return zoneMatch && statusMatch;
  });

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      {/* Standardized T-Shape Header */}
      <div className="bg-white border-b border-slate-200 shrink-0">
        <div className="px-8 py-4 border-b border-slate-50">
          <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1">
            <span>仓储管理</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-600">在库管理</span>
          </div>
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-black text-slate-900">在库管理</h1>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
                <Download className="w-4 h-4 text-[#1677FF]" />
                导出报表
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#1677FF] text-white rounded-lg text-sm font-black hover:bg-[#1677FF]/90 transition-all shadow-lg shadow-[#1677FF]/20">
                <Plus className="w-4 h-4" />
                库位预警配置
              </button>
            </div>
          </div>
        </div>
        
        {/* Sub-navigation Tabs Bar */}
        <div className="px-8 h-12 flex items-center bg-white">
          <div className="flex gap-8 h-full">
            {subTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "relative h-full px-1 text-[14px] font-bold transition-all flex items-center",
                  activeTab === tab ? "text-[#1677FF]" : "text-slate-500 hover:text-slate-700"
                )}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div 
                    layoutId="activeTabStock"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1677FF] rounded-t-full"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 space-y-6">
        {/* Filter Bar */}
        <div className="bg-white rounded-xl border border-[#F0F0F0] p-4 flex items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-[13px] text-[#8C8C8C]">仓库区:</span>
              <div className="flex bg-[#F0F2F5] p-1 rounded-lg">
                {zones.map(z => (
                  <button
                    key={z}
                    onClick={() => setSelectedZone(z)}
                    className={cn(
                      "px-3 py-1 text-[13px] rounded-md transition-all",
                      selectedZone === z ? "bg-white text-[#1677FF] shadow-sm" : "text-[#595959] hover:text-[#262626]"
                    )}
                  >
                    {z === "全部" ? "全部" : `${z}区`}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[13px] text-[#8C8C8C]">状态:</span>
              <select 
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-1.5 bg-[#F0F2F5] border-none rounded-lg text-[13px] text-[#595959] focus:ring-1 focus:ring-[#1677FF] outline-none"
              >
                {statuses.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex bg-[#F0F2F5] p-1 rounded-lg">
              <button
                onClick={() => setViewMode("Map")}
                className={cn(
                  "p-2 rounded-md flex items-center gap-2 text-[13px] transition-all",
                  viewMode === "Map" ? "bg-white text-[#1677FF] shadow-sm" : "text-[#8C8C8C]"
                )}
              >
                <LayoutGrid className="w-4 h-4" /> 地图视图
              </button>
              <button
                onClick={() => setViewMode("List")}
                className={cn(
                  "p-2 rounded-md flex items-center gap-2 text-[13px] transition-all",
                  viewMode === "List" ? "bg-white text-[#1677FF] shadow-sm" : "text-[#8C8C8C]"
                )}
              >
                <List className="w-4 h-4" /> 列表视图
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 relative min-h-[600px] overflow-hidden bg-white rounded-2xl border border-[#F0F0F0] shadow-sm">
          {activeTab === "库存管理" ? (
            <div className="h-full overflow-y-auto p-6 bg-[#F8F9FB]">
              <InventoryDashboard />
            </div>
          ) : viewMode === "Map" ? (
            <div className="h-full flex flex-col">
              {/* Map Container */}
              <div className="flex-1 overflow-auto bg-[#FAFBFC] p-8 scrollbar-hide relative">
                <motion.div 
                  className="grid gap-2 mx-auto origin-top-left"
                  style={{ 
                    gridTemplateColumns: "repeat(10, 60px)",
                    scale: zoom,
                    width: "fit-content"
                  }}
                >
                  {filteredLocations.map((loc) => (
                    <div key={loc.id} className="group relative">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedLocation(loc)}
                        className={cn(
                          "w-[60px] h-[60px] rounded-lg border-2 flex flex-col items-center justify-center transition-all cursor-pointer relative overflow-hidden",
                          loc.status === "Empty" && "bg-[#F6FFED] border-[#B7EB8F] text-[#52C41A]",
                          loc.status === "Occupied" && "bg-[#E6F4FF] border-[#91CAFF] text-[#1677FF]",
                          loc.status === "Partial" && "bg-[#FFFBE6] border-[#FFE58F] text-[#FAAD14]",
                          loc.status === "Full" && "bg-[#FFF1F0] border-[#FFCCC7] text-[#FF4D4F]",
                          loc.status === "Disabled" && "bg-[#F5F5F5] border-[#D9D9D9] text-[#BFBFBF]",
                          selectedLocation?.id === loc.id && "ring-4 ring-[#1677FF]/30 border-[#1677FF] z-10"
                        )}
                      >
                        <span className="text-[9px] font-mono font-bold opacity-60 mb-1">{loc.id.split("-").slice(1).join("-")}</span>
                        <span className="text-[12px] font-bold">
                          {loc.status === "Empty" ? "空" : (loc.status === "Disabled" ? "禁" : loc.cargoAbbr)}
                        </span>
                        
                        {/* Status indicator bar */}
                        {loc.status !== "Empty" && loc.status !== "Disabled" && (
                          <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/5">
                            <div 
                              className={cn(
                                "h-full transition-all",
                                loc.status === "Full" ? "bg-[#FF4D4F]" : (loc.status === "Partial" ? "bg-[#FAAD14]" : "bg-[#1677FF]")
                              )}
                              style={{ width: loc.status === "Full" ? "100%" : (loc.status === "Partial" ? "45%" : "80%") }}
                            />
                          </div>
                        )}
                      </motion.button>
                      
                      {/* Hover Tooltip (Simulated with group-hover) */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-50 pointer-events-none">
                        <div className="bg-[#262626] text-white px-3 py-2 rounded-lg text-[11px] whitespace-nowrap shadow-xl min-w-[140px]">
                          <p className="font-bold border-b border-white/20 pb-1 mb-1">{loc.id}</p>
                          {loc.status !== "Empty" && loc.status !== "Disabled" ? (
                            <div className="space-y-0.5">
                              <p className="flex justify-between gap-4"><span>货权方:</span> <span>{loc.owner}</span></p>
                              <p className="flex justify-between gap-4"><span>货物:</span> <span>{loc.cargoName}</span></p>
                              <p className="flex justify-between gap-4"><span>存储量:</span> <span>{loc.quantity}</span></p>
                              <p className="flex justify-between gap-4"><span>入库:</span> <span>{loc.inboundDate}</span></p>
                            </div>
                          ) : (
                            <p className="text-[#8C8C8C]">{loc.status === "Disabled" ? "暂不可用" : "当前库位空闲"}</p>
                          )}
                        </div>
                        <div className="w-2 h-2 bg-[#262626] rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Bottom Controls & Legend */}
              <div className="px-6 py-4 border-t border-[#F0F0F0] bg-white flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-4">
                    {[
                      { color: "bg-[#F6FFED] border-[#B7EB8F]", label: "空闲" },
                      { color: "bg-[#E6F4FF] border-[#91CAFF]", label: "正常占用" },
                      { color: "bg-[#FFFBE6] border-[#FFE58F]", label: "部分占用" },
                      { color: "bg-[#FFF1F0] border-[#FFCCC7]", label: "满仓" },
                      { color: "bg-[#F5F5F5] border-[#D9D9D9]", label: "禁用/维护" },
                    ].map(item => (
                      <div key={item.label} className="flex items-center gap-2">
                        <div className={cn("w-3 h-3 rounded border", item.color)} />
                        <span className="text-[12px] text-[#595959]">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <button onClick={() => setZoom(z => Math.max(0.5, z - 0.1))} className="p-1.5 hover:bg-[#F5F5F5] rounded-md transition-colors"><Minus className="w-4 h-4" /></button>
                  <span className="text-[12px] font-mono w-10 text-center">{Math.round(zoom * 100)}%</span>
                  <button onClick={() => setZoom(z => Math.min(2, z + 0.1))} className="p-1.5 hover:bg-[#F5F5F5] rounded-md transition-colors"><Plus className="w-4 h-4" /></button>
                  <div className="w-[1px] h-4 bg-[#D9D9D9] mx-1" />
                  <button className="p-1.5 hover:bg-[#F5F5F5] rounded-md transition-colors"><Maximize2 className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          ) : (
            /* List View */
            <div className="h-full overflow-auto">
              <table className="w-full text-left">
                <thead className="sticky top-0 bg-[#FAFAFA] z-10 border-b border-[#F0F0F0]">
                  <tr>
                    <th className="px-6 py-4 text-[13px] font-bold text-[#595959]">库位编码</th>
                    <th className="px-6 py-4 text-[13px] font-bold text-[#595959]">区域</th>
                    <th className="px-6 py-4 text-[13px] font-bold text-[#595959]">容积 (t)</th>
                    <th className="px-6 py-4 text-[13px] font-bold text-[#595959]">已用容积</th>
                    <th className="px-6 py-4 text-[13px] font-bold text-[#595959]">货权方</th>
                    <th className="px-6 py-4 text-[13px] font-bold text-[#595959]">货物名称</th>
                    <th className="px-6 py-4 text-[13px] font-bold text-[#595959]">状态</th>
                    <th className="px-6 py-4 text-[13px] font-bold text-[#595959]">入库日期</th>
                    <th className="px-6 py-4 text-[13px] font-bold text-[#595959]">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5F5F5]">
                  {filteredLocations.map((loc) => (
                    <tr key={loc.id} className="hover:bg-[#F0F7FF]/30 transition-colors cursor-pointer" onClick={() => setSelectedLocation(loc)}>
                      <td className="px-6 py-4 font-mono font-bold text-[#1677FF] text-[14px]">{loc.id}</td>
                      <td className="px-6 py-4 text-[14px] text-[#595959]">{loc.zone}</td>
                      <td className="px-6 py-4 text-[14px] text-[#262626]">{loc.capacity}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-[#F0F0F0] rounded-full overflow-hidden">
                            <div 
                              className={cn("h-full", loc.status === "Full" ? "bg-[#FF4D4F]" : "bg-[#1677FF]")} 
                              style={{ width: loc.usedCapacity === "0 t" ? "0%" : (loc.status === "Full" ? "100%" : "80%") }}
                            />
                          </div>
                          <span className="text-[12px] text-[#8C8C8C]">{loc.usedCapacity}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[14px] text-[#262626] font-medium">{loc.owner || "-"}</td>
                      <td className="px-6 py-4 text-[14px] text-[#595959]">{loc.cargoName || "-"}</td>
                      <td className="px-6 py-4"><StatusBadge status={loc.status} /></td>
                      <td className="px-6 py-4 text-[13px] text-[#8C8C8C] font-mono">{loc.inboundDate || "-"}</td>
                      <td className="px-6 py-4">
                        <button className="text-[#1677FF] hover:underline text-[13px]">详情</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Side Panel (Location Details) */}
          <AnimatePresence>
            {selectedLocation && (
              <>
                {/* Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedLocation(null)}
                  className="absolute inset-0 bg-black/10 backdrop-blur-[1px] z-40"
                />
                {/* Panel */}
                <motion.div
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  className="absolute right-0 top-0 bottom-0 w-[400px] bg-white shadow-2xl z-50 flex flex-col border-l border-[#F0F0F0]"
                >
                  {/* Panel Header */}
                  <div className="px-6 py-5 border-b border-[#F0F0F0] flex items-center justify-between bg-[#FAFAFA]">
                    <div className="space-y-1">
                      <h3 className="text-[18px] font-bold text-[#262626] flex items-center gap-2 font-mono">
                        {selectedLocation.id}
                        <StatusBadge status={selectedLocation.status} />
                      </h3>
                      <p className="text-[12px] text-[#8C8C8C] flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5" /> 物理位置: {selectedLocation.zone} 1号通道 2层
                      </p>
                    </div>
                    <button 
                      onClick={() => setSelectedLocation(null)}
                      className="p-1.5 hover:bg-[#F0F0F0] rounded-full transition-colors"
                    >
                      <X className="w-5 h-5 text-[#8C8C8C]" />
                    </button>
                  </div>

                  {/* Panel Content */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-8">
                    {selectedLocation.status !== "Empty" && selectedLocation.status !== "Disabled" ? (
                      <>
                        {/* Cargo Info */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 text-[14px] font-bold text-[#262626] border-l-3 border-[#1677FF] pl-2">
                            <Package className="w-4 h-4 text-[#1677FF]" /> 当前存货信息
                          </div>
                          <div className="grid grid-cols-2 gap-4 bg-[#F9FAFB] p-4 rounded-xl border border-[#F0F0F0]">
                            <div className="space-y-1">
                              <p className="text-[12px] text-[#8C8C8C]">货物名称</p>
                              <p className="text-[14px] text-[#262626] font-medium">{selectedLocation.cargoName}</p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-[12px] text-[#8C8C8C]">货物等级</p>
                              <p className="text-[14px] text-[#262626] font-medium">{selectedLocation.grade}</p>
                            </div>
                            <div className="space-y-1 col-span-2 mt-2 pt-2 border-t border-[#F0F0F0]">
                              <p className="text-[12px] text-[#8C8C8C]">货权归属</p>
                              <div className="flex items-center gap-2 mt-1">
                                <div className="w-6 h-6 rounded-full bg-[#1677FF]/10 flex items-center justify-center text-[10px] text-[#1677FF] font-bold">
                                  {selectedLocation.owner?.charAt(0)}
                                </div>
                                <span className="text-[14px] text-[#262626] font-medium">{selectedLocation.owner}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                            <div className="flex justify-between items-end">
                              <span className="text-[13px] text-[#595959]">占用空间统计</span>
                              <span className="text-[14px] font-mono font-bold text-[#1677FF]">{selectedLocation.usedCapacity} / {selectedLocation.capacity}</span>
                            </div>
                            <div className="w-full h-2 bg-[#F0F0F0] rounded-full overflow-hidden">
                              <div 
                                className={cn("h-full transition-all duration-500", selectedLocation.status === "Full" ? "bg-[#FF4D4F]" : "bg-[#1677FF]")} 
                                style={{ width: selectedLocation.status === "Full" ? "100%" : (selectedLocation.status === "Partial" ? "45%" : "80%") }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Dates */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 text-[14px] font-bold text-[#262626]">
                            <Calendar className="w-4 h-4 text-[#1677FF]" /> 业务时间周期
                          </div>
                          <div className="flex items-center gap-4 bg-[#FFFBE6]/30 p-4 rounded-xl border border-[#FFE58F]/30">
                            <div className="flex-1 space-y-1 text-center">
                              <p className="text-[11px] text-[#8C8C8C]">入库日期</p>
                              <p className="text-[13px] font-mono font-bold text-[#262626]">{selectedLocation.inboundDate}</p>
                            </div>
                            <div className="w-[1px] h-8 bg-[#D9D9D9]" />
                            <div className="flex-1 space-y-1 text-center">
                              <p className="text-[11px] text-[#8C8C8C]">预计出库</p>
                              <p className="text-[13px] font-mono font-bold text-[#262626]">{selectedLocation.expectedOutboundDate}</p>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="h-64 flex flex-col items-center justify-center text-center space-y-4">
                        <div className="w-16 h-16 bg-[#F5F5F5] rounded-full flex items-center justify-center text-[#BFBFBF]">
                          <Box className="w-8 h-8" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-[16px] font-bold text-[#595959]">当前库位为空</p>
                          <p className="text-[13px] text-[#8C8C8C]">可直接安排货物入库或中转</p>
                        </div>
                        <button className="px-4 py-2 bg-[#1677FF] text-white rounded-lg text-[13px] font-medium hover:bg-[#4096FF]">
                          发起入库申请
                        </button>
                      </div>
                    )}

                    {/* Operational Log Shortcut */}
                    <div className="pt-6 border-t border-[#F0F0F0] space-y-4">
                      <p className="text-[12px] font-bold text-[#8C8C8C] uppercase tracking-wider">库位操作</p>
                      <div className="grid grid-cols-1 gap-3">
                        <button className="flex items-center gap-3 px-4 py-3 border border-[#D9D9D9] rounded-xl text-[14px] text-[#595959] hover:bg-[#F5F5F5] transition-all">
                          <MoveHorizontal className="w-4 h-4" /> 申请库位调整
                        </button>
                        <button className="flex items-center gap-3 px-4 py-3 border border-[#D9D9D9] rounded-xl text-[14px] text-[#595959] hover:bg-[#F5F5F5] transition-all">
                          <History className="w-4 h-4" /> 查看历史存货记录
                        </button>
                        <button className="flex items-center gap-3 px-4 py-3 border border-[#FF4D4F]/20 text-[#FF4D4F] bg-[#FFF1F0]/50 rounded-xl text-[14px] hover:bg-[#FFF1F0] transition-all">
                          <Ban className="w-4 h-4" /> 标记库位禁用
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Panel Footer */}
                  <div className="px-6 py-4 border-t border-[#F0F0F0] bg-[#FAFAFA]">
                    <p className="text-[11px] text-[#BFBFBF] text-center">
                      库位编码最后维护时间: 2026-03-05 14:00
                    </p>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default StockManagement;
