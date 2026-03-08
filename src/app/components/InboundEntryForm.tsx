import React, { useState } from "react";
import {
  ChevronRight,
  Check,
  User,
  Calendar,
  FileText,
  Search,
  Package,
  Weight,
  Layers,
  MapPin,
  ClipboardCheck,
  ShieldCheck,
  Truck,
  Building2,
  Users,
  Car,
  FilePlus,
  FlaskConical,
  Camera,
  ImagePlus,
  ArrowLeft,
  ArrowRight,
  Info,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";

// --- Types ---

type Step = 1 | 2 | 3 | 4 | 5;

interface FormData {
  // Step 1
  orderId: string;
  date: string;
  type: string;
  handler: string;
  inspector: string;
  reviewer: string;
  relatedApplyId: string;
  // Step 2
  productName: string;
  productCode: string;
  grade: string;
  granularity: string;
  humidity: string;
  purity: string;
  grossWeight: string;
  netWeight: string;
  unit: string;
  measureMode: string;
  batchNo: string;
  produceDate: string;
  expiryDate: string;
  // Step 3
  selectedLocation: string;
  storageRequirements: string[];
  inspectionRecord: string;
  // ... more fields as needed
}

// --- Mock Data ---

const steps = [
  { id: 1, label: "基础信息", icon: FileText },
  { id: 2, label: "产品信息", icon: Package },
  { id: 3, label: "存储信息", icon: MapPin },
  { id: 4, label: "责任主体", icon: Users },
  { id: 5, label: "附件签字", icon: ShieldCheck },
];

const locations = [
  { id: "A-101", zone: "1号冷链区", capacity: "500t", usage: "12%", score: "推荐度 98%" },
  { id: "B-204", zone: "2号常温区", capacity: "800t", usage: "45%", score: "推荐度 85%" },
  { id: "C-056", zone: "3号特种区", capacity: "300t", usage: "0%", score: "推荐度 82%" },
];

// --- Sub-components ---

const FormSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="space-y-4">
    <h3 className="text-[15px] font-bold text-[#262626] flex items-center gap-2 border-l-4 border-[#1677FF] pl-3">
      {title}
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-xl border border-[#F0F0F0] shadow-sm">
      {children}
    </div>
  </div>
);

const InputField: React.FC<{
  label: string;
  required?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}> = ({ label, required, fullWidth, children }) => (
  <div className={cn("space-y-1.5", fullWidth && "md:col-span-2")}>
    <label className="text-[13px] font-medium text-[#595959] flex items-center gap-1">
      {label}
      {required && <span className="text-[#FF4D4F]">*</span>}
    </label>
    {children}
  </div>
);

export const InboundEntryForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [activeSubTab, setActiveSubTab] = useState<string>("供货方");

  const handleNext = () => {
    if (currentStep < 5) {
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps([...completedSteps, currentStep]);
      }
      setCurrentStep((currentStep + 1) as Step);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as Step);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] pb-32">
      {/* Header & Breadcrumb */}
      <div className="bg-white border-b border-[#F0F0F0] px-8 py-4 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto space-y-1">
          <div className="flex items-center text-[12px] text-[#8C8C8C] gap-1.5">
            <span>仓储管理</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>入库管理</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1677FF]">录入入库单</span>
          </div>
          <h1 className="text-[20px] font-bold text-[#262626]">录入入库单</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-8">
        {/* Step Indicator / Tab Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#F0F0F0] p-2 mb-8 flex items-center justify-between sticky top-24 z-20">
          {steps.map((step) => {
            const isActive = currentStep === step.id;
            const isCompleted = completedSteps.includes(step.id);
            return (
              <button
                key={step.id}
                onClick={() => isCompleted && setCurrentStep(step.id as Step)}
                disabled={!isCompleted && !isActive}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl transition-all relative group",
                  isActive ? "bg-[#E6F4FF] text-[#1677FF] font-bold" : (isCompleted ? "text-[#52C41A]" : "text-[#8C8C8C] cursor-not-allowed")
                )}
              >
                <div className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center text-[12px] border",
                  isActive ? "bg-[#1677FF] text-white border-transparent" : (isCompleted ? "bg-[#52C41A] text-white border-transparent" : "border-[#D9D9D9]")
                )}>
                  {isCompleted ? <Check className="w-3.5 h-3.5" strokeWidth={3} /> : step.id}
                </div>
                <span className="text-[14px]">{step.label}</span>
                {isActive && (
                  <motion.div layoutId="stepLine" className="absolute bottom-0 left-4 right-4 h-[3px] bg-[#1677FF] rounded-t-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Form Content Area */}
        <div className="min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-10"
            >
              {/* --- STEP 1: BASIC INFO --- */}
              {currentStep === 1 && (
                <div className="space-y-8">
                  <FormSection title="基础信息">
                    <InputField label="入库单号" required>
                      <input type="text" value="RK20260305001" disabled className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-[#D9D9D9] rounded-lg text-[14px] text-[#8C8C8C]" />
                    </InputField>
                    <InputField label="入库日期" required>
                      <div className="relative">
                        <input type="date" defaultValue="2026-03-05" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] focus:border-[#1677FF] outline-none" />
                        <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C8C8C] pointer-events-none" />
                      </div>
                    </InputField>
                    <InputField label="入库类型" required>
                      <select className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] outline-none focus:border-[#1677FF]">
                        <option>普通入库</option>
                        <option>退货入库</option>
                        <option>中转入库</option>
                      </select>
                    </InputField>
                    <InputField label="经办人">
                      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#F5F5F5] border border-[#D9D9D9] rounded-lg text-[14px] text-[#595959]">
                        <User className="w-4 h-4" /> 张主管 (系统自动生成)
                      </div>
                    </InputField>
                    <InputField label="验收人" required>
                      <select className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] outline-none focus:border-[#1677FF]">
                        <option>请选择验收人员</option>
                        <option>李明 (0024)</option>
                        <option>王五 (0031)</option>
                      </select>
                    </InputField>
                    <InputField label="审核人" required>
                      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#F5F5F5] border border-[#D9D9D9] rounded-lg text-[14px] text-[#595959]">
                        <ShieldCheck className="w-4 h-4 text-[#1677FF]" /> 赵经理 (仓库主管)
                      </div>
                    </InputField>
                    <InputField label="关联申请单" fullWidth>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BFBFBF]" />
                        <input type="text" placeholder="搜索申请单号 (例如：RK-SQ-2026...)" className="w-full pl-10 pr-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] focus:border-[#1677FF] outline-none" />
                      </div>
                    </InputField>
                  </FormSection>
                </div>
              )}

              {/* --- STEP 2: PRODUCT INFO --- */}
              {currentStep === 2 && (
                <div className="space-y-8">
                  <FormSection title="产品基础信息">
                    <InputField label="产品名称" required>
                      <input type="text" placeholder="请输入产品名称" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] focus:border-[#1677FF] outline-none" />
                    </InputField>
                    <InputField label="产品编码" required>
                      <input type="text" placeholder="P-XXXX-XXXX" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] focus:border-[#1677FF] outline-none" />
                    </InputField>
                    <InputField label="品级" required>
                      <select className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] outline-none focus:border-[#1677FF]">
                        <option>一级</option>
                        <option>二级</option>
                        <option>合格</option>
                        <option>不合格</option>
                      </select>
                    </InputField>
                    <InputField label="批次号">
                      <input type="text" placeholder="20260305-B1" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] focus:border-[#1677FF] outline-none" />
                    </InputField>
                  </FormSection>

                  <FormSection title="质量指标 (检测值)">
                    <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <InputField label="粒度 (mm)">
                        <input type="number" placeholder="0.00" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] focus:border-[#1677FF] outline-none" />
                      </InputField>
                      <InputField label="湿度 (%)">
                        <input type="number" placeholder="0.00" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] focus:border-[#1677FF] outline-none" />
                      </InputField>
                      <InputField label="纯度 (%)">
                        <input type="number" placeholder="0.00" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] focus:border-[#1677FF] outline-none" />
                      </InputField>
                    </div>
                  </FormSection>

                  <FormSection title="重量与计量">
                    <InputField label="毛重 (kg)" required>
                      <div className="relative">
                        <input type="number" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] focus:border-[#1677FF] outline-none" />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-[#8C8C8C]">KG</span>
                      </div>
                    </InputField>
                    <InputField label="净重 (kg)" required>
                      <div className="relative">
                        <input type="number" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] focus:border-[#1677FF] outline-none" />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-[#8C8C8C]">KG</span>
                      </div>
                    </InputField>
                    <InputField label="计量单位">
                      <select className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] outline-none focus:border-[#1677FF]">
                        <option>吨 (t)</option>
                        <option>千克 (kg)</option>
                        <option>箱 (box)</option>
                      </select>
                    </InputField>
                    <InputField label="计量方式">
                      <div className="flex gap-4 items-center h-[42px]">
                        {["地磅", "计件", "体积推算"].map((mode) => (
                          <label key={mode} className="flex items-center gap-2 cursor-pointer group">
                            <input type="radio" name="measure" className="w-4 h-4 text-[#1677FF] border-[#D9D9D9]" />
                            <span className="text-[14px] text-[#595959] group-hover:text-[#1677FF]">{mode}</span>
                          </label>
                        ))}
                      </div>
                    </InputField>
                  </FormSection>

                  <FormSection title="时间属性">
                    <InputField label="生产日期">
                      <input type="date" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] outline-none focus:border-[#1677FF]" />
                    </InputField>
                    <InputField label="保质期 (天)">
                      <input type="number" placeholder="例如：365" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] outline-none focus:border-[#1677FF]" />
                    </InputField>
                  </FormSection>
                </div>
              )}

              {/* --- STEP 3: STORAGE INFO --- */}
              {currentStep === 3 && (
                <div className="space-y-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-[15px] font-bold text-[#262626] flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#1677FF]" /> 推荐库位
                      </h3>
                      <button className="text-[13px] text-[#1677FF] flex items-center gap-1 hover:underline">
                        <Search className="w-3.5 h-3.5" /> 手动选择库位
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {locations.map((loc) => (
                        <label key={loc.id} className="relative cursor-pointer group">
                          <input type="radio" name="loc" className="peer sr-only" />
                          <div className="p-4 bg-white border border-[#F0F0F0] rounded-xl shadow-sm peer-checked:border-[#1677FF] peer-checked:bg-[#E6F4FF]/30 transition-all hover:shadow-md h-full">
                            <div className="flex justify-between items-start mb-2">
                              <span className="text-[16px] font-bold text-[#262626]">{loc.id}</span>
                              <span className="text-[11px] px-1.5 py-0.5 bg-[#F6FFED] text-[#52C41A] rounded border border-[#B7EB8F]">
                                {loc.score}
                              </span>
                            </div>
                            <div className="space-y-1.5">
                              <p className="text-[12px] text-[#8C8C8C] flex items-center gap-1"><Layers className="w-3 h-3" /> {loc.zone}</p>
                              <div className="flex justify-between text-[12px]">
                                <span className="text-[#595959]">容量: {loc.capacity}</span>
                                <span className="text-[#595959]">占用: {loc.usage}</span>
                              </div>
                              <div className="w-full h-1 bg-[#F0F0F0] rounded-full overflow-hidden">
                                <div className="h-full bg-[#1677FF]" style={{ width: loc.usage }} />
                              </div>
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <FormSection title="存储与验收要求">
                    <InputField label="存储要求" fullWidth>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                        {[
                          { label: "防潮", icon: "💧" },
                          { label: "防火", icon: "🔥" },
                          { label: "防震", icon: "🫨" },
                          { label: "底层垫木", icon: "🪵" },
                          { label: "严禁倒置", icon: "⬇️" },
                          { label: "避光", icon: "☀️" },
                        ].map((req) => (
                          <label key={req.label} className="flex items-center gap-2 p-3 border border-[#F0F0F0] rounded-lg hover:bg-white hover:border-[#1677FF] transition-all cursor-pointer group bg-[#F9FAFB]">
                            <input type="checkbox" className="w-4 h-4 rounded text-[#1677FF] border-[#D9D9D9]" />
                            <span className="text-[13px] text-[#595959] group-hover:text-[#262626] flex items-center gap-1.5">
                              <span>{req.icon}</span> {req.label}
                            </span>
                          </label>
                        ))}
                      </div>
                    </InputField>
                    <InputField label="验收记录" fullWidth>
                      <textarea
                        rows={5}
                        placeholder="请填写详细的外观描述、抽检结果、异常说明等..."
                        className="w-full px-4 py-3 border border-[#D9D9D9] rounded-lg text-[14px] outline-none focus:border-[#1677FF] resize-none"
                      />
                    </InputField>
                  </FormSection>
                </div>
              )}

              {/* --- STEP 4: STAKEHOLDERS --- */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="flex gap-2 p-1 bg-[#F0F2F5] rounded-xl w-fit">
                    {["供货方", "货权方", "运输方", "车辆/司机"].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveSubTab(tab)}
                        className={cn(
                          "px-6 py-2 rounded-lg text-[14px] font-medium transition-all",
                          activeSubTab === tab ? "bg-white text-[#1677FF] shadow-sm" : "text-[#8C8C8C] hover:text-[#595959]"
                        )}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSubTab}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white p-8 rounded-2xl border border-[#F0F0F0] shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8"
                    >
                      {activeSubTab === "车辆/司机" ? (
                        <>
                          <InputField label="车牌号码" required>
                            <input type="text" placeholder="例：京A-88888" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                          </InputField>
                          <InputField label="车辆类型">
                            <select className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]">
                              <option>重型半挂牵引车</option>
                              <option>中型货车</option>
                              <option>冷藏车</option>
                            </select>
                          </InputField>
                          <InputField label="司机姓名" required>
                            <input type="text" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                          </InputField>
                          <InputField label="联系电话" required>
                            <input type="tel" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                          </InputField>
                          <InputField label="身份证号">
                            <input type="text" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                          </InputField>
                          <InputField label="驾驶证号">
                            <input type="text" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                          </InputField>
                        </>
                      ) : (
                        <>
                          <InputField label="单位全称" required>
                            <input type="text" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                          </InputField>
                          <InputField label="统一社会信用代码">
                            <input type="text" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                          </InputField>
                          <InputField label="联系人" required>
                            <input type="text" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                          </InputField>
                          <InputField label="联系电话" required>
                            <input type="tel" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                          </InputField>
                          <InputField label="办公地址" fullWidth>
                            <input type="text" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                          </InputField>
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}

              {/* --- STEP 5: ATTACHMENTS & SIGNATURE --- */}
              {currentStep === 5 && (
                <div className="space-y-10">
                  <div className="space-y-4">
                    <h3 className="text-[15px] font-bold text-[#262626] flex items-center gap-2">
                      <FilePlus className="w-4 h-4 text-[#1677FF]" /> 附件上传
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {[
                        { label: "送货单", icon: FilePlus, color: "bg-[#E6F4FF] text-[#1677FF]" },
                        { label: "检测报告", icon: FlaskConical, color: "bg-[#F9F0FF] text-[#722ED1]" },
                        { label: "验收照片", icon: Camera, color: "bg-[#FFF7E6] text-[#FA8C16]" },
                        { label: "堆放照片", icon: ImagePlus, color: "bg-[#F6FFED] text-[#52C41A]" },
                      ].map((doc) => (
                        <div key={doc.label} className="bg-white border-2 border-dashed border-[#D9D9D9] rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:border-[#1677FF] hover:bg-[#F0F7FF] transition-all cursor-pointer group h-40">
                          <div className={cn("p-3 rounded-xl transition-transform group-hover:scale-110", doc.color)}>
                            <doc.icon className="w-6 h-6" />
                          </div>
                          <span className="text-[13px] font-medium text-[#595959] group-hover:text-[#1677FF]">{doc.label}</span>
                          <span className="text-[11px] text-[#BFBFBF]">点击或拖拽上传</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                      { label: "经办人签字", role: "填报确认" },
                      { label: "验收人签字", role: "实物验收确认" },
                    ].map((sig) => (
                      <div key={sig.label} className="space-y-3">
                        <label className="text-[14px] font-bold text-[#262626]">{sig.label} <span className="text-[12px] font-normal text-[#8C8C8C]">({sig.role})</span></label>
                        <div className="bg-white border-2 border-[#F0F0F0] rounded-2xl h-48 flex items-center justify-center relative overflow-hidden group cursor-crosshair">
                          <div className="absolute inset-0 bg-[radial-gradient(#F0F0F0_1px,transparent_1px)] [background-size:20px_20px] opacity-30" />
                          <span className="text-[13px] text-[#BFBFBF] z-10 group-hover:hidden">请在此处手写签名</span>
                          <div className="hidden group-hover:flex items-center gap-2 absolute bottom-4 right-4 z-20">
                            <button className="px-3 py-1 bg-[#F5F5F5] text-[12px] rounded-md hover:bg-[#E8E8E8]">重签</button>
                            <button className="px-3 py-1 bg-[#1677FF] text-white text-[12px] rounded-md">完成</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Sticky Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#F0F0F0] px-8 py-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-40">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-[16px] font-bold text-[#1677FF]">{currentStep}</span>
                <span className="text-[14px] text-[#8C8C8C]">/ 5 步</span>
              </div>
              <p className="text-[12px] text-[#8C8C8C]">当前第 {currentStep} 步: {steps[currentStep - 1].label}</p>
            </div>
            <div className="w-32 h-1.5 bg-[#F5F5F5] rounded-full overflow-hidden hidden sm:block">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(currentStep / 5) * 100}%` }}
                className="h-full bg-[#1677FF]"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className={cn(
                "px-6 py-2.5 rounded-xl text-[14px] font-medium flex items-center gap-2 transition-all",
                currentStep === 1 ? "bg-[#F5F5F5] text-[#BFBFBF] cursor-not-allowed" : "bg-white border border-[#D9D9D9] text-[#595959] hover:border-[#1677FF] hover:text-[#1677FF]"
              )}
            >
              <ArrowLeft className="w-4 h-4" /> 上一步
            </button>
            <button
              onClick={handleNext}
              className="px-8 py-2.5 bg-[#1677FF] text-white rounded-xl text-[14px] font-bold flex items-center gap-2 hover:bg-[#4096FF] shadow-lg shadow-[#1677FF]/20 active:scale-95 transition-all"
            >
              {currentStep === 5 ? "提交审核" : (
                <>下一步 <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InboundEntryForm;
