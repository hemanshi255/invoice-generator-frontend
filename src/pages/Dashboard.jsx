import React, { useState } from "react";
import { Box } from "@mui/material";
import Topbar from "../components/layout/Topbar";
import Sidebar from "../components/layout/Sidebar";
import DashboardCards from "../components/dashboard/DashboardCards";
import Products from "./Products";
import Inventory from "./Inventory";
import dashboardTheme from "../styles/DashboardTheme";
import Customers from "./Customers";
import CreateInvoice from "./CreateInvoice";
import Invoices from "./Invoices";
import History from "./History";
import Cash from "./Cash";
import Bank from "./Bank";
import Purchase from "./Purchase";
import Selling from "./Selling";

const TOPBAR_HEIGHT = 72;

const Dashboard = () => {
  const [activePage, setActivePage] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        background: dashboardTheme.colors.background,
        overflow: "hidden",
      }}
    >
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <Box
        sx={{
          flexGrow: 1,
          pt: `${TOPBAR_HEIGHT}px`,
          width: { xs: "100%", md: `calc(100% - 260px)` },
          overflowX: "hidden",
          minHeight: "100vh",
        }}
      >
        <Topbar onMenuClick={() => setMobileOpen(true)} />

        <Box
          sx={{
            px: { xs: 1, sm: 3, md: 4 },
            py: { xs: 2, sm: 3, md: 4 },
          }}
        >
          {activePage === "dashboard" && <DashboardCards />}
          {activePage === "products" && <Products />}
          {activePage === "inventory" && <Inventory />}
          {activePage === "customers" && <Customers />}
          {activePage === "create-invoice" && <CreateInvoice />}
          {activePage === "invoices" && <Invoices />}
          {activePage === "purchase" && <Purchase />}
          {activePage === "selling" && <Selling />}
          {activePage === "cash" && <Cash />}
          {activePage === "bank" && <Bank />}
          {activePage === "history" && <History />}
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
