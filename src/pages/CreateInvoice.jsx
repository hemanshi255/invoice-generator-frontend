import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  TextField,
  MenuItem,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Stack,
  Box,
} from "@mui/material";
import axios from "axios";
import { TableContainer } from "@mui/material";

const API_KEY = "0xboU7GLQsRBYLkq";

const glassBg = "rgba(255,255,255,0.04)";
const glassBorder = "rgba(0,229,255,0.25)";
const glowCyan = "0 0 22px rgba(0,229,255,0.45)";
const glowTeal = "0 0 22px rgba(29,233,182,0.45)";

const fieldSx = {
  "& .MuiInputBase-input": {
    color: "#d1d0d0ff",
    WebkitTextFillColor: "#d1d0d0ff",
  },
  "& .MuiOutlinedInput-root fieldset": {
    borderColor: "#1de9b6",
  },
  "& .MuiInputLabel-root": {
    color: "#00e5ff",
  },
};

const CreateInvoice = () => {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [inventory, setInventory] = useState([]);

  const [customerId, setCustomerId] = useState("");
  const [productId, setProductId] = useState("");
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [items, setItems] = useState([]);
  const [stockError, setStockError] = useState("");

  const invoiceDate = new Date().toISOString().split("T")[0];
  const invoiceNo = "INV-" + Date.now().toString().slice(-6);

  // --inventories-API[GET]--

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/inventories", {
        headers: { Authorization: API_KEY },
      })
      .then((res) => setInventory(res.data.Data));
  }, []);

  // --customers & products-API[GET]--

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/customers", {
        headers: { Authorization: API_KEY },
      })
      .then((res) => setCustomers(res.data.Data));

    axios
      .get("https://generateapi.techsnack.online/api/products", {
        headers: { Authorization: API_KEY },
      })
      .then((res) => setProducts(res.data.Data));
  }, []);

  // --handleProductChange--

  const handleProductChange = (e) => {
    const pid = e.target.value;
    setProductId(pid);

    const p = products.find((x) => x._id === pid);
    setProduct(p);

    const stockItem = inventory.find((i) => i.product?._id === pid);

    const availableQty = stockItem ? stockItem.quantity : 0;

    setProduct({
      ...p,
      availableQty,
    });

    setQty(1);
    setStockError("");
  };

  // --handleQtyChange--

  const handleQtyChange = (e) => {
    const value = Number(e.target.value);
    setQty(value);

    if (product && value > product.availableQty) {
      setStockError(`Only ${product.availableQty} bottles available in stock`);
    } else {
      setStockError("");
    }
  };

  // --addItem--

  const addItem = () => {
    if (!product || stockError) return;

    const item = {
      productId: product._id,
      name: product.name,
      price: product.price,
      qty,
      total: product.price * qty,
    };

    setItems([...items, item]);
    setProduct(null);
    setProductId("");
    setQty(1);
  };

  // --calculation--

  const subTotal = items.reduce((s, i) => s + i.total, 0);
  const gst = subTotal * 0.18;
  const grandTotal = subTotal + gst;

  // --saveInvoice--

  const saveInvoice = () => {
    if (!customerId || items.length === 0) {
      alert("Customer & Items required");
      return;
    }

    const payload = {
      invoiceNo,
      customerId,
      date: invoiceDate,
      items,
      subTotal,
      gst,
      total: grandTotal,
    };

    axios
      .post("https://generateapi.techsnack.online/api/invoices", payload, {
        headers: { Authorization: API_KEY },
      })
      .then(() => {
        alert("Invoice Created");
        setItems([]);
        setCustomerId("");
      });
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
        <Typography variant="h5" sx={{ color: "#fff", mb: 2 }}>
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
          <Stack spacing={2}>
            <Typography sx={{ color: "#00e5ff" }}>
              Invoice No: {invoiceNo}
            </Typography>

            <Typography sx={{ color: "#00e5ff" }}>
              Date: {invoiceDate}
            </Typography>

            <TextField
              select
              label="Customer"
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              sx={fieldSx}
            >
              {customers.map((c) => (
                <MenuItem key={c._id} value={c._id}>
                  {c.name}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="Product"
              value={productId}
              onChange={handleProductChange}
              sx={fieldSx}
            >
              {products.map((p) => (
                <MenuItem key={p._id} value={p._id}>
                  {p.name} (Available:{" "}
                  {inventory.find((i) => i.product?._id === p._id)?.quantity ||
                    0}
                  )
                </MenuItem>
              ))}
            </TextField>

            <TextField
              type="number"
              label="Quantity"
              value={qty}
              onChange={handleQtyChange}
              sx={fieldSx}
            />

            {stockError && <Typography color="error">{stockError}</Typography>}

            <Button
              variant="outlined"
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
          </Stack>
        </Paper>

        {/* ---Invoice-Table-- */}

        <TableContainer
          component={Paper}
          sx={{
            background: glassBg,
            backdropFilter: "blur(16px)",
            borderRadius: "18px",
            border: `1px solid ${glassBorder}`,
            boxShadow: glowCyan,
          }}
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: "#00e5ff" }}>Product</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Price</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Qty</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Total</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((i, idx) => (
                <TableRow key={idx}>
                  <TableCell sx={{ color: "#fff" }}>{i.name}</TableCell>
                  <TableCell sx={{ color: "#fff" }}>{i.price}</TableCell>
                  <TableCell sx={{ color: "#fff" }}>{i.qty}</TableCell>
                  <TableCell sx={{ color: "#fff" }}>{i.total}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* ---subTotal & gst & grandTotal--- */}

        <Box sx={{ mt: 2, color: "#fff" }}>
          <Typography>Subtotal: ₹{subTotal}</Typography>
          <Typography>GST (18%): ₹{gst}</Typography>
          <Typography fontWeight="bold">Grand Total: ₹{grandTotal}</Typography>
        </Box>

        {/* --save INvoice-Btn-- */}

        <Button
          variant="contained"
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
      </Container>
    </Box>
  );
};

export default CreateInvoice;
