// ==src/pages/Inventory.jsx===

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
import { MdDelete } from "react-icons/md";
import { MdEdit } from "react-icons/md";

const fieldSx = {
  "& .MuiInputBase-input": {
    color: "#d1d0d0ff",
    WebkitTextFillColor: "#d1d0d0ff",
    textTransform: "capitalize",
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

const Inventory = () => {
  const [inventory, setInventory] = useState([]);
  const [products, setProducts] = useState([]);

  // --initialValues--

  const [ini, setIni] = useState({
    product: "",
    batch: "",
    expiry: "",
    quantity: "",
    location: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "error",
  });

  // --products-API[GET]--

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/products", {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      })
      .then((res) => {
        setProducts(res.data.Data);
      })
      .catch((error) => {
        setSnackbar({
          open: true,
          message: error,
          severity: "error",
        });
      });
  }, [setProducts]);

  // --Inventory-fetch[GET]--

  const fetchInventory = () => {
    axios
      .get("https://generateapi.techsnack.online/api/inventories", {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      })
      .then((res) => {
        setInventory(res.data.Data);
      })
      .catch((err) => {
        setSnackbar({
          open: true,
          message: err.response?.data,
          severity: "error",
        });
      });
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  // --handleData [PATCH & POST]--

  const handleData = (values, { resetForm }) => {
    if (!values.product || !values.batch || !values.quantity) {
      setSnackbar({
        open: true,
        message: "Product,Batch and Quantity required",
        severity: "error",
      });
      return;
    }

    if (editIndex != null) {
      axios
        .patch(
          "https://generateapi.techsnack.online/api/inventories/" + editIndex,
          values,
          {
            headers: {
              Authorization: "0xboU7GLQsRBYLkq",
            },
          }
        )
        .then(() => {
          setSnackbar({
            open: true,
            message: "Data updated",
            severity: "success",
          });
          setEditIndex(null);
          fetchInventory();
          setIni({
            product: "",
            batch: "",
            expiry: "",
            quantity: "",
            location: "",
          });
          resetForm();
        })
        .catch(() => {
          setSnackbar({
            open: true,
            message: "Data Not updated",
            severity: "error",
          });
        });
    } else {
      axios
        .post("https://generateapi.techsnack.online/api/inventories", values, {
          headers: {
            Authorization: "0xboU7GLQsRBYLkq",
          },
        })
        .then(() => {
          setSnackbar({
            open: true,
            message: "Data Added",
            severity: "success",
          });
          fetchInventory();
          resetForm();
        })
        .catch((error) => {
          setSnackbar({
            open: true,
            message: error,
            severity: "error",
          });
        });
    }
  };

  // --deleteData--

  const deleteData = (index) => {
    axios
      .delete("https://generateapi.techsnack.online/api/inventories/" + index, {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      })
      .then(() => {
        setSnackbar({
          open: true,
          message: "Data Deleted",
          severity: "success",
        });
        fetchInventory();
      })
      .catch(() => {
        setSnackbar({
          open: true,
          message: "Data Not Deleted",
          severity: "error",
        });
      });
  };

  // --editData--

  const editData = (index) => {
    const selectedUser = inventory.find((u) => u._id === index);
    if (selectedUser) {
      setIni({
        product: selectedUser.product?._id,
        batch: selectedUser.batch,
        expiry: selectedUser.expiry,
        quantity: selectedUser.quantity,
        location: selectedUser.location,
      });

      setEditIndex(index);
    }
  };

  return (
    <>
      <Box
        sx={{
          py: "60px",
          background:
            "radial-gradient(circle at top, rgba(0,229,255,0.08), transparent 40%), #0b1220",
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h5"
            gutterBottom
            sx={{
              color: "#fff",
              mb: 2,
            }}
          >
            Inventory
          </Typography>

          {/* ---inventory-form--- */}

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
            <Typography
              variant="h6"
              sx={{
                fontFamily: "monospace",
                fontStyle: "italic",
                color: "#fff",
                mb: 2,
              }}
            >
              Add Inventory
            </Typography>

            <Formik
              enableReinitialize
              initialValues={ini}
              onSubmit={handleData}
            >
              {({ values, setFieldValue }) => {
                const selectedProduct = products.find(
                  (p) => p._id === values.product
                );

                return (
                  <Form>
                    <Stack spacing={2}>
                      <Field
                        name="product"
                        label="Product"
                        as={TextField}
                        value={values.product}
                        onChange={(e) =>
                          setFieldValue("product", e.target.value)
                        }
                        select
                        fullWidth
                        sx={fieldSx}
                      >
                        <MenuItem value="">Select Product</MenuItem>
                        {products.map((product) => (
                          <MenuItem
                            key={product._id}
                            value={product._id}
                            sx={{ textTransform: "capitalize" }}
                          >
                            {product.name}
                          </MenuItem>
                        ))}
                      </Field>

                      <Field
                        name="batch"
                        label="Batch Number"
                        as={TextField}
                        fullWidth
                        sx={fieldSx}
                      />

                      <Field
                        name="expiry"
                        label="Expiry Date"
                        as={TextField}
                        fullWidth
                        sx={fieldSx}
                        disabled={selectedProduct?.category === "equipment"}
                      />

                      <Field
                        name="quantity"
                        type="number"
                        label="Quantity"
                        as={TextField}
                        fullWidth
                        sx={fieldSx}
                      />

                      <Field
                        name="location"
                        label="Storage Location"
                        as={TextField}
                        fullWidth
                        sx={fieldSx}
                      />

                      <Button
                        variant="contained"
                        type="submit"
                        sx={{
                          mt: 2,
                          fontWeight: 600,
                          color: "#000",
                          background:
                            "linear-gradient(90deg, #00e5ff, #1de9b6)",
                          "&:hover": {
                            background:
                              "linear-gradient(90deg, #1de9b6, #00e5ff)",
                          },
                        }}
                      >
                        Add Inventory
                      </Button>
                    </Stack>
                  </Form>
                );
              }}
            </Formik>
          </Paper>
          <Typography variant="h6" gutterBottom sx={{ color: "#fff", mb: 2 }}>
            Inventory List
          </Typography>

          {/* ---inventory-list-table--- */}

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
                  <TableCell sx={{ color: "#00e5ff" }}>Expiry</TableCell>
                  <TableCell sx={{ color: "#00e5ff" }}>Qty</TableCell>
                  <TableCell sx={{ color: "#00e5ff" }}>Edit</TableCell>
                  <TableCell sx={{ color: "#00e5ff" }}>Delete</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {inventory.map((i, index) => (
                  <TableRow key={index}>
                    <TableCell
                      sx={{ color: "#fff", textTransform: "capitalize" }}
                    >
                      {i.product?.name}
                    </TableCell>
                    <TableCell sx={{ color: "#fff" }}>{i.batch}</TableCell>
                    <TableCell sx={{ color: "#fff" }}>
                      {i.product?.category === "equipment" ? "-" : i.expiry}
                    </TableCell>
                    <TableCell sx={{ color: "#fff" }}>{i.quantity}</TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        color="primary"
                        size="small"
                        onClick={() => editData(i._id)}
                        sx={{
                          borderColor: "#00e5ff",
                          color: "#00e5ff",
                          boxShadow: "0 0 12px rgba(0,229,255,0.45)",
                        }}
                      >
                        <MdEdit />
                      </Button>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        onClick={() => deleteData(i._id)}
                        sx={{
                          borderColor: "#ff5252",
                          color: "#ff5252",
                          boxShadow: "0 0 12px rgba(255,82,82,0.45)",
                        }}
                      >
                        <MdDelete />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Container>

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
      </Box>
    </>
  );
};

export default Inventory;
