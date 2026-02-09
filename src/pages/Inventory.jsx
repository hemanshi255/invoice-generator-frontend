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
import { Dialog, DialogTitle, DialogContent } from "@mui/material";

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

const Inventory = () => {
  const [inventory, setInventory] = useState([]);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);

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
      .get("http://localhost:3000/product")
      .then((res) => {
        setProducts(res.data.data);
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
      .get("http://localhost:3000/inventory")
      .then((res) => {
        setInventory(res.data.data);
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
        .patch("http://localhost:3000/inventory/editData/" + editIndex, values)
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
        .post("http://localhost:3000/inventory/createData", values)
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
      .delete("http://localhost:3000/inventory/deleteData/" + index)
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
      setOpenModal(true);
    }
  };

  return (
    <>
      <Box
        sx={{
          py: "60px",
          backgroundColor: "#dddddd",
        }}
      >
        <Container maxWidth={false}>
          <Dialog
            open={openModal}
            onClose={() => setOpenModal(false)}
            fullWidth
            maxWidth="md"
          >
            <DialogTitle sx={{ fontWeight: 600 }}>Add Inventory</DialogTitle>

            <DialogContent>
              <Formik
                enableReinitialize
                initialValues={ini}
                onSubmit={(values, actions) => {
                  handleData(values, actions);
                  setOpenModal(false);
                }}
              >
                {({ values, setFieldValue }) => {
                  const selectedProduct = products.find(
                    (p) => p._id === values.product,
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
                            color: "#fff",
                            backgroundColor: "#0f2a44",
                          }}
                        >
                          Add Inventory
                        </Button>
                      </Stack>
                    </Form>
                  );
                }}
              </Formik>
            </DialogContent>
          </Dialog>

          <Typography variant="h6" gutterBottom sx={{ color: "#000", mb: 2 }}>
            Inventory List
          </Typography>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="space-between"
            alignItems={{ xs: "stretch", sm: "center" }}
            mb={2}
          >
            <TextField
              placeholder="Search by product name"
              size="small"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{
                width: { xs: "100%", sm: "250px" },
                backgroundColor: "#fff",
                borderRadius: "6px",
              }}
            />

            <Button
              variant="contained"
              sx={{
                backgroundColor: "#0f2a44",
                fontWeight: 600,
                width: { xs: "100%", sm: "auto" },
              }}
              onClick={() => {
                setIni({
                  product: "",
                  batch: "",
                  expiry: "",
                  quantity: "",
                  location: "",
                });
                setEditIndex(null);
                setOpenModal(true);
              }}
            >
              + Add Inventory
            </Button>
          </Stack>

          {/* ---inventory-list-table--- */}

          <TableContainer component={Paper} sx={tableContainerSx}>
            <Table sx={{ background: "transparent", color: "#fff" }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={tableHeadCellSx}>Product</TableCell>
                  <TableCell sx={tableHeadCellSx}>Batch</TableCell>
                  <TableCell sx={tableHeadCellSx}>Expiry</TableCell>
                  <TableCell sx={tableHeadCellSx}>Qty</TableCell>
                  <TableCell sx={tableHeadCellSx}>Edit</TableCell>
                  <TableCell sx={tableHeadCellSx}>Delete</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {inventory
                  .filter((i) =>
                    i.product?.name
                      ?.toLowerCase()
                      .includes(search.toLowerCase()),
                  )
                  .map((i, index) => (
                    <TableRow key={index} sx={tableRowSx}>
                      <TableCell sx={tableBodyCellSx}>
                        {i.product?.name}
                      </TableCell>
                      <TableCell sx={tableBodyCellSx}>{i.batch}</TableCell>
                      <TableCell sx={tableBodyCellSx}>
                        {i.product?.category === "equipment" ? "-" : i.expiry}
                      </TableCell>
                      <TableCell sx={tableBodyCellSx}>{i.quantity}</TableCell>
                      <TableCell>
                        <Button
                          variant="outlined"
                          color="primary"
                          size="small"
                          onClick={() => editData(i._id)}
                          sx={{
                            ...actionBtnSx,
                            borderColor: "#1e3a8a",
                            color: "#1e3a8a",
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
                            ...actionBtnSx,
                            borderColor: "#dc2626",
                            color: "#dc2626",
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
