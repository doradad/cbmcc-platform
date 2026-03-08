import React from 'react';
import { useNavigate } from 'react-router';
import { LeftPanel } from '../components/Login/LeftPanel';
import { LoginForm } from '../components/Login/LoginForm';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    navigate('/');
  };

  return (
    <div className="flex min-h-screen w-full overflow-hidden">
      {/* Left Panel - Image/Features (40%) */}
      <LeftPanel />

      {/* Right Panel - Form (60%) */}
      <div className="w-full lg:w-[60%] flex items-center justify-center p-6 md:p-12 bg-white relative">
        <div className="absolute inset-0 bg-[#F5F5F5] opacity-20 pointer-events-none" />
        <div className="relative z-10 w-full flex justify-center">
          <LoginForm onLogin={handleLoginSuccess} />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
