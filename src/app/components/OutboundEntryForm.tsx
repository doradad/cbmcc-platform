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
  ArrowRightLeft,
  UserCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";
import { useNavigate } from "react-router";

// --- Types ---

type Step = 1 | 2 | 3 | 4;

const steps = [
  { id: 1, label: "基础信息", icon: FileText },
  { id: 2, label: "产品信息", icon: Package },
  { id: 3, label: "责任主体", icon: Users },
  { id: 4, label: "附件签字", icon: ShieldCheck },
];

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

export const OutboundEntryForm: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [selectedInbound, setSelectedInbound] = useState<boolean>(false);

  const handleNext = () => {
    if (currentStep < 4) {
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
            <span>出库管理</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1677FF]">录入出库单</span>
          </div>
          <h1 className="text-[20px] font-bold text-[#262626]">录入出库单</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-8">
        {/* Step Indicator */}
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
                  <motion.div layoutId="outboundStepLine" className="absolute bottom-0 left-4 right-4 h-[3px] bg-[#1677FF] rounded-t-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Form Content */}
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
                <FormSection title="基础信息">
                  <InputField label="出库单号" required>
                    <input type="text" value="CK20260305-AUTO" disabled className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-[#D9D9D9] rounded-lg text-[14px]" />
                  </InputField>
                  <InputField label="出库日期" required>
                    <input type="date" defaultValue="2026-03-05" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                  </InputField>
                  <InputField label="出库类型" required>
                    <select className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]">
                      <option>普通销售出库</option>
                      <option>领用出库</option>
                      <option>移库出库</option>
                    </select>
                  </InputField>
                  <InputField label="出库用途" required>
                    <input type="text" placeholder="请输入出库用途说明" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                  </InputField>
                  <InputField label="库管分配" fullWidth>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[12px] text-[#8C8C8C]">出库经办人</label>
                        <select className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]">
                          <option>李明 (0024)</option>
                          <option>王五 (0031)</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[12px] text-[#8C8C8C]">复核人员</label>
                        <select className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]">
                          <option>赵经理 (0001)</option>
                        </select>
                      </div>
                    </div>
                  </InputField>
                </FormSection>
              )}

              {/* --- STEP 2: PRODUCT INFO --- */}
              {currentStep === 2 && (
                <div className="space-y-8">
                  <FormSection title="关联库存">
                    <InputField label="关联入库单" fullWidth required>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BFBFBF]" />
                        <input 
                          type="text" 
                          placeholder="搜索入库单号、批次或货物名称..." 
                          className="w-full pl-10 pr-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] focus:border-[#1677FF]"
                          onFocus={() => setSelectedInbound(true)}
                        />
                      </div>
                    </InputField>

                    {selectedInbound && (
                      <div className="md:col-span-2 bg-[#F0F7FF]/50 border border-[#1677FF]/20 rounded-xl p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="p-1.5 bg-[#1677FF] text-white rounded-md"><Package className="w-4 h-4" /></div>
                            <span className="text-[14px] font-bold text-[#262626]">入库单: RK2026011204</span>
                          </div>
                          <button onClick={() => setSelectedInbound(false)} className="text-[#8C8C8C] hover:text-[#FF4D4F]"><X className="w-4 h-4" /></button>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-[13px]">
                          <div className="flex flex-col"><span className="text-[#8C8C8C]">货物名称</span><span className="font-medium">高纯度硅粉</span></div>
                          <div className="flex flex-col"><span className="text-[#8C8C8C]">当前在库量</span><span className="font-bold text-[#1677FF]">1,240.00 t</span></div>
                          <div className="flex flex-col"><span className="text-[#8C8C8C]">存放库位</span><span className="font-medium">A-101 / 1号冷链区</span></div>
                        </div>
                      </div>
                    )}
                  </FormSection>

                  <FormSection title="出库计量">
                    <InputField label="本次申请出库量" required>
                      <div className="relative">
                        <input type="number" placeholder="0.00" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px] font-bold" />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-[#8C8C8C]">TON</span>
                      </div>
                    </InputField>
                    <InputField label="预估损耗量">
                      <div className="relative">
                        <input type="number" value="0.12" disabled className="w-full px-4 py-2.5 bg-[#F5F5F5] border border-[#D9D9D9] rounded-lg text-[14px] text-[#595959]" />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-[#8C8C8C]">TON (系统自动计算)</span>
                      </div>
                    </InputField>
                    <InputField label="计量单位">
                      <select className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]">
                        <option>吨 (t)</option>
                        <option>千克 (kg)</option>
                      </select>
                    </InputField>
                    <InputField label="出库复核方式">
                      <div className="flex items-center gap-4 h-[42px]">
                        {["全量复核", "比例抽查", "不复核"].map(m => (
                          <label key={m} className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="check" className="w-4 h-4 text-[#1677FF]" />
                            <span className="text-[14px] text-[#595959]">{m}</span>
                          </label>
                        ))}
                      </div>
                    </InputField>
                  </FormSection>
                </div>
              )}

              {/* --- STEP 3: STAKEHOLDERS --- */}
              {currentStep === 3 && (
                <div className="space-y-8">
                  <FormSection title="责任主体信息">
                    <InputField label="提货单位名称" required>
                      <input type="text" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                    </InputField>
                    <InputField label="货权方在线确认单" required>
                      <div className="flex items-center gap-3 px-4 py-2 border border-dashed border-[#1677FF] bg-[#E6F4FF]/30 rounded-lg text-[13px] text-[#1677FF] cursor-pointer hover:bg-[#E6F4FF]/50 transition-all">
                        <UserCheck className="w-4 h-4" /> 关联货权方电子确认函 (已生效)
                      </div>
                    </InputField>
                    <InputField label="联系人" required>
                      <input type="text" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                    </InputField>
                    <InputField label="联系电话" required>
                      <input type="tel" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                    </InputField>
                  </FormSection>

                  <FormSection title="运输信息">
                    <InputField label="运输方公司">
                      <input type="text" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                    </InputField>
                    <InputField label="车牌号" required>
                      <input type="text" placeholder="例: 京A 88888" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                    </InputField>
                    <InputField label="司机姓名" required>
                      <input type="text" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                    </InputField>
                    <InputField label="司机身份证号">
                      <input type="text" className="w-full px-4 py-2.5 border border-[#D9D9D9] rounded-lg text-[14px]" />
                    </InputField>
                  </FormSection>
                </div>
              )}

              {/* --- STEP 4: ATTACHMENTS --- */}
              {currentStep === 4 && (
                <div className="space-y-10">
                  <div className="space-y-4">
                    <h3 className="text-[15px] font-bold text-[#262626] flex items-center gap-2">
                      <FilePlus className="w-4 h-4 text-[#1677FF]" /> 出库附件
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {[
                        { label: "提货单", icon: FileText, color: "bg-[#E6F4FF] text-[#1677FF]" },
                        { label: "出库确认函", icon: UserCheck, color: "bg-[#F9F0FF] text-[#722ED1]" },
                        { label: "复核照片", icon: Camera, color: "bg-[#FFF7E6] text-[#FA8C16]" },
                        { label: "车辆离场照", icon: Car, color: "bg-[#F6FFED] text-[#52C41A]" },
                      ].map((doc) => (
                        <div key={doc.label} className="bg-white border-2 border-dashed border-[#D9D9D9] rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:border-[#1677FF] hover:bg-[#F0F7FF] transition-all cursor-pointer h-40">
                          <div className={cn("p-3 rounded-xl", doc.color)}>
                            <doc.icon className="w-6 h-6" />
                          </div>
                          <span className="text-[13px] font-medium text-[#595959]">{doc.label}</span>
                          <span className="text-[11px] text-[#BFBFBF]">点击上传</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { label: "货权方签字", role: "货权转移确认" },
                      { label: "仓库经办人", role: "出库核实" },
                      { label: "提货人/司机", role: "提货离场确认" },
                    ].map((sig) => (
                      <div key={sig.label} className="space-y-3">
                        <label className="text-[13px] font-bold text-[#262626]">{sig.label}</label>
                        <div className="bg-white border-2 border-[#F0F0F0] rounded-2xl h-36 flex items-center justify-center relative cursor-crosshair group">
                          <span className="text-[12px] text-[#BFBFBF]">电子签名区</span>
                          <div className="absolute top-2 left-2 text-[10px] text-[#8C8C8C]">{sig.role}</div>
                          <button className="absolute bottom-2 right-2 px-2 py-1 bg-[#F5F5F5] text-[10px] rounded hover:bg-[#E8E8E8]">重签</button>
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

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#F0F0F0] px-8 py-4 z-40">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 text-[14px]">
            <span className="text-[#8C8C8C]">步骤 {currentStep} / 4</span>
            <div className="w-32 h-1 bg-[#F5F5F5] rounded-full overflow-hidden">
              <div className="h-full bg-[#1677FF] transition-all duration-300" style={{ width: `${(currentStep / 4) * 100}%` }} />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className="px-6 py-2 border border-[#D9D9D9] text-[#595959] rounded-xl text-[14px] disabled:opacity-50"
            >
              上一步
            </button>
            <button
              onClick={handleNext}
              className="px-8 py-2 bg-[#1677FF] text-white rounded-xl text-[14px] font-bold"
            >
              {currentStep === 4 ? "完成并提交" : "下一步"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
