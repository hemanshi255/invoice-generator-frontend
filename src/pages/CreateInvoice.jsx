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
    color: "#1e293b",
    backgroundColor: "#ffffff",
    textTransform: "capitalize",
    fontSize: "14px",
  },

  "& .MuiOutlinedInput-root": {
    borderRadius: "6px",
    backgroundColor: "#ffffff",
    mb: 2,

    "& fieldset": {
      borderColor: "#cbd5e1",
    },

    "&:hover fieldset": {
      borderColor: "#64748b",
    },

    "&.Mui-focused fieldset": {
      borderColor: "#1e3a8a",
      borderWidth: "1.5px",
    },
  },

  "& .MuiInputLabel-root": {
    color: "#475569",
    fontSize: "13px",
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: "#1e3a8a",
  },

  "& select": {
    backgroundColor: "#ffffff",
    color: "#1e293b",
  },

  "& .MuiMenuItem-root": {
    fontSize: "14px",
    color: "#1e293b",
  },

  "& .MuiMenuItem-root.Mui-selected": {
    backgroundColor: "#e0e7ff",
  },

  "& .MuiMenuItem-root:hover": {
    backgroundColor: "#f1f5f9",
  },

  "& .MuiOutlinedInput-root.Mui-disabled fieldset": {
    borderColor: "#e2e8f0",
  },

  "& .MuiInputLabel-root.Mui-disabled": {
    color: "#94a3b8",
  },

  "& .MuiInputBase-input.Mui-disabled": {
    WebkitTextFillColor: "#94a3b8",
  },
};

const tableContainerSx = {
  backgroundColor: "#ffffff",
  borderRadius: "8px",
  border: "1px solid #e2e8f0",
  boxShadow: "none",
  overflow: "auto",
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
  "&:hover": {
    backgroundColor: "#f8fafc",
  },
};

const actionBtnSx = {
  minWidth: "36px",
  height: "36px",
  borderRadius: "6px",
  boxShadow: "none",
};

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
          (inv) => inv.product?._id === product && inv.batch === batch,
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
    0,
  );

  const gstAmount = items.reduce(
    (sum, item) => sum + (item.price * item.quantity * item.tax) / 100,
    0,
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
      },
    );

    for (const item of items) {
      const inv = inventories.find(
        (i) => i.product?._id === item.productId && i.batch === item.batch,
      );

      if (inv) {
        try {
          await axios.patch(
            `https://generateapi.techsnack.online/api/inventories/${inv._id}`,
            { quantity: inv.quantity - item.quantity },
            { headers: { Authorization: "0xboU7GLQsRBYLkq" } },
          );
        } catch (error) {
          console.error("Inventory update error for", inv._id, error.message);
        }
      } else {
        console.warn(
          "No inventory found for product:",
          item.product,
          "batch:",
          item.batch,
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
        backgroundColor: "#dddddd",
      }}
    >
      <Container maxWidth="md">
        <Typography variant="h5" sx={{ my: 3, color: "#000" }}>
          Create Invoice
        </Typography>
        <Paper
          sx={{
            p: 3,
            mb: 4,
            borderRadius: "18px",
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
              color: "#fff",
              backgroundColor: "#0f2a44",
            }}
          >
            Add Item
          </Button>
        </Paper>

        {/* ---ItemList-table--- */}

        <TableContainer
          component={Paper}
          sx={{
            tableContainerSx,
          }}
        >
          <Table sx={{ background: "transparent", color: "#fff" }}>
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
                  <TableCell
                    sx={{ color: "#fff", textTransform: "capitalize" }}
                  >
                    {item.product}
                  </TableCell>
                  <TableCell sx={tableBodyCellSx}>{item.batch}</TableCell>
                  <TableCell sx={tableBodyCellSx}>{item.quantity}</TableCell>
                  <TableCell sx={tableBodyCellSx}>{item.price}</TableCell>
                  <TableCell sx={tableBodyCellSx}>{item.total}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* ---total--- */}

        <Box sx={{ textAlign: "right", mt: 3, color: "#000" }}>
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
            color: "#fff",
            backgroundColor: "#0f2a44",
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
