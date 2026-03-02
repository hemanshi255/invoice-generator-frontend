import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Collapse,
} from "@mui/material";
import { AiOutlineProduct } from "react-icons/ai";
import { MdOutlineInventory, MdChecklist } from "react-icons/md";
import { IoPersonAddOutline } from "react-icons/io5";
import { LiaFileInvoiceDollarSolid } from "react-icons/lia";
import { FaHome, FaRupeeSign } from "react-icons/fa";
import { RiArrowDropDownLine, RiBankFill } from "react-icons/ri";
import { BsCashCoin } from "react-icons/bs";
import { LuHistory } from "react-icons/lu";
import { MdShoppingCart } from "react-icons/md";
import { FaSellcast } from "react-icons/fa6";

const drawerWidth = 260;

const menuItems = [
  { key: "dashboard", label: "Dashboard", icon: <FaHome /> },
  { key: "products", label: "Products", icon: <AiOutlineProduct /> },
  { key: "inventory", label: "Inventory", icon: <MdOutlineInventory /> },
  { key: "customers", label: "Customers", icon: <IoPersonAddOutline /> },
  { key: "purchase", label: "Purchase", icon: <MdShoppingCart /> },
  {
    key: "create-invoice",
    label: "Create Invoice",
    icon: <LiaFileInvoiceDollarSolid />,
  },
  { key: "invoices", label: "Invoices", icon: <MdChecklist /> },
  { key: "selling", label: "Selling", icon: <FaSellcast /> },
  {
    key: "balance",
    label: "Balance",
    icon: <FaRupeeSign />,
    menu: [
      { key: "cash", label: "Cash", subicon: <BsCashCoin /> },
      { key: "bank", label: "Bank", subicon: <RiBankFill /> },
      { key: "history", label: "History", subicon: <LuHistory /> },
    ],
  },
];

const Sidebar = ({ mobileOpen, onClose, activePage, setActivePage }) => {
  const [balanceOpen, setBalanceOpen] = useState(false);

  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        width: drawerWidth,
        backgroundColor: "#0f2a44",
        color: "#ffffff",
        overflowY: "auto",
        overflowX: "hidden",
      }}
    >
      <List sx={{ px: 1, pt: 2 }}>
        {" "}
        {menuItems.map((item) => {
          const isActive = activePage === item.key;
          const hasMenu = item.menu && item.menu.length > 0;

          return (
            <React.Fragment key={item.key}>
              <ListItem disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => {
                    if (hasMenu) {
                      setBalanceOpen((prev) => !prev);
                    } else {
                      setActivePage(item.key);
                      onClose && onClose();
                    }
                  }}
                  sx={{
                    borderRadius: "8px",
                    px: 2,
                    py: 1,
                    backgroundColor: isActive
                      ? "rgba(255,255,255,0.15)"
                      : "transparent",
                    "&:hover": {
                      backgroundColor: "rgba(255,255,255,0.1)",
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{ color: "#fff", fontSize: 20, minWidth: 36 }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: 13,
                      fontWeight: isActive ? 600 : 400,
                      color: "#fff",
                    }}
                  />
                  {hasMenu && (
                    <RiArrowDropDownLine
                      style={{
                        color: "#fff",
                        fontSize: 22,
                        transition: "transform 0.3s",
                        transform: balanceOpen
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>

              {hasMenu && (
                <Collapse in={balanceOpen} timeout="auto" unmountOnExit>
                  <List disablePadding>
                    {item.menu.map((menu) => {
                      const isMenuActive = activePage === menu.key;
                      return (
                        <ListItem
                          key={menu.key}
                          disablePadding
                          sx={{ mb: 0.5 }}
                        >
                          <ListItemButton
                            onClick={() => {
                              setActivePage(menu.key);
                              onClose && onClose();
                            }}
                            sx={{
                              borderRadius: "8px",
                              pl: 6,
                              py: 0.8,
                              backgroundColor: isMenuActive
                                ? "rgba(255,255,255,0.15)"
                                : "transparent",
                              "&:hover": {
                                backgroundColor: "rgba(255,255,255,0.1)",
                              },
                            }}
                          >
                            <ListItemIcon
                              sx={{ color: "#fff", fontSize: 18, minWidth: 32 }}
                            >
                              {menu.subicon}
                            </ListItemIcon>
                            <ListItemText
                              primary={menu.label}
                              primaryTypographyProps={{
                                fontSize: 13,
                                fontWeight: isMenuActive ? 600 : 400,
                                color: "#fff",
                              }}
                            />
                          </ListItemButton>
                        </ListItem>
                      );
                    })}
                  </List>
                </Collapse>
              )}
            </React.Fragment>
          );
        })}
      </List>
    </Box>
  );

  return (
    <>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            top: "96px",
            height: "calc(100vh - 96px)",
            backgroundColor: "#0f2a44",
            boxShadow: "2px 0 10px rgba(0,0,0,0.3)",
            border: "none",
            overflowX: "hidden",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            top: "96px",
            height: "calc(100vh - 96px)",
            backgroundColor: "#0f2a44",
            boxShadow: "none",
            border: "none",
            overflowX: "hidden",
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
