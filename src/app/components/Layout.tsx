import React from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { Outlet, useNavigate, useLocation } from "react-router";
import { cn } from "../../lib/utils";

export const Layout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isFullWidthPage = [
    "/contract",
    "/contract/create",
    "/inbound",
    "/inbound/entry",
    "/outbound",
    "/outbound/entry",
    "/stock",
    "/stock/dashboard",
    "/shipping",
    "/weighbridge",
    "/surveillance",
    "/radar",
    "/alerts",
    "/replay",
    "/logs",
    "/compliance",
    "/finance",
    "/calculation",
    "/archive",
    "/users",
    "/roles",
    "/data",
    "/audit"
  ].includes(location.pathname);

  React.useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="flex h-screen bg-[#F5F5F5] overflow-hidden">
      {/* Sidebar - Fixed width 220px as per requirements */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0">
        {!isFullWidthPage && <Header />}
        <main className="flex-1 overflow-hidden">
          <div className={cn(
            "mx-auto h-full flex flex-col w-full",
            isFullWidthPage ? "max-w-none" : "max-w-[1920px]"
          )}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
