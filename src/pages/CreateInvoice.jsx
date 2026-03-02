import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  TextField,
  MenuItem,
  Button,
  Box,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Alert,
  Snackbar,
} from "@mui/material";
import axios from "axios";
import { TableContainer } from "@mui/material";
import getUser from "../utils/getUser";
import BASE_URL from "../utils/api";

const fieldSx = {
  "& .MuiInputBase-input": {
    color: "#1e293b",
    backgroundColor: "#ffffff",
    textTransform: "capitalize",
    fontSize: "14px",
  },
  "& .MuiOutlinedInput-root": {
    borderRadius: "6px",
    backgroundColor: "#ffffff",
    mb: 2,
    "& fieldset": { borderColor: "#cbd5e1" },
    "&:hover fieldset": { borderColor: "#64748b" },
    "&.Mui-focused fieldset": { borderColor: "#1e3a8a", borderWidth: "1.5px" },
  },
  "& .MuiInputLabel-root": { color: "#475569", fontSize: "13px" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#1e3a8a" },
  "& select": { backgroundColor: "#ffffff", color: "#1e293b" },
  "& .MuiMenuItem-root": { fontSize: "14px", color: "#1e293b" },
  "& .MuiMenuItem-root.Mui-selected": { backgroundColor: "#e0e7ff" },
  "& .MuiMenuItem-root:hover": { backgroundColor: "#f1f5f9" },
  "& .MuiOutlinedInput-root.Mui-disabled fieldset": { borderColor: "#e2e8f0" },
  "& .MuiInputLabel-root.Mui-disabled": { color: "#94a3b8" },
  "& .MuiInputBase-input.Mui-disabled": { WebkitTextFillColor: "#94a3b8" },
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
  textTransform: "capitalize",
};

const tableRowSx = {
  "&:hover": { backgroundColor: "#f8fafc" },
};

const CreateInvoice = () => {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [inventories, setInventories] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [bankList, setBankList] = useState([]);
  const [selectedBankId, setSelectedBankId] = useState("");

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "error",
  });

  const [customer, setCustomer] = useState("");
  const [product, setProduct] = useState("");
  const [batch, setBatch] = useState("");
  const [quantity, setQuantity] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");

  const [items, setItems] = useState([]);

  const invoiceNumber = `INV-${Date.now()}`;
  const date = new Date().toISOString().split("T")[0];

  useEffect(() => {
    const user = getUser();
    const userId = user?.id;

    axios
      .get(`${BASE_URL}/customer?userId=${userId}`)
      .then((res) => setCustomers(res.data.data));

    axios
      .get(`${BASE_URL}/product?userId=${userId}`)
      .then((res) => setProducts(res.data.data));

    axios
      .get(`${BASE_URL}/inventory?userId=${userId}`)
      .then((res) => setInventories(res.data.Data || res.data.data));

    axios
      .get(`${BASE_URL}/invoice?userId=${userId}`)
      .then((res) => setInvoices(res.data.data));

    axios
      .get(`${BASE_URL}/balance/getBankDetail?userId=${userId}`)
      .then((res) => setBankList(res.data.data || []));
  }, []);

  const selectedProduct =
    Array.isArray(products) && product
      ? products.find((p) => p._id === product)
      : null;

  const productBatches =
    Array.isArray(inventories) && product
      ? inventories.filter((inv) => inv.product?._id === product)
      : [];

  const selectedInventory =
    Array.isArray(inventories) && product && batch
      ? inventories.find(
          (inv) => inv.product?._id === product && inv.batch === batch,
        )
      : null;

  const addItem = () => {
    if (!selectedProduct || !selectedInventory || !quantity) {
      setSnackbar({
        open: true,
        message: "Product, Batch and Quantity required",
        severity: "error",
      });
      return;
    }

    const qty = Number(quantity);
    const price = Number(selectedProduct.price);
    const tax = Number(selectedProduct.tax);
    const availableQty = selectedInventory.quantity;

    if (availableQty <= 0) {
      setSnackbar({ open: true, message: "Out of stock", severity: "error" });
      return;
    }

    if (qty > availableQty) {
      setSnackbar({
        open: true,
        message: `Only ${availableQty} items left in stock`,
        severity: "error",
      });
      return;
    }

    const total = qty * price + (qty * price * tax) / 100;

    setItems((prev) => [
      ...prev,
      {
        product: selectedProduct.name,
        productId: selectedProduct._id,
        batch,
        quantity: qty,
        price,
        tax,
        total,
      },
    ]);

    setProduct("");
    setBatch("");
    setQuantity("");
  };

  const subTotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const gstAmount = items.reduce(
    (sum, item) => sum + (item.price * item.quantity * item.tax) / 100,
    0,
  );

  const grandTotal = subTotal + gstAmount;

  const saveInvoice = async () => {
    const user = getUser();
    const userId = user?.id;

    if (!customer || items.length === 0) {
      setSnackbar({
        open: true,
        message: "Customer and items required",
        severity: "error",
      });
      return;
    }

    if (!paymentMethod) {
      setSnackbar({
        open: true,
        message: "Please select payment method",
        severity: "error",
      });
      return;
    }

    if (paymentMethod === "bank" && !selectedBankId) {
      setSnackbar({
        open: true,
        message: "Please select a bank",
        severity: "error",
      });
      return;
    }

    const payload = {
      userId,
      invoiceNumber,
      customer,
      date,
      items: items.map((item) => ({
        product: item.productId,
        batch: item.batch,
        quantity: item.quantity,
        price: item.price,
        tax: item.tax,
        total: item.total,
      })),
      subTotal,
      gstAmount,
      grandTotal,
      paymentMethod,
    };

    try {
      await axios.post(`${BASE_URL}/invoice/createData`, payload);

      await axios.post(`${BASE_URL}/balance/sale`, {
        userId,
        type: paymentMethod,
        amount: grandTotal,
        note: `Invoice ${invoiceNumber}`,
        bankId: paymentMethod === "bank" ? selectedBankId : undefined,
      });

      const [inventoryRes, invoiceRes] = await Promise.all([
        axios.get(`${BASE_URL}/inventory?userId=${userId}`),
        axios.get(`${BASE_URL}/invoice?userId=${userId}`),
      ]);

      setInventories(inventoryRes.data.Data || inventoryRes.data.data);
      setInvoices(invoiceRes.data.data);

      setSnackbar({
        open: true,
        message: "Invoice saved & balance updated successfully",
        severity: "success",
      });
      setCustomer("");
      setPaymentMethod("");
      setSelectedBankId("");
      setItems([]);
    } catch (error) {
      setSnackbar({
        open: true,
        message: "Failed to save invoice",
        severity: "error",
      });
    }
  };

  return (
    <Box sx={{ py: 2, backgroundColor: "#dddddd" }}>
      <Container maxWidth={false}>
        <Typography variant="h5" sx={{ color: "#000", mb: 3, fontWeight: 600 }}>
          Create Invoice
        </Typography>
        <Paper sx={{ p: 3, mb: 4, borderRadius: "18px" }}>
          {/* CUSTOMER */}
          <TextField
            select
            fullWidth
            label="Customer"
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
            sx={fieldSx}
          >
            <MenuItem value="">
              <em>Select Customer</em>
            </MenuItem>
            {Array.isArray(customers) &&
              customers.map((c) => (
                <MenuItem key={c._id} value={c._id}>
                  {c.name} ({c.organization})
                </MenuItem>
              ))}
          </TextField>

          {/* PRODUCT */}
          <TextField
            select
            fullWidth
            label="Product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            sx={fieldSx}
          >
            <MenuItem value="">
              <em>Select Product</em>
            </MenuItem>
            {Array.isArray(products) &&
              products.map((p) => (
                <MenuItem key={p._id} value={p._id}>
                  {p.name}
                </MenuItem>
              ))}
          </TextField>

          {/* BATCH */}
          <TextField
            select
            fullWidth
            label="Batch"
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            sx={fieldSx}
            disabled={!product}
          >
            <MenuItem value="">
              <em>Select Batch</em>
            </MenuItem>
            {Array.isArray(productBatches) &&
              productBatches.map((inv) => (
                <MenuItem key={inv._id} value={inv.batch}>
                  {inv.batch} (Expiry: {inv.expiry})
                </MenuItem>
              ))}
          </TextField>

          {/* QUANTITY */}
          <TextField
            fullWidth
            type="number"
            label="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            sx={fieldSx}
          />

          {selectedInventory && (
            <Typography sx={{ color: "#1de9b6", mb: 1 }}>
              Available Stock: {selectedInventory.quantity}
            </Typography>
          )}

          <Button
            variant="contained"
            onClick={addItem}
            sx={{
              mt: 2,
              fontWeight: 600,
              color: "#fff",
              backgroundColor: "#0f2a44",
            }}
          >
            Add Item
          </Button>
        </Paper>

        {/* ITEMS TABLE */}
        <TableContainer component={Paper} sx={tableContainerSx}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={tableHeadCellSx}>Product</TableCell>
                <TableCell sx={tableHeadCellSx}>Batch</TableCell>
                <TableCell sx={tableHeadCellSx}>Qty</TableCell>
                <TableCell sx={tableHeadCellSx}>Price</TableCell>
                <TableCell sx={tableHeadCellSx}>Total</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((item, i) => (
                <TableRow key={i} sx={tableRowSx}>
                  <TableCell sx={tableBodyCellSx}>{item.product}</TableCell>
                  <TableCell sx={tableBodyCellSx}>{item.batch}</TableCell>
                  <TableCell sx={tableBodyCellSx}>{item.quantity}</TableCell>
                  <TableCell sx={tableBodyCellSx}>{item.price}</TableCell>
                  <TableCell sx={tableBodyCellSx}>{item.total}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* TOTALS */}
        <Box sx={{ textAlign: "right", mt: 3, color: "#000" }}>
          <Typography>Sub Total: ₹{subTotal}</Typography>
          <Typography>GST: ₹{gstAmount}</Typography>
          <Typography variant="h6">Grand Total: ₹{grandTotal}</Typography>
        </Box>

        <TextField
          select
          fullWidth
          label="Payment Method"
          value={paymentMethod}
          onChange={(e) => {
            setPaymentMethod(e.target.value);
            setSelectedBankId("");
          }}
          sx={{ ...fieldSx, mt: 2 }}
        >
          <MenuItem value="">
            <em>Select Payment Method</em>
          </MenuItem>
          <MenuItem value="cash">💵 Cash</MenuItem>
          <MenuItem value="bank">🏦 Bank</MenuItem>
        </TextField>

        {paymentMethod === "bank" && (
          <TextField
            select
            fullWidth
            label="Select Bank"
            value={selectedBankId}
            onChange={(e) => setSelectedBankId(e.target.value)}
            sx={{ ...fieldSx, mt: 2 }}
          >
            <MenuItem value="">
              <em>Select Bank</em>
            </MenuItem>
            {bankList.length === 0 ? (
              <MenuItem disabled>
                No banks added yet — go to Bank module to add
              </MenuItem>
            ) : (
              bankList.map((bank) => (
                <MenuItem key={bank._id} value={bank._id}>
                  🏦 {bank.bankName} — ₹{bank.balance || 0}
                </MenuItem>
              ))
            )}
          </TextField>
        )}

        {/* SAVE BUTTON */}
        <Button
          fullWidth
          variant="contained"
          sx={{
            mt: 2,
            fontWeight: 600,
            color: "#fff",
            backgroundColor: "#0f2a44",
          }}
          onClick={saveInvoice}
        >
          Save Invoice
        </Button>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            severity={snackbar.severity}
            sx={{ width: "100%" }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
};

export default CreateInvoice;
