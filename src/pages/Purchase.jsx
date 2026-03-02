import { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Box,
  Stack,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Snackbar,
  Alert,
  Tabs,
  Tab,
  MenuItem,
} from "@mui/material";
import { TableContainer } from "@mui/material";
import axios from "axios";
import getUser from "../utils/getUser";
import BASE_URL from "../utils/api";

const fieldSx = {
  "& .MuiInputBase-input": {
    color: "#1e293b",
    backgroundColor: "#ffffff",
    fontSize: "14px",
  },
  "& .MuiOutlinedInput-root": {
    borderRadius: "6px",
    backgroundColor: "#ffffff",
    "& fieldset": { borderColor: "#cbd5e1" },
    "&:hover fieldset": { borderColor: "#64748b" },
    "&.Mui-focused fieldset": { borderColor: "#1e3a8a", borderWidth: "1.5px" },
  },
  "& .MuiInputLabel-root": { color: "#475569", fontSize: "13px" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#1e3a8a" },
};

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
};
const tableRowSx = { "&:hover": { backgroundColor: "#f8fafc" } };

// ---Cash Purchase Form---
const CashPurchaseForm = ({ userId }) => {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState("");
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const fetchBalance = () => {
    axios
      .get(`${BASE_URL}/balance/getBalance/cash?userId=${userId}`)
      .then((res) => {
        setBalance(res.data.balance);
        setTransactions(
          res.data.transactions.filter((t) => t.action === "purchase"),
        );
      })
      .catch(() => {});
  };

  useEffect(() => {
    if (userId) fetchBalance();
  }, [userId]);

  const handlePurchase = () => {
    if (!amount) {
      setSnackbar({
        open: true,
        message: "Amount required",
        severity: "error",
      });
      return;
    }
    if (Number(amount) > balance) {
      setSnackbar({
        open: true,
        message: "Insufficient cash balance",
        severity: "error",
      });
      return;
    }
    axios
      .post(`${BASE_URL}/balance/purchase`, {
        userId,
        type: "cash",
        amount: Number(amount),
      })
      .then(() => {
        setSnackbar({
          open: true,
          message: "Purchase Recorded Successfully",
          severity: "success",
        });
        setAmount("");
        fetchBalance();
      })
      .catch(() =>
        setSnackbar({
          open: true,
          message: "Failed to record purchase",
          severity: "error",
        }),
      );
  };

  return (
    <Box>
      <Paper
        sx={{
          p: 3,
          mb: 3,
          borderRadius: "18px",
          backgroundColor: "#0f2a44",
          display: "inline-block",
          minWidth: 220,
        }}
      >
        <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>
          Available Cash Balance
        </Typography>
        <Typography variant="h4" sx={{ color: "#00e5ff", fontWeight: 800 }}>
          ₹{balance}
        </Typography>
      </Paper>

      <Paper sx={{ p: 3, mb: 4, borderRadius: "18px", maxWidth: 500 }}>
        <Typography variant="h6" sx={{ color: "#000", mb: 2, fontWeight: 600 }}>
          🛒 Record Purchase (Cash)
        </Typography>
        <Stack spacing={2}>
          <TextField
            label="Amount (₹)"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            fullWidth
            sx={fieldSx}
          />

          <Button
            variant="contained"
            onClick={handlePurchase}
            sx={{ fontWeight: 600, color: "#fff", backgroundColor: "#c0392b" }}
          >
            Purchase
          </Button>
        </Stack>
      </Paper>

      <Typography variant="h6" sx={{ color: "#000", mb: 2, fontWeight: 600 }}>
        Purchase History (Cash)
      </Typography>
      <TableContainer component={Paper} sx={tableContainerSx}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={tableHeadCellSx}>Date</TableCell>
              <TableCell sx={tableHeadCellSx}>Amount (₹)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transactions.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={3}
                  sx={{ textAlign: "center", py: 4, color: "#000" }}
                >
                  No purchase records yet
                </TableCell>
              </TableRow>
            )}
            {transactions.map((t, i) => (
              <TableRow key={i} sx={tableRowSx}>
                <TableCell sx={tableBodyCellSx}>
                  {new Date(t.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell
                  sx={{ ...tableBodyCellSx, fontWeight: 600, color: "#dc2626" }}
                >
                  -₹{t.amount}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

// ---Bank Purchase Form---
const BankPurchaseForm = ({ userId }) => {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState("");
  const [selectedBank, setSelectedBank] = useState("");
  const [bankDetails, setBankDetails] = useState([]);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const fetchBalance = () => {
    axios
      .get(`${BASE_URL}/balance/getBalance/bank?userId=${userId}`)
      .then((res) => {
        setBalance(res.data.balance);
        setTransactions(
          res.data.transactions.filter((t) => t.action === "purchase"),
        );
      })
      .catch(() => {});
  };

  const fetchBankDetails = () => {
    axios
      .get(`${BASE_URL}/balance/getBankDetail?userId=${userId}`)
      .then((res) => setBankDetails(res.data.data || []))
      .catch(() => {});
  };

  useEffect(() => {
    if (userId) {
      fetchBalance();
      fetchBankDetails();
    }
  }, [userId]);

  const handlePurchase = () => {
    if (!selectedBank) {
      setSnackbar({
        open: true,
        message: "Please select a bank",
        severity: "error",
      });
      return;
    }
    if (!amount) {
      setSnackbar({
        open: true,
        message: "Amount required",
        severity: "error",
      });
      return;
    }

    const bank = bankDetails.find((b) => b._id === selectedBank);
    if (bank && Number(amount) > bank.balance) {
      setSnackbar({
        open: true,
        message: `Insufficient balance in ${bank.bankName}`,
        severity: "error",
      });
      return;
    }

    axios
      .post(`${BASE_URL}/balance/purchase`, {
        userId,
        type: "bank",
        amount: Number(amount),
        bankId: selectedBank,
      })
      .then(() => {
        setSnackbar({
          open: true,
          message: "Purchase Recorded Successfully",
          severity: "success",
        });
        setAmount("");
        setSelectedBank("");
        fetchBalance();
        fetchBankDetails();
      })
      .catch(() =>
        setSnackbar({
          open: true,
          message: "Failed to record purchase",
          severity: "error",
        }),
      );
  };

  return (
    <Box>
      {/* ---balance card--- */}
      <Paper
        sx={{
          p: 3,
          mb: 3,
          borderRadius: "18px",
          backgroundColor: "#0f2a44",
          display: "inline-block",
          minWidth: 220,
        }}
      >
        <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>
          Available Bank Balance
        </Typography>
        <Typography variant="h4" sx={{ color: "#00e5ff", fontWeight: 800 }}>
          ₹{balance}
        </Typography>
      </Paper>

      {/* ---purchase form--- */}
      <Paper sx={{ p: 3, mb: 4, borderRadius: "18px", maxWidth: 500 }}>
        <Typography variant="h6" sx={{ color: "#000", mb: 2, fontWeight: 600 }}>
          🛒 Record Purchase (Bank)
        </Typography>
        <Stack spacing={2}>
          {/* ---bank dropdown--- */}
          <TextField
            select
            label="Select Bank"
            value={selectedBank}
            onChange={(e) => setSelectedBank(e.target.value)}
            fullWidth
            sx={fieldSx}
          >
            <MenuItem value="">
              <em>Select Bank</em>
            </MenuItem>
            {bankDetails.length === 0 ? (
              <MenuItem disabled value="">
                No banks added yet — go to Bank module to add
              </MenuItem>
            ) : (
              bankDetails.map((bank) => (
                <MenuItem key={bank._id} value={bank._id}>
                  🏦 {bank.bankName}
                </MenuItem>
              ))
            )}
          </TextField>

          <TextField
            label="Amount (₹)"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            fullWidth
            sx={fieldSx}
          />

          <Button
            variant="contained"
            onClick={handlePurchase}
            sx={{ fontWeight: 600, color: "#fff", backgroundColor: "#c0392b" }}
          >
            Purchase
          </Button>
        </Stack>
      </Paper>

      {/* ---purchase history table--- */}
      <Typography variant="h6" sx={{ color: "#000", mb: 2, fontWeight: 600 }}>
        Purchase History (Bank)
      </Typography>
      <TableContainer component={Paper} sx={tableContainerSx}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={tableHeadCellSx}>Date</TableCell>
              <TableCell sx={tableHeadCellSx}>Bank Name</TableCell>
              <TableCell sx={tableHeadCellSx}>Amount (₹)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transactions.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={3}
                  sx={{ textAlign: "center", py: 4, color: "#000" }}
                >
                  No purchase records yet
                </TableCell>
              </TableRow>
            )}
            {transactions.map((t, i) => {
              const bank = bankDetails.find((b) => b._id === t.bankId);
              return (
                <TableRow key={i} sx={tableRowSx}>
                  <TableCell sx={tableBodyCellSx}>
                    {new Date(t.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell sx={tableBodyCellSx}>
                    {bank ? (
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
                  <TableCell
                    sx={{
                      ...tableBodyCellSx,
                      fontWeight: 600,
                      color: "#dc2626",
                    }}
                  >
                    -₹{t.amount}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};
// --- Purchase Page---
const Purchase = () => {
  const user = getUser();
  const userId = user?.id;
  const [tab, setTab] = useState(0);

  return (
    <Box sx={{ py: 2, backgroundColor: "#dddddd", minHeight: "100vh" }}>
      <Container maxWidth={false}>
        <Typography variant="h5" sx={{ color: "#000", mb: 3, fontWeight: 600 }}>
          Purchase
        </Typography>

        <Tabs
          value={tab}
          onChange={(e, newVal) => setTab(newVal)}
          sx={{ mb: 3 }}
        >
          <Tab label="💵 Cash" />
          <Tab label="🏦 Bank" />
        </Tabs>

        {tab === 0 && <CashPurchaseForm userId={userId} />}
        {tab === 1 && <BankPurchaseForm userId={userId} />}
      </Container>
    </Box>
  );
};

export default Purchase;
