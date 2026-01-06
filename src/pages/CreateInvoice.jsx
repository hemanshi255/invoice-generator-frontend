// ==src/pages/CreateInvoice.jsx===

import { useState, useEffect } from "react";
import {
  Container,
  TextField,
  MenuItem,
  Button,
  Stack,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Alert,
  Snackbar,
  Paper,
} from "@mui/material";
import Box from "@mui/material/Box";
import { Formik, Form, Field } from "formik";
import axios from "axios";
import { TableContainer } from "@mui/material";

const fieldSx = {
  "& .MuiInputBase-input": {
    color: "#d1d0d0ff",
    WebkitTextFillColor: "#d1d0d0ff",
  },
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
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
};

const glassBg = "rgba(255,255,255,0.04)";
const glassBorder = "rgba(0,229,255,0.25)";
const glowCyan = "0 0 22px rgba(0,229,255,0.45)";
const glowTeal = "0 0 22px rgba(29,233,182,0.45)";

const CreateInvoice = () => {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [items, setItems] = useState([]);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "error",
  });

  const ini = {
    customer: "",
    product: "",
    batch: "",
    quantity: "",
  };

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/customers", {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      })
      .then((res) => setCustomers(res.data.Data));
    axios
      .get("https://generateapi.techsnack.online/api/products", {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      })
      .then((res) => setProducts(res.data.Data));
    axios
      .get("https://generateapi.techsnack.online/api/inventories", {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      })
      .then((res) => setInventory(res.data.Data));
  }, []);

  const fetchItems = () => {
    axios
      .get("https://generateapi.techsnack.online/api/item", {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      })
      .then((res) => setItems(res.data.Data))
      .catch(() =>
        setSnackbar({
          open: true,
          message: "Failed to fetch items",
          severity: "error",
        })
      );
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleData = (values, { resetForm }) => {
    const inventoryData = inventory.find((i) => i._id === values.batch);

    if (!inventoryData) {
      setSnackbar({
        open: true,
        message: "Invalid batch selected",
        severity: "error",
      });
      return;
    }

    if (values.quantity > inventoryData.quantity) {
      setSnackbar({
        open: true,
        message: `Stock available: ${inventoryData.quantity}`,
        severity: "error",
      });
      return;
    }

    axios
      .post(
        "https://generateapi.techsnack.online/api/item",
        {
          customer: values.customer,
          product: values.product,
          batch: values.batch,
          quantity: values.quantity,
        },
        {
          headers: {
            Authorization: "0xboU7GLQsRBYLkq",
          },
        }
      )
      .then(() => {
        fetchItems();
        resetForm();
        setSnackbar({
          open: true,
          message: "Item added successfully",
          severity: "success",
        });
      })
      .catch(() =>
        setSnackbar({
          open: true,
          message: "Failed to add item",
          severity: "error",
        })
      );
  };

  const enrichedItems = items.map((i) => {
    const product = products.find((p) => p._id === i.product);
    const batch = inventory.find((b) => b._id === i.batch);
    const price = product?.price || 0;
    const total = price * i.quantity;

    return {
      ...i,
      productName: product?.name,
      batchName: batch?.batch,
      price,
      total,
    };
  });

  const subTotal = enrichedItems.reduce((s, i) => s + i.total, 0);
  const gstAmount = subTotal * 0.18;
  const grandTotal = subTotal + gstAmount;

  return (
    <>
      <Box sx={{ py: "60px", background: "#0b1220" }}>
        <Container maxWidth="md">
          <Typography variant="h5" sx={{ color: "#fff", mb: 2 }}>
            Create Invoice
          </Typography>

          <Paper
            sx={{
              p: 3,
              mb: 4,
              background: glassBg,
              border: `1px solid ${glassBorder}`,
              boxShadow: glowTeal,
            }}
          >
            <Formik initialValues={ini} onSubmit={handleData}>
              {({ values }) => (
                <Form>
                  <Stack spacing={2}>
                    <Field
                      name="customer"
                      label="Customer"
                      as={TextField}
                      select
                      fullWidth
                      sx={fieldSx}
                    >
                      <MenuItem value="">Select Customer</MenuItem>
                      {customers.map((c) => (
                        <MenuItem key={c._id} value={c._id}>
                          {c.name}
                        </MenuItem>
                      ))}
                    </Field>

                    <Field
                      name="product"
                      label="Product"
                      as={TextField}
                      select
                      fullWidth
                      sx={fieldSx}
                    >
                      <MenuItem value="">Select Product</MenuItem>
                      {products.map((p) => (
                        <MenuItem key={p._id} value={p._id}>
                          {p.name}
                        </MenuItem>
                      ))}
                    </Field>

                    <Field
                      name="batch"
                      label="Batch"
                      as={TextField}
                      select
                      fullWidth
                      sx={fieldSx}
                    >
                      <MenuItem value="">Select Batch</MenuItem>
                      {inventory
                        .filter((i) => i.product === values.product)
                        .map((i) => (
                          <MenuItem key={i._id} value={i._id}>
                            {i.batch} (Exp: {i.expiry})
                          </MenuItem>
                        ))}
                    </Field>

                    <Field
                      name="quantity"
                      type="number"
                      label="Quantity"
                      as={TextField}
                      fullWidth
                      sx={fieldSx}
                    />

                    <Button
                      type="submit"
                      variant="contained"
                      sx={{
                        background: "linear-gradient(90deg,#00e5ff,#1de9b6)",
                        color: "#000",
                      }}
                    >
                      Add Item
                    </Button>
                  </Stack>
                </Form>
              )}
            </Formik>
          </Paper>

          <TableContainer
            component={Paper}
            sx={{ background: glassBg, boxShadow: glowCyan }}
          >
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
                {enrichedItems.map((i) => (
                  <TableRow key={i._id}>
                    <TableCell sx={{ color: "#fff" }}>
                      {i.productName}
                    </TableCell>
                    <TableCell sx={{ color: "#fff" }}>{i.batchName}</TableCell>
                    <TableCell sx={{ color: "#fff" }}>{i.quantity}</TableCell>
                    <TableCell sx={{ color: "#fff" }}>{i.price}</TableCell>
                    <TableCell sx={{ color: "#fff" }}>{i.total}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Typography sx={{ color: "#fff", mt: 2 }}>
            Sub Total: ₹{subTotal}
          </Typography>
          <Typography sx={{ color: "#fff" }}>
            GST (18%): ₹{gstAmount}
          </Typography>
          <Typography variant="h6" sx={{ color: "#fff" }}>
            Grand Total: ₹{grandTotal}
          </Typography>
        </Container>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
        </Snackbar>
      </Box>
    </>
  );
};

export default CreateInvoice;
