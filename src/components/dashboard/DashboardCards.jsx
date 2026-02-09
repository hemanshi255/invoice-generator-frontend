// src/components/dashboard/DashboardCards.jsx

import React, { useState, useEffect } from "react";
import { Grid, Paper, Typography, Box } from "@mui/material";
import { AiOutlineProduct } from "react-icons/ai";
import { MdOutlineInventory } from "react-icons/md";
import { IoPersonAddOutline } from "react-icons/io5";
import { LiaFileInvoiceDollarSolid } from "react-icons/lia";
import dashboardTheme from "../../styles/DashboardTheme";
import axios from "axios";

const cards = [
  {
    label: "Total Products",
    icon: <AiOutlineProduct />,
    valueKey: "products",
    glow: "#00e5ff",
  },
  {
    label: "Total Inventory",
    icon: <MdOutlineInventory />,
    valueKey: "inventory",
    glow: "#7CFF6B",
  },
  {
    label: "Total Customers",
    icon: <IoPersonAddOutline />,
    valueKey: "customers",
    glow: "#4DD0FF",
  },
  {
    label: "Total Invoices",
    icon: <LiaFileInvoiceDollarSolid />,
    valueKey: "invoices",
    glow: "#3DFFC3",
  },
];

const DashboardCards = () => {
  const [counts, setCounts] = useState({
    products: 0,
    inventory: 0,
    customers: 0,
    invoices: 0,
  });

  useEffect(() => {
    // Products count
    axios.get("http://localhost:3000/product").then((res) => {
      setCounts((prev) => ({
        ...prev,
        products: res.data.data?.length || 0,
      }));
    });

    // Inventory count
    axios.get("http://localhost:3000/inventory").then((res) => {
      setCounts((prev) => ({
        ...prev,
        inventory: res.data.data?.length || 0,
      }));
    });

    // Customers count
    axios.get("http://localhost:3000/customer").then((res) => {
      setCounts((prev) => ({
        ...prev,
        customers: res.data.data?.length || 0,
      }));
    });

    // Invoices count
    axios.get("http://localhost:3000/invoice").then((res) => {
      setCounts((prev) => ({
        ...prev,
        invoices: res.data.data?.length || 0,
      }));
    });
  }, []);

  return (
    <>
      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid size={{ xs: 12, sm: 6, md: 6, lg: 3 }} key={card.label}>
            <Paper
              sx={{
                position: "relative",
                p: 3,
                height: 130,
                backgroundColor: "#0f2a44",
                border: "1px solid #e0e0e0",
                borderRadius: "10px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "0.35s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                },
              }}
            >
              <Box
                sx={{
                  fontSize: 30,
                  color: "#eaffff",
                  filter: `drop-shadow(0 0 8px ${card.glow})`,
                }}
              >
                {card.icon}
              </Box>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  color: "#00e5ff",
                  textShadow: "0 0 10px rgba(0,229,255,0.35)",
                }}
              >
                {counts[card.valueKey]}
              </Typography>

              <Typography
                sx={{
                  fontSize: "17px",
                  color: "rgba(255,255,255,0.7)",
                  letterSpacing: "0.3px",
                }}
              >
                {card.label}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default DashboardCards;
