// ===src/components/layout/Toprbar.jsx==

import React, { useContext } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Avatar,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import dashboardTheme from "../../styles/DashboardTheme";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Fade from "@mui/material/Fade";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonIcon from "@mui/icons-material/Person";
import { Link } from "react-router-dom/cjs/react-router-dom.min";
import { useHistory } from "react-router-dom";
import { AppContext } from "../../context/AppContext";

const TOPBAR_HEIGHT = 72;

const menuItemStyle = {
  gap: 1.5,
  fontSize: 14,
  color: "#fff",
  borderRadius: "10px",
  mx: 0.5,
  my: 0.5,
  transition: "0.25s",
  "&:hover": {
    backgroundColor: "#446b9d",
  },
};

const Topbar = ({ onMenuClick }) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const { setIsLoggedIn } = useContext(AppContext);

  const history = useHistory();

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        top: 0,
        left: 0,
        right: 0,
        height: TOPBAR_HEIGHT,
        backgroundColor: "#0f2a44",
        borderRadius: dashboardTheme.borderRadius.xl,
        color: "#ffffff",
        boxShadow: "none",
        backdropFilter: dashboardTheme.blur.glass,
        zIndex: (theme) => theme.zIndex.drawer + 1,
        margin: "12px",
        width: {
          xs: "calc(100% - 16px)",
          sm: "calc(100% - 24px)",
          md: "calc(100% - 48px)",
        },
        mx: "auto",
      }}
    >
      <Toolbar sx={{ minHeight: TOPBAR_HEIGHT }}>
        {/* MENU ICON */}
        <IconButton
          edge="start"
          onClick={onMenuClick}
          sx={{
            mr: 1,
            color: dashboardTheme.colors.textPrimary,
            display: { md: "none" },
          }}
        >
          <MenuIcon />
        </IconButton>

        {/* TITLE */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            letterSpacing: "0.5px",
            color: "#fff",
            mr: 1,
          }}
        >
          Invoice
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        {/* ADMIN PILL */}
        <Box
          onClick={handleOpen}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            px: 2,
            py: 0.8,
            borderRadius: dashboardTheme.borderRadius.lg,
            backgroundColor: "#446b9d",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          <Avatar
            sx={{
              width: 34,
              height: 34,
              background: dashboardTheme.colors.primaryGradient,
              fontWeight: 700,
            }}
          >
            A
          </Avatar>

          <Typography sx={{ fontSize: 14, color: "#fff", fontWeight: 500 }}>
            Admin
          </Typography>

          <KeyboardArrowDownIcon sx={{ color: "#fff", fontSize: 20 }} />
        </Box>

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          TransitionComponent={Fade}
          PaperProps={{
            sx: {
              mt: 1.5,
              minWidth: 180,
              backgroundColor: "#0f2a44",
              borderRadius: dashboardTheme.borderRadius.lg,
            },
          }}
        >
          <MenuItem component={Link} to="/account" sx={menuItemStyle}>
            <PersonIcon fontSize="small" />
            Profile
          </MenuItem>

          <MenuItem
            onClick={handleLogout}
            sx={{ ...menuItemStyle, color: "#ff6b6b" }}
          >
            <LogoutIcon fontSize="small" />
            Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
