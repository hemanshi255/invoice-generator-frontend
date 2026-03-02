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
  Divider,
  MenuItem,
} from "@mui/material";
import { TableContainer } from "@mui/material";
import axios from "axios";
import { MdDelete } from "react-icons/md";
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

const Bank = () => {
  const user = getUser();
  const userId = user?.id;

  const [totalBalance, setTotalBalance] = useState(0);
  const [banks, setBanks] = useState([]);
  const [transactions, setTransactions] = useState([]);

  // ---add money ---
  const [addAmount, setAddAmount] = useState("");
  const [addBankId, setAddBankId] = useState("");

  // ---withdraw ---
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawBankId, setWithdrawBankId] = useState("");

  // ---add bank ---
  const [showAddBank, setShowAddBank] = useState(false);
  const [bankForm, setBankForm] = useState({
    bankName: "",
    accountHolder: "",
    accountNumber: "",
    ifsc: "",
    branch: "",
    balance: "",
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // ---fetch bank data---
  const fetchBankData = () => {
    axios
      .get(`${BASE_URL}/balance/getBalance/bank?userId=${userId}`)
      .then((res) => {
        setTotalBalance(res.data.balance);
        setBanks(res.data.banks || []);
        setTransactions(res.data.transactions || []);
      })
      .catch(() => {});
  };

  useEffect(() => {
    if (userId) fetchBankData();
  }, [userId]);

  // ---save new bank---
  const handleSaveBankDetail = () => {
    if (!bankForm.bankName || !bankForm.accountNumber) {
      setSnackbar({
        open: true,
        message: "Bank name and account number required",
        severity: "error",
      });
      return;
    }
    axios
      .post(`${BASE_URL}/balance/saveBankDetail`, {
        ...bankForm,
        balance: Number(bankForm.balance) || 0,
        userId,
      })
      .then(() => {
        setSnackbar({
          open: true,
          message: "Bank added successfully",
          severity: "success",
        });
        setBankForm({
          bankName: "",
          accountHolder: "",
          accountNumber: "",
          ifsc: "",
          branch: "",
          balance: "",
        });
        setShowAddBank(false);
        fetchBankData();
      })
      .catch(() =>
        setSnackbar({
          open: true,
          message: "Failed to save bank",
          severity: "error",
        }),
      );
  };

  // ---delete bank---
  const handleDeleteBank = (id) => {
    axios
      .delete(`${BASE_URL}/balance/deleteBankDetail/${id}`)
      .then(() => {
        setSnackbar({
          open: true,
          message: "Bank deleted successfully",
          severity: "success",
        });
        fetchBankData();
      })
      .catch(() =>
        setSnackbar({
          open: true,
          message: "Failed to delete bank",
          severity: "error",
        }),
      );
  };

  // ---add money to selected bank---
  const handleAdd = () => {
    if (!addBankId) {
      setSnackbar({
        open: true,
        message: "Please select a bank",
        severity: "error",
      });
      return;
    }
    if (!addAmount) {
      setSnackbar({
        open: true,
        message: "Amount required",
        severity: "error",
      });
      return;
    }
    axios
      .post(`${BASE_URL}/balance/add`, {
        userId,
        type: "bank",
        amount: Number(addAmount),
        bankId: addBankId,
      })
      .then(() => {
        setSnackbar({
          open: true,
          message: "Money Added Successfully",
          severity: "success",
        });
        setAddAmount("");
        setAddBankId("");
        fetchBankData();
      })
      .catch(() =>
        setSnackbar({
          open: true,
          message: "Failed to add money",
          severity: "error",
        }),
      );
  };

  // ---withdraw from selected bank---
  const handleWithdraw = () => {
    if (!withdrawBankId) {
      setSnackbar({
        open: true,
        message: "Please select a bank",
        severity: "error",
      });
      return;
    }
    if (!withdrawAmount) {
      setSnackbar({
        open: true,
        message: "Amount required",
        severity: "error",
      });
      return;
    }
    const selectedBank = banks.find((b) => b._id === withdrawBankId);
    if (selectedBank && Number(withdrawAmount) > selectedBank.balance) {
      setSnackbar({
        open: true,
        message: `Insufficient balance in ${selectedBank.bankName}`,
        severity: "error",
      });
      return;
    }
    axios
      .post(`${BASE_URL}/balance/withdraw`, {
        userId,
        amount: Number(withdrawAmount),
        bankId: withdrawBankId,
      })
      .then(() => {
        setSnackbar({
          open: true,
          message: "Withdrawal Recorded & Cash Updated Successfully",
          severity: "success",
        });
        setWithdrawAmount("");
        setWithdrawBankId("");
        fetchBankData();
      })
      .catch(() =>
        setSnackbar({
          open: true,
          message: "Failed to record withdrawal",
          severity: "error",
        }),
      );
  };

  return (
    <Box sx={{ py: 2, backgroundColor: "#dddddd", minHeight: "100vh" }}>
      <Container maxWidth={false}>
        <Typography variant="h5" sx={{ color: "#000", mb: 3, fontWeight: 600 }}>
          Bank
        </Typography>

        {/* ---total balance card--- */}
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
            Total Bank Balance
          </Typography>
          <Typography variant="h4" sx={{ color: "#00e5ff", fontWeight: 800 }}>
            ₹{totalBalance}
          </Typography>
        </Paper>

        {/* ---all bank balance cards--- */}
        {banks.length > 0 && (
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{ mb: 3 }}
            flexWrap="wrap"
          >
            {banks.map((bank) => (
              <Paper
                key={bank._id}
                sx={{
                  p: 2,
                  borderRadius: "14px",
                  backgroundColor: "#1e3a5f",
                  minWidth: 180,
                }}
              >
                <Typography
                  sx={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}
                >
                  🏦 {bank.bankName}
                </Typography>
                <Typography
                  variant="h5"
                  sx={{ color: "#00e5ff", fontWeight: 700 }}
                >
                  ₹{bank.balance || 0}
                </Typography>
                <Typography
                  sx={{ color: "rgba(255,255,255,0.5)", fontSize: 11 }}
                >
                  {bank.accountNumber}
                </Typography>
              </Paper>
            ))}
          </Stack>
        )}

        {/* ---bank accounts section--- */}
        <Paper sx={{ p: 3, mb: 3, borderRadius: "18px" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography variant="h6" sx={{ color: "#000", fontWeight: 600 }}>
              🏦 Bank Accounts
            </Typography>
            <Button
              variant="contained"
              size="small"
              onClick={() => setShowAddBank(!showAddBank)}
              sx={{ backgroundColor: "#0f2a44", fontWeight: 600 }}
            >
              {showAddBank ? "Cancel" : "+ Add Bank"}
            </Button>
          </Box>

          {/* ---add bank form--- */}
          {showAddBank && (
            <Box sx={{ mb: 3 }}>
              <Stack spacing={2}>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <TextField
                    label="Bank Name"
                    value={bankForm.bankName}
                    onChange={(e) =>
                      setBankForm({ ...bankForm, bankName: e.target.value })
                    }
                    fullWidth
                    sx={fieldSx}
                  />
                  <TextField
                    label="Account Holder Name"
                    value={bankForm.accountHolder}
                    onChange={(e) =>
                      setBankForm({
                        ...bankForm,
                        accountHolder: e.target.value,
                      })
                    }
                    fullWidth
                    sx={fieldSx}
                  />
                </Stack>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <TextField
                    label="Account Number"
                    value={bankForm.accountNumber}
                    onChange={(e) =>
                      setBankForm({
                        ...bankForm,
                        accountNumber: e.target.value,
                      })
                    }
                    fullWidth
                    sx={fieldSx}
                  />
                  <TextField
                    label="IFSC Code"
                    value={bankForm.ifsc}
                    onChange={(e) =>
                      setBankForm({ ...bankForm, ifsc: e.target.value })
                    }
                    fullWidth
                    sx={fieldSx}
                  />
                </Stack>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <TextField
                    label="Branch Name"
                    value={bankForm.branch}
                    onChange={(e) =>
                      setBankForm({ ...bankForm, branch: e.target.value })
                    }
                    fullWidth
                    sx={fieldSx}
                  />
                  <TextField
                    label="Balance (₹)"
                    type="number"
                    value={bankForm.balance}
                    onChange={(e) =>
                      setBankForm({ ...bankForm, balance: e.target.value })
                    }
                    fullWidth
                    sx={fieldSx}
                  />
                </Stack>
                <Button
                  variant="contained"
                  onClick={handleSaveBankDetail}
                  sx={{
                    fontWeight: 600,
                    color: "#fff",
                    backgroundColor: "#0f2a44",
                    width: "fit-content",
                  }}
                >
                  Save Bank
                </Button>
              </Stack>
            </Box>
          )}

          {/* ---bank list--- */}
          {banks.length === 0 ? (
            <Typography sx={{ color: "#888", fontSize: 14 }}>
              No banks added yet
            </Typography>
          ) : (
            <Stack spacing={2}>
              {banks.map((bank) => (
                <Paper
                  key={bank._id}
                  sx={{
                    p: 2,
                    borderRadius: "10px",
                    border: "1px solid #e2e8f0",
                    backgroundColor: "#f8fafc",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Stack
                      direction={{ xs: "column", sm: "row" }}
                      spacing={3}
                      flexWrap="wrap"
                    >
                      <Box>
                        <Typography sx={{ fontSize: 11, color: "#888" }}>
                          Bank Name
                        </Typography>
                        <Typography sx={{ fontWeight: 600, color: "#000" }}>
                          {bank.bankName || "-"}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: 11, color: "#888" }}>
                          Account Holder
                        </Typography>
                        <Typography sx={{ fontWeight: 600, color: "#000" }}>
                          {bank.accountHolder || "-"}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: 11, color: "#888" }}>
                          Account Number
                        </Typography>
                        <Typography sx={{ fontWeight: 600, color: "#000" }}>
                          {bank.accountNumber || "-"}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: 11, color: "#888" }}>
                          IFSC
                        </Typography>
                        <Typography sx={{ fontWeight: 600, color: "#000" }}>
                          {bank.ifsc || "-"}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: 11, color: "#888" }}>
                          Balance
                        </Typography>
                        <Typography sx={{ fontWeight: 700, color: "#16a34a" }}>
                          ₹{bank.balance || 0}
                        </Typography>
                      </Box>
                    </Stack>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => handleDeleteBank(bank._id)}
                      sx={{
                        minWidth: "36px",
                        height: "36px",
                        borderRadius: "6px",
                        borderColor: "#dc2626",
                        color: "#dc2626",
                      }}
                    >
                      <MdDelete />
                    </Button>
                  </Box>
                </Paper>
              ))}
            </Stack>
          )}
        </Paper>

        <Divider sx={{ mb: 3 }} />

        {/* ---transaction forms--- */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={3}
          sx={{ mb: 4 }}
        >
          {/* ---add money form--- */}
          <Paper sx={{ p: 3, borderRadius: "18px", flex: 1 }}>
            <Typography
              variant="h6"
              sx={{ color: "#000", mb: 2, fontWeight: 600 }}
            >
              ➕ Add Money
            </Typography>
            <Stack spacing={2}>
              {/*  bank dropdown */}
              <TextField
                select
                label="Select Bank"
                value={addBankId}
                onChange={(e) => setAddBankId(e.target.value)}
                fullWidth
                sx={fieldSx}
              >
                <MenuItem value="">
                  <em>Select Bank</em>
                </MenuItem>
                {banks.map((bank) => (
                  <MenuItem key={bank._id} value={bank._id}>
                    🏦 {bank.bankName} — ₹{bank.balance || 0}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                label="Amount (₹)"
                type="number"
                value={addAmount}
                onChange={(e) => setAddAmount(e.target.value)}
                fullWidth
                sx={fieldSx}
              />

              <Button
                variant="contained"
                onClick={handleAdd}
                sx={{
                  fontWeight: 600,
                  color: "#fff",
                  backgroundColor: "#0f2a44",
                }}
              >
                Add Money
              </Button>
            </Stack>
          </Paper>

          {/* ---withdraw form--- */}
          <Paper sx={{ p: 3, borderRadius: "18px", flex: 1 }}>
            <Typography
              variant="h6"
              sx={{ color: "#000", mb: 2, fontWeight: 600 }}
            >
              🏧 Withdraw
            </Typography>
            <Stack spacing={2}>
              <TextField
                select
                label="Select Bank"
                value={withdrawBankId}
                onChange={(e) => setWithdrawBankId(e.target.value)}
                fullWidth
                sx={fieldSx}
              >
                <MenuItem value="">
                  <em>Select Bank</em>
                </MenuItem>
                {banks.map((bank) => (
                  <MenuItem key={bank._id} value={bank._id}>
                    🏦 {bank.bankName} — ₹{bank.balance || 0}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                label="Amount (₹)"
                type="number"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                fullWidth
                sx={fieldSx}
              />

              <Button
                variant="contained"
                onClick={handleWithdraw}
                sx={{
                  fontWeight: 600,
                  color: "#fff",
                  backgroundColor: "#7c3aed",
                }}
              >
                Withdraw
              </Button>
            </Stack>
          </Paper>
        </Stack>

        {/* ---transactions table--- */}
        <Typography variant="h6" sx={{ color: "#000", mb: 2, fontWeight: 600 }}>
          Bank Transactions
        </Typography>
        <TableContainer component={Paper} sx={tableContainerSx}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={tableHeadCellSx}>Date</TableCell>
                <TableCell sx={tableHeadCellSx}>Action</TableCell>
                <TableCell sx={tableHeadCellSx}>Amount (₹)</TableCell>
                <TableCell sx={tableHeadCellSx}>Bank Name</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {transactions.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    sx={{ textAlign: "center", py: 4, color: "#000" }}
                  >
                    No transactions yet
                  </TableCell>
                </TableRow>
              )}
              {transactions.map((t, i) => {
                const bank = banks.find((b) => b._id === t.bankId);
                return (
                  <TableRow key={i} sx={tableRowSx}>
                    <TableCell sx={tableBodyCellSx}>
                      {new Date(t.createdAt).toLocaleDateString()}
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
                            t.action === "add" || t.action === "sale"
                              ? "#dcfce7"
                              : "#fee2e2",
                          color:
                            t.action === "add" || t.action === "sale"
                              ? "#16a34a"
                              : "#dc2626",
                          textTransform: "capitalize",
                        }}
                      >
                        {t.action}
                      </Box>
                    </TableCell>
                    <TableCell
                      sx={{
                        ...tableBodyCellSx,
                        fontWeight: 600,
                        color:
                          t.action === "add" || t.action === "sale"
                            ? "#16a34a"
                            : "#dc2626",
                      }}
                    >
                      {t.action === "add" || t.action === "sale" ? "+" : "-"}₹
                      {t.amount}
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
      </Container>
    </Box>
  );
};

export default Bank;
