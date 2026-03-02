import { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Paper,
  Box,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Tabs,
  Tab,
} from "@mui/material";
import { TableContainer } from "@mui/material";
import axios from "axios";
import getUser from "../utils/getUser";
import BASE_URL from "../utils/api";

const tableContainerSx = {
  backgroundColor: "#ffffff",
  borderRadius: "8px",
  border: "1px solid #e2e8f0",
  boxShadow: "none",
  overflowX: "auto",
};

const tableHeadCellSx = {
  fontWeight: 600,
  fontSize: "13px",
  color: "#1e293b",
  backgroundColor: "#f8fafc",
  borderBottom: "1px solid #e2e8f0",
};

const tableBodyCellSx = {
  fontSize: "14px",
  color: "#334155",
  borderBottom: "1px solid #f1f5f9",
  textTransform: "capitalize",
};

const tableRowSx = {
  "&:hover": { backgroundColor: "#f8fafc" },
};

const Selling = () => {
  const user = getUser();
  const userId = user?.id;

  const [tab, setTab] = useState(0);
  const [cashInvoices, setCashInvoices] = useState([]);
  const [bankInvoices, setBankInvoices] = useState([]);

  useEffect(() => {
    if (!userId) return;

    axios
      .get(`${BASE_URL}/invoice?userId=${userId}`)
      .then((res) => {
        const all = res.data.data || [];

        setCashInvoices(all.filter((inv) => inv.paymentMethod === "cash"));
        setBankInvoices(all.filter((inv) => inv.paymentMethod === "bank"));
      })
      .catch(() => {});
  }, [userId]);

  const renderTable = (invoices) => (
    <TableContainer component={Paper} sx={tableContainerSx}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={tableHeadCellSx}>Date</TableCell>
            <TableCell sx={tableHeadCellSx}>Invoice No</TableCell>
            <TableCell sx={tableHeadCellSx}>Customer</TableCell>
            <TableCell sx={tableHeadCellSx}>Products</TableCell>
            <TableCell sx={tableHeadCellSx}>Amount (₹)</TableCell>
            <TableCell sx={tableHeadCellSx}>Payment</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {invoices.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={6}
                sx={{ textAlign: "center", py: 4, color: "#000" }}
              >
                No selling records yet
              </TableCell>
            </TableRow>
          )}
          {invoices.map((inv, i) => (
            <TableRow key={i} sx={tableRowSx}>
              <TableCell sx={tableBodyCellSx}>{inv.date}</TableCell>
              <TableCell sx={tableBodyCellSx}>{inv.invoiceNumber}</TableCell>
              <TableCell sx={tableBodyCellSx}>
                {inv.customer?.name || "N/A"}
              </TableCell>
              <TableCell sx={tableBodyCellSx}>
                {inv.items?.map((item, idx) => (
                  <Box key={idx} sx={{ fontSize: 13 }}>
                    {item.product?.name} × {item.quantity}
                  </Box>
                ))}
              </TableCell>
              <TableCell
                sx={{
                  ...tableBodyCellSx,
                  fontWeight: 600,
                  color: "#16a34a",
                }}
              >
                +₹{inv.grandTotal}
              </TableCell>
              <TableCell sx={tableBodyCellSx}>
                <Box
                  sx={{
                    display: "inline-block",
                    px: 1.5,
                    py: 0.4,
                    borderRadius: "6px",
                    fontSize: 12,
                    fontWeight: 600,
                    backgroundColor:
                      inv.paymentMethod === "cash" ? "#fef9c3" : "#dbeafe",
                    color: inv.paymentMethod === "cash" ? "#92400e" : "#1e40af",
                  }}
                >
                  {inv.paymentMethod === "cash" ? "💵 Cash" : "🏦 Bank"}
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  return (
    <Box sx={{ py: 2, backgroundColor: "#dddddd", minHeight: "100vh" }}>
      <Container maxWidth={false}>
        <Typography variant="h5" sx={{ color: "#000", mb: 3, fontWeight: 600 }}>
          Selling
        </Typography>

        {/* ---summary cards--- */}
        <Box sx={{ display: "flex", gap: 3, mb: 3, flexWrap: "wrap" }}>
          <Paper
            sx={{
              p: 3,
              borderRadius: "18px",
              backgroundColor: "#0f2a44",
              minWidth: 200,
            }}
          >
            <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>
              💵 Cash Sales
            </Typography>
            <Typography variant="h4" sx={{ color: "#00e5ff", fontWeight: 800 }}>
              ₹
              {cashInvoices.reduce(
                (sum, inv) => sum + (inv.grandTotal || 0),
                0,
              )}
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>
              {cashInvoices.length} invoices
            </Typography>
          </Paper>

          <Paper
            sx={{
              p: 3,
              borderRadius: "18px",
              backgroundColor: "#0f2a44",
              minWidth: 200,
            }}
          >
            <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>
              🏦 Bank Sales
            </Typography>
            <Typography variant="h4" sx={{ color: "#00e5ff", fontWeight: 800 }}>
              ₹
              {bankInvoices.reduce(
                (sum, inv) => sum + (inv.grandTotal || 0),
                0,
              )}
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>
              {bankInvoices.length} invoices
            </Typography>
          </Paper>

          <Paper
            sx={{
              p: 3,
              borderRadius: "18px",
              backgroundColor: "#0f2a44",
              minWidth: 200,
            }}
          >
            <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>
              🧾 Total Sales
            </Typography>
            <Typography variant="h4" sx={{ color: "#00e5ff", fontWeight: 800 }}>
              ₹
              {[...cashInvoices, ...bankInvoices].reduce(
                (sum, inv) => sum + (inv.grandTotal || 0),
                0,
              )}
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>
              {cashInvoices.length + bankInvoices.length} invoices
            </Typography>
          </Paper>
        </Box>

        {/* ---tabs--- */}
        <Paper sx={{ borderRadius: "18px", p: 3 }}>
          <Tabs
            value={tab}
            onChange={(e, newVal) => setTab(newVal)}
            sx={{ mb: 3 }}
          >
            <Tab label={`💵 Cash (${cashInvoices.length})`} />
            <Tab label={`🏦 Bank (${bankInvoices.length})`} />
            <Tab
              label={`🧾 All (${cashInvoices.length + bankInvoices.length})`}
            />
          </Tabs>

          {tab === 0 && renderTable(cashInvoices)}
          {tab === 1 && renderTable(bankInvoices)}
          {tab === 2 && renderTable([...cashInvoices, ...bankInvoices])}
        </Paper>
      </Container>
    </Box>
  );
};

export default Selling;
