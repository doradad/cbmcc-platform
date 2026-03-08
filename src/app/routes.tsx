import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./components/Dashboard";
import { WarehouseManagement } from "./components/WarehouseManagement";
import { ContractManagement } from "./components/ContractManagement";
import { CreateContract } from "./components/CreateContract";
import { InboundManagement } from "./components/InboundManagement";
import { InboundEntryForm } from "./components/InboundEntryForm";
import { OutboundManagement } from "./components/OutboundManagement";
import { OutboundEntryForm } from "./components/OutboundEntryForm";
import { StockManagement } from "./components/StockManagement";
import { InventoryDashboard } from "./components/InventoryDashboard";
import { DispatchScreen } from "./components/DispatchScreen";
import { WeighbridgePage } from "./components/WeighbridgePage";
import { SurveillancePage } from "./components/SurveillancePage";
import { ReplayPage } from "./components/ReplayPage";
import { RadarMonitoringPage } from "./components/RadarMonitoringPage";
import { AnomalyAlertCenter } from "./components/AnomalyAlertCenter";
import { AlertScreen } from "./components/AlertScreen";
import { InspectionLogs } from "./components/InspectionLogs";
import { ContractFulfillment } from "./components/ContractFulfillment";
import { FinancialAccounting } from "./components/FinancialAccounting";
import { LedgerArchive } from "./components/LedgerArchive";
import { RentManagement } from "./components/RentManagement";
import { UserManagement } from "./components/UserManagement";
import { RolePermissionConfig } from "./components/RolePermissionConfig";
import { BasicDataConfig } from "./components/BasicDataConfig";
import { OperationLogAudit } from "./components/OperationLogAudit";
import { LoginPage } from "./pages/LoginPage";
import React from "react";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/alert-screen",
    Component: AlertScreen,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        Component: Dashboard,
      },
      {
        path: "contract",
        children: [
          { index: true, Component: ContractManagement },
          { path: "create", Component: CreateContract },
        ],
      },
      {
        path: "inbound",
        children: [
          { index: true, Component: InboundManagement },
          { path: "entry", Component: InboundEntryForm },
        ],
      },
      {
        path: "outbound",
        children: [
          { index: true, Component: OutboundManagement },
          { path: "entry", Component: OutboundEntryForm },
        ],
      },
      {
        path: "stock",
        children: [
          { index: true, Component: StockManagement },
          { path: "dashboard", Component: InventoryDashboard },
        ],
      },
      {
        path: "shipping",
        Component: DispatchScreen,
      },
      {
        path: "weighbridge",
        Component: WeighbridgePage,
      },
      {
        path: "surveillance",
        Component: SurveillancePage,
      },
      {
        path: "replay",
        Component: ReplayPage,
      },
      {
        path: "radar",
        Component: RadarMonitoringPage,
      },
      {
        path: "alerts",
        Component: AnomalyAlertCenter,
      },
      {
        path: "logs",
        Component: InspectionLogs,
      },
      {
        path: "compliance",
        Component: ContractFulfillment,
      },
      {
        path: "finance",
        Component: RentManagement,
      },
      {
        path: "calculation",
        Component: FinancialAccounting,
      },
      {
        path: "archive",
        Component: LedgerArchive,
      },
      {
        path: "users",
        Component: UserManagement,
      },
      {
        path: "roles",
        Component: RolePermissionConfig,
      },
      {
        path: "data",
        Component: BasicDataConfig,
      },
      {
        path: "audit",
        Component: OperationLogAudit,
      },
      {
        path: "*",
        Component: Dashboard,
      },
    ],
  },
]);
