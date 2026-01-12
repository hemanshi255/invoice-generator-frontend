// src/pages/CreateInvoice.jsx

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

const fieldSx = {
  "& .MuiInputBase-input": {
    color: "#d1d0d0ff",
    WebkitTextFillColor: "#d1d0d0ff",
  },
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    mb: 2,
    textTransform: "capitalize",

    "& fieldset": {
      borderColor: "#1de9b6",
    },
    "&:hover fieldset": {
      borderColor: "#1de9b6",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#00e5ff",
    },
  },
  "& select": {
    backgroundColor: "transparent",
    color: "#a8a7a7ff",
  },
  "& .MuiInputLabel-root": {
    color: "#00e5ff",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#1de9b6",
  },
  "& .MuiMenuItem-root": {
    color: "#00e5ff",
    backgroundColor: "#030709",
  },
  "& .MuiMenuItem-root.Mui-selected": {
    backgroundColor: "rgba(0,229,255,0.15)",
  },
  "& .MuiOutlinedInput-root.Mui-disabled fieldset": {
    borderColor: "#00e5ff",
  },
  "& .MuiInputLabel-root.Mui-disabled": {
    color: "#00e5ff",
  },
  "& .MuiInputBase-input.Mui-disabled": {
    WebkitTextFillColor: "#b0f7ff",
  },
};

const glassBg = "rgba(255,255,255,0.04)";
const glassBorder = "rgba(0,229,255,0.25)";
const glowCyan = "0 0 22px rgba(0,229,255,0.45)";
const glowTeal = "0 0 22px rgba(29,233,182,0.45)";

