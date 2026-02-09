// ==src/pages/Customers.jsx===

import { useState, useEffect } from "react";
import {
  Container,
  TextField,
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

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "error",
  });

  // --initialValues--

  const [ini, setIni] = useState({
    name: "",
    organization: "",
    phone: "",
    gst: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  // --customers-fetch [GET]--

  const fetchCustomers = () => {
    axios
      .get("http://localhost:3000/customer")

      .then((res) => {
        setCustomers(res.data.data);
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
    fetchCustomers();
  }, []);

  // ---handleData [PATCH & POST]---

  const handleData = (values, { resetForm }) => {
    if (!values.name || !values.phone) {
      setSnackbar({
        open: true,
        message: "Name and Phone required",
        severity: "error",
      });
      return;
    }

    if (editIndex !== null) {
      axios
        .patch("http://localhost:3000/customer/editData/" + editIndex, values)
        .then(() => {
          setSnackbar({
            open: true,
            message: "Data Updated",
            severity: "success",
          });
          setEditIndex(null);
          fetchCustomers();
          setIni({
            name: "",
            organization: "",
            phone: "",
            gst: "",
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
        .post("http://localhost:3000/customer/createData", values)
        .then(() => {
          setSnackbar({
            open: true,
            message: "Data Added",
            severity: "success",
          });
          fetchCustomers();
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
      .delete("http://localhost:3000/customer/deleteData/" + index)
      .then(() => {
        setSnackbar({
          open: true,
          message: "Data Deleted",
          severity: "success",
        });
        fetchCustomers();
      })
      .catch(() => {
        setSnackbar({
          open: true,
          message: "Data Not Deleted",
          severity: "error",
        });
      });
  };

  // ---editData---

  const editData = (index) => {
    const selectedUser = customers.find((u) => u._id === index);
    if (selectedUser) {
      setIni({
        name: selectedUser.name,
        organization: selectedUser.organization,
        phone: selectedUser.phone,
        gst: selectedUser.gst,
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
          {/* ---customer-form--- */}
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
                    <Stack spacing={2}>
                      <Field
                        name="name"
                        label="Name"
                        as={TextField}
                        fullWidth
                        sx={fieldSx}
                      />

                      <Field
                        name="organization"
                        label="Organization"
                        as={TextField}
                        fullWidth
                        sx={fieldSx}
                      />

                      <Field
                        name="phone"
                        label="Phone"
                        as={TextField}
                        fullWidth
                        sx={fieldSx}
                      />

                      <Field
                        name="gst"
                        label="GST Number"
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
                        Add Customer
                      </Button>
                    </Stack>
                  </Form>
                )}
              </Formik>
            </DialogContent>
          </Dialog>

          <Typography variant="h6" gutterBottom sx={{ color: "#000", mb: 2 }}>
            Customer List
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
                  organization: "",
                  phone: "",
                  gst: "",
                });
                setEditIndex(null);
                setOpenModal(true);
              }}
            >
              + Add Customer
            </Button>
          </Stack>

          {/* ---customer-list-table--- */}

          <TableContainer component={Paper} sx={tableContainerSx}>
            <Table sx={{ background: "transparent", color: "#fff" }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={tableHeadCellSx}>Name</TableCell>
                  <TableCell sx={tableHeadCellSx}>Organization</TableCell>
                  <TableCell sx={tableHeadCellSx}>Phone</TableCell>
                  <TableCell sx={tableHeadCellSx}>GST</TableCell>
                  <TableCell sx={tableHeadCellSx}>EDIT</TableCell>
                  <TableCell sx={tableHeadCellSx}>Delete</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Array.isArray(customers) &&
                  customers
                    .filter((p) =>
                      p.name.toLowerCase().includes(search.toLowerCase()),
                    )
                    .map((c, index) => (
                      <TableRow key={index} sx={tableRowSx}>
                        <TableCell sx={tableBodyCellSx}>{c.name}</TableCell>
                        <TableCell sx={tableBodyCellSx}>
                          {c.organization}
                        </TableCell>
                        <TableCell sx={tableBodyCellSx}>{c.phone}</TableCell>
                        <TableCell sx={tableBodyCellSx}>{c.gst}</TableCell>
                        <TableCell>
                          <Button
                            variant="outlined"
                            color="primary"
                            size="small"
                            onClick={() => editData(c._id)}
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
                            onClick={() => deleteData(c._id)}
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

export default Customers;
