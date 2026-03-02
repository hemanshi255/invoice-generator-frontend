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
import { MdDelete, MdEdit } from "react-icons/md";
import { Dialog, DialogTitle, DialogContent } from "@mui/material";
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
    "& fieldset": { borderColor: "#cbd5e1" },
    "&:hover fieldset": { borderColor: "#64748b" },
    "&.Mui-focused fieldset": { borderColor: "#1e3a8a", borderWidth: "1.5px" },
  },
  "& .MuiInputLabel-root": { color: "#475569", fontSize: "13px" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#1e3a8a" },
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
const tableRowSx = { "&:hover": { backgroundColor: "#f8fafc" } };
const actionBtnSx = {
  minWidth: "36px",
  height: "36px",
  borderRadius: "6px",
  boxShadow: "none",
};

const Products = () => {
  const user = getUser();
  const userId = user?.id;

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "error",
  });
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

  const fetchProducts = () => {
    axios
      .get(`${BASE_URL}/product?userId=${userId}`)
      .then((res) => setProducts(res.data.data || []))
      .catch((err) =>
        setSnackbar({ open: true, message: err.message, severity: "error" }),
      );
  };

  useEffect(() => {
    if (userId) fetchProducts();
  }, [userId]);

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
        .patch(`${BASE_URL}/product/editData/${editIndex}`, values)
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
        .catch(() =>
          setSnackbar({
            open: true,
            message: "Data Not Updated",
            severity: "error",
          }),
        );
    } else {
      axios
        .post(`${BASE_URL}/product/createData`, { ...values, userId })
        .then(() => {
          setSnackbar({
            open: true,
            message: "Data Added",
            severity: "success",
          });
          fetchProducts();
          resetForm();
        })
        .catch(() =>
          setSnackbar({
            open: true,
            message: "Data Not Added",
            severity: "error",
          }),
        );
    }
  };

  const deleteData = (index) => {
    axios
      .delete(`${BASE_URL}/product/deleteData/${index}`)
      .then(() => {
        setSnackbar({
          open: true,
          message: "Data Deleted",
          severity: "success",
        });
        fetchProducts();
      })
      .catch(() =>
        setSnackbar({
          open: true,
          message: "Data Not Deleted",
          severity: "error",
        }),
      );
  };

  const editData = (index) => {
    const selected = products.find((u) => u._id === index);
    if (selected) {
      setIni({
        name: selected.name,
        category: selected.category,
        casNumber: selected.casNumber,
        price: selected.price,
        tax: selected.tax,
        hazardLevel: selected.hazardLevel,
        safetyNotes: selected.safetyNotes,
      });
      setEditIndex(index);
      setOpenModal(true);
    }
  };

  return (
    <Box sx={{ py: 2, backgroundColor: "#dddddd" }}>
      <Container maxWidth={false}>
        <Dialog
          open={openModal}
          onClose={() => setOpenModal(false)}
          fullWidth
          maxWidth="md"
        >
          <DialogTitle sx={{ fontWeight: 600 }}>Add Product</DialogTitle>
          <DialogContent>
            <Formik
              enableReinitialize
              initialValues={ini}
              onSubmit={(values, actions) => {
                handleData(values, actions);
                setOpenModal(false);
              }}
            >
              {({ values }) => (
                <Form>
                  <Stack spacing={2} mt={1}>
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
                      type="submit"
                      variant="contained"
                      sx={{ backgroundColor: "#0f2a44", fontWeight: 600 }}
                    >
                      Add Product
                    </Button>
                  </Stack>
                </Form>
              )}
            </Formik>
          </DialogContent>
        </Dialog>

        <Typography variant="h5" sx={{ color: "#000", mb: 3, fontWeight: 600 }}>
          Product List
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
                name: "",
                category: "",
                casNumber: "",
                price: "",
                tax: "",
                hazardLevel: "",
                safetyNotes: "",
              });
              setEditIndex(null);
              setOpenModal(true);
            }}
          >
            + Add Product
          </Button>
        </Stack>

        <TableContainer component={Paper} sx={tableContainerSx}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={tableHeadCellSx}>Name</TableCell>
                <TableCell sx={tableHeadCellSx}>Category</TableCell>
                <TableCell sx={tableHeadCellSx}>Price (₹)</TableCell>
                <TableCell sx={tableHeadCellSx}>Tax (%)</TableCell>
                <TableCell sx={tableHeadCellSx}>Hazard</TableCell>
                <TableCell sx={tableHeadCellSx}>Edit</TableCell>
                <TableCell sx={tableHeadCellSx}>Delete</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products
                .filter((p) =>
                  p.name.toLowerCase().includes(search.toLowerCase()),
                )
                .map((p) => (
                  <TableRow key={p._id} sx={tableRowSx}>
                    <TableCell sx={tableBodyCellSx}>{p.name}</TableCell>
                    <TableCell sx={tableBodyCellSx}>{p.category}</TableCell>
                    <TableCell sx={tableBodyCellSx}>{p.price}</TableCell>
                    <TableCell sx={tableBodyCellSx}>{p.tax}</TableCell>
                    <TableCell sx={tableBodyCellSx}>
                      {p.category === "equipment" ? "-" : p.hazardLevel}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        size="large"
                        onClick={() => editData(p._id)}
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
                        size="large"
                        onClick={() => deleteData(p._id)}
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

export default Products;
