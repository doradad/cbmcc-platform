import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export const LeftPanel: React.FC = () => {
  const features = [
    '全链路供应链协同，提升作业效率',
    '多维度数据分析，支撑经营决策',
    '标准化流程管控，降低业务风险'
  ];

  return (
    <div className="hidden lg:flex w-[40%] bg-[#0D2F5E] flex-col justify-center pl-20 pr-12 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <motion.path
            d="M0 100 Q 250 50 500 100 T 1000 100"
            stroke="white"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.2 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        <h1 className="text-4xl font-bold text-white mb-4 tracking-tight">国材云链</h1>
        <p className="text-xl text-blue-100/80 mb-12 tracking-wide">供应链综合服务管理平台</p>

        <div className="space-y-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="flex items-center space-x-3 text-white/90"
            >
              <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0" />
              <span className="text-base">{feature}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="absolute bottom-12 left-20 text-blue-200/50 text-sm">
        © 2026 国材云链 版权所有
      </div>
    </div>
  );
};
