import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Lock, ShieldCheck, Eye, EyeOff, Mail, Container } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import logoImg from "../../../../img/LOGO.png";

interface LoginFormProps {
  onLogin: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const onSubmit = (data: any) => {
    localStorage.setItem('isLoggedIn', 'true');
    toast.success('登录成功，正在跳转...', { duration: 2000 });
    setTimeout(onLogin, 1500);
  };

  const handleSendCode = () => {
    if (countdown > 0) return;
    setCountdown(60);
    toast.success('验证码已发送');
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-[500px] bg-white rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] p-10 md:p-12"
    >
      <div className="mb-10 flex flex-col items-center lg:items-start">
        <div className="w-14 h-14 mb-6">
          <img src={logoImg} alt="国材云链 Logo" className="w-full h-full object-contain" />
        </div>
        <h1 className="text-[22px] font-bold text-[#262626] mb-2">管理平台登录</h1>
        <p className="text-[13px] text-[#8C8C8C]">内部管理系统 · 仅限授权人员访问</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <User className="h-4 w-4 text-[#8C8C8C]" />
            </div>
            <input
              {...register('account', { required: '请输入账号' })}
              type="text"
              className="block w-full pl-10 pr-4 py-2.5 bg-[#F5F5F5] border-transparent rounded-lg text-sm text-[#262626] focus:ring-2 focus:ring-[#1677FF] focus:bg-white focus:border-transparent transition-all outline-none"
              placeholder="请输入工号或手机号"
            />
          </div>
          {errors.account && <span className="text-red-500 text-xs mt-1 block">{(errors.account as any).message}</span>}
        </div>

        <div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Lock className="h-4 w-4 text-[#8C8C8C]" />
            </div>
            <input
              {...register('password', { required: '请输入密码' })}
              type={showPassword ? 'text' : 'password'}
              className="block w-full pl-10 pr-10 py-2.5 bg-[#F5F5F5] border-transparent rounded-lg text-sm text-[#262626] focus:ring-2 focus:ring-[#1677FF] focus:bg-white focus:border-transparent transition-all outline-none"
              placeholder="请输入密码"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8C8C8C] hover:text-[#1677FF] transition-colors"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && <span className="text-red-500 text-xs mt-1 block">{(errors.password as any).message}</span>}
        </div>

        <div>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <ShieldCheck className="h-4 w-4 text-[#8C8C8C]" />
              </div>
              <input
                {...register('code', { required: '请输入验证码' })}
                type="text"
                className="block w-full pl-10 pr-4 py-2.5 bg-[#F5F5F5] border-transparent rounded-lg text-sm text-[#262626] focus:ring-2 focus:ring-[#1677FF] focus:bg-white focus:border-transparent transition-all outline-none"
                placeholder="短信验证码"
              />
            </div>
            <button
              type="button"
              onClick={handleSendCode}
              disabled={countdown > 0}
              className={`px-4 text-xs font-medium rounded-lg border transition-all whitespace-nowrap min-w-[100px] ${
                countdown > 0 
                ? 'bg-gray-50 text-gray-400 border-gray-200 cursor-not-allowed' 
                : 'text-[#1677FF] border-[#1677FF] hover:bg-blue-50'
              }`}
            >
              {countdown > 0 ? `${countdown}s` : '发送验证码'}
            </button>
          </div>
          {errors.code && <span className="text-red-500 text-xs mt-1 block">{(errors.code as any).message}</span>}
        </div>

        <button
          type="submit"
          className="w-full h-11 bg-[#1677FF] hover:bg-[#1677FF]/90 text-white font-medium rounded-lg transition-colors text-base tracking-widest shadow-[0_2px_4px_rgba(22,119,255,0.2)] active:scale-[0.98]"
        >
          登 录
        </button>

        <div className="text-center">
          <button type="button" className="text-[12px] text-[#8C8C8C] hover:text-[#1677FF] transition-colors">
            忘记密码？联系系统管理员
          </button>
        </div>
      </form>
    </motion.div>
  );
};
