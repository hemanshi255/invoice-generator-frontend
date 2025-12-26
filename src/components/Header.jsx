// ==== Header.jsx ====

import React, { useState, useEffect } from "react";
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Container,
  Link,
  List,
  ListItem,
  ListItemButton,
  Drawer,
  Button,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { GiFizzingFlask } from "react-icons/gi";
import LoginDialog from "./LoginDialog";

const Header = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("synolab_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              minHeight: 80,
              px: 0,
            }}
          >
            {/* Logo */}
            <Box display="flex" alignItems="center" gap={1}>
              <GiFizzingFlask size={32} color="#00e5ff" />

              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: "#ffffff",
                  fontFamily: "Poppins, sans-serif",
                }}
              >
                SYNOLAB
              </Typography>
            </Box>

            {/* Center Nav */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                gap: 4,
                flexGrow: 1,
                justifyContent: "center",
              }}
            >
              <Link
                href="/"
                underline="none"
                sx={{
                  color: "#00e5ff",
                  fontWeight: 600,
                  fontSize: "14px",
                  letterSpacing: "0.1em",
                }}
              >
                HOME
              </Link>

              <Link
                href="/about"
                underline="none"
                sx={{
                  color: "#00e5ff",
                  fontWeight: 600,
                  fontSize: "14px",
                  letterSpacing: "0.1em",
                }}
              >
                ABOUT
              </Link>
            </Box>

            {/* Right Button */}

            {user ? (
              <Button
                variant="contained"
                sx={{ background: "#ff5252" }}
                onClick={() => {
                  localStorage.removeItem("synolab_user");
                  setUser(null);
                }}
              >
                Logout
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={() => setOpenLogin(true)}
                sx={{
                  display: { xs: "none", md: "flex" },
                  background: "linear-gradient(90deg, #00e5ff, #1de9b6)",
                  color: "#000",
                  px: 3,
                  fontWeight: 600,
                  borderRadius: "10px",
                  textTransform: "uppercase",
                  "&:hover": {
                    background: "linear-gradient(90deg, #1de9b6, #00e5ff)",
                  },
                }}
              >
                Login
              </Button>
            )}

            {/* Mobile Menu */}
            <IconButton
              sx={{ display: { xs: "block", md: "none" }, color: "#00e5ff" }}
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: { width: 260, backgroundColor: "#0f2027", color: "#fff" },
        }}
      >
        <List>
          <ListItem disablePadding>
            <ListItemButton onClick={() => setDrawerOpen(false)}>
              <Link
                href="/"
                underline="none"
                sx={{ color: "#00e5ff", fontWeight: 600 }}
              >
                HOME
              </Link>
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton onClick={() => setDrawerOpen(false)}>
              <Link
                href="/about"
                underline="none"
                sx={{ color: "#00e5ff", fontWeight: 600 }}
              >
                ABOUT
              </Link>
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton onClick={() => setDrawerOpen(false)}>
              <Link href="/create" underline="none">
                <Button
                  variant="contained"
                  sx={{
                    background: "linear-gradient(90deg, #00e5ff, #1de9b6)",
                    color: "#000",
                    px: 3,
                    fontWeight: 600,
                    borderRadius: "10px",
                    textTransform: "uppercase",
                    "&:hover": {
                      background: "linear-gradient(90deg, #1de9b6, #00e5ff)",
                    },
                  }}
                >
                  Create Invoice
                </Button>
              </Link>
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>

      {/* Login Dialog */}
      <LoginDialog open={openLogin} onClose={() => setOpenLogin(false)} />
    </>
  );
};

export default Header;
