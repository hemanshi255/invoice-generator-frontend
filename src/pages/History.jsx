import { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Box,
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

const History = () => {
  const user = getUser();
  const userId = user?.id;

  const [tab, setTab] = useState(0);
  const [invoices, setInvoices] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [bankDetails, setBankDetails] = useState([]);

  useEffect(() => {
    if (!userId) return;

    // ---fetch invoices---
    axios
      .get(`${BASE_URL}/invoice?userId=${userId}`)
      .then((res) => setInvoices(res.data.data || []))
      .catch(() => {});

    // ---fetch purchases---
    axios
      .get(`${BASE_URL}/balance?userId=${userId}`)
      .then((res) => {
        const allTransactions = res.data.data || [];
        setPurchases(allTransactions.filter((t) => t.action === "purchase"));
      })
      .catch(() => {});

    axios
      .get(`${BASE_URL}/balance/getBankDetail?userId=${userId}`)
      .then((res) => setBankDetails(res.data.data || []))
      .catch(() => {});
  }, [userId]);

  return (
    <Box sx={{ py: 2, backgroundColor: "#dddddd", minHeight: "100vh" }}>
      <Container maxWidth={false}>
        <Typography variant="h5" sx={{ color: "#000", mb: 3, fontWeight: 600 }}>
          History
        </Typography>

        <Paper sx={{ borderRadius: "18px", p: 3 }}>
          <Tabs
            value={tab}
            onChange={(e, newVal) => setTab(newVal)}
            sx={{ mb: 3 }}
          >
            <Tab label="🛒 Purchase History" />
            <Tab label="🧾 Selling History" />
          </Tabs>

          {/* ---purchase history--- */}
          {tab === 0 && (
            <>
              <Typography variant="h6" sx={{ color: "#000", mb: 2 }}>
                Purchase History
              </Typography>
              <TableContainer component={Paper} sx={tableContainerSx}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={tableHeadCellSx}>Date</TableCell>
                      <TableCell sx={tableHeadCellSx}>Payment Method</TableCell>
                      <TableCell sx={tableHeadCellSx}>Bank Name</TableCell>
                      <TableCell sx={tableHeadCellSx}>Amount (₹)</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {purchases.length === 0 && (
                      <TableRow>
                        <TableCell
                          colSpan={4}
                          sx={{ textAlign: "center", py: 4, color: "#000" }}
                        >
                          No purchase history yet
                        </TableCell>
                      </TableRow>
                    )}
                    {purchases.map((p, i) => {
                      const bank = bankDetails.find((b) => b._id === p.bankId);
                      return (
                        <TableRow key={i} sx={tableRowSx}>
                          <TableCell sx={tableBodyCellSx}>
                            {new Date(p.createdAt).toLocaleDateString()}
                          </TableCell>

                          {/* ---payment method badge--- */}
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
                                  p.type === "cash" ? "#fef9c3" : "#dbeafe",
                                color:
                                  p.type === "cash" ? "#92400e" : "#1e40af",
                              }}
                            >
                              {p.type === "cash" ? "💵 Cash" : "🏦 Bank"}
                            </Box>
                          </TableCell>

                          <TableCell sx={tableBodyCellSx}>
                            {p.type === "bank" && bank ? (
                              <Box
                                sx={{
                                  display: "inline-block",
                                  px: 1.5,
                                  py: 0.4,
                                  borderRadius: "6px",
                                  fontSize: 12,
                                  fontWeight: 600,
                                  backgroundColor: "#dbeafe",
                                  color: "#1e40af",
                                }}
                              >
                                🏦 {bank.bankName}
                              </Box>
                            ) : (
                              "-"
                            )}
                          </TableCell>

                          {/* ---amount--- */}
                          <TableCell
                            sx={{
                              ...tableBodyCellSx,
                              fontWeight: 600,
                              color: "#dc2626",
                            }}
                          >
                            -₹{p.amount}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </>
          )}

          {/* ---selling history--- */}
          {tab === 1 && (
            <>
              <Typography variant="h6" sx={{ color: "#000", mb: 2 }}>
                Selling History
              </Typography>
              <TableContainer component={Paper} sx={tableContainerSx}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={tableHeadCellSx}>Date</TableCell>
                      <TableCell sx={tableHeadCellSx}>Invoice No</TableCell>
                      <TableCell sx={tableHeadCellSx}>Customer</TableCell>
                      <TableCell sx={tableHeadCellSx}>Items</TableCell>
                      <TableCell sx={tableHeadCellSx}>Total (₹)</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {invoices.length === 0 && (
                      <TableRow>
                        <TableCell
                          colSpan={5}
                          sx={{ textAlign: "center", py: 4, color: "#000" }}
                        >
                          No selling history yet
                        </TableCell>
                      </TableRow>
                    )}
                    {invoices.map((inv, i) => (
                      <TableRow key={i} sx={tableRowSx}>
                        <TableCell sx={tableBodyCellSx}>{inv.date}</TableCell>
                        <TableCell sx={tableBodyCellSx}>
                          {inv.invoiceNumber}
                        </TableCell>
                        <TableCell sx={tableBodyCellSx}>
                          {inv.customer?.name || "N/A"}
                        </TableCell>
                        <TableCell sx={tableBodyCellSx}>
                          {inv.items?.length || 0}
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
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </>
          )}
        </Paper>
      </Container>
    </Box>
  );
};

export default History;
