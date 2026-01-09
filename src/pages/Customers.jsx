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

const Customers = () => {
  const [customers, setCustomers] = useState([]);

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
      .get("https://generateapi.techsnack.online/api/customers", {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      })
      .then((res) => {
        setCustomers(res.data.Data);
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
        .patch(
          "https://generateapi.techsnack.online/api/customers/" + editIndex,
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
        .post("https://generateapi.techsnack.online/api/customers", values, {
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
      .delete("https://generateapi.techsnack.online/api/customers/" + index, {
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
            Customers
          </Typography>

          {/* ---customer-form--- */}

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
              Add Customers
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
                        color: "#000",
                        background: "linear-gradient(90deg, #00e5ff, #1de9b6)",
                        "&:hover": {
                          background:
                            "linear-gradient(90deg, #1de9b6, #00e5ff)",
                        },
                      }}
                    >
                      Add Customer
                    </Button>
                  </Stack>
                </Form>
              )}
            </Formik>
          </Paper>
          <Typography variant="h6" gutterBottom sx={{ color: "#fff", mb: 2 }}>
            Product List
          </Typography>

          {/* ---customer-list-table--- */}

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
                  <TableCell sx={{ color: "#00e5ff" }}>Organization</TableCell>
                  <TableCell sx={{ color: "#00e5ff" }}>Phone</TableCell>
                  <TableCell sx={{ color: "#00e5ff" }}>GST</TableCell>
                  <TableCell sx={{ color: "#00e5ff" }}>EDIT</TableCell>
                  <TableCell sx={{ color: "#00e5ff" }}>Delete</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {customers.map((c, index) => (
                  <TableRow key={index}>
                    <TableCell
                      sx={{ color: "#fff", textTransform: "capitalize" }}
                    >
                      {c.name}
                    </TableCell>
                    <TableCell
                      sx={{ color: "#fff", textTransform: "capitalize" }}
                    >
                      {c.organization}
                    </TableCell>
                    <TableCell sx={{ color: "#fff" }}>{c.phone}</TableCell>
                    <TableCell sx={{ color: "#fff" }}>{c.gst}</TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        color="primary"
                        size="small"
                        onClick={() => editData(c._id)}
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
                        onClick={() => deleteData(c._id)}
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

export default Customers;
