import { useEffect, useState, useContext } from "react";
import {
  Container,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Snackbar,
  Alert,
  Paper,
} from "@mui/material";
import Box from "@mui/material/Box";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { useHistory } from "react-router-dom";

/* ---------------- styles ---------------- */

const textFieldStyle = {
  "& .MuiInputBase-input": { color: "#a8a7a7ff" },
  "& .MuiInputLabel-root": { color: "#00e5ff" },
  "& .MuiOutlinedInput-root fieldset": {
    borderColor: "#1de9b6",
  },
};

const glassBg = "rgba(255,255,255,0.04)";
const glassBorder = "rgba(0,229,255,0.25)";
const glowCyan = "0 0 22px rgba(0,229,255,0.45)";
const glowTeal = "0 0 22px rgba(29,233,182,0.45)";

const API_HEADER = {
  headers: { Authorization: "0xboU7GLQsRBYLkq" },
};

/* ---------------- component ---------------- */

const CreateInvoice = () => {
  const history = useHistory();
  const { invoices, setInvoices, lastInvoiceNumber, setLastInvoiceNumber } =
    useContext(AppContext);

  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [inventory, setInventory] = useState([]);

  const [customer, setCustomer] = useState("");
  const [items, setItems] = useState([]);

  const [currentItem, setCurrentItem] = useState({
    productId: "",
    batchId: "",
    quantity: "",
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "error",
  });

  /* ---------------- fetch APIs ---------------- */

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/customers", API_HEADER)
      .then((res) => setCustomers(res.data.Data));

    axios
      .get("https://generateapi.techsnack.online/api/products", API_HEADER)
      .then((res) => setProducts(res.data.Data));

    axios
      .get("https://generateapi.techsnack.online/api/inventories", API_HEADER)
      .then((res) => setInventory(res.data.Data));
  }, []);

  /* ---------------- handlers ---------------- */

  const handleItemChange = (e) => {
    setCurrentItem({ ...currentItem, [e.target.name]: e.target.value });
  };

  const addItem = () => {
    const { productId, batchId, quantity } = currentItem;

    if (!productId || !batchId || !quantity) {
      return setSnackbar({
        open: true,
        message: "Product, Batch and Quantity are required",
        severity: "error",
      });
    }

    const product = products.find((p) => p._id === productId);
    const batch = inventory.find((i) => i._id === currentItem.batchId);

    if (quantity > batch.quantity) {
      return setSnackbar({
        open: true,
        message: `Stock available: ${batch.quantity}`,
        severity: "error",
      });
    }

    const price = product.price;
    const tax = product.tax || 0;
    const total = price * quantity;

    setItems((prev) => [
      ...prev,
      {
        productId,
        productName: product.name,
        batchName: batch.batch,
        quantity: Number(quantity),
        price,
        tax,
        total,
      },
    ]);

    setCurrentItem({ productId: "", batchId: "", quantity: "" });
  };

  /* ---------------- calculations ---------------- */

  const subTotal = items.reduce((s, i) => s + i.total, 0);
  const gstAmount = items.reduce((s, i) => s + (i.total * i.tax) / 100, 0);
  const grandTotal = subTotal + gstAmount;

  /* ---------------- save invoice ---------------- */

  const saveInvoice = () => {
    if (!customer || items.length === 0) {
      return setSnackbar({
        open: true,
        message: "Customer and items required",
        severity: "error",
      });
    }

    const newInvNo = lastInvoiceNumber + 1;

    const invoice = {
      invoiceNumber: `INV-${String(newInvNo).padStart(4, "0")}`,
      customer,
      date: new Date().toLocaleDateString(),
      items,
      subTotal,
      gstAmount,
      grandTotal,
    };

    setInvoices([...invoices, invoice]);
    setLastInvoiceNumber(newInvNo);
    history.push("/invoices");
  };

  /* ---------------- UI ---------------- */

  return (
    <Box sx={{ py: "60px", background: "#0b1220" }}>
      <Container maxWidth="md">
        <Typography variant="h5" sx={{ color: "#fff", mb: 2 }}>
          Create Invoice
        </Typography>

        {/* Customer */}
        <Paper sx={{ p: 3, mb: 3, background: glassBg, boxShadow: glowTeal }}>
          <FormControl fullWidth sx={textFieldStyle}>
            <InputLabel>Customer</InputLabel>
            <Select
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
            >
              {customers.map((c) => (
                <MenuItem key={c._id} value={c.name}>
                  {c.organization} ({c.name})
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Paper>

        {/* Add Item */}
        <Paper sx={{ p: 3, mb: 3, background: glassBg, boxShadow: glowTeal }}>
          <FormControl fullWidth sx={{ mb: 2, ...textFieldStyle }}>
            <InputLabel>Product</InputLabel>
            <Select
              name="productId"
              value={currentItem.productId}
              onChange={handleItemChange}
            >
              {products.map((p) => (
                <MenuItem key={p._id} value={p._id}>
                  {p.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={{ mb: 2, ...textFieldStyle }}>
            <InputLabel>Batch</InputLabel>
            <Select
              name="batchId"
              value={currentItem.batchId}
              onChange={handleItemChange}
            >
              {inventory
                .filter((i) => i.product?._id === currentItem.productId)
                .map((i) => (
                  <MenuItem key={i._id} value={i._id}>
                    {i.batch} (Stock: {i.quantity})
                  </MenuItem>
                ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Quantity"
            name="quantity"
            type="number"
            value={currentItem.quantity}
            onChange={handleItemChange}
            sx={textFieldStyle}
          />

          <Button sx={{ mt: 2 }} variant="contained" onClick={addItem}>
            Add Item
          </Button>
        </Paper>

        {/* Table */}
        <Paper sx={{ background: glassBg, boxShadow: glowCyan }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: "#00e5ff" }}>Product</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Batch</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Qty</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Price</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Total</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((i, idx) => (
                <TableRow key={idx}>
                  <TableCell sx={{ color: "#fff" }}>{i.productName}</TableCell>
                  <TableCell sx={{ color: "#fff" }}>{i.batchName}</TableCell>
                  <TableCell sx={{ color: "#fff" }}>{i.quantity}</TableCell>
                  <TableCell sx={{ color: "#fff" }}>{i.price}</TableCell>
                  <TableCell sx={{ color: "#fff" }}>{i.total}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>

        <Typography sx={{ color: "#fff", mt: 2 }}>
          Sub Total: ₹{subTotal.toFixed(2)}
        </Typography>
        <Typography sx={{ color: "#fff" }}>
          GST: ₹{gstAmount.toFixed(2)}
        </Typography>
        <Typography variant="h6" sx={{ color: "#fff" }}>
          Grand Total: ₹{grandTotal.toFixed(2)}
        </Typography>

        <Button
          sx={{ mt: 2 }}
          variant="contained"
          color="success"
          onClick={saveInvoice}
        >
          Save Invoice
        </Button>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default CreateInvoice;