const CreateInvoice = () => {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [inventories, setInventories] = useState([]);
  const [invoices, setInvoices] = useState([]);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "error",
  });

  const [customer, setCustomer] = useState("");
  const [product, setProduct] = useState("");
  const [batch, setBatch] = useState("");
  const [quantity, setQuantity] = useState("");

  const [items, setItems] = useState([]);

  const invoiceNumber = `INV-${Date.now()}`;
  const date = new Date().toISOString().split("T")[0];

  // ---customers,products & inventories-API [GET]--

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/customers", {
        headers: { Authorization: "0xboU7GLQsRBYLkq" },
      })

      .then((res) => setCustomers(res.data.Data));

    axios
      .get("https://generateapi.techsnack.online/api/products", {
        headers: { Authorization: "0xboU7GLQsRBYLkq" },
      })
      .then((res) => setProducts(res.data.Data));

    axios
      .get("https://generateapi.techsnack.online/api/inventories", {
        headers: { Authorization: "0xboU7GLQsRBYLkq" },
      })
      .then((res) => setInventories(res.data.Data));

    axios
      .get("https://generateapi.techsnack.online/api/invoiced", {
        headers: { Authorization: "0xboU7GLQsRBYLkq" },
      })
      .then((res) => setInvoices(res.data.Data));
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
          (inv) => inv.product?._id === product && inv.batch === batch
        )
      : null;

  // ---getSoldQty--

  const getSoldQty = () => {
    if (!product || !batch) return 0;

    let sold = 0;

    invoices.forEach((inv) => {
      try {
        const invItems = JSON.parse(inv.items || "[]");
        invItems.forEach((item) => {
          if (item.product === selectedProduct?.name && item.batch === batch) {
            sold += Number(item.quantity);
          }
        });
      } catch {}
    });

    return sold;
  };

  // ---addItem---
  const addItem = () => {
    if (!selectedProduct || !selectedInventory || !quantity) {
      setSnackbar({
        open: true,
        message: "Product,Batch and Quantity required",
        severity: "error",
      });
      return;
    }

    const qty = Number(quantity);
    const price = Number(selectedProduct.price);
    const tax = Number(selectedProduct.tax);

    const soldQty = getSoldQty();
    const availableQty = selectedInventory.quantity - soldQty;

    if (availableQty <= 0) {
      setSnackbar({
        open: true,
        message: "Out of stock",
        severity: "error",
      });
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

    setSnackbar("");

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

  // ---total-calculation---

  const subTotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const gstAmount = items.reduce(
    (sum, item) => sum + (item.price * item.quantity * item.tax) / 100,
    0
  );

  const grandTotal = subTotal + gstAmount;

  // ---saveInvoice---

  const saveInvoice = async () => {
    if (!customer || items.length === 0) return;

    const payload = {
      invoiceNumber,
      customer,
      date,
      items: JSON.stringify(items),
      subTotal,
      gstAmount,
      grandTotal,
    };

    await axios.post(
      "https://generateapi.techsnack.online/api/invoiced",
      payload,
      {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      }
    );

    for (const item of items) {
      const inv = inventories.find(
        (i) => i.product?._id === item.productId && i.batch === item.batch
      );

      if (inv) {
        try {
          await axios.patch(
            `https://generateapi.techsnack.online/api/inventories/${inv._id}`,
            { quantity: inv.quantity - item.quantity },
            { headers: { Authorization: "0xboU7GLQsRBYLkq" } }
          );
        } catch (error) {
          console.error("Inventory update error for", inv._id, error.message);
        }
      } else {
        console.warn(
          "No inventory found for product:",
          item.product,
          "batch:",
          item.batch
        );
      }
    }

    setSnackbar({
      open: true,
      message: "Invoice Saved Successfully",
      severity: "success",
    });

    setCustomer("");
    setItems([]);
  };

  return (
    <Box
      sx={{
        py: "60px",
        background:
          "radial-gradient(circle at top, rgba(0,229,255,0.08), transparent 40%), #0b1220",
      }}
    >
      <Container maxWidth="md">
        <Typography variant="h5" sx={{ my: 3, color: "#fff" }}>
          Create Invoice
        </Typography>
        <Paper
          sx={{
            p: 3,
            mb: 4,
            background: glassBg,
            backdropFilter: "blur(16px)",
            borderRadius: "18px",
            border: `1px solid ${glassBorder}`,
            boxShadow: glowTeal,
          }}
        >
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
              Available Stock:{" "}
              {Math.max(selectedInventory.quantity - getSoldQty(), 0)}
            </Typography>
          )}

          <Button
            variant="contained"
            onClick={addItem}
            sx={{
              mt: 2,
              fontWeight: 600,
              color: "#000",
              background: "linear-gradient(90deg, #00e5ff, #1de9b6)",
              "&:hover": {
                background: "linear-gradient(90deg, #1de9b6, #00e5ff)",
              },
            }}
          >
            Add Item
          </Button>
        </Paper>

        {/* ---ItemList-table--- */}

        <TableContainer
          component={Paper}
          sx={{
            overflowX: "auto",
            background: glassBg,
            backdropFilter: "blur(16px)",
            borderRadius: "18px",
            border: `1px solid ${glassBorder}`,
            boxShadow: glowCyan,
          }}
        >
          <Table sx={{ background: "transparent", color: "#fff" }}>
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
              {items.map((item, i) => (
                <TableRow key={i}>
                  <TableCell
                    sx={{ color: "#fff", textTransform: "capitalize" }}
                  >
                    {item.product}
                  </TableCell>
                  <TableCell sx={{ color: "#fff" }}>{item.batch}</TableCell>
                  <TableCell sx={{ color: "#fff" }}>{item.quantity}</TableCell>
                  <TableCell sx={{ color: "#fff" }}>{item.price}</TableCell>
                  <TableCell sx={{ color: "#fff" }}>{item.total}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* ---total--- */}

        <Box sx={{ textAlign: "right", mt: 3, color: "#fff" }}>
          <Typography>Sub Total: ₹{subTotal}</Typography>
          <Typography>GST: ₹{gstAmount}</Typography>
          <Typography variant="h6">Grand Total: ₹{grandTotal}</Typography>
        </Box>

        {/* ---save Invoice-Btn--- */}

        <Button
          fullWidth
          variant="contained"
          color="success"
          sx={{
            mt: 2,
            fontWeight: 600,
            color: "#000",
            background: "linear-gradient(90deg, #00e5ff, #1de9b6)",
            "&:hover": {
              background: "linear-gradient(90deg, #1de9b6, #00e5ff)",
            },
          }}
          onClick={saveInvoice}
        >
          Save Invoice
        </Button>

        {/* ---snackbar--- */}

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
