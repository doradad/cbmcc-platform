import React, { useState, useEffect } from "react";
import {
  ChevronRight,
  Calendar,
  Building2,
  User,
  Phone,
  MapPin,
  Boxes,
  Info,
  DollarSign,
  CreditCard,
  UploadCloud,
  FileText,
  X,
  CheckCircle2,
  LayoutGrid,
  FileCheck,
  Save,
  ArrowLeft,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { cn } from "../../lib/utils";

// --- Types ---

interface FormSectionProps {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
}

// --- Components ---

const FormSection: React.FC<FormSectionProps> = ({ title, icon: Icon, children }) => (
  <section className="py-8 first:pt-0 last:pb-0 border-b border-[#F0F0F0] last:border-0">
    <div className="flex items-center gap-2 mb-6">
      <div className="w-8 h-8 rounded-lg bg-[#E6F4FF] flex items-center justify-center text-[#1677FF]">
        <Icon className="w-4.5 h-4.5" />
      </div>
      <h2 className="text-[16px] font-bold text-[#262626]">{title}</h2>
    </div>
    <div className="space-y-6">{children}</div>
  </section>
);

const FormField: React.FC<{
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}> = ({ label, required, error, children, className }) => (
  <div className={cn("space-y-1.5", className)}>
    <label className="text-[13px] font-medium text-[#595959] flex items-center gap-1">
      {label}
      {required && <span className="text-[#FF4D4F]">*</span>}
    </label>
    {children}
    {error && <p className="text-[12px] text-[#FF4D4F] mt-1">{error}</p>}
  </div>
);

const WarehouseMapModal: React.FC<{ isOpen: boolean; onClose: () => void; onSelect: (id: string) => void }> = ({
  isOpen,
  onClose,
  onSelect,
}) => {
  if (!isOpen) return null;

  const locations = Array.from({ length: 40 }, (_, i) => ({
    id: `A-${100 + i}`,
    status: ["available", "partial", "full", "disabled"][Math.floor(Math.random() * 4)],
  }));

  const statusColors: Record<string, string> = {
    available: "bg-[#F6FFED] border-[#B7EB8F] hover:bg-[#D9F7BE] cursor-pointer",
    partial: "bg-[#FFF7E6] border-[#FFE7BA] hover:bg-[#FFE7BA] cursor-pointer",
    full: "bg-[#FFF1F0] border-[#FFCCC7] opacity-60 cursor-not-allowed",
    disabled: "bg-[#F5F5F5] border-[#D9D9D9] opacity-40 cursor-not-allowed",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-[#F0F0F0] flex justify-between items-center bg-[#FAFAFA]">
          <h3 className="text-[16px] font-bold text-[#262626]">选择库位 (1号原材料库)</h3>
          <button onClick={onClose} className="p-1 hover:bg-[#F0F0F0] rounded-full transition-colors">
            <X className="w-5 h-5 text-[#8C8C8C]" />
          </button>
        </div>
        <div className="p-8">
          <div className="grid grid-cols-8 gap-3 mb-8">
            {locations.map((loc) => (
              <div
                key={loc.id}
                onClick={() => (loc.status === "available" || loc.status === "partial") && onSelect(loc.id)}
                className={cn(
                  "aspect-square border rounded-lg flex flex-col items-center justify-center transition-all group",
                  statusColors[loc.status]
                )}
              >
                <span className="text-[10px] font-mono font-bold text-[#595959] group-hover:scale-110 transition-transform">
                  {loc.id}
                </span>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-6 border-t border-[#F0F0F0] pt-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#F6FFED] border border-[#B7EB8F]" />
              <span className="text-[12px] text-[#8C8C8C]">空闲</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FFF7E6] border border-[#FFE7BA]" />
              <span className="text-[12px] text-[#8C8C8C]">部分占用</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FFF1F0] border border-[#FFCCC7]" />
              <span className="text-[12px] text-[#8C8C8C]">已满</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#F5F5F5] border border-[#D9D9D9]" />
              <span className="text-[12px] text-[#8C8C8C]">禁用</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const CreateContract: React.FC = () => {
  const navigate = useNavigate();
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [unitPrice, setUnitPrice] = useState<number>(12.5);
  const [area, setArea] = useState<number>(120);
  const [totalPrice, setTotalPrice] = useState<number>(0);

  useEffect(() => {
    setTotalPrice(unitPrice * area);
  }, [unitPrice, area]);

  const handleSelectLocation = (id: string) => {
    setSelectedLocation(id);
    setIsMapOpen(false);
  };

  const [files, setFiles] = useState<{ name: string; size: string }[]>([
    { name: "承租方营业执照副本.pdf", size: "2.4 MB" },
    { name: "经办人身份证扫描件.jpg", size: "1.1 MB" },
  ]);

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC]">
      {/* Breadcrumb & Header Area */}
      <div className="px-8 py-4 bg-white border-b border-slate-200 shrink-0 min-h-[93px] flex flex-col justify-center">
        <div className="flex items-center gap-2 text-[12px] font-medium text-slate-400 mb-1 h-[18px]">
          <span className="text-slate-400">仓储管理</span>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="text-slate-600">库位合同管理</span>
        </div>
        <div className="flex items-center justify-between h-[38px]">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-1 hover:bg-slate-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-slate-600" />
            </button>
            <h1 className="text-xl font-black text-slate-900">新增合同</h1>
          </div>
          <div className="flex items-center gap-3">
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 pb-32">
        <div className="bg-white rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-[#F0F0F0] overflow-hidden">
          <div className="p-8 lg:p-12 max-w-5xl mx-auto">
            {/* SECTION 1 - Basic Info */}
            <FormSection title="基础信息" icon={FileText}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="合同编号">
                  <input
                    type="text"
                    value="HT-20260305-AUTO-098"
                    readOnly
                    className="w-full px-3 py-2 bg-[#F5F5F5] border border-[#D9D9D9] rounded-md text-[14px] text-[#8C8C8C] cursor-not-allowed font-mono"
                  />
                </FormField>
                <FormField label="签署日期" required>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BFBFBF]" />
                    <input
                      type="date"
                      className="w-full pl-9 pr-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none"
                      defaultValue="2026-03-05"
                    />
                  </div>
                </FormField>
              </div>
              <FormField label="合同期限" required>
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <input type="date" className="w-full px-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none" />
                  </div>
                  <span className="text-[#BFBFBF]">至</span>
                  <div className="flex-1 relative">
                    <input type="date" className="w-full px-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none" />
                  </div>
                  <div className="px-3 py-1.5 bg-[#E6F4FF] text-[#1677FF] text-[12px] font-medium rounded-md">
                    共 365 天
                  </div>
                </div>
              </FormField>
            </FormSection>

            {/* SECTION 2 - Tenant Info */}
            <FormSection title="承租方信息" icon={Building2}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="公司名称" required>
                  <input
                    type="text"
                    placeholder="请输入完整的承租方公司全称"
                    className="w-full px-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none"
                  />
                </FormField>
                <FormField label="统一社会信用代码" required>
                  <input
                    type="text"
                    placeholder="18位社会信用代码"
                    className="w-full px-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] font-mono focus:border-[#1677FF] outline-none"
                  />
                </FormField>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="联系人" required>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BFBFBF]" />
                    <input
                      type="text"
                      placeholder="经办人姓名"
                      className="w-full pl-9 pr-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none"
                    />
                  </div>
                </FormField>
                <FormField label="联系电话" required>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BFBFBF]" />
                    <input
                      type="tel"
                      placeholder="手机或办公电话"
                      className="w-full pl-9 pr-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none"
                    />
                  </div>
                </FormField>
              </div>
              <FormField label="通讯地址">
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BFBFBF]" />
                  <input
                    type="text"
                    placeholder="详细通讯地址"
                    className="w-full pl-9 pr-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none"
                  />
                </div>
              </FormField>
            </FormSection>

            {/* SECTION 3 - Storage Info */}
            <FormSection title="库位信息" icon={Boxes}>
              <FormField label="库位选择" required>
                <div className="flex gap-2 items-center">
                  <button
                    type="button"
                    onClick={() => setIsMapOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-[#D9D9D9] rounded-md text-[14px] text-[#595959] hover:border-[#1677FF] hover:text-[#1677FF] transition-all"
                  >
                    <LayoutGrid className="w-4 h-4" />
                    可视化选择库位
                  </button>
                  {selectedLocation && (
                    <div className="px-3 py-1 bg-[#E6F4FF] text-[#1677FF] border border-[#91CAFF] rounded-full text-[13px] font-medium flex items-center gap-2 animate-in fade-in slide-in-from-left-2">
                      {selectedLocation}
                      <X
                        className="w-3.5 h-3.5 cursor-pointer hover:scale-110 transition-transform"
                        onClick={() => setSelectedLocation(null)}
                      />
                    </div>
                  )}
                </div>
              </FormField>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="租赁面积 (m²)" required>
                  <input
                    type="number"
                    value={area}
                    onChange={(e) => setArea(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none"
                  />
                </FormField>
                <FormField label="预计容积 (m³)">
                  <input
                    type="number"
                    placeholder="可选填"
                    className="w-full px-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none"
                  />
                </FormField>
              </div>
              <FormField label="存储要求">
                <div className="flex flex-wrap gap-6">
                  {["防潮", "防晒", "防爆", "通风", "冷藏", "其他"].map((tag) => (
                    <label key={tag} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-[#D9D9D9] text-[#1677FF] focus:ring-[#1677FF] cursor-pointer"
                      />
                      <span className="text-[14px] text-[#595959] group-hover:text-[#262626] transition-colors">{tag}</span>
                    </label>
                  ))}
                </div>
              </FormField>
            </FormSection>

            {/* SECTION 4 - Fees */}
            <FormSection title="费用标准" icon={DollarSign}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="库位单价 (元/m²/月)" required>
                  <input
                    type="number"
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none"
                  />
                </FormField>
                <FormField label="库位月总价 (元)">
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[14px] text-[#8C8C8C]">¥</div>
                    <input
                      type="text"
                      value={totalPrice.toLocaleString()}
                      readOnly
                      className="w-full pl-8 pr-3 py-2 bg-[#F5F5F5] border border-[#D9D9D9] rounded-md text-[14px] text-[#262626] font-bold cursor-not-allowed"
                    />
                  </div>
                </FormField>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormField label="装卸费单价 (元/吨)">
                  <input type="number" className="w-full px-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none" />
                </FormField>
                <FormField label="仓储费标准">
                  <input type="text" placeholder="如：阶梯计费" className="w-full px-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none" />
                </FormField>
                <FormField label="检测费 (元/次)">
                  <input type="number" className="w-full px-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none" />
                </FormField>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="滞留费标准 (元/天)">
                  <input type="number" className="w-full px-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none" />
                </FormField>
                <FormField label="违约金标准 (%)">
                  <input type="number" className="w-full px-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none" />
                </FormField>
              </div>
            </FormSection>

            {/* SECTION 5 - Payment Terms */}
            <FormSection title="付款条款" icon={CreditCard}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="付款方式" required>
                  <div className="flex gap-6 py-2">
                    {["预付", "后付", "分期"].map((type) => (
                      <label key={type} className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="pay_type" className="w-4 h-4 text-[#1677FF] focus:ring-[#1677FF]" />
                        <span className="text-[14px] text-[#595959]">{type}</span>
                      </label>
                    ))}
                  </div>
                </FormField>
                <FormField label="付款期限 (天)" required>
                  <input type="number" defaultValue={30} className="w-full px-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none" />
                </FormField>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="发票类型" required>
                  <select className="w-full px-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none bg-white">
                    <option>增值税专用发票</option>
                    <option>增值税普通发票</option>
                  </select>
                </FormField>
                <FormField label="税率 (%)" required>
                  <select className="w-full px-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none bg-white">
                    <option>13%</option>
                    <option>9%</option>
                    <option>6%</option>
                    <option>3%</option>
                  </select>
                </FormField>
              </div>
              <FormField label="逾期违约说明">
                <textarea
                  rows={3}
                  placeholder="请输入逾期付款的违约责任及处理方式细节..."
                  className="w-full px-3 py-2 border border-[#D9D9D9] rounded-md text-[14px] focus:border-[#1677FF] outline-none resize-none"
                />
              </FormField>
            </FormSection>

            {/* SECTION 6 - Attachments */}
            <FormSection title="附件上传" icon={UploadCloud}>
              <div className="border-2 border-dashed border-[#D9D9D9] rounded-xl p-8 flex flex-col items-center justify-center hover:border-[#1677FF] hover:bg-[#F0F7FF] transition-all cursor-pointer group">
                <div className="w-12 h-12 bg-[#F5F5F5] group-hover:bg-[#E6F4FF] rounded-full flex items-center justify-center mb-3 transition-colors">
                  <UploadCloud className="w-6 h-6 text-[#8C8C8C] group-hover:text-[#1677FF] transition-colors" />
                </div>
                <p className="text-[14px] font-medium text-[#262626]">点击或拖拽文件到此处上传</p>
                <p className="text-[12px] text-[#8C8C8C] mt-1">支持 PDF、Word、JPG，单文件最大 50MB</p>
              </div>

              <div className="space-y-3">
                {files.map((file, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-[#FAFAFA] border border-[#F0F0F0] rounded-lg group hover:border-[#D9D9D9] transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white border border-[#F0F0F0] rounded flex items-center justify-center">
                        <FileText className="w-4 h-4 text-[#1677FF]" />
                      </div>
                      <div>
                        <p className="text-[13px] font-medium text-[#262626]">{file.name}</p>
                        <p className="text-[11px] text-[#8C8C8C]">{file.size}</p>
                      </div>
                    </div>
                    <button className="p-1.5 text-[#BFBFBF] hover:text-[#FF4D4F] transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </FormSection>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Actions */}
      <div className="fixed bottom-0 left-[220px] right-0 bg-white border-t border-[#F0F0F0] px-8 py-4 flex justify-between items-center z-40 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-2 text-[#8C8C8C]">
          <CheckCircle2 className="w-4 h-4 text-[#52C41A]" />
          <span className="text-[13px]">所有必填项已填写，数据实时保存中</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 border border-[#D9D9D9] text-[#595959] rounded-md text-[14px] font-medium hover:border-[#1677FF] hover:text-[#1677FF] transition-all"
          >
            取消
          </button>
          <button className="px-6 py-2 border border-[#D9D9D9] text-[#595959] rounded-md text-[14px] font-medium hover:border-[#1677FF] hover:text-[#1677FF] transition-all flex items-center gap-2">
            <Save className="w-4 h-4" />
            保存草稿
          </button>
          <button className="px-8 py-2 bg-[#1677FF] text-white rounded-md text-[14px] font-medium hover:bg-[#4096FF] transition-all flex items-center gap-2 shadow-[0_2px_8px_rgba(22,119,255,0.2)]">
            <FileCheck className="w-4 h-4" />
            提交审核
          </button>
        </div>
      </div>

      {/* Warehouse Map Modal */}
      <WarehouseMapModal
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
        onSelect={handleSelectLocation}
      />
    </div>
  );
};

export default CreateContract;
