// src/components/layout/Sidebar.jsx

import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
} from "@mui/material";
import { AiOutlineProduct } from "react-icons/ai";
import { MdOutlineInventory, MdChecklist } from "react-icons/md";
import { IoPersonAddOutline } from "react-icons/io5";
import { LiaFileInvoiceDollarSolid } from "react-icons/lia";
import { FaHome } from "react-icons/fa";
import dashboardTheme from "../../styles/DashboardTheme";
const drawerWidth = 260;

const menuItems = [
  { key: "dashboard", label: "Dashboard", icon: <FaHome /> },
  { key: "products", label: "Products", icon: <AiOutlineProduct /> },
  { key: "inventory", label: "Inventory", icon: <MdOutlineInventory /> },
  { key: "customers", label: "Customers", icon: <IoPersonAddOutline /> },
  {
    key: "create-invoice",
    label: "Create Invoice",
    icon: <LiaFileInvoiceDollarSolid />,
  },
  { key: "invoices", label: "Invoices", icon: <MdChecklist /> },
];

const Sidebar = ({ mobileOpen, onClose, activePage, setActivePage }) => {
  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        width: drawerWidth,
        backgroundColor: "#0f2a44",
        color: "#ffffff",
      }}
    >
      <Toolbar />

      <List sx={{ px: 2 }}>
        {menuItems.map((item) => {
          const isActive = activePage === item.key;

          return (
            <ListItem key={item.key} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => {
                  setActivePage(item.key);
                  onClose && onClose();
                }}
                sx={{
                  borderRadius: "4px",
                  mx: 1,
                  my: 0.5,
                  backgroundColor: isActive
                    ? "rgba(255,255,255,0.15)"
                    : "transparent",
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.1)",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: "#fff",
                    fontSize: 22,
                    minWidth: 40,
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: 14,
                    fontWeight: isActive ? 600 : 400,
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <>
      {/* MOBILE */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          width: 260,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            marginTop: "96px",
            height: "calc(100vh - 96px)",
            backgroundColor: "#0f2a44",
            boxShadow: "none",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* DESKTOP */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            marginTop: "96px",
            height: "calc(100vh - 96px)",
            backgroundColor: "#0f2a44",
            boxShadow: "none",
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;
