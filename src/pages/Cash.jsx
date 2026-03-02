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

const Cash = () => {
  const user = getUser();
  const userId = user?.id;

  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [addAmount, setAddAmount] = useState("");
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
        setTransactions(res.data.transactions);
      })
      .catch(() => {});
  };

  useEffect(() => {
    if (userId) fetchBalance();
  }, [userId]);

  const handleAdd = () => {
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
        type: "cash",
        amount: Number(addAmount),
      })
      .then(() => {
        setSnackbar({
          open: true,
          message: "Money Added Successfully",
          severity: "success",
        });
        setAddAmount("");
        fetchBalance();
      })
      .catch(() =>
        setSnackbar({
          open: true,
          message: "Failed to add money",
          severity: "error",
        }),
      );
  };

  return (
    <Box sx={{ py: 2, backgroundColor: "#dddddd", minHeight: "100vh" }}>
      <Container maxWidth={false}>
        <Typography variant="h5" sx={{ color: "#000", mb: 3, fontWeight: 600 }}>
          Cash
        </Typography>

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
            Total Cash Balance
          </Typography>
          <Typography variant="h4" sx={{ color: "#00e5ff", fontWeight: 800 }}>
            ₹{balance}
          </Typography>
        </Paper>

        {/* ---add money form--- */}
        <Paper sx={{ p: 3, mb: 4, borderRadius: "18px", maxWidth: 500 }}>
          <Typography
            variant="h6"
            sx={{ color: "#000", mb: 2, fontWeight: 600 }}
          >
            ➕ Add Money
          </Typography>
          <Stack spacing={2}>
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

        {/* ---transactions table--- */}
        <Typography variant="h6" sx={{ color: "#000", mb: 2, fontWeight: 600 }}>
          Cash Transactions
        </Typography>
        <TableContainer component={Paper} sx={tableContainerSx}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={tableHeadCellSx}>Date</TableCell>
                <TableCell sx={tableHeadCellSx}>Action</TableCell>
                <TableCell sx={tableHeadCellSx}>Amount (₹)</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {transactions.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    sx={{ textAlign: "center", py: 4, color: "#000" }}
                  >
                    No transactions yet
                  </TableCell>
                </TableRow>
              )}
              {transactions.map((t, i) => (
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
      </Container>
    </Box>
  );
};

export default Cash;
