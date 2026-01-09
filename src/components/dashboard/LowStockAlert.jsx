// ==src/componenets/dashboard/lowstockalert.jsx===

import { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Box,
} from "@mui/material";
import axios from "axios";
import { TbAlertTriangle } from "react-icons/tb";

const API = "https://generateapi.techsnack.online/api";
const AUTH = { Authorization: "0xboU7GLQsRBYLkq" };

const glassBg = "rgba(255,255,255,0.04)";
const glassBorder = "rgba(0,229,255,0.25)";
const glowRed = "0 0 22px rgba(255,82,82,0.55)";

const LowStockAlert = () => {
  const [lowStock, setLowStock] = useState([]);

  useEffect(() => {
    axios
      .get(`${API}/inventories`, { headers: AUTH })
      .then((res) => {
        const inventory = res.data.Data || [];

        const filtered = inventory.filter((item) => Number(item.quantity) < 3);

        setLowStock(filtered);
      })
      .catch(() => {});
  }, []);

  return (
    <Paper
      sx={{
        mt: 4,
        p: 3,
        background: glassBg,
        backdropFilter: "blur(16px)",
        borderRadius: "18px",
        border: `1px solid ${glassBorder}`,
        boxShadow: glowRed,
        color: "#fff",
      }}
    >
      <Box sx={{ display: "flex", gap: "3px", alignItems: "center" }}>
        <TbAlertTriangle
          style={{ color: "#ff5252", fontWeight: 600, fontSize: "20px" }}
        />
        <Typography
          variant="h6"
          sx={{ color: "#ff5252", marginBottom: "0px", fontWeight: 600 }}
        >
          Low Stock Alert ({"<"} 3)
        </Typography>
      </Box>

      {lowStock.length === 0 ? (
        <Typography sx={{ color: "#1de9b6" }}>✅ No low stock items</Typography>
      ) : (
        <Box sx={{ overflowX: "auto" }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: "#ff8a80" }}>Product</TableCell>
                <TableCell sx={{ color: "#ff8a80" }}>Batch</TableCell>
                <TableCell sx={{ color: "#ff8a80" }}>Quantity Left</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {lowStock.map((item) => (
                <TableRow key={item._id}>
                  <TableCell sx={{ color: "#fff" }}>
                    {item.product?.name}
                  </TableCell>
                  <TableCell sx={{ color: "#fff" }}>{item.batch}</TableCell>
                  <TableCell
                    sx={{
                      color: "#ff5252",
                      fontWeight: 700,
                    }}
                  >
                    {item.quantity}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      )}
    </Paper>
  );
};

export default LowStockAlert;
