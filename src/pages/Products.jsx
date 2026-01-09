// ==src/pages/Products.jsx===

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
  capitalize,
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

const Products = () => {
  const [products, setProducts] = useState([]);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "error",
  });

  // --initial-value-

  const [ini, setIni] = useState({
    name: "",
    category: "",
    casNumber: "",
    price: "",
    tax: "",
    hazardLevel: "",
    safetyNotes: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  // --product-fetch [GET]---

  const fetchProducts = () => {
    axios
      .get("https://generateapi.techsnack.online/api/products", {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      })
      .then((res) => {
        setProducts(res.data.Data || []);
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
    fetchProducts();
  }, []);

  // --handleData [PATCH & POST]--

  const handleData = (values, { resetForm }) => {
    if (!values.name || !values.price) {
      setSnackbar({
        open: true,
        message: "Product Name and Price required",
        severity: "error",
      });
      return;
    }
    if (editIndex !== null) {
      axios
        .patch(
          "https://generateapi.techsnack.online/api/products/" + editIndex,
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
            message: "Data Updated",
            severity: "success",
          });
          setEditIndex(null);
          fetchProducts();
          setIni({
            name: "",
            category: "",
            casNumber: "",
            price: "",
            tax: "",
            hazardLevel: "",
            safetyNotes: "",
          });

          resetForm();
        })
        .catch(() => {
          setSnackbar({
            open: true,
            message: "Data Not Updated",
            severity: "error",
          });
        });
    } else {
      axios
        .post("https://generateapi.techsnack.online/api/products", values, {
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
          fetchProducts();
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

  // ---deleteData--

  const deleteData = (index) => {
    axios
      .delete("https://generateapi.techsnack.online/api/products/" + index, {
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
        fetchProducts();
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
    const selectedUser = products.find((u) => u._id === index);
    if (selectedUser) {
      setIni({
        name: selectedUser.name,
        category: selectedUser.category,
        casNumber: selectedUser.casNumber,
        price: selectedUser.price,
        tax: selectedUser.tax,
        hazardLevel: selectedUser.hazardLevel,
        safetyNotes: selectedUser.safetyNotes,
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
            Products
          </Typography>
          {/* ---product-form--- */}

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
              Add Product
            </Typography>

            <Formik
              enableReinitialize
              initialValues={ini}
              onSubmit={handleData}
            >
              {({ values }) => (
                <Form>
                  <Stack spacing={2}>
                    <Field
                      name="name"
                      label="Product Name"
                      as={TextField}
                      fullWidth
                      sx={fieldSx}
                    />

                    <Field
                      name="category"
                      label="Category"
                      as={TextField}
                      select
                      fullWidth
                      sx={fieldSx}
                    >
                      <MenuItem value="">Select Category</MenuItem>
                      <MenuItem value="chemical">Chemical</MenuItem>
                      <MenuItem value="reagent">Reagent</MenuItem>
                      <MenuItem value="equipment">Equipment</MenuItem>
                    </Field>

                    <Field
                      name="casNumber"
                      label="CAS Number"
                      as={TextField}
                      fullWidth
                      disabled={values.category === "equipment"}
                      sx={fieldSx}
                    />

                    <Field
                      name="price"
                      type="number"
                      label="Price (₹)"
                      as={TextField}
                      fullWidth
                      sx={fieldSx}
                    />

                    <Field
                      name="tax"
                      type="number"
                      label="Tax (%)"
                      as={TextField}
                      fullWidth
                      sx={fieldSx}
                    />

                    <Field
                      name="hazardLevel"
                      label="Hazard Level"
                      as={TextField}
                      select
                      fullWidth
                      disabled={values.category === "equipment"}
                      sx={fieldSx}
                    >
                      <MenuItem value="">Select Hazard Level</MenuItem>
                      <MenuItem value="low">Low</MenuItem>
                      <MenuItem value="medium">Medium</MenuItem>
                      <MenuItem value="high">High</MenuItem>
                    </Field>

                    <Field
                      name="safetyNotes"
                      label="Safety Notes"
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
                        background: "linear-gradient(90deg, #00e5ff, #1de9b6)",
                        "&:hover": {
                          background:
                            "linear-gradient(90deg, #1de9b6, #00e5ff)",
                        },
                      }}
                    >
                      Add Product
                    </Button>
                  </Stack>
                </Form>
              )}
            </Formik>
          </Paper>
          <Typography variant="h6" gutterBottom sx={{ color: "#fff", mb: 2 }}>
            Product List
          </Typography>

          {/* ---product-list-table--- */}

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
                  <TableCell sx={{ color: "#00e5ff" }}>Name</TableCell>
                  <TableCell sx={{ color: "#00e5ff" }}>Category</TableCell>
                  <TableCell sx={{ color: "#00e5ff" }}>Price (₹)</TableCell>
                  <TableCell sx={{ color: "#00e5ff" }}>Tax (%)</TableCell>
                  <TableCell sx={{ color: "#00e5ff" }}>Hazard</TableCell>
                  <TableCell sx={{ color: "#00e5ff" }}>Edit</TableCell>
                  <TableCell sx={{ color: "#00e5ff" }}>Delete</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {products.map((p, index) => (
                  <TableRow key={p._id}>
                    <TableCell
                      sx={{ color: "#fff", textTransform: "capitalize" }}
                    >
                      {p.name}
                    </TableCell>
                    <TableCell
                      sx={{ color: "#fff", textTransform: "capitalize" }}
                    >
                      {p.category}
                    </TableCell>
                    <TableCell sx={{ color: "#fff" }}>{p.price}</TableCell>
                    <TableCell sx={{ color: "#fff" }}>{p.tax}</TableCell>
                    <TableCell
                      sx={{ color: "#fff", textTransform: "capitalize" }}
                    >
                      {p.category === "equipment" ? "-" : p.hazardLevel}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        color="primary"
                        size="large"
                        onClick={() => editData(p._id)}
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
                        size="large"
                        onClick={() => deleteData(p._id)}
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
    </>
  );
};

export default Products;
